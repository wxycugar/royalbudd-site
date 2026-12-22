// 生成 B2B 内容条目、PortableText 正文，以及安全追加到 b2bProductContent 模块

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { cleanText, normalizeSlug } from './images.mjs';

export const TBC = 'TBC — confirmed upon PPS';

export const B2B_MODULES = {
  'business-backpacks': {
    file: 'src/data/b2bProductContent/business.ts',
    exportName: 'businessProductContent',
    label: 'Business Backpacks',
  },
  'school-backpacks': {
    file: 'src/data/b2bProductContent/school.ts',
    exportName: 'schoolProductContent',
    label: 'School & Student Backpacks',
  },
  'everyday-travel-backpacks': {
    file: 'src/data/b2bProductContent/everyday.ts',
    exportName: 'everydayProductContent',
    label: 'Everyday & Travel Backpacks',
  },
};

export function stripTbc(text) {
  return cleanText(String(text ?? ''))
    .replace(/\s*[\(\[（【][^\)\]）】]*\bTBC\b[^\)\]）】]*[\)\]）】]/gi, '')
    .replace(/\bTBC\b/gi, '')
    .replace(/\s+([—–,:;])/g, ' $1')
    .replace(/\s{2,}/g, ' ')
    .replace(/^\s*[—–-]\s*/, '')
    .replace(/\s*[—–-]\s*$/, '')
    .trim();
}

