// 詢價單送出：用 EmailJS 寄到廠商信箱。收件人寫死在 EmailJS 範本裡，這裡只送內容。
import { send } from '@emailjs/browser';
import type { QuoteItem } from './quote-store';

export interface QuoteForm {
  company: string;
  name: string;
  phone: string;
  email: string;
  sites: string[];
  area: string;
  message: string;
  demo: boolean;
}

export interface EmailjsConfig {
  publicKey: string;
  serviceId: string;
  templateId: string;
}

export const isConfigured = (c: EmailjsConfig) => Boolean(c.publicKey && c.serviceId && c.templateId);

/** 詢價品項的文字版，寄信和「複製詢價內容」共用 */
export function itemsText(items: QuoteItem[]): string {
  return items.length ? items.map((i) => `・${i.name} × ${i.qty}`).join('\n') : '（未指定機型）';
}

/** 整份詢價單的文字版，給失敗時複製、改用 LINE 傳送 */
export function quoteText(items: QuoteItem[], f: Partial<QuoteForm>): string {
  const lines = ['【飛樂商搜站詢價】', '詢價品項：', itemsText(items)];
  if (f.company) lines.push(`公司名稱：${f.company}`);
  if (f.name) lines.push(`聯絡人：${f.name}`);
  if (f.phone) lines.push(`電話：${f.phone}`);
  if (f.email) lines.push(`Email：${f.email}`);
  if (f.sites?.length) lines.push(`使用場域：${f.sites.join('、')}`);
  if (f.area) lines.push(`清潔面積：${f.area} 坪`);
  if (f.demo) lines.push('希望預約到府試機');
  if (f.message) lines.push(`需求說明：${f.message}`);
  return lines.join('\n');
}

function subject(items: QuoteItem[], f: QuoteForm): string {
  const who = f.company || f.name;
  const what = items.length
    ? `${items[0].name}${items.length > 1 ? ` 等 ${items.length} 項` : ''}`
    : f.demo
      ? '預約到府試機'
      : '一般詢問';
  return `商搜站詢價：${what}（${who}）`;
}

export async function sendQuote(config: EmailjsConfig, items: QuoteItem[], f: QuoteForm): Promise<void> {
  if (!isConfigured(config)) throw new Error('not-configured');
  await send(
    config.serviceId,
    config.templateId,
    {
      subject: subject(items, f),
      items: itemsText(items),
      item_count: items.length,
      company: f.company || '—',
      name: f.name,
      phone: f.phone,
      email: f.email || '—',
      // 範本的 Reply-To 設成 {{reply_to}}：有填 Email 時，業務按回覆就是回給客人
      reply_to: f.email || '',
      sites: f.sites.join('、') || '—',
      area: f.area ? `${f.area} 坪` : '—',
      demo: f.demo ? '是' : '否',
      message: f.message || '—',
      page_url: location.href,
    },
    {
      publicKey: config.publicKey,
      blockHeadless: true,
      // 同一個瀏覽器 15 秒內只能送一次
      limitRate: { id: 'quote', throttle: 15000 },
    },
  );
}
