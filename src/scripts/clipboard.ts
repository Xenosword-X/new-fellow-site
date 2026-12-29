/**
 * 複製文字到剪貼簿。先用同步的做法：和「開啟 LINE」同時進行時，
 * 頁面一失去焦點，navigator.clipboard 就會被瀏覽器拒絕。
 * 要開新視窗的話，先呼叫這個函式（不要 await），再開視窗。
 */
export async function copyText(text: string): Promise<boolean> {
  if (copyNow(text)) return true;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function copyNow(text: string): boolean {
  const back = document.activeElement as HTMLElement | null;
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.readOnly = true;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
  document.body.append(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    // 不支援就交給 navigator.clipboard
  }
  ta.remove();
  back?.focus({ preventScroll: true });
  return ok;
}
