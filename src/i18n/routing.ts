import { DEFAULT_LOCALE, SITE_URL, type Locale } from './config';

// 本轮实际生成的 3 款德语试点产品（覆盖 3 大核心类目、固定 FOB 与 Custom Quote 两种形态）
export const PILOT_PRODUCT_SKUS = ['RB-BP-001', 'BP26004', 'RB-RP-001'] as const;
export const PILOT_PRODUCT_SLUGS = [
  'waterproof-business-laptop-backpack-rb-bp-001',
  'minimalist-unisex-usb',
  'large-capacity-rpet-backpack-rb-rp-001',
] as const;
export const PILOT_PRODUCT_SET = new Set<string>(PILOT_PRODUCT_SLUGS);
export const PILOT_PRODUCT_SKU_SET = new Set<string>(PILOT_PRODUCT_SKUS);

export const GERMAN_CORE_CATEGORY_SLUGS = [
  'business-backpacks',
  'school-backpacks',
  'everyday-travel-backpacks',
] as const;
export const GERMAN_CORE_CATEGORY_SET = new Set<string>(GERMAN_CORE_CATEGORY_SLUGS);

// 仅登记本轮已实际生成的德语页面（英文路径 → 德语路径）
const ROUTE_PAIRS: Array<[string, string]> = [
  ['/', '/de/'],
  ['/products/', '/de/products/'],
  ['/products/business-backpacks/', '/de/products/business-backpacks/'],
  ['/products/school-backpacks/', '/de/products/school-backpacks/'],
  ['/products/everyday-travel-backpacks/', '/de/products/everyday-travel-backpacks/'],
  ['/manufacturing/china/', '/de/manufacturing/china/'],
  ['/manufacturing/indonesia/', '/de/manufacturing/indonesia/'],
  ['/manufacturing/bangladesh/', '/de/manufacturing/bangladesh/'],
  ['/compliance/', '/de/compliance/'],
  ['/rd/', '/de/rd/'],
  ['/request-audit/', '/de/request-audit/'],
  ...PILOT_PRODUCT_SLUGS.map((slug) => [
    `/products/p/${slug}/`,
    `/de/products/p/${slug}/`,
  ] as [string, string]),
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
    // 德语页面只应生成在注册表内；兜底也不指向未生成页面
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
