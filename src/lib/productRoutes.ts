import { getCatalog } from './catalog';
import { CATEGORY_DEFS } from '../data/categories';
import { getCategoryDefs, isLocalizedProductForLocale } from '../i18n';
import type { Locale } from '../i18n/config';

const PAGE_SIZE = 12;

export async function getListingStaticPaths(locale: Locale = 'en') {
  const { products } = await getCatalog();
  const isLocalized = locale !== 'en';
  const visibleProducts = isLocalized
    ? products.filter((p) => isLocalizedProductForLocale(p, locale))
    : products;
  const defs = isLocalized ? getCategoryDefs(locale) : CATEGORY_DEFS;
  const paths: { params: { page: string | undefined } }[] = [];

  const mainTotal = Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE));
  for (let i = 1; i <= mainTotal; i++) {
    paths.push({ params: { page: i === 1 ? undefined : String(i) } });
  }

  for (const cat of defs) {
    const catProducts = visibleProducts.filter((p) => p.categorySlugs.includes(cat.slug));
    if (catProducts.length > 0) {
      const catTotal = Math.max(1, Math.ceil(catProducts.length / PAGE_SIZE));
      for (let i = 1; i <= catTotal; i++) {
        paths.push({
          params: { page: i === 1 ? cat.slug : `${cat.slug}/${i}` },
        });
      }
    }

    if (isLocalized) continue;
    for (const child of cat.children) {
      const childProducts = catProducts.filter((p) => p.subCategorySlug === child.slug);
      if (childProducts.length === 0) continue;
      const childTotal = Math.max(1, Math.ceil(childProducts.length / PAGE_SIZE));
      for (let i = 1; i <= childTotal; i++) {
        paths.push({
          params: {
            page: i === 1 ? `${cat.slug}/${child.slug}` : `${cat.slug}/${child.slug}/${i}`,
          },
        });
      }
    }
  }

  return paths;
}

export async function getProductDetailStaticPaths(locale: Locale = 'en') {
  const { products } = await getCatalog();
  if (locale === 'en') return products.map((product) => ({ params: { slug: product.slug } }));
  return products
    .filter((product) => isLocalizedProductForLocale(product, locale))
    .map((product) => ({ params: { slug: product.slug } }));
}
