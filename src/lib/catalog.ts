// 产品/文章数据规范化层
// 数据源仍是 Sanity（构建期拉取），但所有 URL slug、脏字段、重复项在进入页面之前统一清洗

import { sanityClient } from "sanity:client";
import { CATEGORY_DEFS } from "../data/categories";
import { normalizeLegacyText, normalizePortableText } from "./legacyCopy";
import {
  B2B_PRODUCT_CONTENT,
  type ProductFobRange,
  type OriginOption,
  type CustomizationOption,
  type ProductSpecRow,
  type CartonInfo,
  type PilotFaq,
} from "../data/b2bProductContent";

export function normalizeSlug(input: unknown): string {
  return String(input ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function cleanText(value: unknown): string {
  if (typeof value !== 'string') return value == null ? '' : String(value);
  return value.replace(/\s+/g, ' ').trim();
}

// 仅清理审计报告中确认的脏数据
// 1) 重复条目：LS260607 与 LS260606 标题完全重名，保留字段更完整的 LS260606
const REMOVED_PRODUCT_SLUGS = new Set([
  'professional-women-s-laptop-tote-bag-private-label', // LS260607 → 301 到 /products/p/professional-womens-laptop-tote-bag/
]);

// Phase 5C：7 款指定下架产品（按 SKU 大小写不敏感过滤，列表/类目/详情/推荐/分页统一不返回）
export const EXCLUDED_PRODUCT_SKUS = new Set([
  'MB26004',
  'MB26002',
  'RB26008',
  'RB26004',
  'ATSB26007',
  'ATSB26004',
  'ATSB26001',
]);

// 2) 字段录入错误修正（按 SKU）
const SKU_OVERRIDES: Record<string, { price?: string; subCategory?: string }> = {
  BP26006: {
    // Target Price 错填成子分类名称，且 subCategory 缺失
    price: '',
    subCategory: 'casual backpack',
  },
};

// 3) 明确拼写/残留修正（按 SKU，作用于 seo 字段）
const SEO_TITLE_OVERRIDES: Record<string, (title: string) => string> = {
  D26001: (title) => title.replace(/\bDufful\b/g, 'Duffel'),
  SBB26002: (title) => title.replace(/baksketball/gi, 'Basketball'),
  TKT260602: (title) => title.replace(/\s*—\s*52\s*$/, ''),
};

// 校园学生包：从 casual backpack 中按 SKU 明确归属
const SCHOOL_BACKPACK_SKUS = new Set([
  'BP26001', // Women's Multi-pocket Backpack ODM
  'BP26004', // Minimalist Unisex USB Charging Backpack OEM
  'BB26002', // Minimalist Unisex Roll-top Backpack
  'BB26003', // Casual Women's Multi-pocket Backpack
  'BP26006', // Minimalist Women's Roll-Top Backpack
]);

function matchCategory(slug: string, rawCategory: string, rawSubCategory: string, sku: string): boolean {
  switch (slug) {
    case 'business-backpacks':
      return rawCategory === 'backpacks' && (rawSubCategory === 'business backpack' || rawSubCategory === 'anti theft backpack');
    case 'school-backpacks':
      // 数据驱动优先：backpacks + subCategory "school backpack"（不区分大小写）自动归入学生包；
      // 同时保留现有 5 款老 SKU 白名单，确保 Phase 1 页面归属零变动。
      return (
        rawCategory === 'backpacks' &&
        (rawSubCategory.toLowerCase() === 'school backpack' || SCHOOL_BACKPACK_SKUS.has(sku))
      );
    case 'everyday-travel-backpacks':
      return (
        (rawCategory === 'backpacks' && rawSubCategory === 'casual backpack') ||
        rawCategory === 'Rolling_backpack' ||
        rawCategory === 'travel_tote_bags'
      );
    case 'laptop-briefcases':
      return rawCategory === 'Laptopbriefcase';
    case 'messenger-bags':
      return rawCategory === 'messengerbag';
    case 'sports-and-outdoor-bags':
      return rawCategory === 'sports-and-outdoor-bags';
    case 'toolkit':
      return rawCategory === 'toolkit';
    default:
      return false;
  }
}

export interface CatalogProduct {
  _id: string;
  _createdAt?: string;
  sku: string;
  title: string;
  slug: string;
  category: { title: string; value: string };
  categorySlugs: string[];
  rawCategory: string;
  rawSubCategory: string;
  subCategory: string;
  subCategorySlug: string;
  price: string;
  moq: string;
  sampleTime?: string;
  leadTime?: string;
  fabric?: string;
  lining?: string;
  capacity?: string;
  tag2?: string;
  tag3?: string;
  mainImage?: any;
  gallery?: any[];
  detailImages?: any[];
  colors?: any[];
  body?: any;
  seo?: { metaTitle?: string; metaDescription?: string; keywords?: string };
  // ── Step 3 新增 B2B 字段（全部 Optional，仅试点产品有值；老产品为 undefined） ──
  b2bDescription?: string;
  fobRange?: ProductFobRange | null;
  samplingLeadTime?: string;
  moqChina?: string;
  moqId?: string;
  originOptions?: OriginOption[];
  customizationOptions?: CustomizationOption[];
  b2bSpecs?: ProductSpecRow[];
  cartonInfo?: CartonInfo;
  compliance?: string[];
  faqs?: PilotFaq[];
  [key: string]: any;
}

export interface Catalog {
  products: CatalogProduct[];
}

export interface NormalizedPost {
  slug: string;
  [key: string]: any;
}

function normalizeProduct(raw: any): CatalogProduct {
  const sku = cleanText(raw.sku);
  const override = SKU_OVERRIDES[sku] || {};
  const rawCategory = cleanText(raw.categoryValue);
  const rawSubCategory = cleanText(raw.subCategory);

  // URL slug 统一为全小写短横线
  const slug = normalizeSlug(raw.slugCurrent);

  // B2B 产品内容（按 SKU + 规范化 slug 匹配；未匹配到的老产品保持原有兜底渲染）
  const pilot = B2B_PRODUCT_CONTENT.find((item) => item.sku === sku && item.slug === slug);

  // 标题与文本字段清理（去首尾/连续空格）；试点产品使用标准化 B2B 标题公式
  let title = cleanText(raw.title);
  if (pilot) title = pilot.title;

  // 价格：非价格内容（如把子分类误填进 Target Price）视为无效并清空
  let price = cleanText(raw.price);
  if (price && !/\d/.test(price)) price = '';
  if (override.price !== undefined) price = override.price;

  let subCategory = rawSubCategory;
  if (override.subCategory !== undefined) subCategory = override.subCategory;

  // MOQ 格式统一（如 2000Pcs → 2000 Pcs）
  let moq = cleanText(raw.moq);
  moq = moq.replace(/^(\d+)\s*Pcs$/i, '$1 Pcs');

  // 颜色去重（同一产品内重复的色点）
  const seenColors = new Set<string>();
  const colors = (Array.isArray(raw.colors) ? raw.colors : [])
    .map((c: any) => ({
      ...c,
      name: cleanText(c?.name),
      hex: cleanText(c?.hex),
    }))
    .filter((c: any) => {
      const key = `${String(c.hex).toLowerCase()}|${String(c.name).toLowerCase()}`;
      if (seenColors.has(key)) return false;
      seenColors.add(key);
      return true;
    });

  // SEO 字段清理与明确拼写修正
  const rawSeo = raw.seo || {};
  let seoTitle = cleanText(rawSeo.metaTitle);
  if (SEO_TITLE_OVERRIDES[sku]) seoTitle = SEO_TITLE_OVERRIDES[sku](seoTitle);
  let seoDescription = cleanText(rawSeo.metaDescription);
  let seoKeywords = cleanText(rawSeo.keywords);
  if (pilot) {
    seoTitle = pilot.metaTitle || seoTitle;
    seoDescription = pilot.metaDescription || seoDescription;
    seoKeywords = pilot.metaKeywords || seoKeywords;
  }
  const seo = {
    ...rawSeo,
    metaTitle: normalizeLegacyText(seoTitle),
    metaDescription: normalizeLegacyText(seoDescription),
    keywords: normalizeLegacyText(seoKeywords),
  };

  // 试点产品的快速参数覆盖（老产品保持原始清洗值）
  const quick = pilot?.quickSpecs || {};

  // 归属规范类目（可多归属：School 与 Everyday 存在合理交集）
  const categorySlugs = CATEGORY_DEFS
    .filter((cat) => matchCategory(cat.slug, rawCategory, subCategory, sku))
    .map((cat) => cat.slug);

  const primaryCat = CATEGORY_DEFS.find((cat) => categorySlugs.includes(cat.slug));

  return {
    ...raw,
    sku,
    title,
    slug,
    rawCategory,
    rawSubCategory,
    subCategory,
    subCategorySlug: normalizeSlug(subCategory),
    category: {
      title: primaryCat?.title || 'General',
      value: primaryCat?.slug || '',
    },
    categorySlugs,
    price,
    // Unified public口径：China MOQ 200 pcs / style; sampling 7–15 working days; production 30–55 working days.
    // For products with structured B2B content, quickSpecs/pilot values apply; legacy Sanity raw values are overridden.
    moq: cleanText(quick.moq ?? (pilot ? pilot.moqChina || '200 pcs' : '200 pcs')),
    sampleTime: cleanText(quick.sampleTime ?? (pilot ? pilot.samplingLeadTime || '7–15 working days' : '7–15 working days')),
    leadTime: cleanText(quick.leadTime ?? '30–55 working days'),
    fabric: cleanText(quick.fabric ?? raw.fabric),
    lining: cleanText(quick.lining ?? raw.lining),
    capacity: cleanText(quick.capacity ?? raw.capacity),
    size: cleanText(quick.size ?? raw.size),
    weight: cleanText(quick.weight ?? raw.weight),
    tag2: cleanText(raw.tag2),
    tag3: cleanText(raw.tag3),
    colors,
    body: normalizePortableText(raw.body),
    seo,
    // 仅试点产品注入可选 B2B 字段；老产品这些属性保持 undefined
    ...(pilot
      ? {
          b2bDescription: pilot.b2bDescription,
          fobRange: pilot.fobRange,
          samplingLeadTime: pilot.samplingLeadTime,
          moqChina: pilot.moqChina,
          moqId: pilot.moqId,
          originOptions: pilot.originOptions,
          customizationOptions: pilot.customizationOptions,
          b2bSpecs: pilot.b2bSpecs,
          cartonInfo: pilot.cartonInfo,
          compliance: pilot.compliance,
          faqs: pilot.faqs,
        }
      : {}),
  };
}

let catalogPromise: Promise<Catalog> | null = null;

async function loadCatalog(): Promise<Catalog> {
  const rawProducts: any[] = await sanityClient.fetch(
    `*[_type == "product"] | order(_createdAt desc) {
      ...,
      "slugCurrent": slug.current,
      "categoryValue": category->value,
      "categoryTitle": category->title
    }`
  );

  const products = (rawProducts || [])
    .map(normalizeProduct)
    .filter((product) => {
      if (REMOVED_PRODUCT_SLUGS.has(product.slug)) return false;
      const skuKey = String(product.sku || '').trim().toUpperCase();
      return !EXCLUDED_PRODUCT_SKUS.has(skuKey);
    });

  return { products };
}

export function getCatalog(): Promise<Catalog> {
  if (!catalogPromise) {
    catalogPromise = loadCatalog().catch((error) => {
      catalogPromise = null;
      throw error;
    });
  }
  return catalogPromise;
}

let postsPromise: Promise<NormalizedPost[]> | null = null;

// Phase 5A: legacy Bangladesh facility announcement is excluded at query/build layer.
export const EXCLUDED_POST_SLUGS = new Set(['supply-chain-resilience']);

async function loadPosts(): Promise<NormalizedPost[]> {
  const rawPosts: any[] = await sanityClient.fetch(
    `*[_type == "post"] | order(publishedAt desc) {
      ...,
      _createdAt,
      _updatedAt,
      publishedAt,
      updatedAt
    }`
  );
  return (rawPosts || [])
    .map((post) => ({
      ...post,
      slug: normalizeSlug(post?.slug?.current),
      title: normalizeLegacyText(post?.title),
      excerpt: normalizeLegacyText(post?.excerpt),
      body: normalizePortableText(post?.body),
    }))
    .filter((post) => !EXCLUDED_POST_SLUGS.has(post.slug));
}

export function getPosts(): Promise<NormalizedPost[]> {
  if (!postsPromise) {
    postsPromise = loadPosts().catch((error) => {
      postsPromise = null;
      throw error;
    });
  }
  return postsPromise;
}
