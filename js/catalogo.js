/* ==========================================================================
   OMEGA — lógica del catálogo: filtros, búsqueda, orden
   ========================================================================== */

function readFilters() {
  const cats = [...document.querySelectorAll(".cat-filter:checked")].map((c) => c.value);
  const maxPrice = Number(document.getElementById("priceRange").value);
  const onlyOffers = document.getElementById("onlyOffers").checked;
  const onlyNew = document.getElementById("onlyNew").checked;
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const sort = document.getElementById("sortSelect").value;
  return { cats, maxPrice, onlyOffers, onlyNew, search, sort };
}

function applyFilters() {
  const { cats, maxPrice, onlyOffers, onlyNew, search, sort } = readFilters();

  let items = PRODUCTS.filter((p) => {
    if (cats.length && !cats.includes(p.cat)) return false;
    if (p.price > maxPrice) return false;
    if (onlyOffers && !p.oldPrice) return false;
    if (onlyNew && p.badge !== "nuevo") return false;
    if (search && !p.name.toLowerCase().includes(search)) return false;
    return true;
  });

  if (sort === "price-asc") items.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") items.sort((a, b) => b.price - a.price);
  else if (sort === "rating") items.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById("catalogGrid");
  const empty = document.getElementById("emptyState");
  const count = document.getElementById("resultCount");

  count.textContent = `${items.length} producto${items.length === 1 ? "" : "s"}`;

  if (items.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
    grid.innerHTML = items.map(productCardHTML).join("");
  }
  initReveal();
}

document.addEventListener("DOMContentLoaded", () => {
  // Pre-seleccionar categoría desde la URL (?cat=outdoor)
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("cat");
  if (catParam) {
    const box = document.querySelector(`.cat-filter[value="${catParam}"]`);
    if (box) box.checked = true;
  }

  document.querySelectorAll(".cat-filter").forEach((el) => el.addEventListener("change", applyFilters));
  document.getElementById("onlyOffers").addEventListener("change", applyFilters);
  document.getElementById("onlyNew").addEventListener("change", applyFilters);
  document.getElementById("searchInput").addEventListener("input", applyFilters);
  document.getElementById("sortSelect").addEventListener("change", applyFilters);

  const priceRange = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceRangeValue");
  priceRange.addEventListener("input", () => {
    priceValue.textContent = `Hasta $${priceRange.value}`;
    applyFilters();
  });

  document.getElementById("clearFilters").addEventListener("click", () => {
    document.querySelectorAll(".cat-filter").forEach((c) => (c.checked = false));
    document.getElementById("onlyOffers").checked = false;
    document.getElementById("onlyNew").checked = false;
    document.getElementById("searchInput").value = "";
    document.getElementById("sortSelect").value = "relevance";
    priceRange.value = 200;
    priceValue.textContent = "Hasta $200";
    applyFilters();
  });

  applyFilters();
});
