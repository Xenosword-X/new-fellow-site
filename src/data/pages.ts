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
 * 商搜網「搜情報」上的選購文章。商搜網站本身不放選購文章（避免和搜情報互搶關鍵字），
 * 分類頁與頁尾改連到這裡。url 還沒有就留空，留空的不會顯示。
 */
export const articles: { category: 'scrubbers' | 'sweepers'; label: string; url: string }[] = [
  { category: 'scrubbers', label: '洗地機怎麼挑？家用、商用洗地機一次看懂', url: '' },
  { category: 'sweepers', label: '掃地機怎麼挑？掃地機器人與工業掃地機比較', url: '' },
];
export const publishedArticles = articles.filter((a) => a.url);
