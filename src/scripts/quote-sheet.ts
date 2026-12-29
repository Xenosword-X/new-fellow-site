// 詢價單：只在使用者的畫面上整理出來，不寄出。給畫面上的詢價單、「複製」和「用 LINE 傳」共用。
// 選機小幫手的「用 LINE 詢價」也在這裡整理文字。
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

/** 整份詢價單的文字版，給「複製詢價單」和「用 LINE 傳送」 */
export function quoteText(items: QuoteItem[], f: QuoteForm, date: string): string {
  const lines = [`【飛樂科技 詢價單】${date}`, '詢價品項：'];
  lines.push(...(items.length ? items.map((i) => `・${i.name} × ${i.qty}`) : ['・未指定機型']));
  for (const [k, v] of needsRows(f)) lines.push(`${k}：${v}`);
  lines.push('（來自 1111 商搜網）');
  return lines.join('\n');
}

/** 選機小幫手的結果，給「用 LINE 詢價」。rows 是客人的回答，names 是建議先看的機型 */
export function selectorText(rows: [string, string][], names: string[]): string {
  return [
    '【飛樂科技 選機詢價】',
    ...rows.map(([k, v]) => `${k}：${v}`),
    '小幫手建議：',
    ...names.map((n) => `・${n}`),
    '（來自 1111 商搜網）',
  ].join('\n');
}
