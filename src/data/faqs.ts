// 常見問題頁（faq.html）的內容。答案寫短，細節連到原本的頁面，不要和分類頁、服務頁的問答逐字相同。
// 數字都取自 products.json 和服務頁，改規格或保固條件時這裡也要一起改。
import { categoryPath, categories } from './categories';
import { pages } from './pages';

export interface Faq {
  q: string;
  a: string;
  link?: { label: string; path: string };
}
export interface FaqGroup {
  id: string;
  name: string;
  items: Faq[];
}

const cat = (id: string) => {
  const c = categories.find((x) => x.id === id);
  if (!c) throw new Error(`faqs.ts 的分類不存在：${id}`);
  return categoryPath(c);
};

export const faqGroups: FaqGroup[] = [
  {
    id: 'choose',
    name: '挑選機型',
    items: [
      {
        q: '洗地機和掃地機差在哪？',
        a: '掃地機清乾的髒污，例如灰塵、砂石和碎屑；洗地機用水和刷具洗掉油污、水漬和腳印。兩種髒污都有的場地，先掃再洗，地面才洗得乾淨。',
        link: { label: '用選機小幫手找機型', path: '#selector' },
      },
      {
        q: '自走式和駕駛式怎麼選？',
        a: '先看場地大小和走道寬度。店面、辦公室或走道窄的地方，選人推著走的自走式；上千坪的工廠、倉儲和停車場，選坐著開的駕駛式，清得比較快。',
        link: { label: '看洗地機怎麼選', path: `${cat('scrubbers')}#how-to` },
      },
      {
        q: '家用機可以用在工廠或倉庫嗎？',
        a: '不建議。家用機是為住家的灰塵和毛髮設計，集塵盒小，遇到砂石、碎屑或大面積很快就裝滿。工廠和倉庫請選工業用機型。',
        link: { label: '看家用和商用的差別', path: `${cat('sweepers')}#how-to` },
      },
      {
        q: '掃地機要選電池式還是汽油引擎式？',
        a: '室內選電池式，安靜也沒有廢氣。戶外、作業時間長或不方便充電的場地，選汽油引擎式，加油就能繼續掃；引擎會排廢氣，不要在密閉空間使用。',
        link: { label: '看掃地機機型', path: cat('sweepers') },
      },
      {
        q: '清潔機器人適合什麼場地？',
        a: '適合面積大、每天要清的場地，建好地圖後就能自動清潔。室內機型可以洗地，戶外可以選掃地灑水的 S100-N。',
        link: { label: '看清潔機器人', path: cat('robots') },
      },
    ],
  },
  {
    id: 'price',
    name: '價格與試機',
    items: [
      {
        q: '洗地機、掃地機一台多少錢？',
        a: '價格依機型、清潔寬度、電池或引擎，以及選購配備而不同，由業務依您的需求報價。來電時告訴我們場地類型、面積和地面狀況，報價會比較快。',
      },
      {
        q: '要怎麼詢價？',
        a: '最快的方式是直接來電。也可以先把機型加入詢價車，整理成詢價單，再看著詢價單來電，或複製後用 LINE 傳給我們。詢價單不會自動送出。',
        link: { label: '開啟詢價車', path: pages.quote },
      },
      {
        q: '購買前可以先試機嗎？',
        a: '可以，到府試機免費。業務會帶機器到您的場地實際操作，確認清得乾淨、走道也過得去，再決定要不要買。',
        link: { label: '看到府試機怎麼進行', path: pages.demo },
      },
      {
        q: '可以租賃或用舊機折抵嗎？',
        a: '可以。短期租賃後決定購買，可以折抵部分金額；舊機不論是飛樂或其他品牌，都可以詢問折抵。',
        link: { label: '看租賃與以舊換新', path: `${pages.service}#rental` },
      },
    ],
  },
  {
    id: 'service',
    name: '保固與維修',
    items: [
      {
        q: '機台保固多久？',
        a: '365 天。保固期間內，非人為因素造成的故障依保固條款檢修，各機型的範圍以產品保固規範為準。',
        link: { label: '看保固說明', path: `${pages.service}#warranty` },
      },
      {
        q: '機器故障要找誰修？',
        a: '直接聯絡離您最近的據點，台北、台中、台南都可以安排維修保養。',
        link: { label: '看各據點電話與地址', path: pages.locations },
      },
      {
        q: '其他品牌的機器可以修嗎？',
        a: '可以詢問，包括代理商已經停業的進口機。能不能修要看機況和零件，請準備品牌、型號和故障狀況，有照片或影片更好判斷。',
        link: { label: '看孤兒機檢修', path: pages.orphan },
      },
      {
        q: '沒用過這種機器，會有人教嗎？',
        a: '會。交機時會示範操作和基本保養，也有教學影片可以複習，之後使用上有問題都能再問。',
        link: { label: '看交機教學', path: `${pages.service}#warranty` },
      },
    ],
  },
  {
    id: 'parts',
    name: '電池與耗材',
    items: [
      {
        q: '電池充飽可以用多久？',
        a: '多數機型大約 3～4 小時，實際時間依機型和使用環境而不同，各機型的規格頁有列出。每天作業時間長的場地，可以請業務一起規劃電池。',
        link: { label: '看全部商品規格', path: pages.products },
      },
      {
        q: '刷盤、膠片、清潔劑要去哪裡買？',
        a: '都可以直接向飛樂買。零件和耗材在台灣供應，常用的有洗地機膠片、刷具、菜瓜布和清潔劑。',
        link: { label: '看配件耗材', path: cat('accessories') },
      },
      {
        q: '其他品牌洗地機的膠片也有嗎？',
        a: '可以詢問，來電時請告訴我們機器的品牌和型號。',
      },
      {
        q: '清潔劑要加多少水？',
        a: '依產品而不同。例如萬用清潔劑 FC-110 是濃縮型，加水稀釋 300～500 倍使用，其他清潔劑的用法請來電詢問。',
        link: { label: '看清潔劑', path: cat('accessories') },
      },
    ],
  },
];
