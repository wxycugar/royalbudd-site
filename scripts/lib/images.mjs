// 图片扫描、去重（SHA-256 + dHash）、WebP 压缩与重命名
// 输出命名规范：[sku]-[seo-keyword]-[index].webp

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

export const IMAGE_EXTENSIONS = new Set([
  '.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff', '.gif', '.bmp', '.heic', '.heif',
]);

export const ROLE_MAX_EDGE = {
  main: 1600,
  gallery: 1600,
  detail: 1600,
  color: 800,
};

export function normalizeSlug(input) {
  return String(input ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function cleanText(value) {
  if (typeof value !== 'string') return value == null ? '' : String(value);
  return value.replace(/\s+/g, ' ').trim();
}

export function isImageFile(filePath) {
  return IMAGE_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

async function listImmediateFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries.filter((entry) => entry.isFile()).map((entry) => path.join(dir, entry.name));
}

/**
 * 递归查找产品目录：
 * - 目录内有 product.json 或直接包含图片时，视为一个产品目录并停止向下递归
 * - 否则继续遍历子目录（支持批次分组目录）
 */
export async function discoverProductDirs(rootDir) {
  const root = path.resolve(rootDir);
  const stat = await fs.stat(root).catch(() => null);
  if (!stat || !stat.isDirectory()) {
    throw new Error(`Input directory not found or not a directory: ${rootDir}`);
  }

  const found = [];
  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const files = entries.filter((e) => e.isFile()).map((e) => path.join(dir, e.name));
    const hasProductJson = files.some((f) => path.basename(f) === 'product.json');
    const hasImages = files.some(isImageFile);
    if (hasProductJson || hasImages) {
      found.push(dir);
      return;
    }
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
        await walk(path.join(dir, entry.name));
      }
    }
  }
  await walk(root);
  return found.sort();
}

export async function scanImageFiles(productDir) {
  const files = (await listImmediateFiles(productDir)).filter(isImageFile);
  // 兼容一层子目录中的图片（如 images/ 子文件夹）
  const subdirs = (await fs.readdir(productDir, { withFileTypes: true })).filter(
    (e) => e.isDirectory() && !e.name.startsWith('.')
  );
  for (const sub of subdirs) {
    const subFiles = (await listImmediateFiles(path.join(productDir, sub.name))).filter(isImageFile);
    files.push(...subFiles);
  }
  return files.sort((a, b) => a.localeCompare(b));
}

function guessRoleFromFilename(fileName) {
  const base = path.basename(fileName, path.extname(fileName)).toLowerCase();
  if (/(^|[-_\s])(main|front|cover|hero)([-_\s]|$)|主图/.test(base)) {
    return { role: 'main' };
  }
  if (/detail|详情/.test(base)) return { role: 'detail' };
  if (/color|colour|颜色/.test(base)) {
    const cleaned = base
      .replace(/color|colour|颜色/g, '')
      .replace(/[-_\s]+/g, ' ')
      .trim();
    return { role: 'color', colorName: cleaned ? toTitleCase(cleaned) : undefined };
  }
  if (/gallery|图库|look/.test(base)) return { role: 'gallery' };
  return { role: 'auto' };
}

