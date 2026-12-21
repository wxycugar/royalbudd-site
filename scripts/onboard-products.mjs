#!/usr/bin/env node
// Royalbudd Phase 2 产品上新 CLI
// 默认 --dry-run：只做校验、图片处理（写入暂存目录）与草稿生成，不写 Sanity、不修改 src/
// 显式 --write 且存在 SANITY_API_TOKEN 时：上传图片 -> 创建/更新 Sanity product -> 追加 B2B 内容条目

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import {
  discoverProductDirs,
  collectProductImages,
  dedupeImages,
  processImages,
  normalizeSlug,
  cleanText,
} from './lib/images.mjs';
import {
  CATEGORY_ROUTING,
  createReadClient,
  fetchCategoryDocs,
  resolveCategoryDoc,
  findExistingProducts,
  getSanityTokenStatus,
  redactSecrets,
  uploadStagedImage,
  resolveColorImageBindings,
  buildProductDocument,
  createOrUpdateProduct,
  getWriteClientForScripts,
} from './lib/sanity.mjs';
import {
  B2B_MODULES,
  buildB2BEntry,
  buildPortableTextBody,
  loadExistingB2BContent,
  checkEntryAgainstExisting,
  appendEntryToModule,
  renderEntryBlock,
} from './lib/b2b-content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

const HELP_TEXT = `
Royalbudd Phase 2 — Product onboarding CLI
==========================================

用法:
  node scripts/onboard-products.mjs --input <目录> [选项]

运行模式:
  默认（--dry-run）  只读预检：读取本地图包、去重、转 WebP 到暂存目录、生成
                     product.draft.json / manifest.json / b2b-entry.draft.ts 与报告；
                     不访问写入接口、不修改 src/、不需要 Token。
  --write            显式写入模式：需要 SANITY_API_TOKEN；上传图片资产到 Sanity、
                     创建 product 文档，并把生成的 B2B 条目追加到
                     src/data/b2bProductContent/{business,school,everyday}.ts。
                     写入前会先完成全部校验；任何校验错误都会整体中止。

选项:
  --input <dir>          本地产品资料目录（必填）。可以是单个产品文件夹，或包含多个
                         SKU 子文件夹的批次目录；每个产品文件夹内的图片与可选
                         product.json 一起处理。
  --out <dir>            暂存输出目录（默认: 仓库根目录下 tmp-onboarding/，已在 .gitignore 中忽略）
  --category <slug>      目标规范类目（产品文件夹缺少 targetCategory 时使用；纯图包模式
                         默认作为归类依据）。可选值:
                           business-backpacks
                           school-backpacks
                           everyday-travel-backpacks
                           laptop-briefcases
                           messenger-bags
                           sports-and-outdoor-bags
                           toolkit
  --slug <slug>          缺少 product.json / slug 时使用的 URL slug（默认由 SKU 生成）
  --seo-keyword <kw>     输出文件名中的 SEO 关键词（默认按类目/产品特征自动生成）
  --write                启用写入（默认关闭；dry-run 为默认安全模式）
  --dry-run              显式指定预检模式（默认）
  --update               允许更新 Sanity 中已存在且 SKU+slug 完全一致的 product 文档
  --allow-dirty          允许 --write 在 git 工作区不干净时运行（默认写入前要求工作区干净）
  --dhash-threshold <n>  近似图片去重汉明距离阈值（默认: 5）
  --color-threshold <n>  近似图片去重平均 RGB 距离阈值（默认: 20）
  --json                 以 JSON 格式输出最终报告
  --help, -h             显示本帮助并退出

输入目录约定:
  <input>/<SKU>/
    product.json         可选；提供结构化字段（推荐用于正式 --write）
    *.jpg / *.png / ...  产品图片（支持 jpg/jpeg/png/webp/avif/tif/tiff/gif/bmp/heic/heif）

  product.json 常用字段:
    sku, slug, targetCategory, subCategory, standardTitle, title, feature,
    material / fabric, sizeText / size / dimensions / capacity / laptopFit,
    lining, weight, colors: [{ name, hex, image }], moq, sampleTime, leadTime,
    fobRange: { min, max, currency, unit, basis, note },
    seo: { metaTitle, metaDescription, keywords }, metaTitle, metaDescription,
    b2bDescription, originOptions, customizationOptions, b2bSpecs, cartonInfo,
    compliance, faqs, quickSpecs, images, body, price, tag2, tag3, seoKeyword

  颜色圆点图片绑定（写入 Sanity colors[].image）:
    - 显式指定: colors: [{ name: "Black", hex: "#000000", image: "05" }]
      或 images.colors: { "Black": "05-xxx.jpg", "Grey": "07-xxx.jpg" }
      image 引用支持文件名、去扩展名、数字前缀（如 "05"）、输出文件名或 assetId
    - 映射匹配: images.colors 也可指向 main/gallery 图片（保留原角色，仅附加颜色）
    - 自动关联: 单色款自动绑定 mainImage；多色款且保留图片数=颜色数时按输出顺序
      一一对应；不满足条件时保留未绑定状态并在报告中提示，请补显式映射

  图片角色识别:
    - 文件名含 main / front / cover / hero / 主图      → mainImage（最大边 1600px）
    - 文件名含 gallery / 图库 / look                   → gallery（1600px）
    - 文件名含 detail / 详情                           → detailImages（1600px）
    - 文件名含 color / colour / 颜色                   → colors 图片（800px）
    - 其他图片：第一张自动归为 main，其余归为 gallery
    - 也可在 product.json 的 images 中显式指定角色映射

  图片去重:
    - SHA-256 精确去重
    - dHash 近似去重（需同时满足平均色接近 + 颜色名一致，避免误删同款不同色图片）
    - 输出命名: [sku]-[seo-keyword]-[index].webp（全小写 slug，index 从 01 递增）

  类目映射（写入 Sanity 时）:
    business-backpacks           → category=backpacks, subCategory=business backpack / anti theft backpack
    school-backpacks             → category=backpacks, subCategory=school backpack
    everyday-travel-backpacks    → category=backpacks, subCategory=casual backpack
    laptop-briefcases            → category=Laptopbriefcase
    messenger-bags               → category=messengerbag
    sports-and-outdoor-bags      → category=sports-and-outdoor-bags
    toolkit                      → category=toolkit

安全说明:
  - 默认 dry-run，不写 Sanity、不改 src/
  - SANITY_API_TOKEN 仅从环境变量（或本地 .env）读取，日志与报错会自动脱敏
  - 严禁在 H1 / metaTitle 中写入 TBC；未提供的规格参数在规格表中标为
    "TBC — confirmed upon PPS"
`.trim();

