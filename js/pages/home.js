/* Homepage: fills banners, categories, featured products, collections, reviews and gallery. */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };
  var money = function (n) { return "PKR " + Number(n).toLocaleString("en-PK"); };

  function productCard(p) {
    var price = Store.finalPrice(p);
    var wished = Store.isWished(p.id);
    return '<article class="card product-card">' +
      '<a class="product-media" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        UI.productMedia(p) +
        (p.discount ? '<span class="badge sale">-' + p.discount + "%</span>" : "") +
      "</a>" +
      '<div class="product-info">' +
        '<h3 class="product-name">' + UI.escapeHtml(p.name) + "</h3>" +
        '<div class="price">' + money(price) +
          (p.discount ? ' <s class="old">' + money(p.price) + "</s>" : "") +
        "</div>" +
        '<div class="product-actions">' +
          '<button class="btn btn-sm btn-primary" data-add="' + UI.escapeHtml(p.id) + '">Add to cart</button>' +
          '<button class="icon-btn" data-wish="' + UI.escapeHtml(p.id) + '" aria-label="Wishlist">' + (wished ? "♥" : "♡") + "</button>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function renderProducts(list, containerSel) {
    var el = $(containerSel);
    if (!el) return;
    el.innerHTML = list.map(productCard).join("");
  }

  function renderCategories(products) {
    var el = $("#home-categories");
    if (!el) return;
    var cats = {};
    products.forEach(function (p) { cats[p.category] = (cats[p.category] || 0) + 1; });
    el.innerHTML = Object.keys(cats).map(function (c) {
      return '<a class="card cat-card" href="shop.html?cat=' + encodeURIComponent(c) + '">' +
        '<span class="cat-title">' + UI.escapeHtml(c) + "</span>" +
        '<span class="cat-count">' + cats[c] + " items</span></a>";
    }).join("");
  }

  function renderCollections(products) {
    var el = $("#home-collections");
    if (!el) return;
    var picks = [
      { title: "Keychains", sub: "Crochet, resin & beaded", cat: "Crochet Keychains" },
      { title: "Bouquets", sub: "Flowers, money & chocolate", cat: "Flower Bouquets" },
      { title: "Gift Boxes", sub: "Hampers for every occasion", cat: "Gift Boxes & Hampers" }
    ];
    el.innerHTML = picks.map(function (c) {
      var first = products.find(function (p) { return p.category === c.cat; });
      return '<a class="card collection-card" href="shop.html?cat=' + encodeURIComponent(c.cat) + '">' +
        '<div class="collection-emoji">' + UI.escapeHtml(first ? first.emoji : "🎁") + "</div>" +
        '<h3>' + UI.escapeHtml(c.title) + "</h3>" +
        '<p>' + UI.escapeHtml(c.sub) + "</p></a>";
    }).join("");
  }

  function renderReviews(products) {
    var el = $("#home-reviews");
    if (!el) return;
    var reviews = Store.getReviews();
    if (!reviews.length) {
      el.innerHTML = '<p class="muted">Be the first to share a review after your order. 🌸</p>';
      return;
    }
    el.innerHTML = reviews.slice(-6).reverse().map(function (r) {
      var p = products.find(function (x) { return x.id === r.productId; });
      return '<div class="card review-card">' +
        '<div class="stars">' + "★".repeat(r.rating) + "</div>" +
        '<p>"' + UI.escapeHtml(r.text) + '"</p>' +
        '<small>— ' + UI.escapeHtml(r.author) + (p ? " · " + UI.escapeHtml(p.name) : "") + "</small></div>";
    }).join("");
  }

  function renderGallery(products) {
    var el = $("#home-gallery");
    if (!el) return;
    el.innerHTML = products.slice(0, 8).map(function (p) {
      return '<a class="gallery-tile" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        UI.productMedia(p) + "</a>";
    }).join("");
  }

  function renderAll() {
    var products = Store.getProducts();
    var featured = products.filter(function (p) { return p.discount > 0; });
    if (!featured.length) featured = products;
    renderProducts(featured.slice(0, 4), "#home-featured");
    renderProducts(products.slice(0, 8), "#home-trending");
    renderCategories(products);
    renderCollections(products);
    renderReviews(products);
    renderGallery(products);
  }

  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (add) {
      Store.addToCart(add.getAttribute("data-add"), 1, {});
      UI.toast("Added to your cart 🌸");
      UI.refreshBadges();
      return;
    }
    var wish = e.target.closest("[data-wish]");
    if (wish) {
      var on = Store.toggleWishlist(wish.getAttribute("data-wish"));
      UI.toast(on ? "Saved to wishlist ♡" : "Removed from wishlist");
      UI.refreshBadges();
      renderAll();
    }
  });

  document.addEventListener("DOMContentLoaded", renderAll);
})();