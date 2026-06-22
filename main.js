// 購物車狀態：存放加入的品項
const cart = []

// 計算全部品項的總價
function calcTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0)
}

// 把 cart 陣列的狀態同步到畫面
function render() {
  const countEl = document.querySelector('[data-testid="cart-count"]')
  const totalEl = document.querySelector('[data-testid="cart-total"]')
  const itemsEl = document.querySelector('[data-testid="cart-items"]')

  // 購物車 icon 顯示總數量（不是種類數）
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0)
  countEl.textContent = totalQty

  // 總金額
  totalEl.textContent = `NT$${calcTotal()}`

  // 用 DOM API 建清單，避免 innerHTML 的 XSS 風險
  itemsEl.replaceChildren(
    ...cart.map(item => {
      const li = document.createElement('li')
      li.textContent = `${item.name} x${item.qty} — NT$${item.price * item.qty}`
      return li
    })
  )
}

// 綁定「加入購物車」按鈕
document.querySelectorAll('[data-testid^="add-to-cart-"]').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.product-card')
    const id = card.dataset.id
    const price = parseInt(card.dataset.price, 10)
    const name = card.querySelector('.product-name').textContent

    // 已有則累加數量，沒有則新增
    const existing = cart.find(item => item.id === id)
    if (existing) {
      existing.qty += 1
    } else {
      cart.push({ id, name, price, qty: 1 })
    }

    render()
  })
})

// 綁定「結帳」按鈕
document.querySelector('[data-testid="checkout-btn"]').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('購物車是空的！請先加入品項。')
    return
  }
  alert(`結帳成功！總金額 NT$${calcTotal()}，感謝惠顧 🧋`)
})