function toTitleCase(text) {
  return String(text)
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/**
 * 读取图片基础信息 + 计算 SHA-256 + dHash（64-bit 差分哈希）+ 平均 RGB
 */
export async function inspectImage(filePath) {
  const buffer = await fs.readFile(filePath);
  const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
  const metadata = await sharp(buffer, { failOn: 'none' }).metadata();

  const { data, info } = await sharp(buffer, { failOn: 'none' })
    .rotate()
    .resize(9, 8, { fit: 'fill' })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const channels = info.channels || 3;
  const gray = [];
  let sumR = 0, sumG = 0, sumB = 0;
  for (let i = 0; i < 64; i++) {
    const r = data[i * channels];
    const g = data[i * channels + 1] ?? r;
    const b = data[i * channels + 2] ?? r;
    gray.push(0.299 * r + 0.587 * g + 0.114 * b);
    sumR += r; sumG += g; sumB += b;
  }
  let dhash = '';
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      dhash += gray[y * 9 + x] > gray[y * 9 + x + 1] ? '1' : '0';
    }
  }

  // 32x32 归一化灰度缩略图（z-score），用于相似度提示和保守的近重复判断
  const { data: tdata, info: tinfo } = await sharp(buffer, { failOn: 'none' })
    .rotate()
    .resize(32, 32, { fit: 'fill' })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true });
  const tch = tinfo.channels || 3;
  const tGray = [];
  for (let i = 0; i < 1024; i++) {
    const r = tdata[i * tch];
    const g = tdata[i * tch + 1] ?? r;
    const b = tdata[i * tch + 2] ?? r;
    tGray.push(0.299 * r + 0.587 * g + 0.114 * b);
  }
  const tMean = tGray.reduce((a, b) => a + b, 0) / 1024;
  const tStd = Math.sqrt(tGray.reduce((a, b) => a + (b - tMean) ** 2, 0) / 1024) || 1;
  const thumbVec = tGray.map((v) => (v - tMean) / tStd);

  return {
    sourcePath: filePath,
    sourceName: path.basename(filePath),
    width: metadata.width || 0,
    height: metadata.height || 0,
    bytes: buffer.length,
    format: metadata.format || path.extname(filePath).slice(1).toLowerCase(),
    sha256,
    dhash,
    avgColor: [sumR / 64, sumG / 64, sumB / 64],
    thumbVec,
  };
}

export function thumbnailCorrelation(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0;
  for (let i = 0; i < a.length; i++) dot += a[i] * b[i];
  return dot / a.length;
}

export function hammingDistance(a, b) {
  if (!a || !b || a.length !== b.length) return Number.MAX_SAFE_INTEGER;
  let dist = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) dist++;
  return dist;
}

export function colorDistance(a, b) {
  if (!a || !b) return Number.MAX_SAFE_INTEGER;
  return Math.sqrt(
    Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2)
  );
}

function toRefList(input) {
  if (input === null || input === undefined) return [];
  return (Array.isArray(input) ? input : [input])
    .map((value) => String(value ?? '').trim())
    .filter(Boolean);
}

export function matchesImageRef(filePath, ref) {
  const base = path.basename(filePath).toLowerCase();
  const baseNoExt = base.replace(/\.[^.]+$/, '');
  const r = path.basename(String(ref ?? '').trim().toLowerCase());
  const rNoExt = r.replace(/\.[^.]+$/, '');
  if (!r) return false;
  if (base === r || baseNoExt === r || baseNoExt === rNoExt) return true;
  if (/^\d+$/.test(r)) {
    // 序号引用（如 "02" / "2"）匹配 "02-xxx.jpg"，但不会匹配 "20-xxx.jpg"
    const pattern = new RegExp(`^0*${Number(r)}(?:[-_.\\s]|$)`);
    return pattern.test(baseNoExt);
  }
  return baseNoExt === rNoExt || baseNoExt.startsWith(`${rNoExt}-`) || baseNoExt.startsWith(`${rNoExt}_`);
}

/**
 * 收集产品目录图片并按角色分配
 * 支持 product.json 的 images 映射（如 product.json 的 images 映射）；
 * 支持显式包含/排除：images.include / images.exclude（或顶层 imageInclude / imageExclude），
 * 引用可以是完整文件名、去扩展名名称或数字序号（如 "02"）。
 * 缺省按文件名/顺序推断角色。
 */
