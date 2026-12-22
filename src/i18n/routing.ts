import { DEFAULT_LOCALE, SITE_URL, type Locale } from './config';
import { DE_PRODUCT_OVERLAYS } from './locales/de/products';

export const GERMAN_CORE_CATEGORY_SLUGS = [
  'business-backpacks',
  'school-backpacks',
  'everyday-travel-backpacks',
] as const;
export const GERMAN_CORE_CATEGORY_SET = new Set<string>(GERMAN_CORE_CATEGORY_SLUGS);

export const GERMAN_PRODUCT_SKUS = Object.keys(DE_PRODUCT_OVERLAYS);
export const GERMAN_PRODUCT_SLUGS = Object.values(DE_PRODUCT_OVERLAYS).map((item) => item.slug);
export const GERMAN_PRODUCT_SKU_SET = new Set<string>(GERMAN_PRODUCT_SKUS);
export const GERMAN_PRODUCT_SLUG_SET = new Set<string>(GERMAN_PRODUCT_SLUGS);

// 核心静态页（8 页）
const CORE_STATIC_PAIRS: Array<[string, string]> = [
  ['/', '/de/'],
  ['/manufacturing/china/', '/de/manufacturing/china/'],
  ['/manufacturing/indonesia/', '/de/manufacturing/indonesia/'],
  ['/manufacturing/bangladesh/', '/de/manufacturing/bangladesh/'],
  ['/compliance/', '/de/compliance/'],
  ['/rd/', '/de/rd/'],
  ['/request-audit/', '/de/request-audit/'],
  ['/contact/', '/de/contact/'],
];

// 德语产品列表/类目及分页（全部 7 页：总览 3 页 + Business 2 页 + School 1 页 + Everyday 1 页）
const LISTING_PAIRS: Array<[string, string]> = [
  ['/products/', '/de/products/'],
  ['/products/2/', '/de/products/2/'],
  ['/products/3/', '/de/products/3/'],
  ['/products/business-backpacks/', '/de/products/business-backpacks/'],
  ['/products/business-backpacks/2/', '/de/products/business-backpacks/2/'],
  ['/products/school-backpacks/', '/de/products/school-backpacks/'],
  ['/products/everyday-travel-backpacks/', '/de/products/everyday-travel-backpacks/'],
];

// 全部 29 款 B2B 产品页
const PRODUCT_PAIRS: Array<[string, string]> = Object.values(DE_PRODUCT_OVERLAYS).map((item) => [
  `/products/p/${item.slug}/`,
  `/de/products/p/${item.slug}/`,
]);

// 仅登记实际已生成的德语页面（英文路径 → 德语路径），共 44 对
export const ROUTE_PAIRS: Array<[string, string]> = [
  ...CORE_STATIC_PAIRS,
  ...LISTING_PAIRS,
  ...PRODUCT_PAIRS,
];

export function normalizeRoute(pathname: string | undefined | null): string {
  let path = String(pathname || '/').split('?')[0].split('#')[0].trim();
  if (!path.startsWith('/')) path = `/${path}`;
  path = path.replace(/\/{2,}/g, '/');
  if (path === '/') return '/';
  if (!path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) return `${path}/`;
  return path;
}

const EN_TO_DE = new Map<string, string>(ROUTE_PAIRS);
const DE_TO_EN = new Map<string, string>(ROUTE_PAIRS.map(([en, de]) => [de, en]));

export interface RoutePair {
  en: string;
  de: string;
}

export function getRoutePair(pathname: string | undefined | null): RoutePair | null {
  const normalized = normalizeRoute(pathname);
  if (EN_TO_DE.has(normalized)) {
    return { en: normalized, de: EN_TO_DE.get(normalized)! };
  }
  if (DE_TO_EN.has(normalized)) {
    return { en: DE_TO_EN.get(normalized)!, de: normalized };
  }
  return null;
}

export function isGermanAvailable(pathname: string | undefined | null): boolean {
  return Boolean(getRoutePair(pathname));
}

export interface HreflangLink {
  hreflang: 'en' | 'de' | 'x-default';
  href: string;
}

export function getHreflangLinks(
  pathname: string | undefined | null,
  siteUrl: string = SITE_URL
): HreflangLink[] {
  const pair = getRoutePair(pathname);
  if (!pair) return [];
  const base = String(siteUrl || SITE_URL).replace(/\/+$/, '');
  return [
    { hreflang: 'en', href: `${base}${pair.en}` },
    { hreflang: 'de', href: `${base}${pair.de}` },
    { hreflang: 'x-default', href: `${base}${pair.en}` },
  ];
}

export interface LocaleSwitchItem {
  locale: Locale;
  href: string | null;
  active: boolean;
  disabled: boolean;
}

export function getLocaleSwitch(
  pathname: string | undefined | null,
  currentLocale: Locale = DEFAULT_LOCALE
): { en: LocaleSwitchItem; de: LocaleSwitchItem } {
  const pair = getRoutePair(pathname);
  if (pair) {
    return {
      en: { locale: 'en', href: pair.en, active: currentLocale === 'en', disabled: false },
      de: { locale: 'de', href: pair.de, active: currentLocale === 'de', disabled: false },
    };
  }
  if (currentLocale === 'de') {
    return {
      en: { locale: 'en', href: null, active: false, disabled: true },
      de: { locale: 'de', href: normalizeRoute(pathname), active: true, disabled: false },
    };
  }
  return {
    en: { locale: 'en', href: normalizeRoute(pathname), active: true, disabled: false },
    de: { locale: 'de', href: null, active: false, disabled: true },
  };
}
