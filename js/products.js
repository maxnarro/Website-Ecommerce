/* ==========================================================================
   OMEGA — catálogo de productos + ilustración SVG reutilizable de mochila
   ========================================================================== */

const CATEGORIES = {
  urbanas: "Urbanas",
  outdoor: "Outdoor",
  viaje: "Viaje",
  deportivas: "Deportivas",
  ninos: "Niños",
};

const PRODUCTS = [
  {
    id: 1,
    name: "Aria Urbana",
    cat: "urbanas",
    price: 89.99,
    oldPrice: null,
    accent: "blue",
    badge: "nuevo",
    rating: 4.6,
    reviews: 128,
    desc: "Mochila urbana antirrobo con puerto USB y compartimento acolchado para laptop de 15”. Pensada para moverte por la ciudad sin fricción.",
    features: ["Compartimento para laptop 15\"", "Puerto de carga USB", "Tejido impermeable", "Cierre antirrobo oculto"],
  },
  {
    id: 2,
    name: "Nimbus Trek",
    cat: "outdoor",
    price: 139.99,
    oldPrice: null,
    accent: "green",
    badge: "nuevo",
    rating: 4.8,
    reviews: 96,
    desc: "Mochila de trekking de 45L con sistema de ventilación en la espalda y cobertor de lluvia incluido para largas jornadas.",
    features: ["Capacidad 45L", "Sistema AirFlow de ventilación", "Cobertor de lluvia incluido", "Correas ajustables acolchadas"],
  },
  {
    id: 3,
    name: "Voyage Cabin",
    cat: "viaje",
    price: 159.99,
    oldPrice: 189.99,
    accent: "blue",
    badge: "oferta",
    rating: 4.7,
    reviews: 214,
    desc: "Mochila de viaje tamaño cabina con apertura tipo maleta y organizador interno. Tu equipaje de mano, resuelto.",
    features: ["Apertura 180° tipo maleta", "Compatible con equipaje de mano", "Correa para trolley", "Bolsillo independiente para zapatos"],
  },
  {
    id: 4,
    name: "Pulse Run",
    cat: "deportivas",
    price: 59.99,
    oldPrice: null,
    accent: "green",
    badge: null,
    rating: 4.3,
    reviews: 67,
    desc: "Mochila deportiva ultraliviana con malla transpirable, ideal para el gimnasio, correr o el día a día activo.",
    features: ["Malla transpirable", "Bolsillo para zapatillas", "Ultraliviana (320g)", "Compartimento para botella"],
  },
  {
    id: 5,
    name: "Mini Explorer",
    cat: "ninos",
    price: 39.99,
    oldPrice: null,
    accent: "blue",
    badge: "nuevo",
    rating: 4.9,
    reviews: 152,
    desc: "Mochila infantil resistente con diseño divertido, correas ergonómicas y materiales fáciles de lavar.",
    features: ["Diseño ergonómico infantil", "Material lavable", "Cierre de seguridad", "Detalles reflectantes"],
  },
  {
    id: 6,
    name: "Summit 60",
    cat: "outdoor",
    price: 189.99,
    oldPrice: null,
    accent: "green",
    badge: null,
    rating: 4.8,
    reviews: 58,
    desc: "Mochila de montañismo de 60L con marco interno de aluminio y soporte lumbar reforzado para grandes expediciones.",
    features: ["Capacidad 60L", "Marco interno de aluminio", "Soporte lumbar reforzado", "Enganches para piolet"],
  },
  {
    id: 7,
    name: "Metro Slim",
    cat: "urbanas",
    price: 74.99,
    oldPrice: null,
    accent: "blue",
    badge: null,
    rating: 4.4,
    reviews: 89,
    desc: "Diseño slim y minimalista, perfecta para el día a día en la ciudad sin renunciar al espacio que necesitás.",
    features: ["Diseño slim minimalista", "Bolsillo oculto antirrobo", "Base reforzada", "Correas acolchadas"],
  },
  {
    id: 8,
    name: "Coastal Weekender",
    cat: "viaje",
    price: 119.99,
    oldPrice: 139.99,
    accent: "green",
    badge: "oferta",
    rating: 4.5,
    reviews: 74,
    desc: "Mochila de fin de semana con gran capacidad y un estilo relajado costero, ideal para escapadas cortas.",
    features: ["Capacidad 35L", "Bolsillo húmedo/seco", "Correas desmontables", "Tejido resistente al agua"],
  },
  {
    id: 9,
    name: "Flux Sport",
    cat: "deportivas",
    price: 64.99,
    oldPrice: null,
    accent: "blue",
    badge: null,
    rating: 4.2,
    reviews: 41,
    desc: "Mochila deportiva con compartimentos independientes para ropa limpia y sucia, pensada para tu rutina activa.",
    features: ["Compartimento separado para ropa", "Resistente al sudor", "Ventilación trasera", "Asa multifuncional"],
  },
  {
    id: 10,
    name: "Little Explorer Pro",
    cat: "ninos",
    price: 44.99,
    oldPrice: null,
    accent: "green",
    badge: null,
    rating: 4.7,
    reviews: 63,
    desc: "Versión reforzada para aventuras escolares, con panel reflectante 360° y peso ultraligero.",
    features: ["Panel reflectante 360°", "Costuras reforzadas", "Peso ultraligero", "Diseño divertido"],
  },
  {
    id: 11,
    name: "Horizon 25",
    cat: "outdoor",
    price: 99.99,
    oldPrice: null,
    accent: "blue",
    badge: "nuevo",
    rating: 4.6,
    reviews: 52,
    desc: "Mochila técnica de 25L ideal para excursiones de un día, liviana y con bolsillo para sistema de hidratación.",
    features: ["Capacidad 25L", "Compatible con hidratación", "Tejido ripstop", "Diseño ultra compacto"],
  },
  {
    id: 12,
    name: "Business Elite",
    cat: "urbanas",
    price: 129.99,
    oldPrice: null,
    accent: "green",
    badge: null,
    rating: 4.8,
    reviews: 103,
    desc: "Mochila ejecutiva premium en tejido resistente al agua, con organizador de cables y compartimento para laptop de 16”.",
    features: ["Organizador de cables", "Compartimento laptop 16\"", "Puerto de carga USB", "Tejido premium resistente al agua"],
  },
];

