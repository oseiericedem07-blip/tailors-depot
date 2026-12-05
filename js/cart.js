const CART_KEY = "tailors-depot-cart";
const ORDERS_KEY = "tailors-depot-orders";

const Cart = {
  items() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || {};
    } catch {
      return {};
    }
  },
  save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  },
  add(id) {
    const items = this.items();
    items[id] = (items[id] || 0) + 1;
    this.save(items);
  },
  setQty(id, qty) {
    const items = this.items();
    if (qty <= 0) delete items[id];
    else items[id] = qty;
    this.save(items);
  },
  clear() {
    localStorage.removeItem(CART_KEY);
    renderCart();
  },
  count() {
    return Object.values(this.items()).reduce((a, b) => a + Number(b || 0), 0);
  }
};

function getCartDetails() {
  const items = Cart.items();
  return Object.entries(items)
    .map(([id, qty]) => ({
      product: PRODUCTS.find(p => p.id === Number(id)),
      qty: Number(qty)
    }))
    .filter(e => e.product && e.qty > 0);
}

function renderCart() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = Cart.count();
  });

  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!list) return;

  const entries = getCartDetails();

  if (entries.length === 0) {
    list.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
    if (totalEl) totalEl.textContent = formatPrice(0);
    return;
  }

  list.innerHTML = entries.map(({ product: p, qty }) => `
    <li class="cart-item">
      <div class="cart-thumb">${productMedia(p)}</div>
      <div class="cart-info">
        <strong>${p.name}</strong>
        <span>${formatPrice(p.price)} each</span>
      </div>
      <div class="qty">
        <button type="button" aria-label="Decrease" data-qty="${p.id}" data-delta="-1">−</button>
        <span>${qty}</span>
        <button type="button" aria-label="Increase" data-qty="${p.id}" data-delta="1">+</button>
        <button type="button" class="remove-btn" aria-label="Remove item" data-remove="${p.id}">×</button>
      </div>
    </li>
  `).join("");

  const total = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function ensureCheckoutModal() {
  let backdrop = document.getElementById("checkout-backdrop");
  if (backdrop) return backdrop;

  backdrop = document.createElement("div");
  backdrop.id = "checkout-backdrop";
  backdrop.className = "modal-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
      <div class="modal-head">
        <h2 id="checkout-title">Checkout</h2>
        <button type="button" class="icon-btn" id="close-checkout" aria-label="Close checkout">×</button>
      </div>
      <form id="checkout-form" class="modal-body">
        <div id="checkout-summary" class="checkout-summary"></div>

        <label class="field">
          <span>Full Name *</span>
          <input type="text" name="customerName" required placeholder="e.g. Kwame Mensah">
        </label>

        <label class="field">
          <span>Phone / WhatsApp Number *</span>
          <input type="tel" name="customerPhone" required placeholder="e.g. 024 000 0000">
        </label>

        <label class="field">
          <span>Fulfillment Method</span>
          <select name="fulfillment" id="fulfillment-select">
            <option value="Delivery (GHc 35)">Dispatch Delivery (+GHc 35.00)</option>
            <option value="Pickup (Free)">Store / Workshop Pickup (Free)</option>
          </select>
        </label>

        <label class="field">
          <span>Delivery Location / Notes</span>
          <input type="text" name="address" placeholder="Suburb, landmark, or order notes">
        </label>

        <div class="checkout-totals">
          <div><span>Subtotal</span><strong id="co-subtotal">GHc 0.00</strong></div>
          <div><span>Delivery</span><strong id="co-delivery">GHc 35.00</strong></div>
          <div class="grand"><span>Total Due</span><strong id="co-grand">GHc 0.00</strong></div>
        </div>

        <button type="submit" class="btn btn-block">Confirm Order</button>
      </form>
      <div id="checkout-success" class="modal-body checkout-success" hidden></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const form = backdrop.querySelector("#checkout-form");
  const select = backdrop.querySelector("#fulfillment-select");
  const closeBtn = backdrop.querySelector("#close-checkout");

  function updateCheckoutTotals() {
    const entries = getCartDetails();
    const subtotal = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
    const delivery = select.value.includes("35") && subtotal > 0 ? 35 : 0;
    const grand = subtotal + delivery;

    backdrop.querySelector("#checkout-summary").innerHTML = entries
      .map(e => `<div class="sum-row"><span>${e.product.name} × ${e.qty}</span><span>${formatPrice(e.product.price * e.qty)}</span></div>`)
      .join("");

    backdrop.querySelector("#co-subtotal").textContent = formatPrice(subtotal);
    backdrop.querySelector("#co-delivery").textContent = formatPrice(delivery);
    backdrop.querySelector("#co-grand").textContent = formatPrice(grand);
  }

  select.addEventListener("change", updateCheckoutTotals);
  closeBtn.addEventListener("click", () => closeCheckoutModal());
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) closeCheckoutModal();
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const entries = getCartDetails();
    if (entries.length === 0) return toast("Your cart is empty");

    const data = new FormData(form);
    const subtotal = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
    const delivery = select.value.includes("35") ? 35 : 0;
    const total = subtotal + delivery;
    const orderId = "TD-" + Date.now().toString().slice(-6);

    const order = {
      orderId,
      createdAt: new Date().toISOString(),
      customerName: String(data.get("customerName")).trim(),
      customerPhone: String(data.get("customerPhone")).trim(),
      fulfillment: String(data.get("fulfillment")),
      address: String(data.get("address") || "").trim(),
      items: entries.map(e => ({ id: e.product.id, name: e.product.name, qty: e.qty, price: e.product.price })),
      total
    };

    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
      existing.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors
    }

    Cart.clear();
    form.hidden = true;
    const successBox = backdrop.querySelector("#checkout-success");
    successBox.hidden = false;
    successBox.innerHTML = `
      <h3>Order Confirmed</h3>
      <p>Reference: <strong>${order.orderId}</strong></p>
      <p>Thank you, <strong>${order.customerName}</strong>. We have recorded your order for <strong>${formatPrice(order.total)}</strong> (${order.fulfillment}).</p>
      <button type="button" class="btn btn-block" id="done-checkout">Done</button>
    `;
    successBox.querySelector("#done-checkout").addEventListener("click", () => closeCheckoutModal());
    toast(`Order ${order.orderId} placed!`);
  });

  backdrop._updateTotals = updateCheckoutTotals;
  return backdrop;
}

