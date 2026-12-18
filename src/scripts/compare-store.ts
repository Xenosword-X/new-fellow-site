// 機型比較清單：存在瀏覽器的 localStorage，和詢價車一樣不需要後端。
// 只能放同一類機型（洗地機、掃地機、清潔機器人各自比較），最多 3 台。
// 任何變動都會發出 'compare:change' 事件，比較列、比較按鈕、比較頁都聽這個事件更新。

export interface CompareItem {
  id: string;
  name: string;
  category: string;
  /** 比較列上的縮圖網址 */
  img: string;
}

const KEY = 'fellow-compare-v1';
export const MAX_COMPARE = 3;

export function getCompare(): CompareItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    const items = raw.filter(
      (i) => i && typeof i.id === 'string' && typeof i.name === 'string' && typeof i.category === 'string',
    ) as CompareItem[];
    // 資料被改壞時，只留第一台的分類，並且最多 3 台
    const cat = items[0]?.category;
    return items
      .filter((i) => i.category === cat)
      .slice(0, MAX_COMPARE)
      .map((i) => ({ id: i.id, name: i.name, category: i.category, img: typeof i.img === 'string' ? i.img : '' }));
  } catch {
    return [];
  }
}

export function setCompare(items: CompareItem[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // 無痕模式或儲存空間滿了：這次操作不保存，但頁面不要壞掉
  }
  window.dispatchEvent(new CustomEvent('compare:change', { detail: items }));
}

export type AddResult = 'added' | 'full' | 'other-category';

/** 加入比較。滿了或分類不同時不加入，回傳原因讓畫面提示 */
export function addCompare(item: CompareItem): AddResult {
  const items = getCompare();
  if (items.some((i) => i.id === item.id)) return 'added';
  if (items.length && items[0].category !== item.category) return 'other-category';
  if (items.length >= MAX_COMPARE) return 'full';
  setCompare([...items, item]);
  return 'added';
}

export function removeCompare(id: string): void {
  setCompare(getCompare().filter((i) => i.id !== id));
}

export function clearCompare(): void {
  setCompare([]);
}

export function inCompare(id: string): boolean {
  return getCompare().some((i) => i.id === id);
}

// 其他分頁改了比較清單，這個分頁也跟著更新
window.addEventListener('storage', (e) => {
  if (e.key === KEY) window.dispatchEvent(new CustomEvent('compare:change', { detail: getCompare() }));
});
