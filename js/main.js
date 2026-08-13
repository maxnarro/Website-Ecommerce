/* ==========================================================================
   OMEGA — lógica compartida: menú móvil, carrito (localStorage), drawer,
   scroll reveal, toast, newsletter, año del footer.
   ========================================================================== */

const CART_KEY = "omega_cart";

/* ---------- Utilidades de carrito ---------- */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, qty = 1, color = "predeterminado") {
  const cart = getCart();
  const existing = cart.find((i) => i.id === Number(id) && i.color === color);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: Number(id), qty, color });
  }
  saveCart(cart);
  renderCartDrawer();
  const product = typeof getProductById === "function" ? getProductById(id) : null;
  showToast(`${product ? product.name : "Producto"} agregado al carrito`);
  openCartDrawer();
}

function updateQty(id, color, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === Number(id) && i.color === color);
  if (!item) return;
  item.qty += delta;
  const next = cart.filter((i) => i.qty > 0);
  saveCart(item.qty <= 0 ? next : cart);
  renderCartDrawer();
  if (typeof renderCartPage === "function") renderCartPage();
}

function removeFromCart(id, color) {
  const cart = getCart().filter((i) => !(i.id === Number(id) && i.color === color));
  saveCart(cart);
  renderCartDrawer();
  if (typeof renderCartPage === "function") renderCartPage();
}

function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartSubtotal() {
  return getCart().reduce((sum, i) => {
    const p = typeof getProductById === "function" ? getProductById(i.id) : null;
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}

function updateCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = cartCount();
  });
}

/* ---------- Drawer del carrito ---------- */
function renderCartDrawer() {
  const wrap = document.getElementById("cartDrawerItems");
  const foot = document.getElementById("cartDrawerFoot");
  if (!wrap) return;
  const cart = getCart();

  if (cart.length === 0) {
    wrap.innerHTML = `
      <div class="cart-drawer-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
        <p>Tu carrito está vacío</p>
        <a href="catalogo.html" class="btn btn-primary btn-sm">Ver catálogo</a>
      </div>`;
    if (foot) foot.style.display = "none";
    return;
  }

  if (foot) foot.style.display = "flex";
  wrap.innerHTML = cart
    .map((item) => {
      const p = getProductById(item.id);
      if (!p) return "";
      return `
      <div class="cart-line">
        <div class="cart-line-thumb accent-${p.accent}" style="border-radius:10px; display:grid; place-items:center; padding:6px;">${backpackSVG()}</div>
        <div class="cart-line-info">
          <h4>${p.name}</h4>
          <span>Color: ${item.color}</span>
          <div class="qty-control" style="margin-top:6px;">
            <button onclick="updateQty(${item.id}, '${item.color}', -1)" aria-label="Restar">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${item.id}, '${item.color}', 1)" aria-label="Sumar">+</button>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:0.5rem;">
          <span class="cart-line-price">${formatPrice(p.price * item.qty)}</span>
          <button class="cart-line-remove" onclick="removeFromCart(${item.id}, '${item.color}')" aria-label="Quitar">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg>
          </button>
        </div>
      </div>`;
    })
    .join("");

  const subtotalEl = document.getElementById("drawerSubtotal");
  if (subtotalEl) subtotalEl.textContent = formatPrice(cartSubtotal());
}

function openCartDrawer() {
  document.getElementById("cartDrawer")?.classList.add("is-active");
  document.getElementById("cartOverlay")?.classList.add("is-active");
  document.body.style.overflow = "hidden";
}
function closeCartDrawer() {
  document.getElementById("cartDrawer")?.classList.remove("is-active");
  document.getElementById("cartOverlay")?.classList.remove("is-active");
  document.body.style.overflow = "";
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg> ${msg}`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Init general ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  navToggle?.addEventListener("click", () => mainNav.classList.toggle("is-open"));
  mainNav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mainNav.classList.remove("is-open")));

  // Carrito drawer
  document.getElementById("cartToggle")?.addEventListener("click", () => {
    renderCartDrawer();
    openCartDrawer();
  });
  document.getElementById("cartDrawerClose")?.addEventListener("click", closeCartDrawer);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCartDrawer);

  // Botones "agregar rápido" (delegado: funciona con grids regenerados dinámicamente)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".quick-add");
    if (!btn) return;
    e.preventDefault();
    addToCart(btn.dataset.id, 1);
  });

  // Newsletter (simulado, sin backend)
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("¡Gracias por suscribirte! Revisá tu correo.");
      form.reset();
    });
  });

  // Año en footer
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  updateCartCount();
  renderCartDrawer();
  initReveal();
});
