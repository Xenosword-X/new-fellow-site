// 詢價車資料：存在瀏覽器的 localStorage，不需要後端。
// 任何變動都會發出 'quote:change' 事件，頁首件數、詢價車頁面都聽這個事件更新。

export interface QuoteItem {
  id: string;
  name: string;
  qty: number;
}

const KEY = 'fellow-quote-v1';
export const MAX_QTY = 99;

function clampQty(qty: number): number {
  return Math.min(MAX_QTY, Math.max(1, Math.round(qty) || 1));
}

export function getItems(): QuoteItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((i) => i && typeof i.id === 'string' && typeof i.name === 'string')
      .map((i) => ({ id: i.id, name: i.name, qty: clampQty(Number(i.qty)) }));
  } catch {
    return [];
  }
}

function save(items: QuoteItem[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // 無痕模式或儲存空間滿了：這次操作不保存，但頁面不要壞掉
  }
  window.dispatchEvent(new CustomEvent('quote:change', { detail: items }));
}

export function addItem(id: string, name: string, qty = 1): void {
  const items = getItems();
  const found = items.find((i) => i.id === id);
  if (found) found.qty = clampQty(found.qty + qty);
  else items.push({ id, name, qty: clampQty(qty) });
  save(items);
}

export function setQty(id: string, qty: number): void {
  save(getItems().map((i) => (i.id === id ? { ...i, qty: clampQty(qty) } : i)));
}

export function removeItem(id: string): void {
  save(getItems().filter((i) => i.id !== id));
}

export function clearItems(): void {
  save([]);
}

/** 詢價車裡有幾種品項（不是總數量） */
export function countItems(): number {
  return getItems().length;
}

// 其他分頁改了詢價車，這個分頁也跟著更新
window.addEventListener('storage', (e) => {
  if (e.key === KEY) window.dispatchEvent(new CustomEvent('quote:change', { detail: getItems() }));
});
