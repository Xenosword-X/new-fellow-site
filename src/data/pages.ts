// 分類頁以外的固定頁面路徑，導覽列、頁尾、按鈕都從這裡取，改網址只要改一個地方。
export const pages = {
  /** 全部商品（product/index.html），頁內可搜尋 */
  products: 'product/',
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
  /** 最新情報：搜情報文章清單，文章資料在 src/data/articles.ts */
  news: 'news.html',
  /** 常見問題：內容在 src/data/faqs.ts */
  faq: 'faq.html',
  /** 關於飛樂頁的服務據點段落 */
  locations: 'about.html#locations',
  /** 服務頁的維修與服務據點段落 */
  repair: 'service.html#repair',
  /** 服務頁的孤兒機檢修段落 */
  orphan: 'service.html#orphan',
};