function parseArgs(argv) {
  const args = {
    input: null,
    out: null,
    category: null,
    slug: null,
    seoKeyword: null,
    write: false,
    dryRun: false,
    update: false,
    allowDirty: false,
    json: false,
    help: false,
    dhashThreshold: 5,
    colorThreshold: 20,
  };
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    let inlineValue = null;
    const eqIdx = arg.indexOf('=');
    if (arg.startsWith('--') && eqIdx > 0) {
      inlineValue = arg.slice(eqIdx + 1);
      arg = arg.slice(0, eqIdx);
    }
    const takeValue = (name) => {
      if (inlineValue !== null) return inlineValue;
      const val = argv[i + 1];
      if (!val || val.startsWith('--')) throw new Error(`Option ${name} requires a value.`);
      i += 1;
      return val;
    };
    switch (arg) {
      case '--help':
      case '-h':
        args.help = true;
        break;
      case '--input':
        args.input = takeValue('--input');
        break;
      case '--out':
        args.out = takeValue('--out');
        break;
      case '--category':
        args.category = takeValue('--category');
        break;
      case '--slug':
        args.slug = takeValue('--slug');
        break;
      case '--seo-keyword':
        args.seoKeyword = takeValue('--seo-keyword');
        break;
      case '--write':
        args.write = true;
        break;
      case '--dry-run':
        args.dryRun = true;
        break;
      case '--update':
        args.update = true;
        break;
      case '--allow-dirty':
        args.allowDirty = true;
        break;
      case '--json':
        args.json = true;
        break;
      case '--dhash-threshold': {
        const val = Number(takeValue('--dhash-threshold'));
        if (!Number.isFinite(val) || val < 0) throw new Error('--dhash-threshold must be a non-negative number.');
        args.dhashThreshold = val;
        break;
      }
      case '--color-threshold': {
        const val = Number(takeValue('--color-threshold'));
        if (!Number.isFinite(val) || val < 0) throw new Error('--color-threshold must be a non-negative number.');
        args.colorThreshold = val;
        break;
      }
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }
  if (args.write && args.dryRun) {
    throw new Error('Choose either --write or --dry-run; dry-run is the default when --write is omitted.');
  }
  if (args.write) args.dryRun = false;
  else args.dryRun = true;
  if (args.category && !CATEGORY_ROUTING[args.category]) {
    throw new Error(`Unknown category "${args.category}". Allowed: ${Object.keys(CATEGORY_ROUTING).join(', ')}`);
  }
  return args;
}

