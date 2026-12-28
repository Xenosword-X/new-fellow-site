// 產品分類。網址：category/<slug>.html
export const categoryIds = ['scrubbers', 'sweepers', 'robots', 'accessories'] as const;
export type CategoryId = (typeof categoryIds)[number];

export interface Category {
  id: CategoryId;
  /** 網址代號 */
  slug: string;
  /** 導覽列與麵包屑用的短名稱，也是分類頁主打的關鍵字 */
  name: string;
  /** 下拉選單和分類卡片上的一句說明 */
  blurb: string;
}

export const categories: Category[] = [
  { id: 'scrubbers', slug: 'floor-scrubbers', name: '洗地機', blurb: '刷洗、吸水一次完成，適合油污與大面積硬地坪' },
  { id: 'sweepers', slug: 'floor-sweepers', name: '掃地機', blurb: '灰塵、砂石、碎屑乾式清掃，室內外都能用' },
  { id: 'robots', slug: 'cleaning-robots', name: '清潔機器人', blurb: '自主規劃路線，夜間無人清潔' },
  { id: 'accessories', slug: 'accessories', name: '配件耗材', blurb: '刷盤、膠條、清潔劑，原廠供應' },
];

export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id)!;
export const categoryPath = (c: Category) => `category/${c.slug}.html`;

/** 「分類・類型」標籤；類型和分類同名時（例如清潔機器人）只寫一次 */
export const typeLabel = (id: CategoryId, type: string) => {
  const name = categoryById(id).name;
  return type === name ? name : `${name}・${type}`;
};

/**
 * 標題用的產品名稱，把主要關鍵字放最前面：「自動洗地機 CB-21」→「洗地機(自動)-CB-21」。
 * 產品頁 H1 和商品卡片標題用；清潔機器人與配件維持原名，詢價單、比較表也用原名。
 */
export const productHeading = (name: string) => name.replace(/^(自動|駕駛式)(洗地機|掃地機) (.+)$/, '$2($1)-$3');
