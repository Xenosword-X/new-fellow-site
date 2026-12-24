// 產品資料：src/data/products.json 是唯一的資料來源，分類頁、產品頁、首頁熱門機型都從這裡產生。
// 欄位缺漏或格式不對時，建置會直接報錯。
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/categories';

const spec = z.object({ label: z.string(), value: z.string() });

const products = defineCollection({
  loader: file('src/data/products.json'),
  schema: ({ image }) =>
    z.object({
      /** 網址用的代號，例如 db660 → product/db660.html */
      id: z.string().regex(/^[a-z0-9-]+$/),
      name: z.string(),
      /** 型號；配件耗材沒有型號時為 null */
      model: z.string().nullable(),
      category: z.enum(categoryIds),
      /** 自走式、駕駛式、清潔機器人、清潔劑、洗地機耗材、掃地機耗材 */
      type: z.string(),
      power: z.enum(['電池', '汽油引擎']).nullable(),
      /** 去背主圖 */
      image: image(),
      /** 使用情境照 */
      gallery: z.array(image()).default([]),
      /** 卡片和產品頁頂端顯示的重點規格，最多 4 項 */
      keySpecs: z.array(spec).max(4),
      /** 完整規格表；title 為 null 的是主規格，其他是附屬設備（例如充電站） */
      specs: z.array(z.object({ title: z.string().nullable(), items: z.array(spec) })),
      /** 卡片上的一句定位（18 字左右），只寫規格查得到的事實；配件耗材留空 */
      tagline: z.string().default(''),
      /** 一句話介紹。商搜站自己的文字，不可照抄官網；空字串代表還沒寫 */
      summary: z.string(),
      /** 產品特色。商搜站自己的文字；「重點：說明」格式時，冒號前的重點會加粗 */
      features: z.array(z.string()),
      /** 適合的場地，產品頁標題下方顯示；配件耗材留空 */
      scenes: z.array(z.string()).default([]),
      youtube: z.string().nullable(),
      /** 官網上的電子型錄 PDF */
      catalogPdf: z.string().url().nullable(),
      officialUrl: z.string().url(),
      /** 首頁「熱門機型」 */
      popular: z.boolean(),
      /** 同分類內的排序，小的在前 */
      sort: z.number(),
    }),
});

export const collections = { products };
