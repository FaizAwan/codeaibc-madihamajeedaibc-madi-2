/* Shop page: search, category filter, sort, wishlist and add-to-cart. */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };
  var money = function (n) { return "PKR " + Number(n).toLocaleString("en-PK"); };
  var state = { cat: "", q: "", sort: "featured" };

  function visibleProducts() {
    // Custom items are never listed in the shop.
    var list = Store.getProducts().filter(function (p) { return p.category !== "Custom"; });
    if (state.cat) list = list.filter(function (p) { return p.category === state.cat; });
    if (state.q) {
      var q = state.q.toLowerCase();
      list = list.filter(function (p) {
        return (p.name + " " + p.description + " " + p.category).toLowerCase().indexOf(q) !== -1;
      });
    }
    if (state.sort === "low") list = list.slice().sort(function (a, b) { return Store.finalPrice(a) - Store.finalPrice(b); });
    if (state.sort === "high") list = list.slice().sort(function (a, b) { return Store.finalPrice(b) - Store.finalPrice(a); });
    return list;
  }

  function card(p) {
    var price = Store.finalPrice(p);
    var wished = Store.isWished(p.id);
    return '<article class="card product-card">' +
      '<a class="product-media" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        UI.productMedia(p) +
        (p.discount ? '<span class="badge sale">-' + p.discount + "%</span>" : "") +
      "</a>" +
      '<div class="product-info">' +
        '<small class="muted">' + UI.escapeHtml(p.category) + "</small>" +
        '<h3 class="product-name">' + UI.escapeHtml(p.name) + "</h3>" +
        '<div class="price">' + money(price) + "</div>" +
        '<div class="product-actions">' +
          '<button class="btn btn-sm btn-primary" data-add="' + UI.escapeHtml(p.id) + '">Add to cart</button>' +
          '<button class="icon-btn" data-wish="' + UI.escapeHtml(p.id) + '" aria-label="Wishlist">' + (wished ? "♥" : "♡") + "</button>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function render() {
    var grid = $("#shop-grid");
    if (!grid) return;
    var list = visibleProducts();
    grid.innerHTML = list.length
      ? list.map(card).join("")
      : '<p class="muted empty">No gifts match your search yet. Try another keyword 🌷</p>';
    var count = $("#shop-count");
    if (count) count.textContent = list.length + " gifts";
  }

  function renderCats() {
    var el = $("#cat-chips");
    if (!el) return;
    var cats = [];
    Store.getProducts().forEach(function (p) {
      if (p.category !== "Custom" && cats.indexOf(p.category) === -1) cats.push(p.category);
    });
    el.innerHTML = ['<button class="chip" data-cat="">All</button>']
      .concat(cats.map(function (c) {
        return '<button class="chip" data-cat="' + UI.escapeHtml(c) + '">' + UI.escapeHtml(c) + "</button>";
      })).join("");
    Array.prototype.forEach.call(el.querySelectorAll(".chip"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-cat") === state.cat);
    });
  }

  function readUrl() {
    var params = new URLSearchParams(location.search);
    state.cat = params.get("cat") || "";
    state.q = params.get("q") || "";
  }

  document.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (chip) {
      state.cat = chip.getAttribute("data-cat") || "";
      renderCats();
      render();
      return;
    }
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
      render();
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.id === "shop-search") {
      state.q = e.target.value.trim();
      render();
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "shop-sort") {
      state.sort = e.target.value;
      render();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    readUrl();
    var search = $("#shop-search");
    if (search) search.value = state.q;
    var sort = $("#shop-sort");
    if (sort) sort.value = state.sort;
    renderCats();
    render();
  });
})();