// Sanity 只读预检、图片资产上传与 product 文档写入
// 安全约定：Token 仅从环境变量 SANITY_API_TOKEN 读取，任何日志/报错都经过脱敏

import crypto from 'node:crypto';
import { createClient } from '@sanity/client';

export const SANITY_PROJECT_ID = process.env.SANITY_PROJECT_ID || '518irhg4';
export const SANITY_DATASET = process.env.SANITY_DATASET || 'production';
export const SANITY_API_VERSION = '2024-04-10';

export function getSanityTokenStatus() {
  return {
    configured: Boolean(process.env.SANITY_API_TOKEN && process.env.SANITY_API_TOKEN.trim()),
    envName: 'SANITY_API_TOKEN',
  };
}

function getWriteToken() {
  const token = process.env.SANITY_API_TOKEN;
  if (!token || !token.trim()) {
    throw new Error('SANITY_API_TOKEN is not configured. Set it in your local environment or .env before using --write.');
  }
  return token.trim();
}

/**
 * 目标规范类目 → Sanity 原始 category.value / subCategory / B2B 模块文件
 */
export const CATEGORY_ROUTING = {
  'business-backpacks': {
    rawValue: 'backpacks',
    defaultSubCategory: 'business backpack',
    allowedSubCategory: ['business backpack', 'anti theft backpack'],
    b2bFile: 'src/data/b2bProductContent/business.ts',
    exportName: 'businessProductContent',
    label: 'Business Backpacks',
  },
  'school-backpacks': {
    rawValue: 'backpacks',
    defaultSubCategory: 'school backpack',
    allowedSubCategory: ['school backpack'],
    b2bFile: 'src/data/b2bProductContent/school.ts',
    exportName: 'schoolProductContent',
    label: 'School & Student Backpacks',
  },
  'everyday-travel-backpacks': {
    rawValue: 'backpacks',
    defaultSubCategory: 'casual backpack',
    allowedSubCategory: ['casual backpack'],
    b2bFile: 'src/data/b2bProductContent/everyday.ts',
    exportName: 'everydayProductContent',
    label: 'Everyday & Travel Backpacks',
  },
  'laptop-briefcases': {
    rawValue: 'Laptopbriefcase',
    defaultSubCategory: null,
    allowedSubCategory: null,
    b2bFile: null,
    exportName: null,
    label: 'Laptop Briefcases',
  },
  'messenger-bags': {
    rawValue: 'messengerbag',
    defaultSubCategory: null,
    allowedSubCategory: null,
    b2bFile: null,
    exportName: null,
    label: 'Messenger Bags',
  },
  'sports-and-outdoor-bags': {
    rawValue: 'sports-and-outdoor-bags',
    defaultSubCategory: null,
    allowedSubCategory: ['dry bag', 'running belt fanny pack', 'sports ball bag', 'sports waist pack', 'yoga gym bag'],
    b2bFile: null,
    exportName: null,
    label: 'Sports & Outdoor Bags',
  },
  toolkit: {
    rawValue: 'toolkit',
    defaultSubCategory: null,
    allowedSubCategory: null,
    b2bFile: null,
    exportName: null,
    label: 'Tool Bags & Kits',
  },
};

export function redactSecrets(input, secrets = []) {
  let text = typeof input === 'string' ? input : String(input?.message || input);
  for (const secret of secrets) {
    if (secret && secret.length > 4) {
      text = text.split(secret).join('[REDACTED_TOKEN]');
    }
  }
  text = text.replace(/(Bearer\s+)[A-Za-z0-9._~+/-]+/gi, '$1[REDACTED_TOKEN]');
  text = text.replace(/(token["'\s:=]+)[A-Za-z0-9._~+/-]{8,}/gi, '$1[REDACTED_TOKEN]');
  text = text.replace(/\bsk[A-Za-z0-9]{20,}\b/g, '[REDACTED_TOKEN]');
  return text;
}

export function createReadClient() {
  return createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    useCdn: false,
  });
}

function createWriteClient() {
  const token = getWriteToken();
  return createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    useCdn: false,
    token,
  });
}

