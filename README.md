# 飛樂商搜站（改版）

1111 商搜網上飛樂科技的網站：<https://trade.1111.com.tw/web/fellow/>。用 Astro 輸出純靜態檔案，樣式用 Tailwind CSS。

線框圖與視覺風格見 [design/wireframes/](design/wireframes/README.md)。改版規劃、關鍵字與 SERP 分析等內部文件放在本機的 `內部文件/` 資料夾，不在這個儲存庫裡。

## 常用指令

| 指令 | 用途 |
|---|---|
| `npm install` | 第一次使用，安裝套件 |
| `npm run dev` | 本機開發，打開 <http://localhost:4321/web/fellow/> |
| `npm run build` | 建置**正式版**到 `dist/` |
| `npm run build:preview` | 建置**預覽版**（需要 `PREVIEW_SITE`、`PREVIEW_BASE` 環境變數，平常由 GitHub Actions 執行） |

## 正式版與預覽版

同一份原始碼建置兩種版本，差異都在 [src/config/site.ts](src/config/site.ts) 和 [astro.config.mjs](astro.config.mjs)：

| | 正式版 | 預覽版 |
|---|---|---|
| 網址 | `https://trade.1111.com.tw/web/fellow/` | `https://xenosword-x.github.io/new-fellow-site/` |
| 搜尋引擎 | 收錄 | 每頁 `noindex`，canonical 指向正式站 |
| GTM／GA4 | 載入（容器待 1111 確認） | 不載入 |
| 詢價車送出 | 飛樂業務信箱 | 測試信箱 |
| 頁面頂端 | — | 顯示「預覽版」提示條 |

## 正式上線

1. `npm run build`
2. 把 `dist/` 裡的**所有檔案**上傳到 1111 的 `/web/fellow/`。上傳方式待 1111 確認。

CSS、JS、字型放在 `dist/assets/`，檔名每次建置都會變，所以每次都要整包上傳。

## 預覽環境

- 原始碼：<https://github.com/Xenosword-X/new-fellow-site>（公開）
- 預覽網址：<https://xenosword-x.github.io/new-fellow-site/>

推送到 `main` 後，[.github/workflows/preview.yml](.github/workflows/preview.yml) 會自動建置預覽版，並由這個儲存庫的 GitHub Pages 發布，一兩分鐘後預覽網址就會更新。不需要部署金鑰或其他密鑰。

第一次使用前要在 GitHub 設定一次：`new-fellow-site` → Settings → Pages → Build and deployment → Source 選 **GitHub Actions**。設定後到 Actions 分頁，把失敗的「Deploy preview」重新執行（Re-run all jobs）。

## 新增最新情報文章

在 `src/data/articles.ts` 的 `list` 加一筆（主題、日期、標題、摘要、網址），「最新情報」頁會依日期自動排序。照片 `image` 不填就用該主題的預設照片。只有主推文章才填 `label`：會同時出現在首頁、頁尾和對應的分類頁，每個主題留一篇。

## 詢價車（不寄信）

詢價車不寄信，也沒有後端。清單存在瀏覽器的 localStorage，最後一步「產生詢價單」只在畫面上整理出機型、數量與場地需求，讓客人看著詢價單來電；另外可以複製、用 LINE 傳送或列印。程式在 `src/pages/quote.astro` 和 `src/scripts/quote-sheet.ts`。

## 注意

- 原始碼和預覽網站都是公開的，知道網址的人都能看。廠商同意前，不要放真實價格。
- `design/wireframes/` 是畫布原始檔備份，不會被建置。
