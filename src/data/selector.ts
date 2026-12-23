// 選機小幫手：問題、推薦規則和家用挑選條件。首頁和洗地機、掃地機分類頁共用。
// 規則依 products.json 的類型、清潔效率與適用場地排出，是「先看哪幾台」的起點，實際機型由業務到現場評估。
// 廠商若有不同建議：改哪台先看 → machines、prefer；某個場地不推某台 → exclude；推薦理由 → reasons。

export const places = [
  { id: 'factory', label: '工廠、倉儲' },
  { id: 'parking', label: '停車場' },
  { id: 'mall', label: '商場、賣場' },
  { id: 'shop', label: '店面、辦公室' },
  { id: 'care', label: '醫院、學校' },
  { id: 'outdoor', label: '戶外空地、園區' },
  { id: 'home', label: '住家' },
] as const;

export const dirts = [
  { id: 'wet', label: '油污、水漬、腳印' },
  { id: 'dry', label: '灰塵、砂石、碎屑' },
  { id: 'both', label: '兩種都有' },
] as const;

export const areas = [
  { id: 's', label: '500 坪以下' },
  { id: 'm', label: '500～2,000 坪' },
  { id: 'l', label: '2,000 坪以上' },
] as const;

export const ops = [
  { id: 'walk', label: '人推著走' },
  { id: 'ride', label: '坐著開' },
  { id: 'auto', label: '機器人自動清潔' },
] as const;

export type Place = (typeof places)[number]['id'];
export type Dirt = (typeof dirts)[number]['id'];
export type Area = (typeof areas)[number]['id'];
export type Op = (typeof ops)[number]['id'];
export interface Answers {
  place: Exclude<Place, 'home'>;
  dirt: Dirt;
  area: Area;
  /** any：客人選「不確定」 */
  op: Op | 'any';
}

type Kind = 'wash' | 'sweep' | 'outdoor';

/** 清潔方式 × 操作方式 × 面積 → 建議先看的機型（依建議順序）。空的代表這個組合沒有合適機型，不會出現在選項裡 */
export const machines: Record<Kind, Record<Op, Record<Area, string[]>>> = {
  wash: {
    walk: { s: ['cb-21d', 'cb-21'], m: ['cb-21d'], l: [] },
    ride: { s: ['db660'], m: ['db660', 'db860'], l: ['db860', 'db-33'] },
    auto: { s: ['mix1', 'sc50'], m: ['sc50', 'sc80'], l: ['sc80'] },
  },
  sweep: {
    walk: { s: ['36-b', '26-b'], m: ['36-b'], l: [] },
    ride: { s: ['d-36b'], m: ['d-36b', 'd-48b'], l: ['d2', 'd-48b'] },
    auto: { s: ['mix1', 'sc50'], m: ['sc50', 'sc80'], l: ['sc80'] },
  },
  // 戶外通風，汽油款不受充電限制；S100-N 是戶外掃地機器人
  outdoor: {
    walk: { s: ['36-g', '26-g'], m: ['36-g', '36-b'], l: [] },
    ride: { s: ['d-36b'], m: ['d-48b', 'd-36b'], l: ['d2', 'd-48b'] },
    auto: { s: ['s100-n'], m: ['s100-n'], l: ['s100-n'] },
  },
};

/** 某個場地不推薦的機型（規格上的適用場地沒有這一類） */
const exclude: Partial<Record<Place, string[]>> = {
  factory: ['mix1'],
  parking: ['mix1', 'sc50', 'sc80'],
  shop: ['sc80'],
};

/** 某個場地優先看的機型：走道較窄，先看機身窄的 */
const prefer: Partial<Record<Place, string>> = { shop: '26-b', care: '26-b' };

/** 客人選「不確定」時，依面積先看哪種操作方式 */
const opOrder: Record<Area, Op[]> = {
  s: ['walk', 'auto', 'ride'],
  m: ['ride', 'walk', 'auto'],
  l: ['ride', 'auto', 'walk'],
};