function deriveSeoKeyword(rawMeta, args, targetCategory, feature) {
  const explicit = cleanText(args.seoKeyword || rawMeta.seoKeyword || rawMeta.seo?.keyword);
  if (explicit) return normalizeSlug(explicit) || 'product';
  const byCategory = {
    'business-backpacks': 'business-backpack',
    'school-backpacks': 'school-backpack',
    'everyday-travel-backpacks': 'travel-backpack',
    'laptop-briefcases': 'laptop-briefcase',
    'messenger-bags': 'messenger-bag',
    'sports-and-outdoor-bags': 'outdoor-bag',
    toolkit: 'tool-bag',
  };
  if (targetCategory && byCategory[targetCategory]) return byCategory[targetCategory];
  const fromFeature = normalizeSlug(feature || '');
  if (fromFeature) return fromFeature.split('-').slice(0, 4).join('-');
  return 'product';
}

function normalizeColors(rawColors) {
  if (!rawColors) return [];
  if (Array.isArray(rawColors)) {
    return rawColors
      .map((item) => {
        if (typeof item === 'string') return { name: cleanText(item), hex: '' };
        return {
          name: cleanText(item?.name || item?.color || ''),
          hex: cleanText(item?.hex || item?.value || ''),
          ...(item?._key ? { _key: item._key } : {}),
          ...(item?.image ? { image: item.image } : {}),
        };
      })
      .filter((c) => c.name || c.hex);
  }
  if (typeof rawColors === 'object') {
    return Object.entries(rawColors)
      .map(([name, value]) => {
        if (typeof value === 'string') return { name: cleanText(name), hex: cleanText(value) };
        if (value && typeof value === 'object') {
          return {
            name: cleanText(value.name || name),
            hex: cleanText(value.hex || value.value || ''),
            ...(value._key ? { _key: value._key } : {}),
            ...(value.image ? { image: value.image } : {}),
          };
        }
        return { name: cleanText(name), hex: '' };
      })
      .filter((c) => c.name || c.hex);
  }
  return [];
}

function summarizeColorBindings(bindingResult) {
  return (bindingResult?.bindings || []).map((b) => ({
    color: b.name,
    hex: b.hex,
    mode: b.mode,
    index: b.stagedImage?.index ?? null,
    outputFilename: b.stagedImage?.outputFilename || null,
    sourceName: b.stagedImage?.sourceName || null,
    assetId: b.stagedImage?.assetId || null,
  }));
}

function resolveTargetCategory(rawMeta, args, warnings) {
  let targetCategory = cleanText(
    rawMeta.targetCategory ||
      rawMeta.categorySlug ||
      rawMeta.categoryGroup ||
      (typeof rawMeta.category === 'string' ? rawMeta.category : '') ||
      args.category
  );
  if (!targetCategory) {
    targetCategory = 'business-backpacks';
    warnings.push('targetCategory not specified; defaulted to business-backpacks (set targetCategory in product.json or pass --category).');
  }
  if (!CATEGORY_ROUTING[targetCategory]) {
    warnings.push(`Unknown targetCategory "${targetCategory}". Allowed: ${Object.keys(CATEGORY_ROUTING).join(', ')}.`);
    return '';
  }
  return targetCategory;
}

function resolveSubCategory(targetCategory, rawMeta, rawCategoryValue, warnings) {
  const routing = CATEGORY_ROUTING[targetCategory];
  const provided = cleanText(rawMeta.subCategory || rawMeta.subcategory);
  if (!routing) return provided || null;

  if (targetCategory === 'school-backpacks') {
    if (provided && provided.toLowerCase() !== 'school backpack') {
      warnings.push(`school-backpacks requires subCategory "school backpack"; overriding "${provided}".`);
    }
    return 'school backpack';
  }
  if (targetCategory === 'business-backpacks') {
    const allowed = routing.allowedSubCategory;
    if (provided) {
      const normalized = provided.toLowerCase();
      if (allowed.includes(normalized)) return normalized;
      warnings.push(`business-backpacks subCategory should be one of ${allowed.join(' / ')}; using default "business backpack" (got "${provided}").`);
    }
    return routing.defaultSubCategory;
  }
  if (targetCategory === 'everyday-travel-backpacks') {
    if (rawCategoryValue === 'Rolling_backpack' || rawCategoryValue === 'travel_tote_bags') return null;
    if (provided && provided.toLowerCase() !== 'casual backpack') {
      warnings.push(`everyday-travel-backpacks on backpacks category requires subCategory "casual backpack"; overriding "${provided}".`);
    }
    return 'casual backpack';
  }
  if (targetCategory === 'sports-and-outdoor-bags') {
    if (provided && routing.allowedSubCategory && !routing.allowedSubCategory.includes(provided.toLowerCase())) {
      warnings.push(`sports-and-outdoor-bags subCategory "${provided}" is not one of the known children (${routing.allowedSubCategory.join(', ')}).`);
    }
    return provided ? provided.toLowerCase() : null;
  }
  return provided || routing.defaultSubCategory || null;
}

