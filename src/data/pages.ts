// 分類頁以外的固定頁面路徑，導覽列、頁尾、按鈕都從這裡取，改網址只要改一個地方。
export const pages = {
  quote: 'quote.html',
  /**
   * 全站「預約到府試機」：連到服務頁的試機說明，再由那裡來電或 LINE 預約。
   * （詢價車不寄信後，2026-12-21 從 quote.html#demo 改過來；詢價車的 #demo 自動勾選仍保留）
   */
  demo: 'service.html#demo',
  privacy: 'privacy.html',
  /** 機型比較（noindex，網址可帶 ?ids=db660,db860） */
  compare: 'compare.html',
  service: 'service.html',
  about: 'about.html',
  /** 關於飛樂頁的服務據點段落 */
  locations: 'about.html#locations',
  /** 服務頁的孤兒機檢修段落 */
  orphan: 'service.html#orphan',
};

/**
 * 商搜網「搜情報」上的選購文章（2026-12-22 上線）。商搜網站本身不放選購文章，避免和搜情報互搶關鍵字，
 * 分類頁、首頁與頁尾改連到這裡。文章改標題時，title 和 label 要一起更新。
 */
export interface Article {
  category: 'scrubbers' | 'sweepers';
  /** 卡片標題 */
  title: string;
  /** 頁尾用的短標題 */
  label: string;
  blurb: string;
  url: string;
}
export const articles: Article[] = [
  {
    category: 'scrubbers',
    title: '2027 洗地機推薦：家用、商用洗地機怎麼挑？',
    label: '2027 洗地機推薦',
    blurb: '家用和商用差在哪、規格怎麼看、影響價格的因素，以及地板材質和保養重點。',
    url: 'https://trade.1111.com.tw/News?nid=4310&classify=1001',
  },
  {
    category: 'sweepers',
    title: '2027 掃地機推薦：掃地機器人、工業掃地機怎麼挑？',
    label: '2027 掃地機推薦',
    blurb: '掃地機器人和工業掃地機差在哪、清掃面積怎麼估算、電池式或汽油式怎麼選，以及保養重點。',
    url: 'https://trade.1111.com.tw/News?nid=4311&classify=1001',
  },
];