const pick = (kind: Kind, op: Op, a: Pick<Answers, 'place' | 'area'>) =>
  machines[kind][op][a.area]
    .filter((id) => !exclude[a.place]?.includes(id))
    .sort((x, y) => Number(y === prefer[a.place]) - Number(x === prefer[a.place]));

/** 輪流從每一組各拿一台，不重複，最多 max 台 */
function mix(groups: string[][], max: number) {
  const out: string[] = [];
  for (let i = 0; out.length < max && groups.some((g) => g.length > i); i++)
    for (const g of groups) if (g[i] && !out.includes(g[i]) && out.length < max) out.push(g[i]);
  return out;
}

/** 依回答列出建議先看的機型，最多 3 台 */
export function recommend(a: Answers): string[] {
  if (a.place === 'outdoor') {
    return a.op === 'any' ? mix(opOrder[a.area].map((op) => pick('outdoor', op, a)), 3) : pick('outdoor', a.op, a);
  }
  if (a.dirt !== 'both') {
    const kind = a.dirt === 'wet' ? 'wash' : 'sweep';
    return a.op === 'any' ? mix(opOrder[a.area].map((op) => pick(kind, op, a)), 3) : pick(kind, a.op, a);
  }
  // 兩種都有：掃地機＋洗地機各一台；機器人掃地、洗地都能做，不用分兩台
  const pair = (op: Op) => {
    if (op === 'auto') return pick('wash', 'auto', a);
    const s = pick('sweep', op, a);
    const w = pick('wash', op, a);
    return s.length && w.length ? [s[0], w[0]] : [];
  };
  if (a.op !== 'any') return pair(a.op);
  const first = opOrder[a.area].filter((op) => op !== 'auto').map(pair).find((p) => p.length) ?? [];
  return [...first, ...pair('auto')].slice(0, 3);
}

/** 目前的回答下，哪些操作方式有合適機型 */
export const availableOps = (a: Omit<Answers, 'op'>) => ops.filter((o) => recommend({ ...a, op: o.id }).length > 0);

/** 每台機器的推薦理由（數字都取自 products.json） */
export const reasons: Record<string, string> = {
  'cb-21': '機身寬 59 公分，走道窄也好推；噪音 65 dBA。',
  'cb-21d': '有驅動馬達，可以變速、前進後退，推久了也省力。',
  db660: '機身寬 80 公分，是駕駛式裡較小的；每小時最高可洗 3,960 平方公尺。',
  'db-33': '充飽可用 4～6 小時，清水桶 152 公升，中途少停下來加水。',
  db860: '清洗寬度 86 公分，每小時最高可洗 5,160 平方公尺。',
  '26-b': '機身寬 58 公分，電池式沒有廢氣，適合走道和室內。',
  '36-b': '清掃寬度 92 公分，電池式沒有廢氣，室內室外都能用。',
  '26-g': '汽油引擎，加油就能繼續掃，不用等充電；適合通風的場地。',
  '36-g': '汽油引擎，加油就能繼續掃；清掃寬度 92 公分，適合通風的場地。',
  'd-36b': '可以通過 88 公分的走道，每小時可掃 6,840 平方公尺。',
  'd-48b': '清掃寬度 144 公分，每小時最高可掃 8,640 平方公尺。',
  d2: '每小時最高可掃 10,500 平方公尺，155 公升垃圾箱，少停下來倒垃圾。',
  mix1: '洗地時約 55 dB，機身高 55 公分，桌子底下也能清。',
  sc50: '掃地、洗地、塵推可以換裝，建好地圖後自動清潔。',
  sc80: '掃地、洗地、拖地三合一，每小時最高可清 4,000 平方公尺。',
  's100-n': '戶外用機器人，自動掃地、灑水壓低揚塵，續航約 6 小時。',
};

