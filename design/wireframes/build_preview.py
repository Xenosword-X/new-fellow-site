"""把畫布原始檔（*.dc.html）轉成瀏覽器可以直接打開的靜態預覽版。

用法：
    python design/wireframes/build_preview.py

輸出到 design/wireframes/preview/，打開 preview/index.html 即可。
畫布更新、重新匯出原始檔後，再跑一次這支程式就會覆蓋預覽版。
"""

import html
import json
import re
from pathlib import Path

SRC = Path(__file__).resolve().parent
OUT = SRC / "preview"

# 畫布元件裡 renderVals() 的初始值；只有用到 {{ }}、sc-for、sc-if 的頁面需要。
CART_ITEMS = [
    {"kind": "駕駛式洗地機", "name": "駕駛式洗地機 DB660", "price": "[價格區間]", "qty": 1},
    {"kind": "配件及耗材", "name": "萬用清潔劑 FC-110", "price": "[價格]", "qty": 2},
]
CART_CTX = {"items": CART_ITEMS, "count": 2, "editing": True, "done": False, "empty": False}

CHIP_BASE = "min-height: 44px; padding: 0 16px; border-radius: 22px; font: inherit; font-size: 14px; cursor: pointer; "
CHIP_ON = CHIP_BASE + "border: 1px solid #1f2329; background: #1f2329; color: #ffffff; font-weight: 700"
CHIP_OFF = CHIP_BASE + "border: 1px solid #c9cdd3; background: #ffffff; color: #1f2329"
FILTER_GROUPS = [
    ("類型", ["手推式", "駕駛式", "清潔機器人"]),
    ("清洗寬度", ["50 公分以下", "50～70 公分", "70 公分以上"]),
    ("電源", ["電池式", "插電式"]),
    ("適用場域", ["工廠、倉儲", "停車場", "商場、賣場", "醫院、學校"]),
]
FILTER_CTX = {
    "groups": [
        {
            "label": label,
            "options": [
                {
                    "label": o,
                    "pressed": "true" if o == "駕駛式" else "false",
                    "style": CHIP_ON if o == "駕駛式" else CHIP_OFF,
                }
                for o in opts
            ],
        }
        for label, opts in FILTER_GROUPS
    ]
}

CONTEXTS = {
    "Cart": CART_CTX,
    "MobileCart": CART_CTX,
    "Product": {"qty": 1},
    "MobileProduct": {"qty": 1},
    "MobileFilter": FILTER_CTX,
}

# 事件屬性改成 preview.js 認得的 data-action；其他事件（加減數量、切換、送出）由 preview.js 依元素自行判斷。
EVENT_ACTIONS = {"remove": "remove", "restart": "restart", "clear": "clear"}

BLOCK_OPEN = re.compile(r"<(sc-for|sc-if)\b([^>]*)>")
ATTR_HOLE = re.compile(r'([A-Za-z][\w-]*)="\{\{\s*([\w.$]+)\s*\}\}"')
TEXT_HOLE = re.compile(r"\{\{\s*([\w.$]+)\s*\}\}")


def lookup(ctx, path):
    value = ctx
    for part in path.split("."):
        if isinstance(value, dict) and part in value:
            value = value[part]
        else:
            return None
    return value


def fill_holes(text, ctx):
    def attr(m):
        name, path = m.group(1), m.group(2)
        if name.lower().startswith("on"):
            action = EVENT_ACTIONS.get(path.split(".")[-1])
            return f'data-action="{action}"' if action else ""
        value = lookup(ctx, path)
        return f'{name}="{html.escape(str(value if value is not None else ""), quote=True)}"'

    def text_hole(m):
        path = m.group(1)
        value = lookup(ctx, path)
        shown = html.escape(str(value if value is not None else ""))
        if path == "count":
            return f"<span data-count>{shown}</span>"
        return shown

    text = ATTR_HOLE.sub(attr, text)
    return TEXT_HOLE.sub(text_hole, text)


