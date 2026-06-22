# AI 操作守則

## 驗證規則

修改 `index.html`、`style.css`、`main.js` 之後，依序執行：

```bash
# 步驟一：靜態分析（快，純文字輸出，不需要瀏覽器）
npm run lint

# 步驟二：功能測試（需啟動瀏覽器，比較慢）
npm test
```

lint 沒過就先修 lint 錯誤，不要跳去跑測試。全部通過才算完成，不要在失敗狀態下停下來。

## 專案說明

飲料店購物車 Demo，用來示範 Playwright + AI 自驗流程。

- `index.html` — 頁面結構，商品使用 `data-testid` 屬性標記可測試元素
- `style.css` — 樣式
- `main.js` — 購物車邏輯（加入、計算總價、渲染清單）
- `tests/cart.spec.js` — Playwright 驗收測試
- `playwright.config.js` — 測試設定，含自動啟動 dev server
