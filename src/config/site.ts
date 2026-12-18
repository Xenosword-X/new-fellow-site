// 全站設定。正式版與預覽版的差異都集中在這裡。

export const SITE_MODE = __SITE_MODE__;
export const isPreview = SITE_MODE === 'preview';

export const site = {
  name: '飛樂科技',
  legalName: '飛樂科技有限公司',
  /** 聯絡資訊以官網為準（https://www.fellow.com.tw/contact） */
  phone: { display: '02-2291-5309', tel: '+886222915309' },
  email: 'info@fellow.com.tw',
  /** 廠商確認就是這個個人帳號格式的連結（2026-12 第二輪確認），沒有官方帳號 @ID，所以不能預填詢問的機型 */
  lineUrl: 'https://line.me/ti/p/~fellowsales01',
  officialUrl: 'https://www.fellow.com.tw/',
  /** 1987 年第一台自行研發的掃地機（26-G）誕生，見官網「關於我們」 */
  foundingYear: 1987,
  /** 新版 2027 年 1 月上線，廠商要求全站年份寫 2027：頁尾版權年與「近 N 年」至少用這一年 */
  launchYear: 2027,
  /**
   * 傳真：台中和台南共用 06-253-7786，廠商確認沒有誤植（2026-12 第二輪確認）。
   * note：關於飛樂頁顯示的據點說明，依官網沿革（1993 台南廠暨南區售後服務站、2016 台中分公司）。
   */
  offices: [
    { name: '台北', address: '新北市五股區五福路33巷5號', phone: '02-2291-5309', tel: '+886222915309', fax: '02-2292-5134', note: '' },
    { name: '台中', address: '台中市神岡區神洲路458巷78號', phone: '04-2563-4922', tel: '+886425634922', fax: '06-253-7786', note: '台中分公司（2016 年成立）' },
    { name: '台南', address: '台南市永康區鹽信街146巷39號', phone: '06-253-6611', tel: '+88662536611', fax: '06-253-7786', note: '台南廠暨南區售後服務站（1993 年成立）' },
  ],
  /** GTM 容器：沿用舊站的 GTM-KM4K2BF，維持 1111 原本的追蹤。預覽版一律不載入。 */
  gtmId: 'GTM-KM4K2BF' as string | null,
  /**
   * 詢價車用 EmailJS 寄信。收件人寫死在 EmailJS 的範本裡，不從前端傳。
   * 公開金鑰本來就會出現在前端，放在這裡沒關係。
   * 正式版範本寄給廠商；預覽版範本寄到測試信箱，不寄給廠商。
   */
  emailjs: {
    publicKey: '', // 待註冊 EmailJS
    serviceId: '', // 連結專案用 Gmail 後取得
    templateId: {
      production: '', // 範本 1：寄給廠商
      preview: '', // 範本 2：寄到測試信箱
    },
  },
};

/** 頁面上顯示的年份：建置當年和上線年取較大的，2026 年底建置也會顯示 2027 */
export const siteYear = Math.max(new Date().getFullYear(), site.launchYear);

// 本機開發和預覽版都寄到測試信箱，只有正式版寄給廠商
export const emailjsTemplateId =
  isPreview || import.meta.env.DEV ? site.emailjs.templateId.preview : site.emailjs.templateId.production;
// 本機開發和預覽版都不載入 GTM，避免測試資料混進正式數據
export const gtmId = isPreview || import.meta.env.DEV ? null : site.gtmId;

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
