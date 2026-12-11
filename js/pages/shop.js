/* ShopBloomie.pk — shop listing with filters, search, sort, wishlist, add-to-cart. */
(function () {
  const Store = window.Store;
  const $ = function (id) { return document.getElementById(id); };
  const state = { cat: "All", q: "", sort: "featured" };

  function money(n) {
    return "PKR " + Number(n).toLocaleString("en-PK");
  }

  /* Custom gifts are excluded from the public catalog. */
  function visibleProducts() {
    let list = Store.getProducts().filter(function (p) { return p.category !== "Custom"; });
    if (state.cat !== "All") list = list.filter(function (p) { return p.category === state.cat; });
    if (state.q) {
      const q = state.q.toLowerCase();
      list = list.filter(function (p) {
        return (p.name + " " + p.category + " " + (p.description || "")).toLowerCase().indexOf(q) !== -1;
      });
    }
    if (state.sort === "price-asc") list = list.slice().sort(function (a, b) { return Store.finalPrice(a) - Store.finalPrice(b); });
    if (state.sort === "price-desc") list = list.slice().sort(function (a, b) { return Store.finalPrice(b) - Store.finalPrice(a); });
    if (state.sort === "name") list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function card(p) {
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

  function render() {
    const list = visibleProducts();
    const grid = $("shop-grid");
    const count = $("shop-count");
    if (count) count.textContent = list.length + " gifts";
    if (!grid) return;
    grid.innerHTML = list.length
      ? list.map(card).join("")
      : '<p class="card empty">No gifts match your filters. Try another search 🌷</p>';
    if (typeof refreshBadges === "function") refreshBadges();
  }

  function renderCats() {
    const el = $("cat-chips");
    if (!el) return;
    const cats = ["All"].concat(
      Array.from(new Set(Store.getProducts().map(function (p) { return p.category; }).filter(function (c) { return c !== "Custom"; })))
    );
    el.innerHTML = cats
      .map(function (c) {
        return '<button class="chip' + (c === state.cat ? " active" : "") + '" data-cat="' + window.escapeHtml(c) + '">' + window.escapeHtml(c) + "</button>";
      })
      .join("");
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    if (params.get("cat")) state.cat = params.get("cat");
    if (params.get("q")) state.q = params.get("q");
    const search = $("shop-search");
    if (search) search.value = state.q;
    const sort = $("shop-sort");
    if (sort) sort.value = state.sort;
  }

  document.addEventListener("click", function (e) {
    const chip = e.target.closest("[data-cat]");
    if (chip) {
      state.cat = chip.getAttribute("data-cat");
      renderCats();
      render();
      return;
    }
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
      render();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    readUrl();
    const search = $("shop-search");
    const sort = $("shop-sort");
    if (search) search.addEventListener("input", function () { state.q = search.value.trim(); render(); });
    if (sort) sort.addEventListener("change", function () { state.sort = sort.value; render(); });
    renderCats();
    render();
    if (typeof renderHeader === "function") renderHeader();
    if (typeof renderBottomNav === "function") renderBottomNav();
  });
})();