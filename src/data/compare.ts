// 機型比較：比較表的列。
// 官網各機型的規格名稱不一致（例如「使用時間」和「工作時間」），這裡把同一件事對齊到同一列。
// from 依序找，第一個有值的就用；表裡沒列到的規格會自動接在最後面，不會漏掉。
// 只有洗地機、掃地機、清潔機器人可以比較；配件耗材沒有規格表。
import type { CategoryId } from './categories';

export const compareCategories = ['scrubbers', 'sweepers', 'robots'] as const satisfies readonly CategoryId[];
export type CompareCategory = (typeof compareCategories)[number];
export const isComparable = (c: CategoryId): c is CompareCategory => (compareCategories as readonly string[]).includes(c);

/** 一次最多比較幾台 */
export const MAX_COMPARE = 3;

interface Row {
  label: string;
  from: string[];
}

const r = (label: string, ...from: string[]): Row => ({ label, from: from.length ? from : [label] });

export const compareRows: Record<CompareCategory, Row[]> = {
  scrubbers: [
    r('動力方式'),
    r('清洗寬度'),
    r('刮水弓寬度'),
    r('清洗效率'),
    r('工作時間', '工作時間', '使用時間'),
    r('清水桶容量'),
    r('污水桶容量'),
    r('盤刷', '盤刷', '盤刷尺寸'),
    r('盤刷轉速', '盤刷轉速', '盤刷速度'),
    r('刷壓'),
    r('盤刷馬達'),
    r('真空馬達'),
    r('驅動馬達', '驅動馬達', '行走馬達'),
    r('行進方式'),
    r('行進速度', '行進速度', '行進系統'),
    r('最小迴轉半徑'),
    r('空車爬坡度'),
    r('噪音值'),
    r('電池'),
    r('充電機'),
    r('電源'),
    r('機身重量'),
    r('機身尺寸', '機身尺寸', '尺寸'),
  ],
  sweepers: [
    r('動力方式'),
    // 26-B、36-B、26-G、36-G 官網只寫「清掃寬度」，沒說含幾支邊刷，不硬歸到下面兩列（已列入待確認）
    r('清掃寬度（含邊刷）', '清掃寬度'),
    r('清掃寬度（含兩邊刷）', '清掃寬度(含左右邊刷)', '清掃寬度(含兩邊刷)'),
    r('清掃寬度（含單邊刷）', '清掃寬度(含單邊刷)'),
    r('清掃寬度（不含邊刷）', '清掃寬度(不含邊刷)'),
    r('清掃效率'),
    r('工作時間', '工作時間', '使用時間'),
    r('垃圾箱容量'),
    r('水箱容量'),
    r('主刷'),
    r('邊刷'),
    r('過濾系統'),
    r('清塵系統'),
    r('馬達', '馬達', '直流馬達'),
    r('行進速度', '行進系統', '自走系統'),
    r('爬坡度', '爬坡度', '空車爬坡度'),
    r('底盤高度'),
    r('電池'),
    r('充電機'),
    r('重量', '重量', '機身重量'),
    r('重量（含電池）', '重量(含電池)'),
    r('機身尺寸'),
    r('選購配備'),
  ],
  robots: [
    r('清掃寬度'),
    r('洗地寬度'),
    r('最大清潔效率'),
    r('續航時間'),
    r('充電時間'),
    r('水箱容量'),
    r('垃圾盒容量'),
    r('攀爬坡度'),
    r('最小轉彎半徑'),
    r('最小通行寬度'),
    r('最大行進速度'),
    r('運行噪音'),
    r('電池規格'),
    r('機體重量'),
    r('外型尺寸'),
    r('適用地板'),
    r('適用環境（室外）', '適用環境(室外)'),
    r('感測器配置'),
  ],
};

/** 官網用「—–」表示沒有這項，比較表統一顯示空白破折號 */
const EMPTY = /^[\s—–-]*$/;

/**
 * 把一台機型的主規格對齊到比較表的列。
 * 回傳「列名 → 值」：先照 compareRows 的順序，再接上沒對到的規格；沒有值的列不放。
 */
export function alignSpecs(category: CompareCategory, items: { label: string; value: string }[]): Record<string, string> {
  const byLabel = new Map(items.map((i) => [i.label, i.value]));
  const used = new Set<string>();
  const out: Record<string, string> = {};
  for (const row of compareRows[category]) {
    for (const key of row.from) {
      const v = byLabel.get(key);
      if (v !== undefined) {
        used.add(key);
        if (!EMPTY.test(v)) {
          out[row.label] = v;
          break;
        }
      }
    }
  }
  for (const i of items) {
    if (!used.has(i.label) && !EMPTY.test(i.value)) out[i.label] = i.value;
  }
  return out;
}
