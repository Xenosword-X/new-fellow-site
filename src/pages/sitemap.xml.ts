// sitemap.xml：列出所有要被收錄的頁面，網址一律用正式站（trade.1111.com.tw/web/fellow/）。
// 詢價車（noindex）不列。新增頁面型別時記得加進來。
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { productionUrl } from '../config/site';
import { categories, categoryPath } from '../data/categories';
import { pages } from '../data/pages';

export const GET: APIRoute = async () => {
  const products = (await getCollection('products')).sort(
    (a, b) => categories.findIndex((c) => c.id === a.data.category) - categories.findIndex((c) => c.id === b.data.category) || a.data.sort - b.data.sort,
  );

  const paths = [
    '',
    pages.products,
    ...categories.map(categoryPath),
    ...products.map((p) => `product/${p.data.id}.html`),
    pages.service,
    pages.about,
    pages.news,
    pages.faq,
    pages.privacy,
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((p) => `  <url><loc>${productionUrl(p)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
