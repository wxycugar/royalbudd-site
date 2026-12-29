import { DEFAULT_LOCALE, type Locale } from './config';
import enUi from './locales/en/ui';
import deUi from './locales/de/ui';
import frUi from './locales/fr/ui';
import { CATEGORY_DEFS, type CategoryDef, type CategoryGroup } from '../data/categories';
import { DE_CATEGORY_DEFS } from './locales/de/categories';
import { FR_CATEGORY_DEFS } from './locales/fr/categories';
import { CORE_CATEGORY_CONTENT, type CoreCategoryContent } from '../data/coreCategoryContent';
import { DE_CORE_CATEGORY_CONTENT } from './locales/de/coreCategoryContent';
import { FR_CORE_CATEGORY_CONTENT } from './locales/fr/coreCategoryContent';
import { EN_COLOR_NAMES } from './locales/en/colors';
import { DE_COLOR_NAMES } from './locales/de/colors';
import { FR_COLOR_NAMES } from './locales/fr/colors';
import { DE_PRODUCT_OVERLAYS } from './locales/de/products';
import { FR_PRODUCT_OVERLAYS } from './locales/fr/products';
import { LOCALIZED_CORE_CATEGORY_SET } from './routing';
import type { LocalizedProductOverlay, UiDictionary } from './types';

const UI_BY_LOCALE: Record<Locale, UiDictionary> = {
  en: enUi as unknown as UiDictionary,
  de: deUi as unknown as UiDictionary,
  fr: frUi as unknown as UiDictionary,
};

const CATEGORY_DEFS_BY_LOCALE: Record<Locale, CategoryDef[]> = {
  en: CATEGORY_DEFS,
  de: DE_CATEGORY_DEFS,
  fr: FR_CATEGORY_DEFS,
};

const CORE_CONTENT_BY_LOCALE: Record<Locale, Record<string, CoreCategoryContent>> = {
  en: CORE_CATEGORY_CONTENT,
  de: DE_CORE_CATEGORY_CONTENT,
  fr: FR_CORE_CATEGORY_CONTENT,
};

const COLOR_NAMES_BY_LOCALE: Record<Locale, Record<string, string>> = {
  en: EN_COLOR_NAMES,
  de: DE_COLOR_NAMES,
  fr: FR_COLOR_NAMES,
};

const PRODUCT_OVERLAYS_BY_LOCALE: Record<Locale, Record<string, LocalizedProductOverlay>> = {
  en: {},
  de: DE_PRODUCT_OVERLAYS,
  fr: FR_PRODUCT_OVERLAYS,
};

export function getUi(locale: Locale = DEFAULT_LOCALE): UiDictionary {
  return UI_BY_LOCALE[locale] || enUi;
}

export function getCategoryDefs(locale: Locale = DEFAULT_LOCALE): CategoryDef[] {
  return CATEGORY_DEFS_BY_LOCALE[locale] || CATEGORY_DEFS;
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
  return (CORE_CONTENT_BY_LOCALE[locale] || CORE_CATEGORY_CONTENT)[slug];
}

export function localizeColorName(locale: Locale, name: string | undefined | null): string {
  const raw = String(name ?? '').trim();
  if (!raw || locale === 'en') return raw;
  const colorNames = COLOR_NAMES_BY_LOCALE[locale];
  if (!colorNames) return raw;
  if (colorNames[raw]) return colorNames[raw];
  const match = Object.keys(colorNames).find((key) => key.toLowerCase() === raw.toLowerCase());
  return match ? colorNames[match] : raw;
}

