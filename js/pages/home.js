/* ShopBloomie.pk — homepage. Fills index.html containers. */
(function () {
  const Store = window.Store;
  const $ = function (id) { return document.getElementById(id); };

  function money(n) {
    return "PKR " + Number(n).toLocaleString("en-PK");
  }

  function productCard(p) {
    const price = Store.finalPrice(p);
    const wished = Store.isWished(p.id);
    return (
      '<article class="card product-card">' +
      '<a href="product.html?id=' + encodeURIComponent(p.id) + '" class="product-media">' + window.productMedia(p, "media") + "</a>" +
      '<div class="product-body">' +
      '<p class="cat">' + window.escapeHtml(p.category) + "</p>" +
      '<h3><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + window.escapeHtml(p.name) + "</a></h3>" +
      '<p class="price">' + money(price) + (p.discount ? ' <s class="muted">' + money(p.price) + "</s>" : "") + "</p>" +
      '<div class="product-actions">' +
      '<button class="icon-btn' + (wished ? " on" : "") + '" data-wish="' + window.escapeHtml(p.id) + '" aria-label="Wishlist">' + (wished ? "💗" : "🤍") + "</button>" +
      '<button class="btn btn-sm btn-primary" data-add="' + window.escapeHtml(p.id) + '">Add to cart</button>' +
      "</div></div></article>"
    );
  }

  function renderProducts() {
    const el = $("home-products");
    if (!el) return;
    const featured = Store.getProducts().filter(function (p) { return p.featured && p.category !== "Custom"; }).slice(0, 8);
    el.innerHTML = featured.map(productCard).join("");
  }

  function renderCategories() {
    const el = $("home-categories");
    if (!el) return;
    const cats = [
      { name: "Keychains", emoji: "🔑" },
      { name: "Bouquets", emoji: "💐" },
      { name: "Gift Boxes", emoji: "🎁" },
      { name: "Accessories", emoji: "🎀" },
    ];
    el.innerHTML = cats
      .map(function (c) {
        return '<a class="card cat-card" href="shop.html?cat=' + encodeURIComponent(c.name) + '"><span class="cat-emoji">' + c.emoji + "</span><strong>" + window.escapeHtml(c.name) + "</strong></a>";
      })
      .join("");
  }

  function renderCollections() {
    const el = $("home-collections");
    if (!el) return;
    const items = [
      { title: "Bouquets for Her", text: "Flower, money and chocolate bouquets", emoji: "💐" },
      { title: "Keychain Love", text: "Crochet and resin keychains", emoji: "🔑" },
      { title: "Hamper Happiness", text: "Ready-made gift hampers", emoji: "🧺" },
    ];
    el.innerHTML = items
      .map(function (i) {
        return '<div class="card collection-card"><span class="collection-emoji">' + i.emoji + "</span><h3>" + window.escapeHtml(i.title) + "</h3><p class=\"muted\">" + window.escapeHtml(i.text) + "</p></div>";
      })
      .join("");
  }

  function renderReviews() {
    const el = $("home-reviews");
    if (!el) return;
    let reviews = Store.getReviews();
    if (!reviews.length) {
      reviews = [
        { name: "Ayesha K.", rating: 5, text: "The keychains are adorable and packed beautifully!" },
        { name: "Hamza R.", rating: 5, text: "Ordered a money bouquet for my sister. She loved it." },
        { name: "Mariam S.", rating: 4, text: "Fast delivery to Lahore with Cash on Delivery." },
      ];
    }
    el.innerHTML = reviews
      .slice(0, 6)
      .map(function (r) {
        const stars = "★".repeat(Number(r.rating) || 5);
        return '<div class="card review-card"><p class="stars">' + stars + "</p><p>" + window.escapeHtml(r.text) + '</p><strong>— ' + window.escapeHtml(r.name) + "</strong></div>";
      })
      .join("");
  }

  function renderGallery() {
    const el = $("home-gallery");
    if (!el) return;
    const picks = Store.getProducts().filter(function (p) { return p.category !== "Custom"; }).slice(0, 6);
    el.innerHTML = picks
      .map(function (p) {
        return '<a class="gallery-item" href="product.html?id=' + encodeURIComponent(p.id) + '">' + window.productMedia(p, "media") + "</a>";
      })
      .join("");
  }

  function renderAll() {
    renderProducts();
    renderCategories();
    renderCollections();
    renderReviews();
    renderGallery();
    if (typeof renderHeader === "function") renderHeader();
    if (typeof renderBottomNav === "function") renderBottomNav();
    if (typeof refreshBadges === "function") refreshBadges();
  }

  document.addEventListener("click", function (e) {
    const add = e.target.closest("[data-add]");
    if (add) {
      const p = Store.getProduct(add.getAttribute("data-add"));
      if (p) {
        Store.addToCart({ kind: "product", refId: p.id, name: p.name, unitPrice: Store.finalPrice(p), qty: 1, img: p.img, emoji: p.emoji });
        window.toast("Added to cart 🛒");
        if (typeof refreshBadges === "function") refreshBadges();
      }
      return;
    }
    const wish = e.target.closest("[data-wish]");
    if (wish) {
      Store.toggleWishlist(wish.getAttribute("data-wish"));
      renderAll();
    }
  });

  document.addEventListener("DOMContentLoaded", renderAll);
})();