import { DEFAULT_LOCALE, type Locale } from './config';
import enUi from './locales/en/ui';
import deUi from './locales/de/ui';
import { CATEGORY_DEFS, type CategoryDef, type CategoryGroup } from '../data/categories';
import { DE_CATEGORY_DEFS } from './locales/de/categories';
import { CORE_CATEGORY_CONTENT, type CoreCategoryContent } from '../data/coreCategoryContent';
import { DE_CORE_CATEGORY_CONTENT } from './locales/de/coreCategoryContent';
import { EN_COLOR_NAMES } from './locales/en/colors';
import { DE_COLOR_NAMES } from './locales/de/colors';
import { DE_PRODUCT_OVERLAYS } from './locales/de/products';
import { PILOT_PRODUCT_SET, PILOT_PRODUCT_SKU_SET, GERMAN_CORE_CATEGORY_SET } from './routing';
import type { GermanProductOverlay, UiDictionary } from './types';

export function getUi(locale: Locale = DEFAULT_LOCALE): UiDictionary {
  return locale === 'de' ? (deUi as unknown as UiDictionary) : enUi;
}

export function getCategoryDefs(locale: Locale = DEFAULT_LOCALE): CategoryDef[] {
  return locale === 'de' ? DE_CATEGORY_DEFS : CATEGORY_DEFS;
}

export function getCategoryBySlugLocalized(locale: Locale, slug: string | null | undefined) {
  if (!slug) return undefined;
  return getCategoryDefs(locale).find((cat) => cat.slug === slug);
}

export function getChildCategoryBySlugLocalized(
  locale: Locale,
  catSlug: string | null | undefined,
  childSlug: string | null | undefined
) {
  if (!catSlug || !childSlug) return undefined;
  return getCategoryBySlugLocalized(locale, catSlug)?.children.find((child) => child.slug === childSlug);
}

export function getCategoriesByGroupLocalized(locale: Locale, group: CategoryGroup): CategoryDef[] {
  return getCategoryDefs(locale).filter((cat) => cat.group === group);
}

export function getCoreCategoryContent(
  locale: Locale,
  slug: string
): CoreCategoryContent | undefined {
  return locale === 'de' ? DE_CORE_CATEGORY_CONTENT[slug] : CORE_CATEGORY_CONTENT[slug];
}

export function localizeColorName(locale: Locale, name: string | undefined | null): string {
  const raw = String(name ?? '').trim();
  if (!raw || locale !== 'de') return raw;
  if (DE_COLOR_NAMES[raw]) return DE_COLOR_NAMES[raw];
  const match = Object.keys(DE_COLOR_NAMES).find((key) => key.toLowerCase() === raw.toLowerCase());
  return match ? DE_COLOR_NAMES[match] : raw;
}

