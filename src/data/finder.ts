// 首頁「依場地快速找機型」的建議表：場地 × 清潔面積 → 建議先看的機型（產品代號，依建議順序）。
// 依各機型的清潔效率與類型排出的起點，實際機型仍由業務到現場評估。廠商若有不同建議，改這張表就好。

export const finderSites = [
  { id: 'factory', label: '工廠、倉儲' },
  { id: 'parking', label: '停車場' },
  { id: 'retail', label: '商場、賣場' },
  { id: 'care', label: '醫院、學校' },
] as const;

export const finderAreas = [
  { id: 's', label: '500 坪以下' },
  { id: 'm', label: '500～2,000 坪' },
  { id: 'l', label: '2,000 坪以上' },
] as const;

export type FinderSite = (typeof finderSites)[number]['id'];
export type FinderArea = (typeof finderAreas)[number]['id'];

export const finderTable: Record<FinderSite, Record<FinderArea, string[]>> = {
  // 油污、粉塵都有：洗地機＋掃地機
  factory: {
    s: ['cb-21d', '36-b', 'db660'],
    m: ['db660', 'd-36b', 'db860'],
    l: ['db860', 'd2', 'db-33'],
  },
  // 灰塵、砂石、落葉為主：掃地機優先，汽油款不受充電限制
  parking: {
    s: ['36-b', '36-g', 'cb-21d'],
    m: ['d-36b', '36-g', 'db660'],
    l: ['d2', 'd-48b', 'db860'],
  },
  // 營業時間外清潔、要安靜：洗地機＋室內清潔機器人（S100-N 是戶外掃地機型，不放這裡）
  retail: {
    s: ['cb-21d', 'mix1', 'sc50'],
    m: ['sc50', 'db660', 'sc80'],
    l: ['sc80', 'db860', 'db-33'],
  },
  // 走道多、要安靜：小型洗地機＋清潔機器人
  care: {
    s: ['cb-21d', 'mix1', 'cb-21'],
    m: ['sc50', 'db660', 'mix1'],
    l: ['sc80', 'db860', 'sc50'],
  },
};
