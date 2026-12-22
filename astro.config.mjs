// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sanity from '@sanity/astro';

import sitemap from '@astrojs/sitemap';
import { B2B_PRODUCT_CONTENT } from './src/data/b2bProductContent/index.ts';

// 仅 29 款核心 B2B 产品保留在站点地图中；40 款英文遗留老品保留页面但不索引、不进入 sitemap
const INDEXABLE_PRODUCT_PATHS = new Set(
  B2B_PRODUCT_CONTENT.map((item) => `/products/p/${item.slug}/`)
);

// https://astro.build/config
export default defineConfig({
  site: 'https://www.royalbudd.com',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [sanity({
    projectId: '518irhg4', // <--- 注意：请把你在后端 sanity.cli.ts 里找到的那串字母填在这里，保留单引号！
    dataset: 'production',
    useCdn: false, // 设为 false，确保每次刷新都能看到最新传的图
    apiVersion: '2024-04-10', // 接口版本日期
  }), sitemap({
    filter: (page) => {
      const { pathname } = new URL(page);
      if (pathname.startsWith('/products/p/')) {
        return INDEXABLE_PRODUCT_PATHS.has(pathname);
      }
      return true;
    },
  })]
});
