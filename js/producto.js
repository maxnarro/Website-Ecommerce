/* ==========================================================================
   OMEGA — ficha de producto dinámica (lee ?id= de la URL)
   ========================================================================== */

const COLOR_OPTIONS = [
  { name: "Azul", hex: "#2457e8" },
  { name: "Verde", hex: "#12b886" },
  { name: "Grafito", hex: "#334155" },
];

let currentColor = COLOR_OPTIONS[0].name;
let currentQty = 1;

function getIdFromUrl() {
  return new URLSearchParams(window.location.search).get("id");
}

function renderProductDetail() {
  const id = getIdFromUrl();
  const product = getProductById(id) || PRODUCTS[0];
  currentColor = COLOR_OPTIONS[0].name;
  currentQty = 1;

  document.title = `${product.name} — OMEGA Mochilas`;
  document.getElementById("pageTitle").textContent = `${product.name} — OMEGA Mochilas`;
  document.getElementById("breadcrumbName").textContent = product.name;

  const oldPrice = product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : "";
  const badge = product.badge
    ? `<span class="badge badge-${product.badge === "oferta" ? "sale" : "new"}">${product.badge === "oferta" ? "Oferta" : "Nuevo"}</span>`
    : "";

  document.getElementById("productDetail").innerHTML = `
    <div class="detail-gallery">
      <div class="detail-thumb accent-${product.accent}" id="mainThumb">
        ${badge}
        ${backpackSVG()}
      </div>
      <div class="detail-thumb-strip">
        <button class="thumb-mini active accent-${product.accent}" data-angle="0" style="border-radius:10px; display:grid; place-items:center; padding:6px;">${backpackSVG()}</button>
        <button class="thumb-mini accent-${product.accent}" data-angle="-10" style="border-radius:10px; display:grid; place-items:center; padding:6px;">${backpackSVG()}</button>
        <button class="thumb-mini accent-${product.accent}" data-angle="10" style="border-radius:10px; display:grid; place-items:center; padding:6px;">${backpackSVG()}</button>
      </div>
    </div>

    <div class="detail-info">
      <span class="product-cat">${CATEGORIES[product.cat]}</span>
      <h1 class="detail-title">${product.name}</h1>
      <div class="detail-meta">
        <div class="product-rating" aria-label="Calificación ${product.rating} de 5">
          ${starsHTML(product.rating)}
          <span>${product.rating} · ${product.reviews} reseñas</span>
        </div>
      </div>
      <div class="detail-price">
        <span class="price-current">${formatPrice(product.price)}</span>
        ${oldPrice}
      </div>
      <p class="detail-desc">${product.desc}</p>

      <ul class="detail-features">
        ${product.features
          .map(
            (f) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>${f}</li>`
          )
          .join("")}
      </ul>

      <div>
        <h4 style="margin-top:1.6rem; font-size:0.92rem;">Color: <span id="selectedColorName">${COLOR_OPTIONS[0].name}</span></h4>
        <div class="color-options" id="colorOptions">
          ${COLOR_OPTIONS.map(
            (c, i) => `<button class="color-dot ${i === 0 ? "active" : ""}" style="background:${c.hex}" data-color="${c.name}" aria-label="${c.name}"></button>`
          ).join("")}
        </div>
      </div>

      <div class="detail-actions">
        <div class="qty-control" style="height:48px; padding-inline:4px;">
          <button id="qtyMinus" style="width:36px;height:36px;">−</button>
          <span id="qtyValue" style="width:40px;">1</span>
          <button id="qtyPlus" style="width:36px;height:36px;">+</button>
        </div>
        <button class="btn btn-primary" id="addToCartBtn" data-id="${product.id}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
          Agregar al carrito
        </button>
      </div>

      <div class="detail-trust">
        <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7V8Z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> Envío en 24-48h a zonas urbanas</div>
        <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6l-9-4Z"/></svg> Garantía de 2 años</div>
        <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 1 21 5l-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23 3 19l4-4M21 13v2a4 4 0 0 1-4 4H3"/></svg> 30 días para cambios gratis</div>
      </div>
    </div>
  `;

  document.getElementById("tab-desc").innerHTML = `<p>${product.desc}</p>`;

  // Related products (misma categoría, excluyendo el actual)
  const related = PRODUCTS.filter((p) => p.cat === product.cat && p.id !== product.id).slice(0, 4);
  const fallback = related.length ? related : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  document.getElementById("relatedGrid").innerHTML = fallback.map(productCardHTML).join("");

  bindDetailEvents(product);
  initReveal();
  window.scrollTo(0, 0);
}

function bindDetailEvents(product) {
  // Color
  document.querySelectorAll("#colorOptions .color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      document.querySelectorAll("#colorOptions .color-dot").forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      currentColor = dot.dataset.color;
      document.getElementById("selectedColorName").textContent = currentColor;
    });
  });

  // Cantidad
  const qtyValue = document.getElementById("qtyValue");
  document.getElementById("qtyMinus").addEventListener("click", () => {
    currentQty = Math.max(1, currentQty - 1);
    qtyValue.textContent = currentQty;
  });
  document.getElementById("qtyPlus").addEventListener("click", () => {
    currentQty = Math.min(10, currentQty + 1);
    qtyValue.textContent = currentQty;
  });

  // Agregar al carrito
  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(product.id, currentQty, currentColor);
  });

  // Galería (thumbs decorativos)
  document.querySelectorAll(".thumb-mini").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".thumb-mini").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mainSvg = document.querySelector("#mainThumb .pack-svg");
      if (mainSvg) mainSvg.style.transform = `rotate(${btn.dataset.angle}deg)`;
    });
  });

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });
}

document.addEventListener("DOMContentLoaded", renderProductDetail);