def find_close(s, tag, start):
    """從 start 開始找與已開啟的 <tag> 對應的結束標籤，回傳 (內容結束位置, 結束標籤結束位置)。"""
    depth = 1
    pattern = re.compile(rf"<{tag}\b[^>]*>|</{tag}>")
    for m in pattern.finditer(s, start):
        depth += -1 if m.group(0).startswith("</") else 1
        if depth == 0:
            return m.start(), m.end()
    raise ValueError(f"找不到 </{tag}>")


def attr_value(attrs, name):
    m = re.search(rf'{name}="([^"]*)"', attrs)
    return m.group(1) if m else None


def hole_path(value):
    m = TEXT_HOLE.fullmatch(value.strip()) if value else None
    return m.group(1) if m else None


def render(s, ctx):
    out, pos = [], 0
    while True:
        m = BLOCK_OPEN.search(s, pos)
        if not m:
            out.append(fill_holes(s[pos:], ctx))
            return "".join(out)
        out.append(fill_holes(s[pos : m.start()], ctx))
        tag, attrs = m.group(1), m.group(2)
        inner_end, close_end = find_close(s, tag, m.end())
        inner = s[m.end() : inner_end]
        if tag == "sc-for":
            items = lookup(ctx, hole_path(attr_value(attrs, "list"))) or []
            name = attr_value(attrs, "as") or "item"
            for item in items:
                piece = render(inner, {**ctx, name: item})
                out.append(re.sub(r"^(\s*<[\w-]+)", r"\1 data-row", piece, count=1))
        else:
            path = hole_path(attr_value(attrs, "value"))
            shown = "contents" if lookup(ctx, path) else "none"
            out.append(f'<div data-if="{path}" style="display: {shown}">{render(inner, ctx)}</div>')
        pos = close_end


def convert(path, notes):
    src = path.read_text(encoding="utf-8")
    stem = path.name[: -len(".dc.html")]
    title = re.search(r"<title>(.*?)</title>", src, re.S).group(1)
    helmet = re.search(r"<helmet>(.*?)</helmet>", src, re.S).group(1)
    body = re.search(r"<x-dc>(.*?)</x-dc>", src, re.S).group(1)
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S)
    body = render(body, CONTEXTS.get(stem, {}))
    body = re.sub(r'href="([\w/-]+)\.dc\.html', r'href="\1.html', body)

    extra = [
        ".pv-back{position:fixed;left:12px;bottom:12px;z-index:99;padding:8px 14px;"
        "background:#1f2329;color:#fff!important;border-radius:20px;"
        "font:13px/1.4 system-ui,sans-serif;text-decoration:none;opacity:.85}"
    ]
    if stem.startswith("Mobile") or stem.endswith("Mobile"):
        extra.append("body{background:#d5d8dd}body>div:first-child{margin:0 auto;background:#fff}")
    page = (
        '<!doctype html>\n<html lang="zh-Hant-TW">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        f"<title>{title}</title>\n{helmet.strip()}\n<style>{''.join(extra)}</style>\n</head>\n<body>\n"
        f"{body.strip()}\n"
        '<a class="pv-back" href="index.html">← 預覽目錄</a>\n'
        '<script src="preview.js"></script>\n</body>\n</html>\n'
    )
    (OUT / f"{stem}.html").write_text(page, encoding="utf-8")
    return stem, title


PREVIEW_JS = r"""// 預覽版的簡易互動：加減數量、移除品項、送出詢價、篩選按鈕切換。
(function () {
  var CHIP_BASE = %s;
  var CHIP_ON = CHIP_BASE + %s;
  var CHIP_OFF = CHIP_BASE + %s;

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
""" % (
    json.dumps(CHIP_BASE, ensure_ascii=False),
    json.dumps(CHIP_ON[len(CHIP_BASE):], ensure_ascii=False),
    json.dumps(CHIP_OFF[len(CHIP_BASE):], ensure_ascii=False),
)


