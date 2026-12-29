// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sanity from '@sanity/astro';

import sitemap from '@astrojs/sitemap';
import { B2B_PRODUCT_CONTENT } from './src/data/b2bProductContent/index.ts';

// Windows：Git Bash 等环境以小写盘符（c:\...）作为 cwd 时，Astro/Vite 的 CSS 模块路径
// 大小写不一致，构建出的 CSS 会被误判为 orphan 而丢失；这里统一规范为绝对路径 + 大写盘符。
const ROOT_DIR = process.cwd().replace(/^([a-z]):/, (_, drive) => `${drive.toUpperCase()}:`);

// 仅当前 24 款核心 B2B 产品保留在站点地图中；38 款英文遗留老品保留页面但不索引、不进入 sitemap
const INDEXABLE_PRODUCT_PATHS = new Set(
  B2B_PRODUCT_CONTENT.map((item) => `/products/p/${item.slug}/`)
);

// https://astro.build/config
export default defineConfig({
  root: ROOT_DIR,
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
      const localizedProductMatch = pathname.match(/^\/(?:de|fr)(\/products\/p\/.*)$/);
      if (pathname.startsWith('/products/p/') || localizedProductMatch) {
        const canonicalPath = localizedProductMatch ? localizedProductMatch[1] : pathname;
        return INDEXABLE_PRODUCT_PATHS.has(canonicalPath);
      }
      return true;
    },
  })]
});