export async function fetchCategoryDocs(client) {
  const query = `*[_type == "category"] | order(_createdAt asc){ _id, title, value }`;
  return client.fetch(query);
}

export function resolveCategoryDoc(categories, rawValue) {
  return categories.find((c) => c.value === rawValue) || null;
}

export async function findExistingProducts(client, { sku, slug }) {
  const query = `*[_type == "product" && (sku == $sku || slug.current == $slug)]{ _id, sku, "slug": slug.current }`;
  return client.fetch(query, { sku, slug });
}

function randomKey() {
  return crypto.randomBytes(6).toString('hex');
}

function imageRef(stagedImage) {
  return {
    _type: 'image',
    _key: randomKey(),
    asset: { _type: 'reference', _ref: stagedImage.assetId },
  };
}

export async function uploadStagedImage(client, stagedImage) {
  const fs = await import('node:fs/promises');
  const buffer = await fs.readFile(stagedImage.outputPath);
  const asset = await client.assets.upload('image', buffer, {
    filename: stagedImage.outputFilename,
    contentType: 'image/webp',
  });
  stagedImage.assetId = asset._id;
  stagedImage.assetUrl = asset.url;
  return asset;
}

function colorKeyText(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function explicitImageRef(rawImage) {
  if (!rawImage) return '';
  if (typeof rawImage === 'string') return rawImage.trim();
  if (typeof rawImage === 'object') {
    return String(
      rawImage.file ||
        rawImage.path ||
        rawImage.src ||
        rawImage.ref ||
        rawImage.assetId ||
        rawImage.asset?._ref ||
        ''
    ).trim();
  }
  return String(rawImage).trim();
}

function stagedImageLabel(image) {
  return image?.sourceName || image?.outputFilename || (image?.index != null ? `#${image.index}` : 'image');
}

function findStagedImageByRef(staged, rawRef) {
  const ref = explicitImageRef(rawRef);
  if (!ref) return null;
  const base = ref.split(/[\\/]/).pop().toLowerCase();
  const stem = base.replace(/\.[^.]+$/, '');

  const exact = staged.find((s) => {
    const source = String(s.sourceName || '').toLowerCase();
    const output = String(s.outputFilename || '').toLowerCase();
    return source === base || output === base;
  });
  if (exact) return exact;

  const stemMatch = staged.find((s) => {
    const source = String(s.sourceName || '').toLowerCase().replace(/\.[^.]+$/, '');
    const output = String(s.outputFilename || '').toLowerCase().replace(/\.[^.]+$/, '');
    return source === stem || output === stem;
  });
  if (stemMatch) return stemMatch;

  if (stem.length > 2) {
    const prefixMatch = staged.find((s) => {
      const source = String(s.sourceName || '').toLowerCase().replace(/\.[^.]+$/, '');
      const output = String(s.outputFilename || '').toLowerCase().replace(/\.[^.]+$/, '');
      return (
        source.startsWith(`${stem}-`) ||
        source.startsWith(`${stem}_`) ||
        output.startsWith(`${stem}-`) ||
        output.startsWith(`${stem}_`)
      );
    });
    if (prefixMatch) return prefixMatch;
  }

  if (/^\d+$/.test(stem)) {
    const n = Number(stem);
    const bySourcePrefix = staged.find((s) => {
      const sourceStem = String(s.sourceName || '').toLowerCase().replace(/\.[^.]+$/, '');
      return new RegExp(`^0*${n}(?:[-_.\\s]|$)`).test(sourceStem);
    });
    if (bySourcePrefix) return bySourcePrefix;
    const byIndex = staged.find((s) => String(s.index) === String(n) || Number(s.index) === n);
    if (byIndex) return byIndex;
  }

  return staged.find((s) => s.assetId && (s.assetId === ref || s.assetId === base || s.assetId.includes(ref))) || null;
}

/**
 * 将 colors[] 绑定到已暂存/已上传的图片：
 * 1) colors[].image 显式引用（文件名、去扩展名、数字前缀、输出文件名或 assetId）
 * 2) images.colors 映射 / colorName 匹配
 * 3) 自动兜底：单色绑定主图；多色且图片数=颜色数时按输出顺序一一对应
 */
export function resolveColorImageBindings({ colors = [], staged = [] } = {}) {
  const warnings = [];
  const errors = [];
  const ordered = [...staged].sort((a, b) => {
    const ai = Number.isFinite(Number(a.index)) ? Number(a.index) : 0;
    const bi = Number.isFinite(Number(b.index)) ? Number(b.index) : 0;
    return ai - bi;
  });
  const colorList = Array.isArray(colors) ? colors : [];
  const bindings = colorList.map((color, index) => ({
    index,
    key: color?._key || null,
    name: String(color?.name ?? '').trim(),
    hex: String(color?.hex ?? '').trim(),
    refInput: explicitImageRef(color?.image) || null,
    stagedImage: null,
    mode: 'none',
  }));
  const used = new Set();
  const hasExplicitRefs = bindings.some((b) => Boolean(b.refInput));
  const hasColorNameHints = ordered.some((s) => Boolean(s.colorName));

  // 1) 显式 colors[].image
  for (const binding of bindings) {
    if (!binding.refInput) continue;
    const matched = findStagedImageByRef(ordered, binding.refInput);
    if (!matched) {
      errors.push(
        `Color "${binding.name || `#${binding.index + 1}`}" references image "${binding.refInput}", which was not found among the kept images.`
      );
      continue;
    }
    if (used.has(matched)) {
      errors.push(
        `Color "${binding.name || `#${binding.index + 1}`}" references image "${stagedImageLabel(matched)}", which is already bound to another color.`
      );
      continue;
    }
    binding.stagedImage = matched;
    binding.mode = 'explicit';
    used.add(matched);
  }

  // 2) images.colors 映射 / colorName 匹配（可绑定 main/gallery/detail/color 任意角色）
  for (const binding of bindings) {
    if (binding.stagedImage) continue;
    const key = colorKeyText(binding.name);
    if (!key) continue;
    const matches = ordered.filter((s) => colorKeyText(s.colorName) === key);
    if (matches.length === 0) continue;
    const preferred = matches.find((s) => s.role === 'main') || matches[0];
    if (used.has(preferred)) continue;
    binding.stagedImage = preferred;
    binding.mode = 'color-map';
    used.add(preferred);
  }

  // 3) 自动兜底
  const unbound = bindings.filter((b) => !b.stagedImage);
  if (unbound.length > 0 && !hasExplicitRefs && !hasColorNameHints) {
    if (bindings.length === 1 && ordered.length > 0) {
      const main = ordered.find((s) => s.role === 'main') || ordered[0];
      bindings[0].stagedImage = main;
      bindings[0].mode = 'single-color-main';
      used.add(main);
    } else if (bindings.length > 1 && ordered.length === bindings.length) {
      bindings.forEach((binding, i) => {
        binding.stagedImage = ordered[i];
        binding.mode = 'auto-order';
        used.add(ordered[i]);
      });
      warnings.push(
        `Colors (${bindings.length}) were auto-bound to images in output order; set colors[].image or images.colors in product.json to lock an explicit mapping.`
      );
    } else if (ordered.length > 0) {
      warnings.push(
        `Color image binding incomplete (${bindings.length} colors, ${ordered.length} kept images); set colors[].image or images.colors in product.json to bind the remaining colors.`
      );
    }
  } else {
    for (const b of unbound) {
      warnings.push(
        `Color "${b.name || `#${b.index + 1}`}" has no bound image; set colors[].image or images.colors in product.json.`
      );
    }
  }

  // 提示 images.colors 中未出现在 colors 列表里的颜色名
  const knownNames = new Set(bindings.map((b) => colorKeyText(b.name)).filter(Boolean));
  for (const image of ordered) {
    if (!image.colorName || used.has(image)) continue;
    if (!knownNames.has(colorKeyText(image.colorName))) {
      warnings.push(
        `Image "${stagedImageLabel(image)}" is mapped to color "${image.colorName}", which is not listed in product.json colors.`
      );
    }
  }

  return { bindings, warnings, errors };
}

export function buildProductDocument({ meta, staged, categoryDoc, colorBindings = null }) {
  const main = staged.find((s) => s.role === 'main') || staged[0];
  if (!main || !main.assetId) {
    throw new Error('Cannot build product document without a mainImage asset.');
  }
  const gallery = staged.filter((s) => s !== main && s.role === 'gallery').map(imageRef);
  const detailImages = staged.filter((s) => s.role === 'detail').map(imageRef);

  const bindingResult =
    colorBindings ||
    resolveColorImageBindings({ colors: Array.isArray(meta.colors) ? meta.colors : [], staged });
  const colors = [];
  const usedImages = new Set();
  for (const binding of bindingResult.bindings || []) {
    const name = String(binding.name || '').trim();
    const hex = String(binding.hex || '').trim();
    if (!name && !hex) continue;
    const entry = {
      _key: binding.key || randomKey(),
      name: name || binding.stagedImage?.colorName || 'Color',
      hex: hex || '#000000',
    };
    if (binding.stagedImage) {
      usedImages.add(binding.stagedImage);
      entry.image = imageRef(binding.stagedImage);
    }
    colors.push(entry);
  }
  // 兼容旧流程：未出现在 colors 列表中的纯 color 角色图片仍追加为带图色点
  for (const stagedColor of staged.filter((s) => s.role === 'color')) {
    if (usedImages.has(stagedColor)) continue;
    colors.push({
      _key: randomKey(),
      name: stagedColor.colorName || 'Color',
      hex: '#000000',
      image: imageRef(stagedColor),
    });
  }

  const doc = {
    _type: 'product',
    title: meta.title,
    sku: meta.sku,
    slug: { _type: 'slug', current: meta.slug },
    category: { _type: 'reference', _ref: categoryDoc._id },
    mainImage: imageRef(main),
    gallery,
    detailImages,
    colors,
    price: meta.price ?? '',
    moq: meta.moq || '200 Pcs',
    sampleTime: meta.sampleTime || '7–15 working days',
    leadTime: meta.leadTime || '30–55 working days',
    tag2: meta.tag2 || 'SUPPORT ODM/OEM',
    tag3: meta.tag3 || 'BLANK LABEL',
  };

  if (meta.subCategory) doc.subCategory = meta.subCategory;
  if (meta.fabric) doc.fabric = meta.fabric;
  if (meta.lining) doc.lining = meta.lining;
  if (meta.capacity) doc.capacity = meta.capacity;
  if (meta.size) doc.size = meta.size;
  if (meta.weight) doc.weight = meta.weight;

  if (meta.bodyPortableText && meta.bodyPortableText.length > 0) {
    doc.body = meta.bodyPortableText;
  }

  if (meta.seo) {
    doc.seo = {
      _type: 'seo',
      metaTitle: meta.seo.metaTitle || '',
      metaDescription: meta.seo.metaDescription || '',
      keywords: meta.seo.keywords || '',
    };
  }

  return doc;
}

export async function createOrUpdateProduct(doc, { existingId = null, update = false } = {}) {
  const client = createWriteClient();
  if (existingId) {
    if (!update) {
      throw new Error(`Product already exists in Sanity (_id=${existingId}). Pass --update to overwrite.`);
    }
    const result = await client.patch(existingId).set(doc).commit();
    return { _id: result._id, action: 'updated' };
  }
  const result = await client.create(doc);
  return { _id: result._id, action: 'created' };
}

export async function uploadImagesForProduct(staged, onProgress) {
  const client = createWriteClient();
  const uploaded = [];
  for (const image of staged) {
    const asset = await uploadStagedImage(client, image);
    uploaded.push({ filename: image.outputFilename, assetId: asset._id, url: asset.url });
    if (onProgress) onProgress(image);
  }
  return uploaded;
}

export function getWriteClientForScripts() {
  return createWriteClient();
}
