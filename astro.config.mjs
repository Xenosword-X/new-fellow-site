// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// 正式版：上傳到 1111 的 https://trade.1111.com.tw/web/fellow/
// 預覽版：GitHub Actions 建置，發布到公開預覽儲存庫的 GitHub Pages
//   SITE_MODE=preview、PREVIEW_SITE=https://<帳號>.github.io、PREVIEW_BASE=/<預覽儲存庫名稱>
const PROD_SITE = 'https://trade.1111.com.tw';
const PROD_BASE = '/web/fellow';

const mode = process.env.SITE_MODE === 'preview' ? 'preview' : 'production';
const isPreview = mode === 'preview';

if (isPreview && (!process.env.PREVIEW_SITE || !process.env.PREVIEW_BASE)) {
  throw new Error('預覽版建置需要 PREVIEW_SITE 和 PREVIEW_BASE 兩個環境變數');
}

export default defineConfig({
  site: isPreview ? process.env.PREVIEW_SITE : PROD_SITE,
  base: isPreview ? process.env.PREVIEW_BASE : PROD_BASE,
  // 沿用舊站的 .html 網址，例如 /product/db660.html
  build: {
    // 'preserve'：product/index.astro 產生 product/index.html（全部商品），其他頁面和 'file' 一樣是 .html
    format: 'preserve',
    // 預設的 _astro 資料夾改名，避免主機忽略底線開頭的資料夾
    assets: 'assets',
  },
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
    define: {
      __SITE_MODE__: JSON.stringify(mode),
      __PROD_ORIGIN__: JSON.stringify(PROD_SITE),
      __PROD_BASE__: JSON.stringify(PROD_BASE),
    },
  },
});
