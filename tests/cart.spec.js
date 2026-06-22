import { test, expect } from '@playwright/test'

test('頁面標題正確', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('珍珠控飲料站')
})

test('預設購物車是空的', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('0')
  await expect(page.locator('[data-testid="cart-total"]')).toHaveText('NT$0')
})

test('加入一個品項，數量變成 1', async ({ page }) => {
  await page.goto('/')
  await page.click('[data-testid="add-to-cart-0"]')
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('1')
})

test('加入兩種品項，總價計算正確', async ({ page }) => {
  await page.goto('/')
  // 珍珠奶茶 NT$65 + 芋頭奶茶 NT$70 = NT$135
  await page.click('[data-testid="add-to-cart-0"]')
  await page.click('[data-testid="add-to-cart-1"]')
  await expect(page.locator('[data-testid="cart-total"]')).toHaveText('NT$135')
})

test('同一品項加兩次，數量累加', async ({ page }) => {
  await page.goto('/')
  await page.click('[data-testid="add-to-cart-2"]')
  await page.click('[data-testid="add-to-cart-2"]')
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('2')
  // 黑糖拿鐵 NT$75 x2 = NT$150
  await expect(page.locator('[data-testid="cart-total"]')).toHaveText('NT$150')
})

test('三種商品價格顯示正確', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-testid="price-0"]')).toHaveText('NT$65')
  await expect(page.locator('[data-testid="price-1"]')).toHaveText('NT$70')
  await expect(page.locator('[data-testid="price-2"]')).toHaveText('NT$75')
})
