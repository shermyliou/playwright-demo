# Live Demo 步驟

> 目標：在台上跑完「AI 改完 → 自動驗 → 失敗 → 自己修好」的完整循環
> 預估時間：7 分鐘

---

## 事前準備（上台前確認）

- [ ] `cd playwright-demo` 並確認在正確目錄
- [ ] `npm install` 已跑過
- [ ] `npx playwright install chromium` 已跑過
- [ ] VS Code 開著 `playwright-demo/` 資料夾
- [ ] 字體放大到觀眾看得到（VS Code `Cmd+,` → font size 18+，終端機也要）
- [ ] 把 `main.js` 的價格先改回正確值（珍珠奶茶 65、芋頭奶茶 70、黑糖拿鐵 75）並存檔
- [ ] 開好兩個終端機分頁：一個跑 `npx serve . -l 3000`，一個備用

---

## Part 1：先跑一次讓大家看到測試全過（1 分鐘）

```bash
npm run lint && npm test
```

說明重點：
- 上半段是 lint，不到 1 秒，純文字
- 下半段是 Playwright，開了瀏覽器，跑 6 個測試
- 全部綠色 → 這就是「基準狀態」

---

## Part 2：用 codegen 錄一個新動作（2 分鐘）

> ⚠️ codegen 不會自動啟動 dev server，要先在另一個終端機跑起來。

```bash
# 終端機 1（事先開好，保持跑著）
npx serve . -l 3000

# 終端機 2
npx playwright codegen http://localhost:3000
```

上台操作：
1. 等瀏覽器跳出來
2. 點「珍珠奶茶」的加入購物車
3. 點「芋頭奶茶」的加入購物車
4. 指著右側自動產生的程式碼說：「這兩行點擊動作，Playwright 剛剛自動幫我寫好了」
5. 關掉 codegen 視窗（不需要真的貼進測試，展示概念就好）

說明重點：
- 不用自己記 selector、不用懂 API，錄完複製貼上就有測試
- 這是降低測試入門門檻的關鍵功能

---

## Part 3：AI 改壞 → 測試抓到 → AI 自己修（4 分鐘）

### 步驟 3-1：請 Claude Code 改一個功能

在 Claude Code 輸入：

```
把珍珠奶茶的價格改成 55 元
```

Claude Code 會改 `index.html`（data-price 和顯示文字）。

### 步驟 3-2：hooks 自動觸發，測試失敗

改完之後 hooks 自動跑 `npm run lint && npm test`，
終端機會出現：

```
✘ tests/cart.spec.js:20:1 › 加入兩種品項，總價計算正確
  Expected: "NT$125"  ← 新總價（55+70）
  Received: "NT$135"  ← 測試裡寫的舊總價
```

說明重點（先不要讓 Claude Code 回應，停下來講）：
- 「AI 改了價格，但忘記同步更新測試的預期值」
- 「這就是自動驗的價值——不用我重新開瀏覽器手動確認，測試直接告訴我哪裡不對」
- 「現在有兩種可能：AI 改錯了，或者測試要跟著更新——讓 AI 自己決定」

### 步驟 3-3：讓 Claude Code 根據錯誤自己修

Claude Code 會看到失敗訊息，判斷改的是商品價格（不是 bug），所以應該同步更新測試的預期值。

修完之後 hooks 再次觸發，這次全部通過：

```
✓ 6 passed
```

說明重點：
- 「整個過程我只說了一句話，沒有貼截圖、沒有說哪裡壞了」
- 「測試的輸出是純文字，token 消耗極少，AI 看一行就知道哪裡不對」

---

## 備案（萬一現場出問題）

| 問題 | 備案 |
|------|------|
| Claude Code 沒有自動觸發 hooks | 手動在終端機跑 `npm run lint && npm test`，效果一樣，只是要自己貼結果給 AI |
| 瀏覽器沒跳出來 | 檢查是否已 `npx playwright install chromium` |
| 測試莫名全失敗 | `npx playwright show-report` 看詳細報告 |
| codegen 打不開 | 跳過 Part 2，直接說「這個工具可以錄製操作自動產生程式碼」帶過 |

---

## 收尾的一句話

> 「Playwright 幫你把『改完要點一遍』這件事自動化，
> 搭配 AI 的 hooks，就把『點完要告訴 AI 哪裡壞了』這件事也省掉了。」