function openCheckoutModal() {
  if (Cart.count() === 0) {
    toast("Your cart is empty");
    return;
  }
  openCart(false);
  const backdrop = ensureCheckoutModal();
  backdrop.querySelector("#checkout-form").hidden = false;
  backdrop.querySelector("#checkout-success").hidden = true;
  backdrop._updateTotals();
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeCheckoutModal() {
  const backdrop = document.getElementById("checkout-backdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2200);
}

document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = PRODUCTS.find(item => item.id === Number(add.dataset.add));
    if (!p) return;
    Cart.add(p.id);
    toast(`${p.name} added to cart`);
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const id = Number(qtyBtn.dataset.qty);
    const current = Cart.items()[id] || 0;
    Cart.setQty(id, current + Number(qtyBtn.dataset.delta));
    return;
  }

  const removeBtn = e.target.closest("[data-remove]");
  if (removeBtn) {
    Cart.setQty(Number(removeBtn.dataset.remove), 0);
    return;
  }

  if (e.target.closest("[data-cart-open]")) openCart(true);
  if (e.target.closest("[data-cart-close]")) openCart(false);
  if (e.target.closest("[data-checkout]")) openCheckoutModal();

  if (e.target.closest(".nav-toggle")) {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) navLinks.classList.toggle("open");
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    openCart(false);
    closeCheckoutModal();
  }
});

function openCart(open) {
  document.body.classList.toggle("cart-open", open);
  const cartEl = document.getElementById("cart");
  if (cartEl) cartEl.setAttribute("aria-hidden", String(!open));
}

window.addEventListener("storage", e => {
  if (e.key === CART_KEY) renderCart();
});

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});