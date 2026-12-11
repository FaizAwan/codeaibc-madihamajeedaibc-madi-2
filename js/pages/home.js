// Home page: product grid, categories, collections, reviews and gallery.
// Category names must match SB_CATEGORIES in js/data.js exactly.
const $ = (sel, root = document) => root.querySelector(sel);
const money = (n) => "PKR " + Number(n).toLocaleString("en-PK");

const HOME_CATEGORIES = ["Keychains", "Bouquets", "Gift Boxes", "Accessories"];

function productCard(p) {
  const price = Store.finalPrice(p);
  const wished = Store.isWished(p.id);
  return `
    <article class="card product-card">
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-link">
        ${productMedia(p)}
        <h3>${escapeHtml(p.name)}</h3>
      </a>
      <div class="price">${money(price)}${p.discount ? ` <small>-${p.discount}%</small>` : ""}</div>
      <div class="card-actions">
        <button class="btn btn-sm btn-primary" data-add="${escapeHtml(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>
          ${p.stock <= 0 ? "Sold out" : "Add to cart"}
        </button>
        <button class="icon-btn" data-wish="${escapeHtml(p.id)}" aria-label="Wishlist">${wished ? "♥" : "♡"}</button>
      </div>
    </article>`;
}

function renderProducts() {
  const grid = $("#home-products");
  if (!grid) return;
  const products = Store.getProducts();
  grid.innerHTML = products.map(productCard).join("");
}

function renderCategories() {
  const wrap = $("#home-categories");
  if (!wrap) return;
  wrap.innerHTML = HOME_CATEGORIES.map((c) => `
    <a class="card category-card" href="shop.html?cat=${encodeURIComponent(c)}">
      <strong>${escapeHtml(c)}</strong>
    </a>`).join("");
}

function renderCollections() {
  const wrap = $("#home-collections");
  if (!wrap) return;
  const collections = [
    { title: "Everyday Keepsakes", text: "Small gifts for any day." },
    { title: "Celebrations", text: "Bouquets and boxes for big moments." },
  ];
  wrap.innerHTML = collections.map((c) => `
    <div class="card">
      <h3>${escapeHtml(c.title)}</h3>
      <p>${escapeHtml(c.text)}</p>
    </div>`).join("");
}

function renderReviews() {
  const wrap = $("#home-reviews");
  if (!wrap) return;
  const reviews = Store.getReviews().slice(0, 3);
  if (!reviews.length) {
    wrap.innerHTML = `<p class="muted">No reviews yet.</p>`;
    return;
  }
  wrap.innerHTML = reviews.map((r) => `
    <div class="card review-card">
      <div class="stars">${"★".repeat(Number(r.rating) || 0)}</div>
      <p>${escapeHtml(r.text || "")}</p>
      <small>${escapeHtml(r.name || "Customer")}</small>
    </div>`).join("");
}

function renderGallery() {
  const wrap = $("#home-gallery");
  if (!wrap) return;
  wrap.innerHTML = Store.getProducts().slice(0, 6).map((p) => `
    <a class="gallery-item" href="product.html?id=${encodeURIComponent(p.id)}">
      ${productMedia(p)}
    </a>`).join("");
}

// Full render, used once on page load.
function renderAll() {
  renderHeader();
  renderBottomNav();
  renderProducts();
  renderCategories();
  renderCollections();
  renderReviews();
  renderGallery();
  refreshBadges();
}

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const product = Store.getProduct(addBtn.dataset.add);
    if (!product) return;
    Store.addToCart(product.id, 1, {}, Store.finalPrice(product));
    refreshBadges();
    toast("Added to cart");
    return;
  }

  // Wishlist toggles only redraw the product grid and badges. Reviews and
  // gallery do not change, so they are not rebuilt.
  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    Store.toggleWishlist(wishBtn.dataset.wish);
    renderProducts();
    refreshBadges();
  }
});

document.addEventListener("DOMContentLoaded", renderAll);