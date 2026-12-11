// Shop page logic: filters, search, sorting and category chips with images.
// Depends on: js/data.js (sbSeed), js/store.js (Store), js/ui.js (renderHeader, toast ...)

const $ = (sel, root = document) => root.querySelector(sel);
const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

// Category image map. Replace a value with your image path when you have it.
// Relative paths only (e.g. "images/categories/keychains.jpg").
const CAT_IMAGES = {
  Keychains: "",
  Bouquets: "",
  "Gift Boxes": "",
  Accessories: ""
};

// Keep these names identical to the `category` values in js/data.js.
const CATEGORIES = ["All", "Keychains", "Bouquets", "Gift Boxes", "Accessories"];

const state = {
  category: "All",
  search: "",
  sort: "featured",
  maxPrice: 0
};

function visibleProducts() {
  const list = Store.getProducts().filter((p) => {
    if (state.category !== "All" && p.category !== state.category) return false;
    if (state.search && !String(p.name || "").toLowerCase().includes(state.search.toLowerCase())) return false;
    if (state.maxPrice && Store.finalPrice(p) > state.maxPrice) return false;
    return true;
  });
  if (state.sort === "low") list.sort((a, b) => Store.finalPrice(a) - Store.finalPrice(b));
  if (state.sort === "high") list.sort((a, b) => Store.finalPrice(b) - Store.finalPrice(a));
  return list;
}

function card(p) {
  const wished = Store.isWished(p.id);
  const price = Store.finalPrice(p);
  return `
    <article class="card product-card">
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-media">
        ${UI.productMedia(p)}
      </a>
      <div class="product-body">
        <h3>${UI.escapeHtml(p.name)}</h3>
        <div class="price">${money(price)}</div>
        <div class="product-actions">
          <button class="btn btn-sm btn-primary" data-add="${UI.escapeHtml(p.id)}">Add to cart</button>
          <button class="icon-btn" data-wish="${UI.escapeHtml(p.id)}" aria-label="Wishlist">${wished ? "♥" : "♡"}</button>
        </div>
      </div>
    </article>`;
}

function render() {
  const grid = $("#shop-grid");
  const count = $("#shop-count");
  const items = visibleProducts();
  if (count) count.textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;
  if (!grid) return;
  grid.innerHTML = items.length
    ? items.map(card).join("")
    : `<p class="empty">No products match your filters.</p>`;
  UI.refreshBadges();
}

function renderCats() {
  const box = $("#cat-chips");
  if (!box) return;
  box.innerHTML = CATEGORIES.map((c) => {
    const active = state.category === c ? " active" : "";
    const img = CAT_IMAGES[c];
    const thumb = img
      ? `<img class="cat-thumb" src="${UI.escapeHtml(img)}" alt="${UI.escapeHtml(c)}" loading="lazy">`
      : `<span class="cat-thumb cat-thumb-empty" aria-hidden="true">🎁</span>`;
    return `
      <button class="cat-chip${active}" data-cat="${UI.escapeHtml(c)}">
        ${thumb}
        <span>${UI.escapeHtml(c)}</span>
      </button>`;
  }).join("");
}

function readUrl() {
  const params = new URLSearchParams(location.search);
  if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) state.category = params.get("cat");
  if (params.get("q")) state.search = params.get("q");
  const search = $("#shop-search");
  if (search) search.value = state.search;
}

function bind() {
  const box = $("#cat-chips");
  if (box) {
    box.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderCats();
      render();
    });
  }

  const search = $("#shop-search");
  if (search) {
    search.addEventListener("input", () => {
      state.search = search.value.trim();
      render();
    });
  }

  const sort = $("#shop-sort");
  if (sort) {
    sort.addEventListener("change", () => {
      state.sort = sort.value;
      render();
    });
  }

  const price = $("#shop-price");
  if (price) {
    price.addEventListener("change", () => {
      state.maxPrice = Number(price.value) || 0;
      render();
    });
  }

  const grid = $("#shop-grid");
  if (grid) {
    grid.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      const wish = e.target.closest("[data-wish]");
      if (add) {
        const p = Store.getProduct(add.dataset.add);
        if (!p) return;
        Store.addToCart(p.id, 1, {});
        UI.toast(`Added ${p.name} to cart`);
        UI.refreshBadges();
      }
      if (wish) {
        Store.toggleWishlist(wish.dataset.wish);
        render();
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  UI.renderHeader();
  UI.renderBottomNav();
  readUrl();
  renderCats();
  render();
  bind();
  UI.refreshBadges();
});