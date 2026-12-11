// Shop page: filter, search, sort and add to cart.
(function () {
  const $ = (id) => document.getElementById(id);
  const money = (n) => "PKR " + Number(n).toLocaleString("en-PK");
  const state = { cat: "all", q: "", sort: "new" };

  function card(p) {
    const wished = isWished(p.id);
    return `
      <article class="card product">
        <div class="product-img" style="background:${p.bg || "#fbe4ec"}">${p.emoji || "🎁"}</div>
        <div class="product-body">
          <span class="badge">${p.category}</span>
          <h3>${p.name}</h3>
          <div class="price">${money(finalPrice(p))}</div>
          <div class="product-actions">
            <a class="btn btn-sm" href="product.html?id=${p.id}">View</a>
            <button class="btn btn-primary btn-sm" data-add="${p.id}">Add to Cart</button>
            <button class="icon-btn" data-wish="${p.id}" aria-label="Wishlist">${wished ? "♥" : "♡"}</button>
          </div>
        </div>
      </article>`;
  }

  function render() {
    let list = getProducts().filter((p) =>
      (state.cat === "all" || p.category === state.cat) &&
      p.name.toLowerCase().includes(state.q.toLowerCase())
    );
    if (state.sort === "low") list.sort((a, b) => finalPrice(a) - finalPrice(b));
    if (state.sort === "high") list.sort((a, b) => finalPrice(b) - finalPrice(a));
    $("shop-grid").innerHTML = list.length
      ? list.map(card).join("")
      : `<p class="empty">No gifts match your search.</p>`;
  }

  function renderCats() {
    const cats = ["all", ...new Set(getProducts().map((p) => p.category))];
    $("shop-cats").innerHTML = cats
      .map((c) => `<button class="chip ${c === state.cat ? "active" : ""}" data-cat="${c}">${c === "all" ? "All" : c}</button>`)
      .join("");
  }

  document.addEventListener("click", (e) => {
    const cat = e.target.closest("[data-cat]");
    const add = e.target.closest("[data-add]");
    const wish = e.target.closest("[data-wish]");
    if (cat) { state.cat = cat.dataset.cat; renderCats(); render(); }
    if (add) { addToCart(add.dataset.add, 1); toast("Added to cart 🌸"); refreshBadges(); }
    if (wish) { toggleWishlist(wish.dataset.wish); render(); refreshBadges(); }
  });

  $("shop-search").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  $("shop-sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });

  renderHeader && renderHeader();
  renderBottomNav && renderBottomNav();
  renderCats();
  render();
  refreshBadges();
})();