def build_index(pages, canvas):
    notes = canvas.get("notes", {})
    note_for = {
        "Main": "sitemapNote",
        "Home": "homeNote",
        "Category": "categoryNote",
        "Product": "productNote",
        "Cart": "cartNote",
        "StyleAHome": "styleANote",
        "StyleBHome": "styleBNote",
    }
    boards = canvas.get("boards", {})

    def card(stem):
        board = boards.get(f"{stem}.dc.html", {})
        name = board.get("title", stem)
        note = notes.get(note_for.get(stem, ""), {}).get("text", "")
        note_html = (
            f'<p style="margin:8px 0 0;font-size:14px;color:#5b616b;white-space:pre-line">{html.escape(note)}</p>'
            if note
            else ""
        )
        return (
            f'<a href="{stem}.html" style="display:block;padding:18px 20px;border:1px solid #e4e6ea;'
            f'border-radius:12px;color:#1f2329;text-decoration:none;background:#fff">'
            f'<b style="font-size:17px">{html.escape(name)}</b>'
            f'<span style="font-size:13px;color:#8a8f98;margin-left:8px">{stem}.html</span>{note_html}</a>'
        )

    order = [p for p in canvas.get("order", []) if p.endswith(".dc.html")]
    stems = [p[: -len(".dc.html")] for p in order if p[: -len(".dc.html")] in pages]
    styles = [s for s in stems if s.startswith("Style")]
    desktop = [s for s in stems if s != "Main" and not s.startswith("Mobile") and s not in styles]
    mobile = [s for s in stems if s.startswith("Mobile")]
    mobile_note = notes.get("mobileNote", {}).get("text", "")

    def grid(items):
        return (
            '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px">'
            + "".join(card(s) for s in items)
            + "</div>"
        )

    page = f"""<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(canvas.get("title", "線框圖預覽"))}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet">
</head>
<body style="margin:0;background:#f6f7f9;font-family:'Noto Sans TC',system-ui,sans-serif;color:#1f2329;line-height:1.6">
<main style="max-width:1100px;margin:0 auto;padding:48px 24px 80px">
<h1 style="margin:0 0 8px;font-size:30px">{html.escape(canvas.get("title", ""))}</h1>
<p style="margin:0 0 32px;color:#5b616b">本機預覽版，由 build_preview.py 從畫布原始檔產生。線框圖各頁之間的連結、加減數量、詢價車與篩選按鈕都可以操作。</p>
<h2 style="font-size:20px;margin:0 0 12px">網站架構</h2>
{grid(["Main"] if "Main" in pages else [])}
<h2 style="font-size:20px;margin:36px 0 12px">桌機版</h2>
{grid(desktop)}
<h2 style="font-size:20px;margin:36px 0 4px">手機版</h2>
<p style="margin:0 0 12px;font-size:14px;color:#5b616b;white-space:pre-line">{html.escape(mobile_note)}</p>
{grid(mobile)}
<h2 style="font-size:20px;margin:36px 0 4px">視覺風格提案（首頁）</h2>
<p style="margin:0 0 12px;font-size:14px;color:#5b616b">兩種風格的首頁，靜態示意，主要看配色、字型與版面氣氛。</p>
{grid(styles)}
</main>
</body>
</html>
"""
    (OUT / "index.html").write_text(page, encoding="utf-8")


def main():
    OUT.mkdir(exist_ok=True)
    canvas = json.loads((SRC / "canvas.json").read_text(encoding="utf-8"))
    pages = {}
    for path in sorted(SRC.glob("*.dc.html")):
        stem, title = convert(path, canvas.get("notes", {}))
        pages[stem] = title
    (OUT / "preview.js").write_text(PREVIEW_JS, encoding="utf-8")
    build_index(pages, canvas)
    print(f"已產生 {len(pages)} 頁預覽與目錄頁：{OUT / 'index.html'}")


if __name__ == "__main__":
    main()
