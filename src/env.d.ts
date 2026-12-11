/// <reference types="astro/client" />

/** 'production'：1111 正式版；'preview'：GitHub Pages 預覽版。由 astro.config.mjs 注入。 */
declare const __SITE_MODE__: 'production' | 'preview';
/** 正式站網域，例如 https://trade.1111.com.tw */
declare const __PROD_ORIGIN__: string;
/** 正式站子目錄，例如 /web/fellow */
declare const __PROD_BASE__: string;
