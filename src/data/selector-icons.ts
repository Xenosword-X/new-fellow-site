// 選機小幫手選項的線條圖示（24×24）。key 是 selector.ts 裡選項的 id。
// 內嵌 SVG，不用另外下載；裝飾用，一律 aria-hidden，意思由選項文字表達。

/** 面積：九宮格填滿的格數代表大小 */
const grid = (filled: number[]) =>
  Array.from({ length: 9 }, (_, i) => {
    const x = 3.5 + (i % 3) * 6;
    const y = 15.5 - Math.floor(i / 3) * 6;
    return `<rect x="${x}" y="${y}" width="5" height="5" rx="1"${filled.includes(i) ? ' fill="currentColor"' : ' opacity=".35"'}/>`;
  }).join('');

const paths: Record<string, string> = {
  // 場地
  factory: '<path d="M3 20.5V10l6 4v-4l6 4V4h5.5v16.5z"/><path d="M7 17h2M12 17h2"/>',
  parking: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.5 17V7.5H13a3 3 0 0 1 0 6H9.5"/>',
  mall: '<path d="M5 8h14l1 12.5H4z"/><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>',
  shop: '<path d="M4.5 4h15L21.5 9a2.4 2.4 0 0 1-4.75 0A2.4 2.4 0 0 1 12 9a2.4 2.4 0 0 1-4.75 0A2.4 2.4 0 0 1 2.5 9z"/><path d="M4.5 12.5v8h15v-8M9.5 20.5V15h5v5.5"/>',
  care: '<path d="M5 20.5v-16A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5v16M3 20.5h18"/><path d="M12 6.5v5M9.5 9h5M10 20.5V16h4v4.5"/>',
  outdoor: '<path d="M12 3a5 5 0 0 1 4.7 6.7A4 4 0 0 1 15.5 17h-7a4 4 0 0 1-1.2-7.3A5 5 0 0 1 12 3z"/><path d="M12 20.5V11M12 14.5l2.5-2M5 20.5h14"/>',
  home: '<path d="m3 11 9-7.5 9 7.5"/><path d="M5.5 9.5v11h13v-11M10 20.5v-6h4v6"/>',
  // 髒污
  wet: '<path d="M12 3.5s6 6.3 6 10.5a6 6 0 0 1-12 0c0-4.2 6-10.5 6-10.5z"/><path d="M9.3 14.3a2.7 2.7 0 0 0 2.7 2.7"/>',
  dry: '<path d="M4 20c1.5-4.5 4.5-7 8-7s6.5 2.5 8 7z"/><path d="M6.5 10h.01M10 6.5h.01M14 9h.01M17.5 6h.01M18.5 11h.01M10 17h.01M14 16.5h.01"/>',
  both: '<path d="M8 3.5s4.2 4.4 4.2 7.4a4.2 4.2 0 0 1-8.4 0C3.8 7.9 8 3.5 8 3.5z"/><path d="M10 20.5c1-3.2 3-4.8 5.5-4.8s4.5 1.6 5.5 4.8zM15 11.5h.01M18.5 9.5h.01M19 13h.01"/>',
  // 面積
  s: grid([0]),
  m: grid([0, 1, 3, 4]),
  l: grid([0, 1, 2, 3, 4, 5, 6, 7, 8]),
  // 操作方式（其餘用機台照片）
  any: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.7a2.5 2.5 0 1 1 3.7 2.2c-.8.45-1.2.9-1.2 1.8M12 16.7h.01"/>',
  // 住家
  washer: '<path d="M16.5 3 12 15M14.5 3h4"/><path d="M5 20.5v-2A3.5 3.5 0 0 1 8.5 15H13a2 2 0 0 1 2 2v3.5z"/>',
  robot: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="9.5" r="2.5"/><path d="M8 16.5h8"/>',
  hair: '<path d="M12 12.5c2.5 0 5 2.7 5 5.2 0 1.7-1.2 2.3-2.5 2.3-1 0-1.6-.5-2.5-.5s-1.5.5-2.5.5C8.2 20 7 19.4 7 17.7c0-2.5 2.5-5.2 5-5.2z"/><circle cx="9.2" cy="6.5" r="1.7"/><circle cx="14.8" cy="6.5" r="1.7"/><circle cx="5" cy="11" r="1.6"/><circle cx="19" cy="11" r="1.6"/>',
  low: '<path d="M5 10.5V7.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12.5a2 2 0 0 1 4 0V14h10v-1.5a2 2 0 0 1 4 0V18H3zM5.5 18v2M18.5 18v2"/>',
  big: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path d="M9 9h6v6H9z"/>',
  light: '<path d="M3 20h4.5v-4.5H12V11h4.5V6.5H21"/><path d="M5 11.5 11 5.5M7.5 5.5H11V9"/>',
  mess: '<path d="M9 3v4M15 3v4M6.5 7h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 16v2a2.5 2.5 0 0 0 5 0v-1"/>',
  carpet: '<rect x="5.5" y="5" width="13" height="14" rx="1"/><path d="M5.5 8.5h13M5.5 15.5h13M2.8 6.5h2.7M2.8 10.2h2.7M2.8 13.8h2.7M2.8 17.5h2.7M18.5 6.5h2.7M18.5 10.2h2.7M18.5 13.8h2.7M18.5 17.5h2.7"/>',
};

export const selectorIcon = (id: string) =>
  paths[id]
    ? `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="size-full">${paths[id]}</svg>`
    : '';