export function formatMessage(template: string, vars: Record<string, string | number>): string {
  return String(template || '').replace(/\{(\w+)\}/g, (_, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`
  );
}

export function localizeQuantity(value: unknown, locale: Locale): string {
  let text = String(value ?? '').trim();
  if (!text || locale !== 'de') return text;
  text = text.replace(/\bpcs\b/gi, 'Stk.');
  text = text.replace(/(\d),(\d{3})(?!\d)/g, '$1.$2');
  return text;
}

export function formatCardTitle(title: string, sku: string | undefined | null, locale: Locale = DEFAULT_LOCALE): string {
  let text = String(title || '').trim();
  const skuText = String(sku || '').trim();
  if (skuText) {
    const escaped = skuText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    text = text.replace(new RegExp(`^${escaped}(?:\\s*[:—–-]\\s*|\\s+)`, 'i'), '').trim();
  }
  const suffixPattern = getUi(locale).listing.cardSuffixPattern;
  if (suffixPattern) {
    try {
      text = text.replace(new RegExp(suffixPattern, 'i'), '').trim();
    } catch {
      // 忽略无效正则，保留原始标题
    }
  }
  return text.replace(/[\s—–-]+$/, '').trim() || String(title || '').trim();
}

export function getGermanProductOverlay(sku: string): GermanProductOverlay | undefined {
  return DE_PRODUCT_OVERLAYS[sku];
}

export function hasGermanProductOverlay(sku: string, slug?: string | null): boolean {
  const overlay = DE_PRODUCT_OVERLAYS[sku];
  if (!overlay) return false;
  if (slug && overlay.slug !== slug) return false;
  return true;
}

export function isLocalizedProductForLocale(product: { sku?: string; slug?: string }, locale: Locale): boolean {
  if (locale === 'en') return true;
  return Boolean(product?.slug && PILOT_PRODUCT_SET.has(product.slug) && product?.sku && PILOT_PRODUCT_SKU_SET.has(product.sku) && hasGermanProductOverlay(product.sku, product.slug));
}

function paragraphsToPortableText(paragraphs: string[]) {
  return paragraphs.map((text, index) => ({
    _type: 'block',
    _key: `de-body-${index + 1}`,
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `de-body-${index + 1}-span`,
        text,
        marks: [],
      },
    ],
  }));
}

export function localizeProduct<T extends Record<string, any>>(product: T, locale: Locale): T {
  if (locale !== 'de') return product;
  const overlay = DE_PRODUCT_OVERLAYS[String(product.sku || '')];
  if (!overlay || (product.slug && overlay.slug !== product.slug)) return product;

  const categorySlug =
    (Array.isArray(product.categorySlugs)
      ? product.categorySlugs.find((slug: string) => GERMAN_CORE_CATEGORY_SET.has(slug))
      : null) ||
    (product.category?.value && GERMAN_CORE_CATEGORY_SET.has(product.category.value)
      ? product.category.value
      : null);
  const localizedCategory = getCategoryBySlugLocalized('de', categorySlug);
  const quick = overlay.quickSpecs || {};
  const colors = Array.isArray(product.colors)
    ? product.colors.map((c: any) => ({ ...c, name: localizeColorName('de', c?.name) }))
    : product.colors;

  return {
    ...product,
    locale: 'de',
    title: overlay.title,
    cardTitle: overlay.cardTitle,
    metaTitle: overlay.metaTitle,
    metaDescription: overlay.metaDescription,
    seo: {
      ...(product.seo || {}),
      metaTitle: overlay.metaTitle,
      metaDescription: overlay.metaDescription,
      keywords: overlay.metaKeywords,
    },
    b2bDescription: overlay.b2bDescription,
    fobRange: overlay.fobRange,
    samplingLeadTime: overlay.samplingLeadTime,
    moqChina: overlay.moqChina,
    moqIdBd: overlay.moqIdBd,
    originOptions: overlay.originOptions,
    customizationOptions: overlay.customizationOptions,
    b2bSpecs: overlay.b2bSpecs,
    cartonInfo: overlay.cartonInfo,
    compliance: overlay.compliance,
    faqs: overlay.faqs,
    moq: quick.moq ?? localizeQuantity(product.moq, 'de'),
    sampleTime: quick.sampleTime ?? overlay.samplingLeadTime,
    leadTime: quick.leadTime ?? '',
    fabric: quick.fabric ?? '',
    lining: quick.lining ?? '',
    capacity: quick.capacity ?? '',
    size: quick.size ?? '',
    weight: quick.weight ?? '',
    body: paragraphsToPortableText(overlay.bodyParagraphs),
    colors,
    category: {
      ...(product.category || {}),
      value: categorySlug || product.category?.value,
      title: localizedCategory?.title || product.category?.title,
    },
    categorySlugs: categorySlug ? [categorySlug] : product.categorySlugs,
  } as T;
}

export function getLocalizedPilotProducts<T extends Record<string, any>>(products: T[], locale: Locale): T[] {
  if (locale === 'en') return products;
  return products
    .filter((p) => isLocalizedProductForLocale(p, 'de'))
    .map((p) => localizeProduct(p, 'de'));
}

export function getLocalizedProductBySlug<T extends Record<string, any>>(
  products: T[],
  slug: string,
  locale: Locale
): T | undefined {
  const found = products.find((p) => p.slug === slug);
  if (!found) return undefined;
  if (locale === 'de' && !isLocalizedProductForLocale(found, 'de')) return undefined;
  return localizeProduct(found, locale);
}

export function getPilotProductSlugsFromCatalog(products: Array<Record<string, any>>): string[] {
  return products
    .filter((p) => isLocalizedProductForLocale(p, 'de'))
    .map((p) => String(p.slug));
}

export function isDeferredGermanProduct(sku: string): boolean {
  return !PILOT_PRODUCT_SKU_SET.has(sku);
}

export { LOCALES, DEFAULT_LOCALE, type Locale } from './config';
export * from './routing';
export { EN_COLOR_NAMES, DE_COLOR_NAMES };
