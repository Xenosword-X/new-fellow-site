// 1111 商搜網「搜情報」上的文章。商搜網站本身不放文章內容，避免和搜情報互搶關鍵字，只連過去。
//
// 新增文章：在 articles 加一筆就好，「最新情報」頁會依日期自動排序（新的在前）。
import type { ImageMetadata } from 'astro';
import costcoPhoto from '../assets/products/cb-21d-effect-01.webp';
import scrubbersPhoto from '../assets/home/cat-scrubbers.jpg';
import sweepersPhoto from '../assets/home/cat-sweepers.jpg';
import robotsPhoto from '../assets/home/cat-robots.jpg';

type Topic = 'scrubbers' | 'sweepers' | 'robots';

export interface Article {
  topic: Topic;
  /** 發布日期 YYYY-MM-DD，照搜情報頁面上的日期 */
  date: string;
  /** 卡片標題。同一個主題有好幾篇時，標題要錯開，不要都寫「洗地機推薦」 */
  title: string;
  blurb: string;
  url: string;
  /** 不填就用該主題的預設照片 */
  image?: ImageMetadata;
  /**
   * 主推文章才填：頁尾用的短標題。填了會出現在首頁「選購文章」、頁尾和對應的分類頁，
   * 每個主題只留一篇（例如 2028 版上線後，把 2027 版的 label 拿掉）
   */
  label?: string;
}

export const topics: Record<Topic, { name: string; image: ImageMetadata }> = {
  scrubbers: { name: '洗地機', image: scrubbersPhoto },
  sweepers: { name: '掃地機', image: sweepersPhoto },
  robots: { name: '清潔機器人', image: robotsPhoto },
};

const list: Article[] = [
  {
    topic: 'scrubbers',
    date: '2026-12-22',
    title: '2027 洗地機推薦：家用、商用洗地機怎麼挑？',
    label: '2027 洗地機推薦',
    blurb: '家用和商用差在哪、規格怎麼看、影響價格的因素，以及地板材質和保養重點。',
    url: 'https://trade.1111.com.tw/News?nid=4310&classify=1001',
  },
  {
    topic: 'sweepers',
    date: '2026-12-22',
    title: '2027 掃地機推薦：掃地機器人、工業掃地機怎麼挑？',
    label: '2027 掃地機推薦',
    blurb: '掃地機器人和工業掃地機差在哪、清掃面積怎麼估算、電池式或汽油式怎麼選，以及保養重點。',
    url: 'https://trade.1111.com.tw/News?nid=4311&classify=1001',
  },
  {
    topic: 'scrubbers',
    date: '2026-07-22',
    title: '連 Costco 都在賣大型洗地機，工廠和大樓為什麼需要？',
    blurb: '從賣場熱銷的大型洗地機談起，看家用機種有哪些新功能，以及大坪數場地為什麼要用工業洗地機。',
    url: 'https://trade.1111.com.tw/News?nid=4260&classify=1001',
    image: costcoPhoto,
  },
];

/** 全部文章，新的在前；同一天照上面的順序 */
export const articles = [...list].sort((a, b) => b.date.localeCompare(a.date));

/** 主推文章：首頁、頁尾、分類頁用 */
export const guideArticles = articles.filter((a) => a.label);
