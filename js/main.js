/* ---------------------------------------------------------
   APP — rendering & event wiring
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  renderShop("All");
  renderCategoryPills();
  renderServices();
  renderBarbers();
  populateBookingServiceSelect();
  populateBookingBarberSelect();
  renderCart();
  initCartEvents();
  initNav();
  initCartDrawer();
  initCheckout();
  initBookingForm();
  setMinBookingDate();
});

/* ---------- SHOP ---------- */

function renderCategoryPills() {
  const wrap = document.getElementById("category-pills");
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map(
    (c, i) => `<button class="pill${i === 0 ? " active" : ""}" data-category="${c}">${c}</button>`
  ).join("");

  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    wrap.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    renderShop(btn.dataset.category);
  });
}

function renderShop(category) {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;
  const items = category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  grid.innerHTML = items
    .map(
      (p) => `
      <div class="product-card">
        <div class="product-swatch" style="background:${p.swatch}">
          ${p.stock <= 10 ? `<span class="stock-badge">Only ${p.stock} left</span>` : ""}
        </div>
        <div class="product-body">
          <span class="product-category">${p.category}</span>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-footer">
            <span class="product-price">${formatNaira(p.price)}</span>
            <button class="add-btn" data-id="${p.id}">Add to cart</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.id, 1));
  });
}

/* ---------- SERVICES / TARIFF ---------- */

function renderServices() {
  const wrap = document.getElementById("services-list");
  if (!wrap) return;
  wrap.innerHTML = SERVICES.map(
    (s, i) => `
    <div class="tariff-row">
      <div class="tariff-left">
        <span class="tariff-name">${s.name}</span>
        ${s.featured ? '<span class="popular-badge">Popular</span>' : ""}
        <span class="tariff-time">${s.duration} min</span>
      </div>
      <span class="tariff-price">${formatNaira(s.price)}</span>
    </div>
  `
  ).join("");
}

/* ---------- BARBERS ---------- */

function renderBarbers() {
  const wrap = document.getElementById("barbers-grid");
  if (!wrap) return;
  wrap.innerHTML = BARBERS.map(
    (b) => `
    <div class="barber-card">
      <div class="barber-avatar">${b.initials}</div>
      <div class="barber-name">${b.name}</div>
      <div class="barber-role">${b.role}</div>
    </div>
  `
  ).join("");
}

/* ---------- NAV ---------- */

function initNav() {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const header = document.getElementById("site-header");

  menuBtn?.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.querySelectorAll("[data-go]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.dataset.go;
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      mobileMenu?.classList.remove("open");
    });
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  });
}

/* ---------- CART DRAWER ---------- */

function initCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("drawer-overlay");
  const openBtn = document.getElementById("cart-btn");
  const closeBtn = document.getElementById("cart-close-btn");

  const open = () => {
    drawer.classList.add("open");
    overlay.classList.add("open");
  };
  const close = () => {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
  };

  openBtn?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  overlay?.addEventListener("click", close);

  window._closeCartDrawer = close;
}

/* ---------- CHECKOUT ---------- */

function initCheckout() {
  const openBtn = document.getElementById("open-checkout-btn");
  const modal = document.getElementById("checkout-modal");
  const overlay = document.getElementById("modal-overlay");
  const closeBtn = document.getElementById("checkout-close-btn");
  const form = document.getElementById("checkout-form");
  const summaryEl = document.getElementById("checkout-summary");
  const confirmView = document.getElementById("checkout-confirm");
  const formView = document.getElementById("checkout-form-view");

  const open = () => {
    if (cart.length === 0) return;
    renderCheckoutSummary();
    modal.classList.add("open");
    overlay.classList.add("open");
    formView.style.display = "block";
    confirmView.style.display = "none";
  };
  const close = () => {
    modal.classList.remove("open");
    overlay.classList.remove("open");
  };

  function renderCheckoutSummary() {
    summaryEl.innerHTML =
      cart
        .map((item) => {
          const p = findProduct(item.id);
          return `<div class="summary-row"><span>${p.name} &times; ${item.qty}</span><span>${formatNaira(p.price * item.qty)}</span></div>`;
        })
        .join("") +
      `<div class="summary-row summary-total"><span>Total</span><span>${formatNaira(cartTotal())}</span></div>`;
  }

  openBtn?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  overlay?.addEventListener("click", close);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("checkout-name").value.trim();
    const phone = document.getElementById("checkout-phone").value.trim();
    const address = document.getElementById("checkout-address").value.trim();
    const errorEl = document.getElementById("checkout-error");

    if (!name || !phone || !address) {
      errorEl.textContent = "Fill in your name, phone and delivery address to place the order.";
      errorEl.style.display = "block";
      return;
    }
    errorEl.style.display = "none";

    const orderId = "KC" + Date.now().toString().slice(-8);
    document.getElementById("order-id").textContent = orderId;
    document.getElementById("order-name").textContent = name;
    document.getElementById("order-total").textContent = formatNaira(cartTotal());

    formView.style.display = "none";
    confirmView.style.display = "block";

    clearCart();
    window._closeCartDrawer?.();
    form.reset();
  });

  document.getElementById("checkout-done-btn")?.addEventListener("click", close);
}

/* ---------- BOOKING ---------- */

function populateBookingServiceSelect() {
  const select = document.getElementById("booking-service");
  if (!select) return;
  select.innerHTML = SERVICES.map(
    (s) => `<option value="${s.id}">${s.name} — ${formatNaira(s.price)}</option>`
  ).join("");
}

function populateBookingBarberSelect() {
  const select = document.getElementById("booking-barber");
  if (!select) return;
  select.innerHTML =
    `<option value="">Any available barber</option>` +
    BARBERS.map((b) => `<option value="${b.id}">${b.name}</option>`).join("");
}

function setMinBookingDate() {
  const dateInput = document.getElementById("booking-date");
  if (!dateInput) return;
  dateInput.min = new Date().toISOString().slice(0, 10);
}

function initBookingForm() {
  const form = document.getElementById("booking-form");
  if (!form) return;
  const errorEl = document.getElementById("booking-error");
  const formView = document.getElementById("booking-form-view");
  const confirmView = document.getElementById("booking-confirm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("booking-name").value.trim();
    const phone = document.getElementById("booking-phone").value.trim();
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;
    const serviceId = document.getElementById("booking-service").value;
    const barberId = document.getElementById("booking-barber").value;

    if (!name || !phone || !date || !time) {
      errorEl.textContent = "Fill in your name, phone, date and time to lock in your seat.";
      errorEl.style.display = "block";
      return;
    }
    errorEl.style.display = "none";

    const service = SERVICES.find((s) => s.id === serviceId);
    const barber = BARBERS.find((b) => b.id === barberId);

    document.getElementById("booking-confirm-name").textContent = name.split(" ")[0];
    document.getElementById("booking-confirm-detail").textContent =
      `${service.name} with ${barber ? barber.name : "any available barber"} \u2014 ${date} at ${time}`;

    formView.style.display = "none";
    confirmView.style.display = "block";
  });

  document.getElementById("booking-again-btn")?.addEventListener("click", () => {
    form.reset();
    setMinBookingDate();
    formView.style.display = "block";
    confirmView.style.display = "none";
  });
}