/** 結果上方的一句說明 */
export function resultNote(a: Answers): string {
  if (a.place === 'outdoor') return '戶外以掃地為主。地面還需要水洗，來電時一起告訴我們。';
  if (a.dirt === 'both')
    return a.op === 'auto'
      ? '這些機器人掃地、洗地都能做，不用分兩台。'
      : '先用掃地機清掉砂土和碎屑，再用洗地機刷洗，地面才洗得乾淨。';
  return a.dirt === 'wet' ? '地面有油污、水漬，用洗地機刷洗並吸乾。' : '以灰塵、砂石和碎屑為主，用掃地機乾掃就可以。';
}

// ---- 住家：只給挑選條件，不列品牌和型號（內容整理自搜情報 2027 兩篇文章） ----

export type HomeKind = 'washer' | 'robot';
export interface HomeNeed {
  id: string;
  label: string;
  tip: string;
  detail: string;
}
export const homeKinds: { id: HomeKind; label: string; name: string; topic: 'scrubbers' | 'sweepers' }[] = [
  { id: 'washer', label: '自己推，邊吸邊洗', name: '家用洗地機', topic: 'scrubbers' },
  { id: 'robot', label: '自動掃，不用顧', name: '掃地機器人', topic: 'sweepers' },
];

export const homeNeeds: Record<HomeKind, HomeNeed[]> = {
  washer: [
    { id: 'hair', label: '有寵物或長髮', tip: '滾刷要防纏繞', detail: '選有防纏繞或割毛設計的滾刷，可以少蹲下來剪頭髮。' },
    { id: 'low', label: '要清床底、沙發底', tip: '能 180° 平躺', detail: '熱門機型平躺後約 12～14 公分高，先量家具底部的高度。' },
    { id: 'big', label: '坪數大或透天', tip: '續航長、水箱大', detail: '清水箱選 0.8 公升以上，或可以換電池的機型。' },
    { id: 'light', label: '要搬上下樓，或長輩使用', tip: '重量要輕', detail: '熱門機型約 3.2～6 公斤，裝水後更重，建議先到門市試推。' },
  ],
  robot: [
    { id: 'hair', label: '有寵物或長髮', tip: '主刷和邊刷要防纏繞', detail: '頭髮纏在主刷上，是最常見的保養麻煩。' },
    { id: 'low', label: '要清床底、沙發底', tip: '機身要夠矮', detail: '多數機型約 10 公分高，先量家具底部的高度。' },
    { id: 'mess', label: '地上常有電線、玩具', tip: '雷射加鏡頭避障', detail: '雷射負責建地圖，鏡頭負責認出地上的東西並繞開。' },
    { id: 'carpet', label: '有鋪地毯', tip: '拖布會自動抬升', detail: '經過地毯時拖布會抬起來，才不會把地毯弄濕。' },
    { id: 'big', label: '坪數大或透天', tip: '支援多樓層地圖', detail: '也要看一次充電能掃多久。' },
  ],
};

/** 不管選了什麼都要看的條件 */
export const homeBase: Record<HomeKind, Omit<HomeNeed, 'id' | 'label'>[]> = {
  washer: [
    { tip: '自清潔後能熱風烘乾', detail: '滾刷濕著收起來容易發臭，熱風烘乾比較不會有異味。' },
    { tip: '先確認地板能不能用', detail: '實木或縫隙大的地板怕水，買之前先看廠商說明。' },
    { tip: '耗材和維修好不好找', detail: '滾刷、濾網要定期更換，先查價格和保固。' },
  ],
  robot: [
    { tip: '基站功能看預算', detail: '有自動集塵，倒垃圾的間隔可以拉長；有自動洗拖布和烘乾，就不用自己洗。' },
    { tip: '先量門檻高度', detail: '門檻超過機器能跨越的高度就過不去，買之前先對照規格。' },
    { tip: '耗材和維修好不好找', detail: '邊刷、濾網、集塵袋要定期更換，先查價格和保固。' },
  ],
};