export function formatMessage(template: string, vars: Record<string, string | number>): string {
  return String(template || '').replace(/\{(\w+)\}/g, (_, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`
  );
}

export function localizeQuantity(value: unknown, locale: Locale): string {
  let text = String(value ?? '').trim();
  if (!text || locale === 'en') return text;
  if (locale === 'de') {
    text = text.replace(/\bpcs\b/gi, 'Stk.');
    text = text.replace(/(\d),(\d{3})(?!\d)/g, '$1.$2');
    return text;
  }
  if (locale === 'fr') {
    text = text.replace(/\bpcs\b/gi, 'pièces');
    text = text.replace(/(\d),(\d{3})(?!\d)/g, '$1\u202f$2');
    return text;
  }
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

export function getProductOverlay(sku: string, locale: Locale = 'de'): LocalizedProductOverlay | undefined {
  if (locale === 'en') return undefined;
  return PRODUCT_OVERLAYS_BY_LOCALE[locale]?.[sku];
}

export function hasProductOverlay(sku: string, slug?: string | null, locale: Locale = 'de'): boolean {
  const overlay = getProductOverlay(sku, locale);
  if (!overlay) return false;
  if (slug && overlay.slug !== slug) return false;
  return true;
}

// Backward-compatible German helpers
export function getGermanProductOverlay(sku: string): LocalizedProductOverlay | undefined {
  return getProductOverlay(sku, 'de');
}

export function hasGermanProductOverlay(sku: string, slug?: string | null): boolean {
  return hasProductOverlay(sku, slug, 'de');
}

export function getFrenchProductOverlay(sku: string): LocalizedProductOverlay | undefined {
  return getProductOverlay(sku, 'fr');
}

export function hasFrenchProductOverlay(sku: string, slug?: string | null): boolean {
  return hasProductOverlay(sku, slug, 'fr');
}

export function isLocalizedProductForLocale(product: { sku?: string; slug?: string }, locale: Locale): boolean {
  if (locale === 'en') return true;
  return Boolean(product?.slug && product?.sku && hasProductOverlay(product.sku, product.slug, locale));
}

function paragraphsToPortableText(paragraphs: string[], locale: Locale) {
  return paragraphs.map((text, index) => ({
    _type: 'block',
    _key: `${locale}-body-${index + 1}`,
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `${locale}-body-${index + 1}-span`,
        text,
        marks: [],
      },
    ],
  }));
}

export function localizeProduct<T extends Record<string, any>>(product: T, locale: Locale): T {
  if (locale === 'en') return product;
  const overlay = PRODUCT_OVERLAYS_BY_LOCALE[locale]?.[String(product.sku || '')];
  if (!overlay || (product.slug && overlay.slug !== product.slug)) return product;

  const categorySlug =
    (Array.isArray(product.categorySlugs)
      ? product.categorySlugs.find((slug: string) => LOCALIZED_CORE_CATEGORY_SET.has(slug))
      : null) ||
    (product.category?.value && LOCALIZED_CORE_CATEGORY_SET.has(product.category.value)
      ? product.category.value
      : null);
  const localizedCategory = getCategoryBySlugLocalized(locale, categorySlug);
  const quick = overlay.quickSpecs || {};
  const colors = Array.isArray(product.colors)
    ? product.colors.map((c: any) => ({ ...c, name: localizeColorName(locale, c?.name) }))
    : product.colors;

  return {
    ...product,
    locale,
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
    moqId: overlay.moqId,
    originOptions: overlay.originOptions,
    customizationOptions: overlay.customizationOptions,
    b2bSpecs: overlay.b2bSpecs,
    cartonInfo: overlay.cartonInfo,
    compliance: overlay.compliance,
    faqs: overlay.faqs,
    moq: quick.moq ?? localizeQuantity(product.moq, locale),
    sampleTime: quick.sampleTime ?? overlay.samplingLeadTime,
    leadTime: quick.leadTime ?? '',
    fabric: quick.fabric ?? '',
    lining: quick.lining ?? '',
    capacity: quick.capacity ?? '',
    size: quick.size ?? '',
    weight: quick.weight ?? '',
    body: paragraphsToPortableText(overlay.bodyParagraphs, locale),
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
    .filter((p) => isLocalizedProductForLocale(p, locale))
    .map((p) => localizeProduct(p, locale));
}

export function getLocalizedProductBySlug<T extends Record<string, any>>(
  products: T[],
  slug: string,
  locale: Locale
): T | undefined {
  const found = products.find((p) => p.slug === slug);
  if (!found) return undefined;
  if (locale !== 'en' && !isLocalizedProductForLocale(found, locale)) return undefined;
  return localizeProduct(found, locale);
}

export function getPilotProductSlugsFromCatalog(
  products: Array<Record<string, any>>,
  locale: Locale = 'de'
): string[] {
  return products
    .filter((p) => isLocalizedProductForLocale(p, locale))
    .map((p) => String(p.slug));
}

export function isDeferredGermanProduct(sku: string): boolean {
  return !hasProductOverlay(sku, null, 'de');
}

export function isDeferredFrenchProduct(sku: string): boolean {
  return !hasProductOverlay(sku, null, 'fr');
}

export { LOCALES, DEFAULT_LOCALE, type Locale } from './config';
export * from './routing';
export { EN_COLOR_NAMES, DE_COLOR_NAMES, FR_COLOR_NAMES };
