# Johnson Yau — Multimedia Design × Japanese IP Localization Portfolio

Static, zero-dependency portfolio website built for GitHub Pages (`https://johnson0661-lang.github.io/johnsonyau_design/`).

## 檔案架構 Architecture

```text
johnsonyau_design/
├── index.html             # 主頁（Hero、工作範疇、精選作品、電影翻譯紀錄、關於我與經歷、聯絡）
├── project.html           # 專案詳情頁（規格、設計細節圖版、全螢幕燈箱、前後作品切換）
├── robots.txt             # 搜尋引擎爬蟲索引設定
├── sitemap.xml            # 網站與 10 個作品頁 Sitemap
├── css/
│   ├── tokens.css         # 色彩、字體與間距變數（日式印刷美學配色）
│   └── main.css           # 主頁與專案頁共用樣式（無需 Tailwind CDN）
├── js/
│   ├── shared.js          # 共用工具模組（三語解析、URL 同步、工具圖標 SVG、燈箱無障礙與觸控滑動）
│   ├── app.js             # 主頁互動邏輯（中／英／日三語切換、作品分類與狀態保留、翻譯年份篩選）
│   └── project.js         # 專案頁邏輯（URL 路由、三語切換、鍵盤與觸控燈箱）
├── data/
│   ├── site.js            # 全站三語文案、工作經歷、常用軟件、聯絡資料與版權聲明
│   ├── projects.js        # 10 個精選設計案例資料與分類定義
│   └── translations.js    # 28 部電影字幕翻譯紀錄（2017–2024）
├── assets/
│   ├── keyart/            # 電影字幕翻譯紀錄對應海報縮圖
│   └── projects/<slug>/   # 各專案整理後的圖版與細節圖
├── logo.png               # 個人標誌（192×192 最佳化 PNG）
└── profile.jpg            # 個人肖像照
```

## 如何日後更新內容 How to Update

無需資料庫、後台密碼或建置工具，直接於 GitHub 或本地編輯資料檔即可自動部署至 GitHub Pages：

1. **新增／修改設計專案**：將圖片放入 `assets/projects/<新專案名稱>/`，再於 [`data/projects.js`](data/projects.js) 的 `PROJECTS_DATA` 陣列加入一個物件。
2. **新增電影翻譯紀錄**：於 [`data/translations.js`](data/translations.js) 的 `TRANSLATIONS_DATA` 頂部新增一筆紀錄（頁內總數由 `TRANSLATIONS_DATA.length` 自動計算）。
3. **更新簡介、職稱或工作經歷**：直接修改 [`data/site.js`](data/site.js) 對應的 `zh` / `en` / `ja` 區塊。