function assertNoTbcInHeading(entry, errors) {
  if (/\bTBC\b/i.test(entry.title || '')) errors.push('Generated H1 title still contains TBC.');
  if (/\bTBC\b/i.test(entry.metaTitle || '')) errors.push('Generated metaTitle still contains TBC.');
}

async function loadProductJson(productDir) {
  const filePath = path.join(productDir, 'product.json');
  try {
    const text = await fs.readFile(filePath, 'utf8');
    return { found: true, data: JSON.parse(text) };
  } catch (err) {
    if (err && err.code === 'ENOENT') return { found: false, data: {} };
    throw new Error(`Failed to read product.json in ${productDir}: ${err.message}`);
  }
}

function getGitStatus() {
  try {
    const out = execFileSync('git', ['status', '--porcelain'], { cwd: REPO_ROOT, encoding: 'utf8' });
    return out.trim();
  } catch {
    return null;
  }
}

async function processOneProduct({ productDir, args, readClient, categories, existingB2B }) {
  const warnings = [];
  const errors = [];
  const { found: hasProductJson, data: rawMetaInput } = await loadProductJson(productDir);
  const rawMeta = rawMetaInput && typeof rawMetaInput === 'object' ? { ...rawMetaInput } : {};

  if (!hasProductJson) {
    warnings.push('No product.json found; auto-generated draft metadata from image folder. Review product.draft.json before --write.');
  }

  const dirName = path.basename(productDir);
  const sku = cleanText(rawMeta.sku || dirName);
  if (!sku) errors.push('Unable to determine SKU (product.json sku or folder name is empty).');

  const targetCategory = resolveTargetCategory(rawMeta, args, warnings);
  const routing = targetCategory ? CATEGORY_ROUTING[targetCategory] : null;
  if (!routing) errors.push('Target category is missing or invalid.');

  const slug = normalizeSlug(rawMeta.slug || args.slug || sku);
  if (!slug) errors.push('Unable to determine product slug.');
  if (rawMeta.slug && normalizeSlug(rawMeta.slug) !== String(rawMeta.slug)) {
    warnings.push(`slug normalized from "${rawMeta.slug}" to "${slug}".`);
  }

  const rawCategoryOverride = cleanText(rawMeta.sanityCategoryValue || rawMeta.rawCategoryValue);
  const rawCategoryValue = rawCategoryOverride || routing?.rawValue || '';
  const categoryDoc = categories.length > 0 ? resolveCategoryDoc(categories, rawCategoryValue) : null;
  if (!categoryDoc) {
    errors.push(`Sanity category document not found for raw category value "${rawCategoryValue}".`);
  }
  const subCategory = resolveSubCategory(targetCategory, rawMeta, rawCategoryValue, warnings);

  const feature = cleanText(
    rawMeta.feature || rawMeta.coreFeature || rawMeta.useCase || rawMeta.scenario || rawMeta.rawTitle || rawMeta.title || ''
  );
  const material = cleanText(rawMeta.material || rawMeta.fabric || '');
  const sizeText = cleanText(
    rawMeta.sizeText || rawMeta.laptopFit || rawMeta.laptopSize || rawMeta.size || rawMeta.dimensions || rawMeta.capacity || ''
  );
  const standardTitle = cleanText(rawMeta.standardTitle || '');
  if (args.write && !standardTitle && !feature) {
    errors.push('Missing title/feature fields: provide standardTitle or feature/title in product.json before --write.');
  }

  const colors = normalizeColors(rawMeta.colors);
  if (rawMeta.colors && colors.length === 0) warnings.push('product.json colors was provided but could not be parsed.');

  const seoInput = rawMeta.seo && typeof rawMeta.seo === 'object' ? rawMeta.seo : {};
  const seo = {
    metaTitle: cleanText(seoInput.metaTitle || rawMeta.metaTitle || ''),
    metaDescription: cleanText(seoInput.metaDescription || rawMeta.metaDescription || ''),
    keywords: cleanText(seoInput.keywords || rawMeta.metaKeywords || ''),
  };

  // 1) 图片收集 + 去重
  const imageResult = await collectProductImages(productDir, rawMeta);
  warnings.push(...(imageResult.warnings || []));
  const { kept, duplicates, nearDuplicateHints } = dedupeImages(imageResult.records, {
    dhashThreshold: args.dhashThreshold,
    colorThreshold: args.colorThreshold,
  });
  if (kept.length === 0 || !kept.some((img) => img.role === 'main')) {
    errors.push('No usable main image found in product folder.');
  }

  // 2) 暂存目录清理与 WebP 转换
  const seoKeyword = deriveSeoKeyword(rawMeta, args, targetCategory, feature);
  const productOutDir = path.join(args.outDir, slug || sku || 'product');
  await fs.rm(productOutDir, { recursive: true, force: true });
  await fs.mkdir(productOutDir, { recursive: true });

  const staged = kept.length > 0 ? await processImages(kept, { outDir: productOutDir, sku, seoKeyword }) : [];

  // 3) 组装规范化 meta 并生成 B2B 条目（含 title / SEO / FAQ / body）
  const meta = {
    ...rawMeta,
    sku,
    slug,
    rawTitle: cleanText(rawMeta.rawTitle || rawMeta.title || ''),
    standardTitle,
    feature,
    material,
    sizeText,
    fabric: cleanText(rawMeta.fabric || material),
    lining: cleanText(rawMeta.lining || ''),
    capacity: cleanText(rawMeta.capacity || ''),
    size: cleanText(rawMeta.size || ''),
    dimensions: cleanText(rawMeta.dimensions || ''),
    weight: cleanText(rawMeta.weight || ''),
    colors,
    targetCategory,
    categoryLabel: routing?.label || '',
    sanityCategoryValue: rawCategoryValue,
    sanityCategoryId: categoryDoc?._id || null,
    subCategory,
    seoKeyword,
    seo,
    moq: cleanText(rawMeta.moq || ''),
    sampleTime: cleanText(rawMeta.sampleTime || ''),
    leadTime: cleanText(rawMeta.leadTime || ''),
    price: cleanText(rawMeta.price ?? ''),
    tag2: cleanText(rawMeta.tag2 || ''),
    tag3: cleanText(rawMeta.tag3 || ''),
  };

  // 颜色圆点 → 已暂存图片资产绑定（显式映射 / images.colors / 自动兜底）
  const colorBindingResult = resolveColorImageBindings({ colors: meta.colors, staged });
  warnings.push(...colorBindingResult.warnings);
  errors.push(...colorBindingResult.errors);
  const colorBindingSummary = summarizeColorBindings(colorBindingResult);

  let entry = null;
  try {
    entry = buildB2BEntry(meta);
  } catch (err) {
    errors.push(`Failed to generate B2B entry: ${err.message}`);
  }

  if (entry) {
    assertNoTbcInHeading(entry, errors);
    if (!entry.title) errors.push('Generated title is empty.');
    if (!entry.metaTitle) errors.push('Generated metaTitle is empty.');
    // fobRange 有效性：null / undefined / 空对象 = 自定义报价模式（Custom Quote per BOM），合法且无需警告；
    // 若提供了对象但数值无效，则按错误/警告处理并回退到自定义报价。
    const rawFob = meta.fobRange;
    const providedFob =
      rawFob !== null &&
      rawFob !== undefined &&
      !(typeof rawFob === 'object' && Object.keys(rawFob).length === 0);
    const fob = entry.fobRange;
    const fobValid = Boolean(
      fob && Number.isFinite(fob.min) && Number.isFinite(fob.max) && fob.min > 0 && fob.max >= fob.min
    );
    if (providedFob && !fobValid) {
      const message =
        'fobRange was provided but is invalid (need numeric min > 0 and max >= min); falling back to Custom Quote per BOM.';
      if (args.write) errors.push(message);
      else warnings.push(message);
    }
    // 与现有 B2B 内容重复检查
    const dup = checkEntryAgainstExisting(entry, existingB2B);
    errors.push(...dup.errors);
    warnings.push(...dup.warnings);
  }

  const metaForDoc = {
    ...meta,
    title: entry?.title || meta.standardTitle || meta.feature || sku,
    seo: entry
      ? { metaTitle: entry.metaTitle, metaDescription: entry.metaDescription, keywords: entry.metaKeywords }
      : seo,
  };
  const bodyPortableText = buildPortableTextBody({ ...metaForDoc, b2bDescription: entry?.b2bDescription });
  const docMeta = { ...metaForDoc, bodyPortableText };

  // 4) Sanity 只读冲突预检
  let existingProducts = [];
  try {
    existingProducts = await findExistingProducts(readClient, { sku, slug });
  } catch (err) {
    errors.push(`Sanity preflight query failed: ${err.message}`);
  }
  let existingId = null;
  if (existingProducts.length > 0) {
    const singleMatch =
      existingProducts.length === 1 &&
      existingProducts[0].sku === sku &&
      existingProducts[0].slug === slug;
    if (args.update && singleMatch) {
      existingId = existingProducts[0]._id;
      warnings.push(`Existing Sanity product ${existingId} will be updated (--update).`);
    } else {
      errors.push(
        `Conflict: Sanity already contains product(s) with SKU/slug: ${existingProducts
          .map((p) => `${p._id} (sku=${p.sku}, slug=${p.slug})`)
          .join(', ')}`
      );
    }
  } else if (args.update) {
    warnings.push('--update passed but no existing Sanity product matched SKU+slug; will create a new document.');
  }

  // 5) 写入草稿/清单/报告文件（暂存目录，不碰 src/）
  const manifest = {
    generatedAt: new Date().toISOString(),
    sku,
    slug,
    targetCategory,
    sanityCategoryValue: rawCategoryValue,
    sanityCategoryId: categoryDoc?._id || null,
    subCategory,
    seoKeyword,
    mode: args.write ? 'write' : 'dry-run',
    fobMode: entry?.fobRange ? 'fob-range' : 'custom-quote',
    warnings,
    errors,
    duplicates,
    nearDuplicateHints,
    colorBindings: colorBindingSummary,
    images: staged.map((img) => ({
      index: img.index,
      role: img.role,
      colorName: img.colorName,
      outputFilename: img.outputFilename,
      outputPath: img.outputPath,
      width: img.width,
      height: img.height,
      bytes: img.bytes,
      sourceName: img.sourceName,
      sourceSha256: img.sourceSha256,
      assetId: img.assetId || null,
      assetUrl: img.assetUrl || null,
    })),
    sanityProductId: null,
  };

  const draftMeta = {
    sku,
    slug,
    title: docMeta.title,
    metaTitle: entry?.metaTitle || '',
    metaDescription: entry?.metaDescription || '',
    metaKeywords: entry?.metaKeywords || '',
    targetCategory,
    sanityCategoryValue: rawCategoryValue,
    subCategory,
    feature: meta.feature,
    material: meta.material,
    sizeText: meta.sizeText,
    colors: meta.colors,
    colorBindings: colorBindingSummary,
    fobRange: entry?.fobRange || meta.fobRange || null,
    ...(entry ? { generatedB2B: entry } : {}),
    bodyPortableText: docMeta.bodyPortableText,
    notes: warnings,
  };

  await fs.writeFile(path.join(productOutDir, 'product.draft.json'), JSON.stringify(draftMeta, null, 2), 'utf8');
  await fs.writeFile(
    path.join(productOutDir, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );
  if (entry) {
    await fs.writeFile(
      path.join(productOutDir, 'b2b-entry.draft.ts'),
      `${renderEntryBlock(entry).replace(/^  /gm, '')}\n`,
      'utf8'
    );
  }

  return {
    productDir,
    sku,
    slug,
    targetCategory,
    rawCategoryValue,
    subCategory,
    seoKeyword,
    hasProductJson,
    feature,
    meta,
    docMeta,
    entry,
    staged,
    colorBindings: colorBindingResult,
    duplicates,
    nearDuplicateHints,
    warnings,
    errors,
    existingProducts,
    existingId,
    categoryDoc,
    productOutDir,
    manifest,
  };
}

async function run(args) {
  const tokenStatus = getSanityTokenStatus();
  if (args.write && !tokenStatus.configured) {
    throw new Error(`SANITY_API_TOKEN is not configured. Set it in your environment/.env before using --write.`);
  }

  if (args.write && !args.allowDirty) {
    const gitStatus = getGitStatus();
    if (gitStatus === null) {
      console.error('Warning: unable to read git status; proceeding with --write.');
    } else if (gitStatus.length > 0) {
      throw new Error('Git working tree is not clean. Commit or stash changes, or pass --allow-dirty to proceed.');
    }
  }

  const inputDir = path.resolve(process.cwd(), args.input);
  args.outDir = path.resolve(process.cwd(), args.out || path.join(REPO_ROOT, 'tmp-onboarding'));
  await fs.mkdir(args.outDir, { recursive: true });

  const productDirs = await discoverProductDirs(inputDir);
  if (productDirs.length === 0) {
    throw new Error(`No product folders (with product.json or images) found under: ${args.input}`);
  }

  const readClient = createReadClient();
  let categories = [];
  try {
    categories = await fetchCategoryDocs(readClient);
  } catch (err) {
    throw new Error(`Unable to fetch category documents from Sanity: ${err.message}`);
  }
  const existingB2B = await loadExistingB2BContent(REPO_ROOT);

  const results = [];
  const batchSkus = new Map();
  const batchSlugs = new Map();

  for (const productDir of productDirs) {
    const result = await processOneProduct({
      productDir,
      args,
      readClient,
      categories,
      existingB2B,
    });

    if (batchSkus.has(result.sku)) {
      result.errors.push(`Duplicate SKU within this batch: ${result.sku} (also in ${batchSkus.get(result.sku)}).`);
    } else {
      batchSkus.set(result.sku, productDir);
    }
    if (batchSlugs.has(result.slug)) {
      result.errors.push(`Duplicate slug within this batch: ${result.slug} (also in ${batchSlugs.get(result.slug)}).`);
    } else {
      batchSlugs.set(result.slug, productDir);
    }
    results.push(result);
  }

  // 写入前统一拦截：任何产品存在校验错误则整体不执行任何 Sanity 写入
  const anyErrors = results.some((r) => r.errors.length > 0);

  if (args.write && !anyErrors) {
    const writeClient = getWriteClientForScripts();
    for (const result of results) {
      try {
        // 上传图片资产
        for (const img of result.staged) {
          await uploadStagedImage(writeClient, img);
          const manifestImg = result.manifest.images.find((m) => m.outputFilename === img.outputFilename);
          if (manifestImg) {
            manifestImg.assetId = img.assetId;
            manifestImg.assetUrl = img.assetUrl;
          }
        }
        result.manifest.colorBindings = summarizeColorBindings(result.colorBindings);
        const doc = buildProductDocument({
          meta: result.docMeta,
          staged: result.staged,
          categoryDoc: result.categoryDoc,
          colorBindings: result.colorBindings,
        });
        const writeResult = await createOrUpdateProduct(doc, {
          existingId: result.existingId,
          update: args.update,
        });
        result.manifest.sanityProductId = writeResult._id;
        result.manifest.action = writeResult.action;
        await fs.writeFile(
          path.join(result.productOutDir, 'manifest.json'),
          JSON.stringify(result.manifest, null, 2),
          'utf8'
        );

        // 追加 B2B 内容条目（仅 business / school / everyday 核心类目）
        if (result.entry) {
          if (result.targetCategory && B2B_MODULES[result.targetCategory]) {
            if (args.update && existingB2B.skus.has(result.entry.sku)) {
              result.warnings.push(
                `Existing B2B content for SKU ${result.entry.sku} already present; skipped appending to avoid duplication.`
              );
            } else {
              const filePath = await appendEntryToModule(REPO_ROOT, result.targetCategory, result.entry);
              result.b2bAppendedTo = path.relative(REPO_ROOT, filePath);
              existingB2B.skus.add(result.entry.sku);
              existingB2B.slugs.add(result.entry.slug);
            }
          } else {
            result.warnings.push(
              `No b2bProductContent module configured for category "${result.targetCategory}"; B2B entry kept as draft only.`
            );
          }
        }
      } catch (err) {
        result.errors.push(`Write failed: ${err.message}`);
        await fs.writeFile(
          path.join(result.productOutDir, 'manifest.json'),
          JSON.stringify(result.manifest, null, 2),
          'utf8'
        );
        break; // 写入阶段遇错立即停止后续产品，保留 manifest 便于排查
      }
    }
  }

  const summary = {
    mode: args.write ? 'write' : 'dry-run',
    tokenConfigured: tokenStatus.configured,
    input: args.input,
    stagingDir: args.outDir,
    productCount: results.length,
    products: results.map((r) => ({
      sku: r.sku,
      slug: r.slug,
      targetCategory: r.targetCategory,
      subCategory: r.subCategory,
      title: r.entry?.title || r.docMeta.title,
      metaTitle: r.entry?.metaTitle || '',
      fobRange: r.entry?.fobRange || null,
      fobMode: r.entry?.fobRange ? 'fob-range' : 'custom-quote',
      images: r.manifest.images.map((i) => ({
        file: i.outputFilename,
        role: i.role,
        colorName: i.colorName,
        assetId: i.assetId,
      })),
      duplicates: r.duplicates,
      nearDuplicateHints: r.nearDuplicateHints || [],
      colorBindings: summarizeColorBindings(r.colorBindings),
      warnings: r.warnings,
      errors: r.errors,
      stageDir: r.productOutDir,
      sanityProductId: r.manifest.sanityProductId,
      b2bAppendedTo: r.b2bAppendedTo || null,
      previewPath: `/products/p/${r.slug}/`,
    })),
    hasErrors: anyErrors || results.some((r) => r.errors.length > 0),
  };

  await fs.writeFile(path.join(args.outDir, 'report.json'), JSON.stringify(summary, null, 2), 'utf8');

  if (args.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`Mode: ${summary.mode.toUpperCase()} | Token: ${tokenStatus.configured ? 'configured' : 'not configured'}`);
    console.log(`Input: ${inputDir}`);
    console.log(`Staging: ${args.outDir}`);
    for (const p of summary.products) {
      console.log(`\n── ${p.sku} → /products/p/${p.slug}/ (${p.targetCategory || 'NO CATEGORY'})`);
      console.log(`   Title: ${p.title}`);
      console.log(`   Images: ${p.images.length} staged | duplicates removed: ${p.duplicates.length}`);
      console.log(`   Pricing mode: ${p.fobMode === 'custom-quote' ? 'Custom Quote per BOM' : 'FOB reference range'}`);
      for (const img of p.images) {
        console.log(`     - ${img.file} [${img.role}${img.colorName ? `:${img.colorName}` : ''}]${img.assetId ? ` asset=${img.assetId}` : ''}`);
      }
      if (p.colorBindings && p.colorBindings.length > 0) {
        const boundCount = p.colorBindings.filter((b) => b.outputFilename).length;
        console.log(`   Color bindings: ${boundCount}/${p.colorBindings.length} bound`);
        for (const b of p.colorBindings) {
          const target = b.outputFilename
            ? `${b.outputFilename}${b.assetId ? ` asset=${b.assetId}` : ''}${b.sourceName ? ` (source ${b.sourceName})` : ''}`
            : 'UNBOUND';
          console.log(`     - ${b.color || '(unnamed)'} → ${target} [${b.mode}]`);
        }
      }
      if (p.duplicates.length > 0) {
        for (const d of p.duplicates) console.log(`     dup(${d.reason}): ${d.dropped} -> kept ${d.kept}`);
      }
      if (p.nearDuplicateHints && p.nearDuplicateHints.length > 0) {
        for (const h of p.nearDuplicateHints) {
          console.log(`     similarity hint: ${h.a} ~ ${h.b} (corr=${h.correlation}, dhash=${h.dhash}, color=${h.colorDistance}) — kept separate; use images.include/exclude to filter explicitly`);
        }
      }
      if (p.sanityProductId) console.log(`   Sanity product: ${p.sanityProductId}`);
      if (p.b2bAppendedTo) console.log(`   B2B content appended: ${p.b2bAppendedTo}`);
      for (const w of p.warnings) console.log(`   ⚠ ${w}`);
      for (const e of p.errors) console.log(`   ✖ ${e}`);
      console.log(`   Staging files: ${p.stageDir}`);
    }
    console.log('\nNext steps:');
    if (summary.mode === 'dry-run') {
      console.log('  1. Review product.draft.json / b2b-entry.draft.ts / manifest.json in the staging folders.');
      console.log('  2. Configure SANITY_API_TOKEN in your local environment or .env when ready.');
      console.log('  3. Re-run with --write to upload assets, create Sanity product docs and append B2B entries.');
    } else {
      console.log('  1. Run npm run build && npx wrangler deploy --dry-run to verify.');
      console.log('  2. Review git diff, then commit/push manually.');
    }
    console.log(`  Report JSON: ${path.join(args.outDir, 'report.json')}`);
  }

  if (summary.hasErrors) {
    process.exitCode = 1;
  }
}

function main() {
  // 可选加载本地 .env（不打印任何值）；环境变量优先
  try {
    if (typeof process.loadEnvFile === 'function') {
      process.loadEnvFile(path.join(REPO_ROOT, '.env'));
    }
  } catch {
    // .env 不存在时忽略
  }

  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    console.error('Use --help to see usage.');
    process.exitCode = 1;
    return;
  }
  if (args.help) {
    console.log(HELP_TEXT);
    return;
  }
  if (!args.input) {
    console.error('Error: --input <dir> is required. Use --help to see usage.');
    process.exitCode = 1;
    return;
  }
  const secrets = [process.env.SANITY_API_TOKEN].filter(Boolean);
  run(args).catch((err) => {
    console.error(`✖ Failed: ${redactSecrets(err?.message || err, secrets)}`);
    process.exitCode = 1;
  });
}

main();