export async function collectProductImages(productDir, meta = {}) {
  let files = await scanImageFiles(productDir);
  if (files.length === 0) return { records: [], warnings: [] };

  const imagesSpec = meta.images;
  const filterSpec =
    imagesSpec && typeof imagesSpec === 'object' && !Array.isArray(imagesSpec) ? imagesSpec : {};
  const excludeRefs = [...toRefList(filterSpec.exclude), ...toRefList(meta.imageExclude)];
  const includeRefs = [...toRefList(filterSpec.include), ...toRefList(meta.imageInclude)];

  if (excludeRefs.length > 0) {
    files = files.filter((file) => !excludeRefs.some((ref) => matchesImageRef(file, ref)));
  }
  if (includeRefs.length > 0) {
    files = files.filter((file) => includeRefs.some((ref) => matchesImageRef(file, ref)));
  }
  if (files.length === 0) return { records: [], warnings: [] };

  const warnings = [];
  const findFile = (ref) => {
    if (!ref) return null;
    const refText = String(ref).trim();
    const target = path.resolve(productDir, refText);
    if (files.includes(target)) return target;
    const base = path.basename(refText).toLowerCase();
    const exact = files.find((f) => path.basename(f).toLowerCase() === base);
    if (exact) return exact;
    const loose = files.filter((f) => matchesImageRef(f, refText));
    return loose.length > 0 ? loose[0] : null;
  };

  const assignments = new Map(); // filePath -> { role, colorName? }
  const assign = (file, role, colorName) => {
    const prev = assignments.get(file);
    if (prev) {
      if (role === 'main') prev.role = 'main';
      if (colorName) prev.colorName = colorName;
      if (!prev.colorName && colorName) prev.colorName = colorName;
    } else {
      assignments.set(file, { role, colorName });
    }
  };

  const imagesSpecLocal = meta.images;
  if (imagesSpecLocal) {
    if (typeof imagesSpecLocal === 'string') {
      const f = findFile(imagesSpecLocal);
      if (f) assign(f, 'main');
    } else if (Array.isArray(imagesSpecLocal)) {
      for (const item of imagesSpecLocal) {
        if (typeof item === 'string') {
          const f = findFile(item);
          if (f) assign(f, 'gallery');
        } else if (item && typeof item === 'object') {
          const f = findFile(item.file || item.path || item.src);
          if (f) assign(f, item.role || 'gallery', item.color || item.colorName);
        }
      }
    } else {
      const mainRef = imagesSpecLocal.main || imagesSpecLocal.mainImage;
      if (mainRef) {
        const f = findFile(typeof mainRef === 'string' ? mainRef : mainRef.file);
        if (f) assign(f, 'main');
      }
      for (const [key, val] of Object.entries(imagesSpecLocal)) {
        if (key === 'main' || key === 'mainImage' || key === 'include' || key === 'exclude') continue;
        if (key === 'gallery' || key === 'detail' || key === 'detailImages' || key === 'colors') {
          if (key === 'colors' && val && !Array.isArray(val) && typeof val === 'object') {
            for (const [colorName, fileRef] of Object.entries(val)) {
              const refValue =
                typeof fileRef === 'string'
                  ? fileRef
                  : fileRef?.file || fileRef?.path || fileRef?.src || '';
              const f = findFile(refValue);
              if (f) {
                assign(f, 'color', colorName);
              } else {
                warnings.push(
                  `images.colors["${colorName}"] references "${refValue || '(empty)'}" but no matching included image was found.`
                );
              }
            }
          } else {
            const role = key === 'gallery' ? 'gallery' : key === 'colors' ? 'color' : 'detail';
            const list = Array.isArray(val) ? val : [val];
            for (const entry of list) {
              const fileRef =
                typeof entry === 'string'
                  ? entry
                  : entry?.file || entry?.path || entry?.src || '';
              const f = findFile(fileRef);
              if (!f) {
                if (key === 'colors') {
                  warnings.push(
                    `images.colors entry references "${fileRef || '(empty)'}" but no matching included image was found.`
                  );
                }
                continue;
              }
              const colorName =
                entry && typeof entry === 'object' ? entry.color || entry.name || entry.colorName : undefined;
              assign(f, role, colorName);
            }
          }
        }
      }
    }
  }

  // 未显式指定的图片按文件名推断
  for (const file of files) {
    if (assignments.has(file)) continue;
    const guessed = guessRoleFromFilename(file);
    assign(file, guessed.role, guessed.colorName);
  }

  // 若没有任何 main，则将第一张 auto 或第一张图片提升为 main
  let entries = [...assignments.entries()].map(([file, a]) => ({ file, ...a }));
  if (!entries.some((e) => e.role === 'main')) {
    const auto = entries.find((e) => e.role === 'auto');
    const target = auto || entries[0];
    if (target) target.role = 'main';
  }
  for (const e of entries) {
    if (e.role === 'auto') e.role = 'gallery';
  }

  // 文件名重复不同路径去重处理：相同 basename 保留先出现者并记录警告
  const seenNames = new Set();
  entries = entries.filter((e) => {
    const name = path.basename(e.file).toLowerCase();
    if (seenNames.has(name)) {
      warnings.push(`Duplicate filename skipped: ${e.file}`);
      return false;
    }
    seenNames.add(name);
    return true;
  });

  const records = [];
  for (const e of entries) {
    try {
      const info = await inspectImage(e.file);
      records.push({ ...info, role: e.role, colorName: e.colorName });
    } catch (err) {
      warnings.push(`Unreadable image skipped: ${path.basename(e.file)} (${err.message})`);
    }
  }
  return { records, warnings };
}

