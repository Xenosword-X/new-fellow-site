// 分類頁以外的固定頁面路徑，導覽列、頁尾、按鈕都從這裡取，改網址只要改一個地方。
export const pages = {
  quote: 'quote.html',
  /** 詢價車並自動勾選「我想預約到府試機」 */
  demo: 'quote.html#demo',
  privacy: 'privacy.html',
};

/** 選購指南。題目之後用 SERP 逆向工程定案，這裡先放暫定的網址和導覽名稱 */
export const guides = [
  { path: 'guide/floor-scrubber.html', label: '洗地機選購指南' },
  { path: 'guide/floor-sweeper.html', label: '掃地機選購指南' },
];