function formatPrice(value) {
  return "$" + value.toFixed(2);
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

/* Ilustración SVG plana y reutilizable de una mochila.
   El color se controla 100% por CSS (currentColor + variables), por eso
   nunca depende de imágenes externas y siempre calza con la paleta. */
function backpackSVG() {
  return `
  <svg viewBox="0 0 200 200" class="pack-svg" aria-hidden="true">
    <ellipse cx="100" cy="178" rx="58" ry="8" class="pack-shadow"/>
    <path class="pack-strap" d="M78 46 C 66 70, 66 96, 76 118" />
    <path class="pack-strap" d="M122 46 C 134 70, 134 96, 124 118" />
    <rect class="pack-body" x="46" y="52" width="108" height="118" rx="26"/>
    <rect class="pack-pocket" x="64" y="98" width="72" height="52" rx="16"/>
    <rect class="pack-flap" x="58" y="30" width="84" height="46" rx="20"/>
    <circle class="pack-logo" cx="100" cy="122" r="7"/>
    <path class="pack-zip" d="M70 100 H130" />
    <path class="pack-handle" d="M88 30 C 88 18, 112 18, 112 30" />
  </svg>`;
}

/* Tarjeta de producto reutilizable */
function productCardHTML(p) {
  const badge = p.badge
    ? `<span class="badge badge-${p.badge === "oferta" ? "sale" : "new"}">${p.badge === "oferta" ? "Oferta" : "Nuevo"}</span>`
    : "";
  const oldPrice = p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : "";
  return `
  <article class="product-card reveal" data-cat="${p.cat}" data-price="${p.price}" data-name="${p.name.toLowerCase()}">
    <a href="producto.html?id=${p.id}" class="product-thumb accent-${p.accent}">
      ${badge}
      ${backpackSVG()}
    </a>
    <button class="quick-add" data-id="${p.id}" aria-label="Agregar ${p.name} al carrito" title="Agregar al carrito">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
    </button>
    <div class="product-info">
      <span class="product-cat">${CATEGORIES[p.cat]}</span>
      <h3><a href="producto.html?id=${p.id}">${p.name}</a></h3>
      <div class="product-rating" aria-label="Calificación ${p.rating} de 5">
        ${starsHTML(p.rating)}
        <span>(${p.reviews})</span>
      </div>
      <div class="product-price">
        <span class="price-current">${formatPrice(p.price)}</span>
        ${oldPrice}
      </div>
    </div>
  </article>`;
}

function starsHTML(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    const fill = rating >= i ? "1" : rating >= i - 0.5 ? "0.5" : "0";
    html += `<svg viewBox="0 0 20 20" width="14" height="14" class="star" data-fill="${fill}"><defs><linearGradient id="g${i}-${Math.round(rating*10)}"><stop offset="${fill*100}%" stop-color="currentColor"/><stop offset="${fill*100}%" stop-color="transparent"/></linearGradient></defs><polygon points="10,1 12.6,7 19,7.6 14,12 15.5,18.5 10,15 4.5,18.5 6,12 1,7.6 7.4,7" fill="url(#g${i}-${Math.round(rating*10)})" stroke="currentColor" stroke-width="0.7"/></svg>`;
  }
  return html;
}
