/* Homepage renderer: fills every section of index.html from the catalog. */

(function () {
  const $ = id => document.getElementById(id);

  function money(n) {
    return "Rs. " + Number(n).toLocaleString("en-PK");
  }

  function productCard(p) {
    const wished = typeof isWished === "function" && isWished(p.id);
    const sale = p.salePrice && p.salePrice < p.price;
    return `
      <article class="card product-card" data-id="${p.id}">
        <div class="product-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${sale ? '<span class="badge badge-sale">Sale</span>' : ""}
          <button class="wish-btn${wished ? " is-on" : ""}" data-wish="${p.id}" aria-label="Add to wishlist">${wished ? "💖" : "🤍"}</button>
        </div>
        <div class="product-info">
          <a class="product-name" href="product.html?id=${p.id}">${p.name}</a>
          <div class="product-rating">★ ${p.rating.toFixed(1)} <span class="muted">(${p.reviews})</span></div>
          <div class="product-price">
            ${sale ? `<span class="price-now">${money(p.salePrice)}</span><span class="price-old">${money(p.price)}</span>` : `<span class="price-now">${money(p.price)}</span>`}
          </div>
          <div class="product-foot">
            <span class="stock ${p.stock > 0 ? "in" : "out"}">${p.stock > 0 ? "In stock" : "Sold out"}</span>
            <button class="btn btn-primary btn-sm" data-add="${p.id}" ${p.stock > 0 ? "" : "disabled"}>Add to Cart</button>
          </div>
        </div>
      </article>`;
  }

  function renderProducts(host, list) {
    if (!host) return;
    host.innerHTML = list.map(productCard).join("");
  }

  function renderCategories() {
    const host = $("home-categories");
    if (!host || typeof getCategories !== "function") return;
    host.innerHTML = getCategories().map(c => `
      <a class="card category-card" href="shop.html?cat=${encodeURIComponent(c.slug)}">
        <div class="category-img"><img src="${c.image}" alt="${c.name}" loading="lazy" /></div>
        <div class="category-info">
          <span class="category-name">${c.name}</span>
          <span class="muted">${c.count} items</span>
        </div>
      </a>`).join("");
  }

  function renderCollections() {
    const host = $("home-collections");
    if (!host || typeof getCollections !== "function") return;
    host.innerHTML = getCollections().map(c => `
      <a class="card collection-card" href="shop.html?collection=${encodeURIComponent(c.slug)}" style="background-image:url('${c.image}')">
        <div class="collection-overlay">
          <h3>${c.name}</h3>
          <p>${c.blurb}</p>
        </div>
      </a>`).join("");
  }

  function renderReviews() {
    const host = $("home-reviews");
    if (!host || typeof getReviews !== "function") return;
    const list = getReviews().slice(0, 4);
    host.innerHTML = list.map(r => `
      <div class="card review-card">
        <div class="review-stars">${"★".repeat(r.rating)}<span class="muted">${"★".repeat(5 - r.rating)}</span></div>
        <p>“${r.text}”</p>
        <span class="review-author">— ${r.author}</span>
      </div>`).join("");
  }

  function renderGallery() {
    const host = $("home-gallery");
    if (!host || typeof getProducts !== "function") return;
    host.innerHTML = getProducts().slice(0, 6).map(p => `
      <a class="gallery-tile" href="product.html?id=${p.id}" aria-label="${p.name}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </a>`).join("");
  }

  function renderAll() {
    const products = typeof getProducts === "function" ? getProducts() : [];
    renderCategories();
    renderCollections();
    renderProducts($("home-trending"), products.filter(p => p.tags.includes("trending")));
    renderProducts($("home-bestsellers"), products.filter(p => p.tags.includes("bestseller")));
    renderProducts($("home-new"), products.filter(p => p.tags.includes("new")));
    renderProducts($("home-deals"), products.filter(p => p.salePrice && p.salePrice < p.price));
    renderReviews();
    renderGallery();
  }

  // Delegated actions: add to cart and wishlist toggle
  document.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn && typeof addToCart === "function") {
      addToCart(addBtn.dataset.add, 1);
      window.ShopUI && ShopUI.toast("Added to your cart 🎀", "success");
      window.ShopUI && ShopUI.refreshBadges();
      return;
    }
    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn && typeof toggleWishlist === "function") {
      const on = toggleWishlist(wishBtn.dataset.wish);
      wishBtn.classList.toggle("is-on", on);
      wishBtn.textContent = on ? "💖" : "🤍";
      window.ShopUI && ShopUI.toast(on ? "Saved to wishlist 💖" : "Removed from wishlist", "info");
      window.ShopUI && ShopUI.refreshBadges();
    }
  });

  document.addEventListener("DOMContentLoaded", renderAll);
})();