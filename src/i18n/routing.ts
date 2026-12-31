import { DEFAULT_LOCALE, SITE_URL, type Locale } from './config';
import { FR_PRODUCT_OVERLAYS } from './locales/fr/products';

export const LOCALIZED_CORE_CATEGORY_SLUGS = [
  'business-backpacks',
  'school-backpacks',
  'everyday-travel-backpacks',
] as const;
export const LOCALIZED_CORE_CATEGORY_SET = new Set<string>(LOCALIZED_CORE_CATEGORY_SLUGS);

// Backward-compatible aliases
export const GERMAN_CORE_CATEGORY_SLUGS = LOCALIZED_CORE_CATEGORY_SLUGS;
export const GERMAN_CORE_CATEGORY_SET = LOCALIZED_CORE_CATEGORY_SET;
export const FRENCH_CORE_CATEGORY_SLUGS = LOCALIZED_CORE_CATEGORY_SLUGS;
export const FRENCH_CORE_CATEGORY_SET = LOCALIZED_CORE_CATEGORY_SET;

export const FRENCH_PRODUCT_SKUS = Object.keys(FR_PRODUCT_OVERLAYS);
export const FRENCH_PRODUCT_SLUGS = Object.values(FR_PRODUCT_OVERLAYS).map((item) => item.slug);
export const FRENCH_PRODUCT_SKU_SET = new Set<string>(FRENCH_PRODUCT_SKUS);
export const FRENCH_PRODUCT_SLUG_SET = new Set<string>(FRENCH_PRODUCT_SLUGS);

// 9 core static pages
const CORE_STATIC_PATHS = [
  '/',
  '/manufacturing/china/',
  '/manufacturing/indonesia/',
  '/compliance/',
  '/oem-odm/',
  '/backpack-manufacturer/',
  '/school-backpack-manufacturer/',
  '/request-audit/',
  '/contact/',
];

// 7 listing/category/pagination pages per localized locale (25 active products -> 3 overview pages)
const LISTING_PATHS = [
  '/products/',
  '/products/2/',
  '/products/3/',
  '/products/business-backpacks/',
  '/products/business-backpacks/2/',
  '/products/school-backpacks/',
  '/products/everyday-travel-backpacks/',
];

// 25 active B2B product detail pages (same slugs across locales)
const PRODUCT_PATHS = Object.values(FR_PRODUCT_OVERLAYS).map((item) => `/products/p/${item.slug}/`);

export interface RouteTriplet {
  en: string;
  de: string;
  fr: string;
}
export type RoutePair = RouteTriplet;

function localePathFor(locale: 'de' | 'fr', enPath: string): string {
  if (enPath === '/') return `/${locale}/`;
  return `/${locale}${enPath}`;
}

const ALL_EN_PATHS = [...CORE_STATIC_PATHS, ...LISTING_PATHS, ...PRODUCT_PATHS];

// 41 route triplets: EN path + DE path + FR path
export const ROUTE_TRIPLETS: RouteTriplet[] = ALL_EN_PATHS.map((en) => ({
  en,
  de: localePathFor('de', en),
  fr: localePathFor('fr', en),
}));

export function normalizeRoute(pathname: string | undefined | null): string {
  let path = String(pathname || '/').split('?')[0].split('#')[0].trim();
  if (!path.startsWith('/')) path = `/${path}`;
  path = path.replace(/\/{2,}/g, '/');
  if (path === '/') return '/';
  if (!path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) return `${path}/`;
  return path;
}

const PATH_TO_TRIPLET = new Map<string, RouteTriplet>();
for (const triplet of ROUTE_TRIPLETS) {
  PATH_TO_TRIPLET.set(triplet.en, triplet);
  PATH_TO_TRIPLET.set(triplet.de, triplet);
  PATH_TO_TRIPLET.set(triplet.fr, triplet);
}

export function getRoutePair(pathname: string | undefined | null): RouteTriplet | null {
  return PATH_TO_TRIPLET.get(normalizeRoute(pathname)) || null;
}

export function isGermanAvailable(pathname: string | undefined | null): boolean {
  return Boolean(getRoutePair(pathname));
}

export function isFrenchAvailable(pathname: string | undefined | null): boolean {
  return Boolean(getRoutePair(pathname));
}

export interface HreflangLink {
  hreflang: 'en' | 'de' | 'fr' | 'x-default';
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
    { hreflang: 'fr', href: `${base}${pair.fr}` },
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
): Record<Locale, LocaleSwitchItem> {
  const normalized = normalizeRoute(pathname);
  const pair = getRoutePair(normalized);
  if (pair) {
    return {
      en: { locale: 'en', href: pair.en, active: currentLocale === 'en', disabled: false },
      de: { locale: 'de', href: pair.de, active: currentLocale === 'de', disabled: false },
      fr: { locale: 'fr', href: pair.fr, active: currentLocale === 'fr', disabled: false },
    };
  }
  return {
    en: {
      locale: 'en',
      href: currentLocale === 'en' ? normalized : null,
      active: currentLocale === 'en',
      disabled: currentLocale !== 'en',
    },
    de: {
      locale: 'de',
      href: currentLocale === 'de' ? normalized : null,
      active: currentLocale === 'de',
      disabled: currentLocale !== 'de',
    },
    fr: {
      locale: 'fr',
      href: currentLocale === 'fr' ? normalized : null,
      active: currentLocale === 'fr',
      disabled: currentLocale !== 'fr',
    },
  };
}