function qualityScore(record) {
  const area = (record.width || 0) * (record.height || 0);
  return area * 1e9 + (record.bytes || 0);
}

/**
 * 去重：SHA-256 精确去重 + dHash 近似去重
 * 近似去重同时要求平均色接近且颜色名称相同，避免把同款不同颜色图误判为重复。
 */
export function dedupeImages(records, options = {}) {
  const dhashThreshold = options.dhashThreshold ?? 5;
  const colorThreshold = options.colorThreshold ?? 20;
  const duplicates = [];

  // 1) 精确去重（sha256）
  const exactGroups = new Map();
  for (const r of records) {
    if (!exactGroups.has(r.sha256)) exactGroups.set(r.sha256, []);
    exactGroups.get(r.sha256).push(r);
  }
  const afterExact = [];
  for (const group of exactGroups.values()) {
    const sorted = [...group].sort((a, b) => qualityScore(b) - qualityScore(a));
    const kept = sorted[0];
    const allRoles = new Set(group.map((g) => g.role));
    if (allRoles.has('main')) kept.role = 'main';
    if (!kept.colorName) {
      const withColor = group.find((g) => g.colorName);
      if (withColor) kept.colorName = withColor.colorName;
    }
    for (const dup of sorted.slice(1)) {
      duplicates.push({
        kept: kept.sourceName,
        dropped: dup.sourceName,
        reason: 'sha256',
        role: dup.role,
      });
    }
    afterExact.push(kept);
  }

  // 2) 近似去重（保守策略）：仅当 dHash 极近、平均色极近且归一化缩略图相关性极高时才自动合并；
  //    这样避免把同款不同视角/不同裁切的图片误合并。其余相近图片只作为相似度提示输出，由
  //    product.json 的 images.include / images.exclude 显式控制。
  const sorted = [...afterExact].sort((a, b) => qualityScore(b) - qualityScore(a));
  const keptList = [];
  for (const record of sorted) {
    const matchIndex = keptList.findIndex((kept) => {
      if ((kept.colorName || '') !== (record.colorName || '')) return false;
      if (colorDistance(kept.avgColor, record.avgColor) > Math.min(colorThreshold, 15)) return false;
      if (hammingDistance(kept.dhash, record.dhash) > Math.min(dhashThreshold, 6)) return false;
      return thumbnailCorrelation(kept.thumbVec, record.thumbVec) >= 0.985;
    });
    if (matchIndex >= 0) {
      const kept = keptList[matchIndex];
      const dist = hammingDistance(kept.dhash, record.dhash);
      const corr = thumbnailCorrelation(kept.thumbVec, record.thumbVec);
      if (record.role === 'main') kept.role = 'main';
      duplicates.push({
        kept: kept.sourceName,
        dropped: record.sourceName,
        reason: `near-duplicate(corr=${corr.toFixed(3)},dhash=${dist})`,
        role: record.role,
      });
    } else {
      keptList.push(record);
    }
  }

  // 3) 角色整理：只保留一个 main；其余按原角色
  let hasMain = false;
  for (const r of keptList) {
    if (r.role === 'main') {
      if (hasMain) r.role = 'gallery';
      else hasMain = true;
    }
  }
  if (!hasMain && keptList.length > 0) {
    keptList[0].role = 'main';
  }

  const roleOrder = { main: 0, gallery: 1, detail: 2, color: 3 };
  keptList.sort((a, b) => {
    const ra = roleOrder[a.role] ?? 9;
    const rb = roleOrder[b.role] ?? 9;
    if (ra !== rb) return ra - rb;
    return (a.colorName || '').localeCompare(b.colorName || '') || a.sourceName.localeCompare(b.sourceName);
  });

  // 相似度提示：仅在结果中提示，不自动删除，避免误合并不同视角
  const nearDuplicateHints = [];
  for (let i = 0; i < keptList.length; i++) {
    for (let j = i + 1; j < keptList.length; j++) {
      const a = keptList[i];
      const b = keptList[j];
      const corr = thumbnailCorrelation(a.thumbVec, b.thumbVec);
      const dhash = hammingDistance(a.dhash, b.dhash);
      const colorDist = colorDistance(a.avgColor, b.avgColor);
      if (corr >= 0.85 || (dhash <= 8 && colorDist <= 25)) {
        nearDuplicateHints.push({
          a: a.sourceName,
          b: b.sourceName,
          correlation: Number(corr.toFixed(3)),
          dhash,
          colorDistance: Number(colorDist.toFixed(1)),
        });
      }
    }
  }

  return { kept: keptList, duplicates, nearDuplicateHints };
}

