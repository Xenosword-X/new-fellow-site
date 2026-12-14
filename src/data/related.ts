// 產品頁的「常用耗材」和「相似機型」。
import type { CollectionEntry } from 'astro:content';

type Product = CollectionEntry<'products'>;

/** 各分類常用的耗材。只列通用品項，實際尺寸依機型不同，詢價時由業務確認 */
const consumablesByCategory: Record<string, string[]> = {
  scrubbers: ['squeegee-blades', 'scrub-pads', 'nylon-brush', 'fc-110'],
  sweepers: ['main-brush', 'side-brush'],
};

/** 配件耗材適用的機器分類 */
const machinesForAccessoryType: Record<string, string> = {
  清潔劑: 'scrubbers',
  洗地機耗材: 'scrubbers',
  掃地機耗材: 'sweepers',
};

export function consumablesFor(product: Product, all: Product[]): Product[] {
  const ids = consumablesByCategory[product.data.category] ?? [];
  return ids.map((id) => all.find((p) => p.data.id === id)).filter((p): p is Product => Boolean(p));
}

/** 相似機型：同分類、排序相近的優先，最多 4 項。配件耗材頁改列適用的機器 */
export function similarTo(product: Product, all: Product[], limit = 4): Product[] {
  const d = product.data;
  if (d.category === 'accessories') {
    const cat = machinesForAccessoryType[d.type];
    return all
      .filter((p) => p.data.category === cat)
      .sort((a, b) => Number(b.data.popular) - Number(a.data.popular) || a.data.sort - b.data.sort)
      .slice(0, limit);
  }
  return all
    .filter((p) => p.data.category === d.category && p.data.id !== d.id)
    .sort((a, b) => Math.abs(a.data.sort - d.sort) - Math.abs(b.data.sort - d.sort))
    .slice(0, limit);
}