function trimAtWord(text, maxLength) {
  const value = cleanText(text);
  if (value.length <= maxLength) return value;
  const cut = value.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, '')}.`;
}

function titleCase(text) {
  return cleanText(text)
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function categoryLabel(meta) {
  return meta.categoryLabel || B2B_MODULES[meta.targetCategory]?.label || titleCase(meta.targetCategory || 'OEM/ODM Bags');
}

export function buildStandardTitle(meta) {
  if (meta.standardTitle) return stripTbc(meta.standardTitle);
  const sku = cleanText(meta.sku) || 'SKU';
  const feature = stripTbc(
    cleanText(
      meta.feature ||
        meta.rawTitle ||
        meta.title ||
        `${meta.categoryLabel || B2B_MODULES[meta.targetCategory]?.label || 'OEM/ODM'} Product`
    )
  );
  const sizeText = stripTbc(cleanText(meta.sizeText || ''));
  const material = stripTbc(cleanText(meta.material || meta.fabric || ''));

  let base = feature;
  if (!base.toLowerCase().includes(sku.toLowerCase())) base = `${sku} ${base}`;
  if (sizeText && !base.toLowerCase().includes(sizeText.toLowerCase())) base += ` ${sizeText}`;
  if (material) base += ` — ${material}`;
  return stripTbc(base);
}

function buildMetaTitle(meta, title) {
  const provided = cleanText(meta.seo?.metaTitle || meta.metaTitle);
  let metaTitle = provided ? stripTbc(provided) : `${title}${title.includes('Royalbudd') ? '' : ' | Royalbudd'}`;
  if (metaTitle.length > 70) {
    const shortBase = stripTbc(
      cleanText([meta.sku, meta.feature || meta.rawTitle].filter(Boolean).join(' ')) || title
    );
    metaTitle = shortBase.includes('Royalbudd') ? shortBase : `${shortBase} | Royalbudd`;
  }
  return stripTbc(metaTitle);
}

function generateB2bDescription(meta, title) {
  const label = categoryLabel(meta).toLowerCase();
  const feature = cleanText(meta.feature || meta.rawTitle || meta.title || title);
  const material = cleanText(meta.material || meta.fabric) || 'the specified shell material';
  const sizePart = cleanText(meta.sizeText || meta.capacity || meta.dimensions);
  const liningPart = meta.lining ? ` with ${cleanText(meta.lining)} lining` : '';
  const moq = cleanText(meta.moqChina) || '200 pcs';
  return `${title} is an OEM/ODM ${label} program built around ${feature}${sizePart ? ` in ${sizePart}` : ''}. The standard build uses ${material}${liningPart}, with logo, color, lining and packaging customization supported from our Jiangmen R&D hub. Standard MOQ is ${moq} per style/color.`;
}

function buildMetaDescription(meta, title, b2bDescription) {
  const provided = cleanText(meta.seo?.metaDescription || meta.metaDescription);
  const base = provided ? stripTbc(provided) : stripTbc(b2bDescription || title);
  return trimAtWord(base, 158);
}

function defaultOriginOptions(meta) {
  const sku = cleanText(meta.sku);
  const feature = cleanText(meta.feature || meta.rawTitle || meta.title) || 'this style';
  const moqChina = cleanText(meta.moqChina) || '200 pcs';
  const moqId = cleanText(meta.moqId) || '500 pcs';
  const moqBd = cleanText(meta.moqBd) || '3,000+ pcs';
  const sampling = cleanText(meta.samplingLeadTime) || '7–15 working days';
  const production = cleanText(meta.leadTime) || '30–55 working days';
  return [
    {
      code: 'CN',
      label: 'China · Jiangmen Original R&D & Agile Sampling Hub',
      badge: 'Original R&D & Agile Sampling',
      bestFor: `Sampling and small-lot launches of ${sku} (${feature}) from Jiangmen, with ${moqChina} pilot quantities and fast logo, color or material iterations.`,
      moq: moqChina,
      sampling: `${sampling} (Jiangmen R&D)`,
      production,
      tariffNote:
        'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits original R&D, agile sampling and small-lot launches.',
    },
    {
      code: 'ID',
      label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
      badge: 'Scalable OEM/ODM Mass Production',
      bestFor: `US-bound volume programs for ${sku}, with scalable OEM/ODM mass production from ${moqId} per style and orders kept outside the additional 25% US Section 301 surcharge.`,
      moq: moqId,
      sampling: `${sampling} (Jiangmen sample)`,
      production,
      tariffNote:
        'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge; confirm HS code and duty with your broker.',
    },
    {
      code: 'BD',
      label: 'Bangladesh · Dhaka & Sylhet Bases',
      badge: 'EU / UK 0% Duty (EBA)',
      bestFor: `EU/UK volume programs for ${sku}, with 0% duty entry under EBA on ${moqBd} orders.`,
      moq: moqBd,
      sampling: `${sampling} (Jiangmen sample)`,
      production,
      tariffNote:
        'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; shipping documents are prepared per shipment.',
    },
  ];
}

function defaultCustomizationOptions(meta) {
  const sku = cleanText(meta.sku) || 'this style';
  const material = cleanText(meta.material || meta.fabric) || 'the specified shell';
  return [
    {
      title: 'Logo Application',
      description: `Logo printing, embroidery, metal badge or rubber patch on the ${sku} front panel; placement is confirmed on a virtual proof before sampling.`,
      options: ['Logo printing', 'Embroidery', 'Metal badge', 'Rubber patch'],
    },
    {
      title: 'Custom Zipper Pulls',
      description: `Branded molded pullers or woven cord pulls for ${sku}, with YKK or SBS zipper options quoted for your target market.`,
      options: ['Branded puller', 'YKK zipper', 'SBS zipper'],
    },
    {
      title: 'Custom Lining',
      description: `Choose lining color and hand-feel for ${sku}; add printed brand lining or a name-tag panel from your tech pack.`,
      options: ['Custom lining color', 'Printed lining', 'Name-tag panel'],
    },
    {
      title: 'GRS RPET Fabric Switch',
      description: `Switch the ${sku} shell or lining (${material}) to GRS-certified recycled RPET while keeping the approved pattern and trim.`,
      options: ['GRS RPET shell', 'GRS RPET lining'],
    },
    {
      title: 'Virtual Sampling Confirmation',
      description: `Tech pack review, 3D mock-up and artwork sign-off for ${sku}, followed by a physical sample from Jiangmen before bulk cutting.`,
      options: ['3D mock-up', 'Artwork proof', 'PPS approval'],
    },
  ];
}

function defaultCompliance(meta) {
  if (Array.isArray(meta.compliance) && meta.compliance.length > 0) {
    return meta.compliance.map((item) => cleanText(item)).filter(Boolean);
  }
  if (meta.targetCategory === 'school-backpacks') {
    return [
      'CPSIA (US) testing available',
      'REACH (EU) testing available',
      'EN71 testing available',
      'GRS-certified RPET option',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ];
  }
  return [
    'REACH-compliant material review at PPS',
    'GRS-certified RPET option',
    'CPSIA / EN71 testing on request',
    'BSCI, SEDEX & ISO 9001:2015 audited factories',
  ];
}

function defaultSpecs(meta) {
  const sku = cleanText(meta.sku) || 'SKU';
  const moqChina = cleanText(meta.moqChina) || '200 pcs';
  const moqId = cleanText(meta.moqId) || '500 pcs';
  const moqBd = cleanText(meta.moqBd) || '3,000+ pcs';
  const sampling = cleanText(meta.samplingLeadTime) || '7–15 working days';
  const leadTime = cleanText(meta.leadTime) || '30–55 working days';
  const material = cleanText(meta.material || meta.fabric);
  const lining = cleanText(meta.lining);
  const size = cleanText(meta.size || meta.dimensions || meta.sizeText);
  const capacity = cleanText(meta.capacity);
  const weight = cleanText(meta.weight);
  const colors = Array.isArray(meta.colors)
    ? meta.colors.map((c) => cleanText(c?.name)).filter(Boolean).join(', ')
    : cleanText(meta.colorsText);
  const compliance = defaultCompliance(meta).join('; ');

  const dimensionParts = [size, capacity ? `Capacity: ${capacity}` : '', weight ? `Weight: ${weight}` : '']
    .filter(Boolean)
    .join('; ');

  const rows = [
    { label: 'Model / SKU', value: sku },
    { label: 'Shell Fabric', value: material || TBC },
    { label: 'Lining', value: lining || TBC },
    { label: 'Zippers', value: cleanText(meta.zippers) || `${TBC} (YKK / SBS options quoted on request)` },
    { label: 'Water Resistance', value: cleanText(meta.waterResistance) || TBC },
    { label: 'Dimensions / Capacity / Weight', value: dimensionParts || TBC },
    { label: 'Colors', value: colors || TBC },
    { label: 'Compliance & Testing', value: compliance },
    {
      label: 'MOQ & Lead Time',
      value: `China: ${moqChina}, sample in ${sampling}; Indonesia: ${moqId}, production in ${leadTime} after sample approval & deposit; Bangladesh: ${moqBd}, production in ${leadTime} after sample approval & deposit`,
    },
  ];

  if (Array.isArray(meta.b2bSpecs) && meta.b2bSpecs.length > 0) {
    return meta.b2bSpecs.map((row) => ({
      label: cleanText(row.label) || 'Specification',
      value: cleanText(row.value) || TBC,
    }));
  }
  if (Array.isArray(meta.specs) && meta.specs.length > 0) {
    for (const extra of meta.specs) {
      const label = cleanText(extra?.label || extra?.name);
      if (!label || rows.some((r) => r.label.toLowerCase() === label.toLowerCase())) continue;
      rows.push({ label, value: cleanText(extra.value) || TBC });
    }
  }
  return rows;
}

function defaultCartonInfo(meta) {
  const provided = meta.cartonInfo && typeof meta.cartonInfo === 'object' ? meta.cartonInfo : {};
  const carton = {
    unitsPerCarton: cleanText(provided.unitsPerCarton) || TBC,
    cartonSize: cleanText(provided.cartonSize) || TBC,
    grossWeight: cleanText(provided.grossWeight) || TBC,
    netWeight: cleanText(provided.netWeight) || TBC,
    cartonsPer20GP: cleanText(provided.cartonsPer20GP) || TBC,
    note:
      cleanText(provided.note) ||
      'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval.',
  };
  return carton;
}

function formatFobForText(fobRange) {
  if (!fobRange || !Number.isFinite(Number(fobRange.min)) || !Number.isFinite(Number(fobRange.max))) {
    return null;
  }
  const symbol = fobRange.currency === 'USD' ? '$' : `${fobRange.currency || ''} `;
  return `${symbol}${Number(fobRange.min).toFixed(2)}–${symbol}${Number(fobRange.max).toFixed(2)} / ${fobRange.unit || 'pc'}`;
}

function defaultFaqs(meta, title) {
  const sku = cleanText(meta.sku) || 'this product';
  const moqChina = cleanText(meta.moqChina) || '200 pcs';
  const moqId = cleanText(meta.moqId) || '500 pcs';
  const moqBd = cleanText(meta.moqBd) || '3,000+ pcs';
  const sampling = cleanText(meta.samplingLeadTime) || '7–15 working days';
  const leadTime = cleanText(meta.leadTime) || '30–55 working days';
  const material = cleanText(meta.material || meta.fabric) || 'the specified shell material';
  const size = cleanText(meta.sizeText || meta.capacity || meta.dimensions);
  const fobText = formatFobForText(meta.fobRange);
  const fobSentence = fobText
    ? `Reference FOB is ${fobText}.`
    : 'Pricing is Custom Quote per BOM, confirmed against the approved BOM.';
  const isSchool = meta.targetCategory === 'school-backpacks';

  const faqs = [
    {
      question: `What is the MOQ and sample lead time for ${sku}?`,
      answer: `MOQ for ${sku} is ${moqChina} per style in Jiangmen, China, ${moqId} per style in Central Java, Indonesia, and ${moqBd} per style in Bangladesh, with samples in ${sampling} from Jiangmen after sample fee and artwork confirmation. Volume production runs in ${leadTime} after sample approval and deposit. ${fobSentence}`,
    },
    {
      question: `Which materials and specifications are available for ${sku}?`,
      answer: `The standard ${sku} build uses ${material}${size ? ` in ${size}` : ''}${meta.lining ? ` with ${cleanText(meta.lining)} lining` : ''}. Coating weight, hardware and final dimensions are confirmed with a swatch card and on the PPS sample.`,
    },
    {
      question: isSchool
        ? `Does ${sku} support CPSIA, REACH and EN71 compliance testing?`
        : `Can ${sku} be customized with our logo, color and packaging?`,
      answer: isSchool
        ? `Yes. ${sku} is developed to meet CPSIA (US), REACH (EU) and EN71 requirements; third-party testing and documentation can be arranged per order, and GRS-certified RPET is available as an option. Logo, color and packaging are confirmed on a virtual proof.`
        : `Yes. ${sku} supports logo printing, embroidery or rubber patch, custom zipper pulls, custom lining and GRS-certified RPET options. Colors, labels and packaging are confirmed on a virtual proof before sampling.`,
    },
    {
      question: `Where is ${sku} produced and what tariff advantages are available?`,
      answer: `Original R&D and sampling for ${sku} take place in Jiangmen, China. Scalable OEM/ODM mass production can run in Indonesia (${moqId} MOQ), avoiding the additional 25% US Section 301 surcharge, or in Bangladesh (${moqBd} MOQ), with 0% EU/UK duty under EBA. Production lead time is ${leadTime} after sample approval and deposit.`,
    },
  ];
  return faqs;
}

function buildQuickSpecs(meta) {
  if (meta.quickSpecs && typeof meta.quickSpecs === 'object') {
    const out = {};
    for (const key of ['moq', 'fabric', 'lining', 'capacity', 'size', 'weight', 'sampleTime', 'leadTime']) {
      const value = cleanText(meta.quickSpecs[key]);
      if (value) out[key] = value;
    }
    return out;
  }
  const quick = {};
  const moq = cleanText(meta.moq) || cleanText(meta.moqChina);
  if (moq) quick.moq = moq;
  if (meta.material || meta.fabric) quick.fabric = cleanText(meta.material || meta.fabric);
  if (meta.lining) quick.lining = cleanText(meta.lining);
  if (meta.capacity) quick.capacity = cleanText(meta.capacity);
  const size = cleanText(meta.size || meta.dimensions || meta.sizeText);
  if (size) quick.size = size;
  if (meta.weight) quick.weight = cleanText(meta.weight);
  quick.sampleTime = cleanText(meta.sampleTime || meta.samplingLeadTime) || '7–15 working days';
  quick.leadTime = cleanText(meta.leadTime) || '30–55 working days';
  return quick;
}

export function buildB2BEntry(meta) {
  const title = buildStandardTitle(meta);
  const b2bDescription = cleanText(meta.b2bDescription) || generateB2bDescription(meta, title);
  const metaDescription = buildMetaDescription(meta, title, b2bDescription);
  const metaTitle = buildMetaTitle(meta, title);
  const rawFob = meta.fobRange;
  const hasValidFob =
    rawFob &&
    typeof rawFob === 'object' &&
    Number.isFinite(Number(rawFob.min)) &&
    Number.isFinite(Number(rawFob.max)) &&
    Number(rawFob.min) > 0 &&
    Number(rawFob.max) >= Number(rawFob.min);
  const fobRange = hasValidFob
    ? {
        min: Number(rawFob.min),
        max: Number(rawFob.max),
        currency: cleanText(rawFob.currency) || 'USD',
        unit: cleanText(rawFob.unit) || 'pc',
        basis: cleanText(rawFob.basis) || 'FOB Shenzhen / Jiangmen',
        ...(cleanText(rawFob.note)
          ? { note: cleanText(rawFob.note) }
          : { note: 'Reference range; final quotation follows the approved BOM, logo method, packaging and order quantity.' }),
      }
    : null;

  const samplingLeadTime = cleanText(meta.samplingLeadTime) || '7–15 working days';
  const moqChina = cleanText(meta.moqChina) || '200 pcs';
  const moqId = cleanText(meta.moqId) || '500 pcs';
  const moqBd = cleanText(meta.moqBd) || '3,000+ pcs';
  const originOptions =
    Array.isArray(meta.originOptions) && meta.originOptions.length > 0
      ? meta.originOptions
      : defaultOriginOptions({ ...meta, samplingLeadTime, moqChina, moqId, moqBd });
  const customizationOptions =
    Array.isArray(meta.customizationOptions) && meta.customizationOptions.length > 0
      ? meta.customizationOptions
      : defaultCustomizationOptions(meta);
  const b2bSpecs = defaultSpecs(meta);
  const cartonInfo = defaultCartonInfo(meta);
  const compliance = defaultCompliance(meta);
  const faqs =
    Array.isArray(meta.faqs) && meta.faqs.length >= 3
      ? meta.faqs.map((faq) => ({
          question: cleanText(faq.question),
          answer: cleanText(faq.answer),
        }))
      : defaultFaqs({ ...meta, fobRange }, title);

  const quickSpecs = buildQuickSpecs(meta);

  const entry = {
    sku: cleanText(meta.sku),
    slug: cleanText(meta.slug),
    title,
    metaTitle,
    metaDescription,
    metaKeywords:
      cleanText(meta.seo?.keywords || meta.metaKeywords) ||
      cleanText(
        [
          meta.material || meta.fabric,
          meta.feature || meta.rawTitle,
          'OEM/ODM manufacturer',
          categoryLabel(meta),
        ]
          .filter(Boolean)
          .join(', ')
      ),
    b2bDescription,
    fobRange,
    samplingLeadTime,
    moqChina,
    moqId,
    moqBd,
    originOptions,
    customizationOptions,
    b2bSpecs,
    cartonInfo,
    compliance,
    faqs,
    quickSpecs,
  };

  // 标题与 SEO Title 严禁残留 TBC
  entry.title = stripTbc(entry.title);
  entry.metaTitle = stripTbc(entry.metaTitle);
  return entry;
}

export function block(text) {
  return {
    _type: 'block',
    _key: crypto.randomBytes(6).toString('hex'),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: crypto.randomBytes(6).toString('hex'), text: cleanText(text), marks: [] }],
  };
}

export function textToPortableText(text) {
  const paragraphs = String(text ?? '')
    .split(/\n\s*\n|\n/)
    .map((p) => cleanText(p))
    .filter(Boolean);
  return paragraphs.map(block);
}

export function buildPortableTextBody(meta) {
  if (Array.isArray(meta.body) && meta.body.length > 0) return meta.body;
  if (typeof meta.body === 'string' && meta.body.trim()) return textToPortableText(meta.body);

  const sku = cleanText(meta.sku);
  const title = cleanText(meta.title);
  const feature = cleanText(meta.feature || meta.rawTitle || title);
  const material = cleanText(meta.material || meta.fabric);
  const size = cleanText(meta.size || meta.dimensions || meta.capacity || meta.sizeText);
  const lining = cleanText(meta.lining);
  const colors = Array.isArray(meta.colors)
    ? meta.colors.map((c) => cleanText(c?.name)).filter(Boolean).join(', ')
    : '';

  const paragraphs = [];
  paragraphs.push(
    meta.b2bDescription ||
      `${title} is developed for OEM/ODM ${categoryLabel(meta).toLowerCase()} programs, with a ${feature} layout and production support from our Jiangmen R&D hub.`
  );

  const specParts = [];
  if (material) specParts.push(`shell material: ${material}`);
  if (lining) specParts.push(`lining: ${lining}`);
  if (size) specParts.push(`size/capacity: ${size}`);
  if (colors) specParts.push(`colorways: ${colors}`);
  if (specParts.length > 0) {
    paragraphs.push(`Key build details for ${sku} include ${specParts.join('; ')}. Final BOM values are confirmed with a material swatch and on the pre-production sample.`);
  }

  paragraphs.push(
    `OEM/ODM customization for ${sku} covers logo application, colorway matching, lining and packaging options, with GRS-certified RPET available on request. Sampling is handled in Jiangmen, and volume production can run in Indonesia or Bangladesh for tariff-optimized programs.`
  );

  return paragraphs.map(block);
}

export async function loadExistingB2BContent(rootDir) {
  const parts = [];
  const skus = new Set();
  const slugs = new Set();
  for (const mod of Object.values(B2B_MODULES)) {
    const filePath = path.join(rootDir, mod.file);
    try {
      const text = await fs.readFile(filePath, 'utf8');
      parts.push(text);
      for (const m of text.matchAll(/\bsku:\s*['"]([^'"]+)['"]/g)) skus.add(m[1]);
      for (const m of text.matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)) slugs.add(m[1]);
    } catch {
      // file may not exist in a fresh repo; ignore
    }
  }
  return { text: parts.join('\n'), skus, slugs };
}

export function checkEntryAgainstExisting(entry, existing) {
  const errors = [];
  const warnings = [];
  if (existing.skus.has(entry.sku)) errors.push(`SKU ${entry.sku} already exists in b2bProductContent.`);
  if (existing.slugs.has(entry.slug)) errors.push(`Slug ${entry.slug} already exists in b2bProductContent.`);
  const checkDuplicateText = (label, value) => {
    const text = cleanText(value);
    if (text.length < 24) return;
    if (existing.text.includes(text.replace(/'/g, "\\'"))) {
      warnings.push(`Potential duplicate ${label} text detected against existing B2B content.`);
    }
  };
  checkDuplicateText('b2bDescription', entry.b2bDescription);
  for (const faq of entry.faqs || []) {
    checkDuplicateText('FAQ answer', faq.answer);
    if (existing.text.includes(cleanText(faq.question))) {
      warnings.push(`Duplicate FAQ question detected: ${faq.question}`);
    }
  }
  return { errors, warnings };
}

export function renderEntryBlock(entry) {
  const json = JSON.stringify(entry, null, 2)
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n');
  return [
    '  // ─────────────────────────────────────────────────────────────────────────────',
    `  // ${entry.sku} — ${entry.title}`,
    '  // ─────────────────────────────────────────────────────────────────────────────',
    json + ',',
  ].join('\n');
}

export function appendEntryToSource(source, entry) {
  const closeIdx = source.lastIndexOf('\n];');
  if (closeIdx < 0) throw new Error('Could not locate array terminator "];" in target B2B module.');
  let before = source.slice(0, closeIdx);
  const after = source.slice(closeIdx);
  if (!/,\s*$/.test(before)) before += ',';
  return `${before}\n\n${renderEntryBlock(entry)}${after}`;
}

export async function appendEntryToModule(rootDir, targetCategory, entry) {
  const mod = B2B_MODULES[targetCategory];
  if (!mod) throw new Error(`No B2B content module is configured for category "${targetCategory}".`);
  const filePath = path.join(rootDir, mod.file);
  const source = await fs.readFile(filePath, 'utf8');
  const updated = appendEntryToSource(source, entry);
  await fs.writeFile(filePath, updated, 'utf8');
  return filePath;
}