/**
 * 转换并输出 WebP 到暂存目录，返回 manifest 图片列表
 */
export async function processImages(records, options) {
  const { outDir, sku, seoKeyword } = options;
  const skuSlug = normalizeSlug(sku) || 'sku';
  const keyword = normalizeSlug(seoKeyword) || 'product';
  await fs.mkdir(outDir, { recursive: true });

  const ordered = [...records].sort((a, b) => {
    const order = { main: 0, gallery: 1, detail: 2, color: 3 };
    const d = (order[a.role] ?? 9) - (order[b.role] ?? 9);
    return d || a.sourceName.localeCompare(b.sourceName);
  });

  const staged = [];
  let index = 1;
  for (const record of ordered) {
    const maxEdge = ROLE_MAX_EDGE[record.role] || 1600;
    const quality = record.role === 'color' ? 78 : 82;
    const outputFilename = `${skuSlug}-${keyword}-${String(index).padStart(2, '0')}.webp`;
    const outputPath = path.join(outDir, outputFilename);

    await sharp(record.sourcePath, { failOn: 'none' })
      .rotate()
      .resize({ width: maxEdge, height: maxEdge, fit: 'inside', withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toFile(outputPath);

    const outMeta = await sharp(outputPath).metadata();
    const outStat = await fs.stat(outputPath);

    staged.push({
      index,
      role: record.role,
      colorName: record.colorName || null,
      outputFilename,
      outputPath,
      width: outMeta.width || 0,
      height: outMeta.height || 0,
      bytes: outStat.size,
      sourceName: record.sourceName,
      sourceSha256: record.sha256,
    });
    index += 1;
  }
  return staged;
}
