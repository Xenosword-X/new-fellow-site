// 詢價單：只在使用者的畫面上整理出來，不寄出。給「複製」「用 LINE 傳」和「通話提示」共用。
import type { QuoteItem } from './quote-store';

export interface QuoteForm {
  sites: string[];
  area: string;
  floors: string[];
  message: string;
  demo: boolean;
}

/** 有沒有填任何場地需求 */
export const hasNeeds = (f: QuoteForm) => Boolean(f.sites.length || f.area || f.floors.length || f.message || f.demo);

/** 詢價品項，例如「駕駛式洗地機 DB660 × 2、菜瓜布 × 3」（配件不一定論台，統一用 ×） */
export function itemsInline(items: QuoteItem[]): string {
  return items.map((i) => `${i.name} × ${i.qty}`).join('、');
}

/** 詢價單的場地需求，依序列出有填的欄位 */
export function needsRows(f: QuoteForm): [string, string][] {
  const rows: [string, string][] = [];
  if (f.sites.length) rows.push(['使用場域', f.sites.join('、')]);
  if (f.area) rows.push(['清潔面積', `約 ${f.area} 坪`]);
  if (f.floors.length) rows.push(['地面材質', f.floors.join('、')]);
  if (f.demo) rows.push(['到府試機', '希望預約免費到府試機']);
  if (f.message) rows.push(['需求說明', f.message]);
  return rows;
}

/** 打電話時可以照著說的一段話 */
export function callScript(items: QuoteItem[], f: QuoteForm): string {
  const parts = [
    items.length
      ? `您好，我在 1111 商搜網看到${itemsInline(items)}，想詢問報價。`
      : '您好，我在 1111 商搜網看到飛樂的清潔機，想詢問適合的機型與報價。',
  ];
  const where = [f.sites.length ? `場地是${f.sites.join('、')}` : '', f.area ? `大約 ${f.area} 坪` : '']
    .filter(Boolean)
    .join('，');
  if (where) parts.push(`${where}。`);
  if (f.demo) parts.push('也想預約到府試機。');
  return parts.join('');
}

/** 整份詢價單的文字版，給「複製詢價單」和「用 LINE 傳送」 */
export function quoteText(items: QuoteItem[], f: QuoteForm, date: string): string {
  const lines = [`【飛樂科技 詢價單】${date}`, '詢價品項：'];
  lines.push(...(items.length ? items.map((i) => `・${i.name} × ${i.qty}`) : ['・未指定機型']));
  for (const [k, v] of needsRows(f)) lines.push(`${k}：${v}`);
  lines.push('（來自 1111 商搜網）');
  return lines.join('\n');
}
