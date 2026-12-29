export const LOCALES = ['en', 'de', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const SITE_URL = 'https://www.royalbudd.com';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function getLocaleFromPath(pathname: string | undefined | null): Locale {
  const path = String(pathname || '/');
  if (path === '/fr' || path.startsWith('/fr/')) return 'fr';
  if (path === '/de' || path.startsWith('/de/')) return 'de';
  return 'en';
}

export function localePath(locale: Locale, path: string): string {
  const raw = String(path || '/').trim();
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  if (locale === DEFAULT_LOCALE) return normalized;
  if (normalized === '/') return `/${locale}/`;
  return `/${locale}${normalized.startsWith('/') ? normalized : `/${normalized}`}`;
}
