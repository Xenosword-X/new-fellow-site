# 線框圖原始檔

這裡是設計畫布「飛樂商搜站改版：網站架構與線框圖」的原始檔備份。

- 線上畫布：<https://claude.ai/artifact/2WyLyw89zViRPjZY4q3ZEg>（目前只有本人能開）
- 備份日期：2026-12-11，對應畫布版本 `1796972082-a61e`

## 檔案

| 檔案 | 內容 |
|---|---|
| `canvas.json` | 畫布配置：每張圖的位置、尺寸、標題，以及畫布上的便利貼文字 |
| `Main.dc.html` | 網站架構圖 |
| `Home.dc.html`、`Category.dc.html`、`Product.dc.html`、`Cart.dc.html` | 桌機版：首頁、洗地機分類頁、產品頁、詢價車 |
| `MobileHome.dc.html`、`MobileMenu.dc.html`、`MobileCategory.dc.html`、`MobileFilter.dc.html`、`MobileProduct.dc.html`、`MobileCart.dc.html` | 手機版：首頁、選單、分類頁、篩選面板、產品頁、詢價車 |
| `StyleAHome.dc.html`、`StyleAMobile.dc.html` | 視覺風格提案 A 工業專業感：首頁桌機版、手機版（靜態示意） |
| `StyleBHome.dc.html`、`StyleBMobile.dc.html` | 視覺風格提案 B 明亮商用感：首頁桌機版、手機版（靜態示意） |

## 本機預覽版

`preview/` 是可以直接用瀏覽器打開的版本，由 `build_preview.py` 從上面的原始檔轉出來：

- 打開 `preview/index.html`，從目錄點進各頁。目錄會列出每頁的設計重點（取自畫布上的便利貼）。
- 各頁之間的連結可以點。詢價車的加減數量、移除品項、送出，以及手機版篩選按鈕，都可以操作（`preview/preview.js`）。
- 畫布更新後，先把新的原始檔覆蓋到這個資料夾，再執行一次：

```powershell
python design/wireframes/build_preview.py
```

- 預覽版要連網路才會載入 Noto Sans TC 字型；離線時會改用系統字型，版面不受影響。
- 直接雙擊 `index.html` 就能看。如果瀏覽器擋本機檔案的連結，可以改用 `.claude/launch.json` 裡的 `wireframe-preview` 本機伺服器（http://localhost:8791）。

## 注意

- `.dc.html` 是畫布專用格式，要靠畫布的執行環境（`support.js`）才能顯示。**直接用瀏覽器打開會是空白或不完整**，要看圖請開線上畫布或上面的預覽版。
- 這份是**備份，不會自動同步**。之後在畫布上改了，要再匯出一次覆蓋這裡的檔案。
- 這些是線框圖，不是正式網站的程式碼。正式改版時，版面與區塊可以參考這裡，但 HTML 要重新寫成 1111 靜態站能用的格式。
