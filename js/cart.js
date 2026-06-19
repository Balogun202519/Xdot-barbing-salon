/* ---------------------------------------------------------
   CART — state, persistence, rendering
--------------------------------------------------------- */

const CART_KEY = "kingscut_cart_v1";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    /* storage unavailable — cart just won't persist across reloads */
  }
}

let cart = loadCart();

function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function addToCart(id, qty = 1) {
  const product = findProduct(id);
  if (!product) return;
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, product.stock);
  } else {
    cart.push({ id, qty: Math.min(qty, product.stock) });
  }
  saveCart(cart);
  renderCart();
  flashAddedToCart(product.name);
}

function updateQty(id, qty) {
  const product = findProduct(id);
  const item = cart.find((i) => i.id === id);
  if (!item || !product) return;
  item.qty = Math.max(1, Math.min(qty, product.stock));
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart(cart);
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart(cart);
  renderCart();
}

function cartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

function cartTotal() {
  return cart.reduce((sum, i) => {
    const product = findProduct(i.id);
    return sum + (product ? product.price * i.qty : 0);
  }, 0);
}

function formatNaira(amount) {
  return "\u20a6" + amount.toLocaleString("en-NG");
}

function flashAddedToCart(name) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = `${name} added to cart`;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderCart() {
  const badge = document.getElementById("cart-badge");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const emptyEl = document.getElementById("cart-empty");
  const checkoutBtn = document.getElementById("open-checkout-btn");

  if (badge) {
    const count = cartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = "";
    if (emptyEl) emptyEl.style.display = "block";
    if (checkoutBtn) checkoutBtn.disabled = true;
  } else {
    if (emptyEl) emptyEl.style.display = "none";
    if (checkoutBtn) checkoutBtn.disabled = false;

    itemsEl.innerHTML = cart
      .map((item) => {
        const product = findProduct(item.id);
        if (!product) return "";
        return `
          <div class="cart-row" data-id="${product.id}">
            <div class="cart-row-swatch" style="background:${product.swatch}"></div>
            <div class="cart-row-info">
              <div class="cart-row-name">${product.name}</div>
              <div class="cart-row-price">${formatNaira(product.price)}</div>
              <div class="cart-row-qty">
                <button class="qty-btn" data-action="dec" aria-label="Decrease quantity">&minus;</button>
                <span>${item.qty}</span>
                <button class="qty-btn" data-action="inc" aria-label="Increase quantity">&plus;</button>
                <button class="cart-row-remove" data-action="remove" aria-label="Remove item">Remove</button>
              </div>
            </div>
            <div class="cart-row-subtotal">${formatNaira(product.price * item.qty)}</div>
          </div>
        `;
      })
      .join("");
  }

  if (totalEl) totalEl.textContent = formatNaira(cartTotal());
}

function initCartEvents() {
  const itemsEl = document.getElementById("cart-items");
  if (!itemsEl) return;

  itemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const row = e.target.closest(".cart-row");
    const id = row.dataset.id;
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    if (btn.dataset.action === "inc") updateQty(id, item.qty + 1);
    if (btn.dataset.action === "dec") {
      if (item.qty <= 1) removeFromCart(id);
      else updateQty(id, item.qty - 1);
    }
    if (btn.dataset.action === "remove") removeFromCart(id);
  });
}
