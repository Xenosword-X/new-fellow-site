// 「全部商品」頁的站內搜尋：全部在瀏覽器比對，不需要後端。
// 每件商品可搜的文字寫在 data-search，由頁面用 searchText() 產生。

/** 統一寫法：全形轉半形、小寫，去掉空白、連字號和括號，「CB-21」「ＣＢ 21」「cb21」視為相同 */
export const normalize = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[\s\-_–—()]/g, '');

/** 各欄位分開比對，用 | 隔開，避免前一欄的字尾和下一欄的字首剛好湊成關鍵字 */
export const searchText = (fields: (string | null | undefined)[]) =>
  fields
    .filter((f): f is string => Boolean(f))
    .map(normalize)
    .join('|');

/** 客人常用的其他說法。左邊任一個字出現時，也用右邊的字去找 */
const aliases: [RegExp, string[]][] = [
  [/洗地車|刷地機/, ['洗地機']],
  [/掃地車/, ['掃地機']],
  [/機器人/, ['機器人']],
  [/工廠|廠房/, ['工廠', '廠房']],
  [/倉庫|倉儲|物流/, ['倉儲', '物流']],
  [/車庫|停車/, ['停車場']],
  [/超市|量販|賣場|商場/, ['賣場', '超市', '購物中心']],
  [/學校|校園/, ['校園']],
  [/旅館|飯店/, ['飯店']],
  [/刮水條|刮條|膠條|膠片/, ['膠片']],
  [/刷盤|刷子/, ['刷']],
  [/電瓶|充電/, ['電池']],
  [/汽油|引擎/, ['汽油']],
  [/清洗劑|清潔劑|洗劑|藥水/, ['清潔劑']],
];

/** 用空白分開的每個詞都要符合 */
export const matches = (text: string, query: string) =>
  query
    .normalize('NFKC')
    .trim()
    .split(/\s+/)
    .map(normalize)
    .filter(Boolean)
    .every((term) => {
      const others = aliases.filter(([re]) => re.test(term)).flatMap(([, words]) => words);
      return [term, ...others].some((w) => text.includes(w));
    });

export function initProductSearch() {
  const form = document.querySelector<HTMLFormElement>('[data-search-form]');
  if (!form) return;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const clear = form.querySelector<HTMLButtonElement>('[data-search-clear]')!;
  const status = document.querySelector<HTMLElement>('[data-search-status]')!;
  const jump = document.querySelector<HTMLElement>('[data-search-jump]')!;
  const empty = document.querySelector<HTMLElement>('[data-search-empty]')!;
  const emptyQuery = empty.querySelector<HTMLElement>('[data-search-query]')!;
  const sections = [...document.querySelectorAll<HTMLElement>('[data-search-section]')];
  const defaultStatus = status.textContent ?? '';

  const apply = () => {
    const q = input.value.trim();
    let total = 0;
    for (const section of sections) {
      let shown = 0;
      for (const item of section.querySelectorAll<HTMLElement>('[data-search]')) {
        const hit = !q || matches(item.dataset.search!, q);
        item.hidden = !hit;
        if (hit) shown++;
      }
      section.hidden = shown === 0;
      total += shown;
    }
    clear.hidden = !input.value;
    jump.hidden = Boolean(q);
    empty.hidden = total > 0;
    emptyQuery.textContent = q;
    status.textContent = q ? `找到 ${total} 項商品` : defaultStatus;

    // 搜尋字放進網址，從產品頁按上一頁回來時還在
    const next = new URL(location.href);
    if (q) next.searchParams.set('q', q);
    else next.searchParams.delete('q');
    if (next.href !== location.href) history.replaceState(history.state, '', next);
  };
  const reset = () => {
    input.value = '';
    apply();
    input.focus();
  };

  input.addEventListener('input', apply);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    apply();
    input.blur(); // 手機收起鍵盤，看得到結果
  });
  clear.addEventListener('click', reset);
  empty.querySelector('[data-search-reset]')!.addEventListener('click', reset);

  input.value = new URLSearchParams(location.search).get('q') ?? input.value;
  if (input.value) apply();
}
