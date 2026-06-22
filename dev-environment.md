# 網頁開發環境整理

## npm 套件

### 建立新專案可使用
```bash
# Lint
npm install --save-dev eslint @eslint/js
npm install --save-dev stylelint stylelint-config-standard

# 測試
npm init playwright@latest
npx playwright install
```

### Lint & 檢查

| 套件 | 用途 | 需要搭配 |
|------|------|---------|
| `eslint` | ESLint 核心引擎 | Vue 專案加 `eslint-plugin-vue`；TypeScript 加 `@typescript-eslint/eslint-plugin` + `@typescript-eslint/parser` |
| `@eslint/js` | ESLint 9 的內建規則集（flat config 用） | 搭配 `eslint` |
| `stylelint` | CSS lint 核心引擎 | 需搭配規則集，例如 `stylelint-config-standard` |
| `stylelint-config-standard` | Stylelint 標準規則集 | 搭配 `stylelint` |
| `vue-tsc` | 幫 Vue SFC 做型別檢查的 CLI 工具 | 執行 `npx vue-tsc` 可在 CI 或 pre-commit 檢查型別錯誤 |

### 測試

| 套件 | 用途 | 額外步驟 |
|------|------|---------|
| `@playwright/test` | Playwright 測試框架，包含 test runner 和瀏覽器控制 API | 安裝後還要執行 `npx playwright install` 下載 Chromium / Firefox / WebKit |

## VS Code 擴充
| 名稱 | 擴充 ID | 用途 |
|------|---------|------|
| Vue (Official) | `Vue.volar` | Vue SFC 語法支援、自動補全、型別提示 |
| ESLint | `dbaeumer.vscode-eslint` | 在 editor 顯示 lint 錯誤（需搭配 npm 安裝 eslint） |
| Error Lens | `usernamehw.errorlens` | 把錯誤訊息直接顯示在行尾，不用 hover 才看到 |
| Stylelint | `stylelint.vscode-stylelint` | 在 editor 顯示 CSS/SCSS lint 錯誤（需搭配 npm 安裝 stylelint） |
| Playwright Test for VS Code | `ms-playwright.playwright` | 在 editor 裡直接執行、除錯 Playwright 測試 |

## 套件關係圖

```
VS Code 擴充（顯示）         npm 套件（執行）
─────────────────────        ──────────────────────
ESLint 擴充         ───▶    eslint + eslint-plugin-vue
Stylelint 擴充      ───▶    stylelint + stylelint-config-standard
Playwright 擴充     ───▶    @playwright/test  ──▶  npx playwright install
Volar               ───▶    typescript（選配）+ vue-tsc（選配）
Error Lens          ───▶    （不需要，直接讀取其他擴充的診斷結果）
```

## Playwright CLI 安裝與常用指令

### 安裝

**新專案（推薦）**：用官方 init 指令，會自動建好設定檔和範例測試

```bash
npm init playwright@latest
```

**現有專案**：手動加入

```bash
npm install --save-dev @playwright/test
npx playwright install          # 下載 Chromium / Firefox / WebKit
npx playwright install chromium # 只下載 Chromium（比較快）
```

---

### 常用指令

Playwright VS Code 擴充其實是 CLI 的 GUI 包裝，背後還是跑 CLI 指令。
CLI 有幾個特別有用的功能：

| 指令 | 用途 |
|------|------|
| `npx playwright codegen <url>` | **錄製操作、自動產生測試腳本**（最推薦先試這個）|
| `npx playwright test` | 跑所有測試（通常包在 `npm test` 裡）|
| `npx playwright test --ui` | 開啟視覺化 UI 模式，可逐步看每個操作 |
| `npx playwright show-report` | 開啟上次跑完的 HTML 報告 |
| `npx playwright test --debug` | 開啟 Inspector，可單步執行測試 |

### codegen 示範

```bash
npx playwright codegen http://localhost:3000
```

會自動開一個瀏覽器 + 錄製視窗。你在瀏覽器上的任何點擊、輸入，都會即時產生對應的測試程式碼。
複製貼進測試檔案，立刻就有一支可跑的測試。

## 結論

**Lint 讓你在輸入時就抓到語法問題；Playwright 讓你確認功能在瀏覽器裡真的跑得起來。**

## 未來延伸

| 缺口 | 說明 | 工具建議 |
|------|------|---------|
| ❌ 單元測試 | 個別函式的邏輯測試 | Vitest（Vue 生態首選）|
| ⚠️ 視覺回歸測試 | 截圖比對，抓細微 UI 變化 | Playwright 內建 `toHaveScreenshot()`、Chromatic（付費）|
| ❌ 效能監控 | Core Web Vitals、載入速度 | Lighthouse CI |
| ❌ 無障礙檢查 | ARIA、色彩對比等 a11y 規範 | axe-playwright |



## Lint 是什麼？

Lint 是**靜態分析**——在不執行程式的情況下，掃描程式碼找出潛在問題。
就像 Word 的文法檢查：不用印出來就能知道哪裡有錯。

```
你寫的程式碼 → Lint 掃描 → 發現問題 → 顯示錯誤訊息
               （不需要跑起來）
```

Lint 能抓到的問題例子：

| 問題類型 | 範例 |
|---------|------|
| 未使用的變數 | `const x = 1`（之後沒用到） |
| 可能的 bug | `if (a = b)` 應該是 `===` |
| CSS 規範 | 顏色寫法不一致、重複的屬性 |
| Vue 規範 | 元件名稱應用 PascalCase |

**Lint vs 測試的差別：**

| | Lint | 自動化測試（Playwright）|
|---|------|----------------------|
| 需要執行程式？ | ❌ 不需要 | ✅ 需要（要開瀏覽器）|
| 速度 | 極快（< 1 秒） | 慢（5–30 秒）|
| 能抓什麼 | 語法問題、規範問題 | 功能是否正確、畫面是否正常 |
| Token 消耗（AI 用） | 極少（純文字輸出）| 較多 |