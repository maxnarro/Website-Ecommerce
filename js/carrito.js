/* ==========================================================================
   OMEGA — página completa de carrito: listado, resumen de orden, checkout simulado
   ========================================================================== */

const SHIPPING_FLAT = 9.99;
const FREE_SHIPPING_MIN = 80;
let appliedPromo = 0; // porcentaje de descuento

function cartRowHTML(item, product) {
  return `
  <div class="cart-row reveal">
    <a href="producto.html?id=${product.id}" class="cart-row-thumb accent-${product.accent}" style="border-radius:12px; display:grid; place-items:center; padding:8px;">${backpackSVG()}</a>
    <div>
      <h4 style="margin-bottom:0.2rem;"><a href="producto.html?id=${product.id}">${product.name}</a></h4>
      <span style="font-size:0.85rem; color:var(--c-ink-soft);">Color: ${item.color}</span>
    </div>
    <div class="qty-control">
      <button onclick="updateQty(${item.id}, '${item.color}', -1)">−</button>
      <span>${item.qty}</span>
      <button onclick="updateQty(${item.id}, '${item.color}', 1)">+</button>
    </div>
    <strong class="cart-line-price">${formatPrice(product.price * item.qty)}</strong>
    <button class="cart-line-remove" onclick="removeFromCart(${item.id}, '${item.color}')" aria-label="Quitar producto">
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg>
    </button>
  </div>`;
}

function renderCartPage() {
  const wrap = document.getElementById("cartPageWrap");
  if (!wrap) return;
  const cart = getCart();

  if (cart.length === 0) {
    wrap.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
        <h3>Tu carrito está vacío</h3>
        <p>Explorá el catálogo y encontrá tu próxima mochila.</p>
        <a href="catalogo.html" class="btn btn-primary mt-2">Ir al catálogo</a>
      </div>`;
    return;
  }

  const subtotal = cartSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FLAT;
  const discount = subtotal * appliedPromo;
  const total = subtotal - discount + shipping;

  wrap.innerHTML = `
    <div class="cart-page-grid">
      <div class="cart-table">
        ${cart
          .map((item) => {
            const p = getProductById(item.id);
            return p ? cartRowHTML(item, p) : "";
          })
          .join("")}
      </div>

      <aside class="order-summary">
        <h3>Resumen de la orden</h3>
        <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
        ${discount > 0 ? `<div class="summary-row"><span>Descuento (${Math.round(appliedPromo * 100)}%)</span><span>-${formatPrice(discount)}</span></div>` : ""}
        <div class="summary-row"><span>Envío</span><span>${shipping === 0 ? "Gratis" : formatPrice(shipping)}</span></div>
        ${
          subtotal < FREE_SHIPPING_MIN
            ? `<p style="font-size:0.8rem; color:var(--c-ink-soft);">Sumá ${formatPrice(FREE_SHIPPING_MIN - subtotal)} más para envío gratis.</p>`
            : ""
        }
        <hr class="divider" />
        <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>

        <div class="promo-code">
          <input type="text" id="promoInput" placeholder="Código promocional" />
          <button class="btn btn-outline btn-sm" id="applyPromoBtn">Aplicar</button>
        </div>
        <span id="promoMsg" style="font-size:0.8rem;"></span>

        <button class="btn btn-primary btn-block" id="checkoutBtn">Finalizar compra</button>
        <a href="catalogo.html" class="btn btn-outline btn-block">Seguir comprando</a>
      </aside>
    </div>
  `;

  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    const msg = document.getElementById("promoMsg");
    if (code === "OMEGA10") {
      appliedPromo = 0.1;
      msg.style.color = "var(--c-green-dark)";
      msg.textContent = "¡Código aplicado! 10% de descuento.";
    } else {
      appliedPromo = 0;
      msg.style.color = "var(--c-danger)";
      msg.textContent = "Código inválido.";
    }
    renderCartPage();
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    wrap.innerHTML = `
      <div class="empty-state reveal in-view">
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--c-green)" stroke-width="1.5"><path d="M20 6 9 17l-5-5"/></svg>
        <h3>¡Gracias por tu compra!</h3>
        <p>Tu pedido fue confirmado y en breve vas a recibir un correo con el seguimiento del envío.</p>
        <a href="catalogo.html" class="btn btn-primary mt-2">Seguir comprando</a>
      </div>`;
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    renderCartDrawer();
  });

  initReveal();
}

document.addEventListener("DOMContentLoaded", renderCartPage);
