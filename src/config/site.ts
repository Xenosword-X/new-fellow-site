// 全站設定。正式版與預覽版的差異都集中在這裡。

export const SITE_MODE = __SITE_MODE__;
export const isPreview = SITE_MODE === 'preview';

export const site = {
  name: '飛樂科技',
  /** GTM 容器：舊站每頁都有 GTM-KM4K2BF，新站是否沿用待 1111 確認，確認前不載入。預覽版一律不載入。 */
  gtmId: null as string | null,
  /**
   * 詢價車送出的 FormSubmit 接口。
   * 正式版：收件信箱啟用後，改用 FormSubmit 提供的隨機代碼，不在原始碼露出信箱。
   * 預覽版：送到測試信箱，不寄給飛樂業務。
   */
  quoteEndpoint: {
    production: '', // 待廠商提供收件信箱並完成啟用
    preview: '', // 待設定測試信箱
  },
};

export const quoteEndpoint = isPreview ? site.quoteEndpoint.preview : site.quoteEndpoint.production;
export const gtmId = isPreview ? null : site.gtmId;

/** 站內網址：加上 base，例如 url('product/db660.html') → /web/fellow/product/db660.html */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** 正式站的完整網址，給 canonical 與 og:url 用。預覽版也指向正式站，避免和正式站互搶。 */
export function productionUrl(path = ''): string {
  const clean = path.replace(/^\//, '');
  return `${__PROD_ORIGIN__}${__PROD_BASE__}/${clean}`;
}
