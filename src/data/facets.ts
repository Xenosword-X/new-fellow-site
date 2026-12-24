// 分類頁的篩選與排序。篩選條件全部從產品規格算出來，不另外人工標記：
// 場地面積、類型、動力、寬度級距。面積沿用選機小幫手的規則（selector.ts），兩邊建議才會一致。某個條件在分類裡只有一種值（例如洗地機全部是電池式）就不顯示。
import type { CollectionEntry } from 'astro:content';
import type { CategoryId } from './categories';
import { areas, machines, type Area } from './selector';

type Product = CollectionEntry<'products'>['data'];

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}
export interface Facet {
  /** 網址參數與 data 屬性的名稱 */
  key: 'area' | 'type' | 'power' | 'width';
  label: string;
  /** 標題下方的小字說明 */
  hint?: string;
  options: FacetOption[];
}
export interface SortOption {
  value: string;
  label: string;
}

/** 寬度級距（公釐）：[上限, 標籤]，最後一級沒有上限。級距依各分類實際機型的寬度分布訂。 */
const widthBuckets: Partial<Record<CategoryId, { id: string; max: number; label: string }[]>> = {
  scrubbers: [
    { id: 's', max: 600, label: '60 公分以下' },
    { id: 'm', max: 800, label: '60～80 公分' },
    { id: 'l', max: Infinity, label: '80 公分以上' },
  ],
  sweepers: [
    { id: 's', max: 700, label: '70 公分以下' },
    { id: 'm', max: 1200, label: '70～120 公分' },
    { id: 'l', max: Infinity, label: '120 公分以上' },
  ],
  robots: [
    { id: 's', max: 700, label: '70 公分以下' },
    { id: 'm', max: 1100, label: '70～110 公分' },
    { id: 'l', max: Infinity, label: '110 公分以上' },
  ],
};

const num = (s: string) => Number(s.replace(/,/g, ''));

/** 重點規格裡的寬度，換成公釐。'1,140 mm'、'100cm'、'540mm / 580mm'（取第一個）都能讀。 */
export function widthMm(p: Product): number | null {
  const spec = p.keySpecs.find((s) => s.label.includes('寬度'));
  const m = spec?.value.match(/([\d,.]+)\s*(mm|cm)/i);
  if (!m) return null;
  return m[2].toLowerCase() === 'cm' ? num(m[1]) * 10 : num(m[1]);
}

/** 重點規格裡的寬度名稱（清洗寬度、清掃寬度、清潔寬度） */
export function widthLabel(products: Product[]): string {
  return products.flatMap((p) => p.keySpecs).find((s) => s.label.includes('寬度'))?.label ?? '寬度';
}

/** 每小時清潔面積（平方公尺） */
export function efficiency(p: Product): number | null {
  const spec = p.keySpecs.find((s) => s.label.includes('效率'));
  const m = spec?.value.match(/([\d,.]+)\s*(平方公尺|m²)/);
  return m ? num(m[1]) : null;
}

export function widthBucket(category: CategoryId, p: Product): string | null {
  const w = widthMm(p);
  const buckets = widthBuckets[category];
  if (w === null || !buckets) return null;
  return buckets.find((b) => w < b.max)!.id;
}

/** 小幫手每種面積只列前幾台，篩選要列出所有適合的：DB-33 每小時約 1,450 坪，500～2,000 坪也用得上 */
const extraAreas: Record<string, Area[]> = { 'db-33': ['m'] };

/** 適合的場地面積，一台可以有好幾級：小幫手在這個面積會推薦的機型就算適合 */
export function areasFor(id: string): Area[] {
  const tables = Object.values(machines).flatMap((ops) => Object.values(ops));
  return areas
    .map((a) => a.id)
    .filter((a) => extraAreas[id]?.includes(a) || tables.some((t) => t[a].includes(id)));
}

/** 卡片上的篩選屬性。面積可能有多個值，用空格隔開 */
export function facetValues(category: CategoryId, p: Product) {
  return {
    area: areasFor(p.id).join(' '),
    type: p.type,
    power: p.power ?? '',
    width: widthBucket(category, p) ?? '',
  };
}

const powerLabel: Record<string, string> = { 電池: '電池式', 汽油引擎: '汽油引擎式' };

export function buildFacets(category: CategoryId, products: Product[]): Facet[] {
  const count = (pick: (p: Product) => string | null | undefined) => {
    const map = new Map<string, number>();
    for (const p of products) {
      const v = pick(p);
      if (v) map.set(v, (map.get(v) ?? 0) + 1);
    }
    return map;
  };

  const facets: Facet[] = [];

  const areaOptions = areas
    .map((a) => ({ value: a.id, label: a.label, count: products.filter((p) => areasFor(p.id).includes(a.id)).length }))
    .filter((o) => o.count > 0);
  if (areaOptions.length > 1) {
    facets.push({ key: 'area', label: '場地面積', hint: '粗估參考，實際依現場評估', options: areaOptions });
  }

  const types = count((p) => p.type);
  if (types.size > 1) {
    facets.push({
      key: 'type',
      label: '類型',
      options: [...types].map(([value, n]) => ({ value, label: value, count: n })),
    });
  }

  const powers = count((p) => p.power);
  if (powers.size > 1) {
    facets.push({
      key: 'power',
      label: '動力',
      options: [...powers].map(([value, n]) => ({ value, label: powerLabel[value] ?? value, count: n })),
    });
  }

  const buckets = widthBuckets[category];
  if (buckets) {
    const widths = count((p) => widthBucket(category, p));
    if (widths.size > 1) {
      facets.push({
        key: 'width',
        label: widthLabel(products),
        options: buckets
          .filter((b) => widths.has(b.id))
          .map((b) => ({ value: b.id, label: b.label, count: widths.get(b.id)! })),
      });
    }
  }

  return facets;
}

/** 排序選項。價格不公開，所以沒有價格排序；沒有寬度、效率資料的分類（配件）只有推薦。 */
export function buildSorts(products: Product[]): SortOption[] {
  const sorts: SortOption[] = [{ value: 'recommended', label: '推薦' }];
  if (products.some((p) => widthMm(p) !== null)) {
    sorts.push({ value: 'width', label: `${widthLabel(products)}：大到小` });
  }
  if (products.some((p) => efficiency(p) !== null)) {
    sorts.push({ value: 'efficiency', label: '清潔效率：高到低' });
  }
  return sorts;
}
