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

## 詢價車寄信（EmailJS）

詢價車用 [EmailJS](https://www.emailjs.com) 免費方案寄信（每月 200 封、2 個範本）。設定好以下四個值，填進 `src/config/site.ts` 的 `emailjs`，沒填之前按「送出詢價」會顯示改用電話、LINE 的備援畫面。

1. 用專案專用的 Gmail 註冊 EmailJS，在 **Email Services** 連結這個 Gmail，取得 **Service ID**。
2. 在 **Account → General** 取得 **Public Key**。公開金鑰放在網頁裡沒關係，收件人寫死在範本裡，別人拿到也只能寄到這兩個信箱。
3. 在 **Email Templates** 建兩個範本，內容相同，只有收件人不同：
   - 範本 1（正式版）：To Email 填 `info@fellow.com.tw`
   - 範本 2（預覽版與本機開發）：To Email 填測試信箱
4. 兩個範本都這樣設定：
   - **Subject**：`{{subject}}`
   - **Reply To**：`{{reply_to}}`（客人有填 Email 時，業務按「回覆」就是回給客人）
   - **Content**：

```
詢價品項（{{item_count}} 項）：
{{items}}

公司名稱：{{company}}
聯絡人：{{name}}
電話：{{phone}}
Email：{{email}}
使用場域：{{sites}}
清潔面積：{{area}}
預約到府試機：{{demo}}
需求說明：
{{message}}

送出頁面：{{page_url}}
```

5. 在 EmailJS 的 **Account → Security** 開啟頻率限制。垃圾信變多時，再到範本的 **Settings** 開 reCAPTCHA。

## 注意

- 原始碼和預覽網站都是公開的，知道網址的人都能看。廠商同意前，不要放真實價格。
- `design/wireframes/` 是畫布原始檔備份，不會被建置。
