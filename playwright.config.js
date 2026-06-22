import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:3000',
    // 失敗時自動截圖，方便 AI 或人工確認哪裡壞了
    screenshot: 'only-on-failure',
  },
  webServer: {
    // npx serve 不需要安裝，直接用 npx 執行
    command: 'npx serve . -l 3000 --no-clipboard',
    url: 'http://localhost:3000',
    // 本機開發時若 server 已在跑就重用，CI 環境永遠重啟
    reuseExistingServer: !process.env.CI,
  },
})
