// Product details with customization options.
(function () {
  const money = (n) => "PKR " + Number(n).toLocaleString("en-PK");
  const id = new URLSearchParams(location.search).get("id");
  const p = getProduct(id);
  const view = document.getElementById("product-view");

  if (!p) {
    view.innerHTML = `<p class="empty">Product not found. <a href="shop.html">Browse the shop</a>.</p>`;
  } else {
    view.innerHTML = `
      <div class="card product-hero">
        <div class="product-img big" style="background:${p.bg || "#fbe4ec"}">${p.emoji || "🎁"}</div>
      </div>
      <div class="card product-info">
        <span class="badge">${p.category}</span>
        <h1>${p.name}</h1>
        <div class="price big">${money(finalPrice(p))}</div>
        <p>${p.description || "A handmade gift made with love."}</p>
        <label class="field">Personal message (optional)
          <input id="opt-msg" type="text" maxlength="80" placeholder="e.g. Happy Birthday Ayesha!">
        </label>
        <label class="field">Gift wrap
          <select id="opt-wrap" class="select">
            <option value="0">Standard (free)</option>
            <option value="250">Luxury pastel wrap (+PKR 250)</option>
          </select>
        </label>
        <div class="qty">
          <button class="icon-btn" id="qty-minus">−</button>
          <span id="qty-val">1</span>
          <button class="icon-btn" id="qty-plus">+</button>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary" id="add-btn">Add to Cart</button>
          <button class="icon-btn" id="wish-btn" aria-label="Wishlist">${isWished(p.id) ? "♥" : "♡"}</button>
        </div>
      </div>`;

    let qty = 1;
    const qtyEl = document.getElementById("qty-val");
    document.getElementById("qty-minus").onclick = () => { qty = Math.max(1, qty - 1); qtyEl.textContent = qty; };
    document.getElementById("qty-plus").onclick = () => { qty++; qtyEl.textContent = qty; };
    document.getElementById("add-btn").onclick = () => {
      addToCart(p.id, qty);
      toast("Added to cart 🌸");
      refreshBadges();
    };
    document.getElementById("wish-btn").onclick = (e) => {
      toggleWishlist(p.id);
      e.currentTarget.textContent = isWished(p.id) ? "♥" : "♡";
      refreshBadges();
    };
  }

  renderHeader && renderHeader();
  renderBottomNav && renderBottomNav();
  refreshBadges();
})();