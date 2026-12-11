// 預覽版的簡易互動：加減數量、移除品項、送出詢價、篩選按鈕切換。
(function () {
  var CHIP_BASE = "min-height: 44px; padding: 0 16px; border-radius: 22px; font: inherit; font-size: 14px; cursor: pointer; ";
  var CHIP_ON = CHIP_BASE + "border: 1px solid #1f2329; background: #1f2329; color: #ffffff; font-weight: 700";
  var CHIP_OFF = CHIP_BASE + "border: 1px solid #c9cdd3; background: #ffffff; color: #1f2329";

  function show(name, on) {
    document.querySelectorAll('[data-if="' + name + '"]').forEach(function (el) {
      el.style.display = on ? 'contents' : 'none';
    });
  }
  function updateCount() {
    var n = document.querySelectorAll('[data-if="editing"] [data-row]').length;
    document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = n; });
    show('empty', n === 0);
  }
  function setPressed(btn, on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('style', on ? CHIP_ON : CHIP_OFF);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var label = b.getAttribute('aria-label');
    if (label === '增加數量' || label === '減少數量') {
      var span = b.parentElement.querySelector('span');
      var n = parseInt(span.textContent, 10) || 1;
      span.textContent = label === '增加數量' ? n + 1 : Math.max(1, n - 1);
      return;
    }
    var action = b.getAttribute('data-action');
    if (action === 'remove') { b.closest('[data-row]').remove(); updateCount(); return; }
    if (action === 'restart') { show('editing', true); show('done', false); return; }
    if (action === 'clear') {
      document.querySelectorAll('button[aria-pressed]').forEach(function (x) { setPressed(x, false); });
      return;
    }
    if (b.hasAttribute('aria-pressed')) setPressed(b, b.getAttribute('aria-pressed') !== 'true');
  });

  document.addEventListener('submit', function (e) {
    e.preventDefault();
    show('editing', false);
    show('done', true);
    window.scrollTo(0, 0);
  });
})();
