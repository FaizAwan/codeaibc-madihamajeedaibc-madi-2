/* ShopBloomie.pk — product detail with customization (message, wrap), qty, cart, wishlist. */
(function () {
  const Store = window.Store;
  const $ = function (id) { return document.getElementById(id); };
  const WRAP_OPTIONS = {
    none: { label: "No wrapping", surcharge: 0 },
    pastel: { label: "Pastel tissue wrap", surcharge: 150 },
    luxe: { label: "Luxe ribbon box", surcharge: 350 },
  };

  function money(n) {
    return "PKR " + Number(n).toLocaleString("en-PK");
  }

  const params = new URLSearchParams(location.search);
  const product = Store.getProduct(params.get("id") || "");
  let qty = 1;

  function unitPrice() {
    const base = Store.finalPrice(product);
    const wrapVal = $("opt-wrap") ? $("opt-wrap").value : "none";
    const surcharge = WRAP_OPTIONS[wrapVal] ? WRAP_OPTIONS[wrapVal].surcharge : 0;
    return base + surcharge;
  }

  function refreshPrice() {
    const priceEl = $("line-price");
    if (priceEl) priceEl.textContent = money(unitPrice() * qty);
    const qtyEl = $("qty-val");
    if (qtyEl) qtyEl.textContent = qty;
  }

  function render() {
    const view = $("product-view");
    if (!view) return;
    if (!product) {
      view.innerHTML = '<p class="empty">This gift could not be found. <a href="shop.html">Browse the shop</a>.</p>';
      return;
    }
    const wished = Store.isWished(product.id);
    const wrapOptions = Object.keys(WRAP_OPTIONS)
      .map(function (k) {
        return '<option value="' + k + '">' + window.escapeHtml(WRAP_OPTIONS[k].label) + (WRAP_OPTIONS[k].surcharge ? " (+PKR " + WRAP_OPTIONS[k].surcharge + ")" : "") + "</option>";
      })
      .join("");
    view.innerHTML =
      '<div class="product-detail-grid">' +
      '<div class="detail-media">' + window.productMedia(product, "media-lg") + "</div>" +
      '<div class="detail-info">' +
      '<p class="cat">' + window.escapeHtml(product.category) + "</p>" +
      "<h1>" + window.escapeHtml(product.name) + "</h1>" +
      '<p class="price-lg" id="line-price"></p>' +
      '<p class="muted">' + window.escapeHtml(product.description || "") + "</p>" +
      '<label class="field">Personal message (optional)<textarea id="opt-msg" rows="2" maxlength="160" placeholder="Write a sweet note…"></textarea></label>' +
      '<label class="field">Gift wrapping<select id="opt-wrap">' + wrapOptions + "</select></label>" +
      '<div class="qty-row"><button class="btn btn-sm" id="qty-minus" aria-label="Less">−</button>' +
      '<span id="qty-val">1</span>' +
      '<button class="btn btn-sm" id="qty-plus" aria-label="More">+</button></div>' +
      '<div class="detail-actions">' +
      '<button class="btn btn-primary" id="add-btn">Add to cart 🛒</button>' +
      '<button class="icon-btn' + (wished ? " on" : "") + '" id="wish-btn" aria-label="Wishlist">' + (wished ? "💗" : "🤍") + "</button>" +
      "</div></div></div>";
    refreshPrice();
  }

  document.addEventListener("click", function (e) {
    if (!product) return;
    if (e.target.closest("#qty-plus")) {
      qty = Math.min(20, qty + 1);
      refreshPrice();
    } else if (e.target.closest("#qty-minus")) {
      qty = Math.max(1, qty - 1);
      refreshPrice();
    } else if (e.target.closest("#add-btn")) {
      const msgEl = $("opt-msg");
      const wrapEl = $("opt-wrap");
      const wrapKey = wrapEl ? wrapEl.value : "none";
      Store.addToCart({
        kind: "product",
        refId: product.id,
        name: product.name,
        unitPrice: unitPrice(),
        qty: qty,
        img: product.img,
        emoji: product.emoji,
        options: {
          message: msgEl ? msgEl.value.trim() : "",
          wrap: wrapKey,
          wrapLabel: WRAP_OPTIONS[wrapKey] ? WRAP_OPTIONS[wrapKey].label : "",
          wrapSurcharge: WRAP_OPTIONS[wrapKey] ? WRAP_OPTIONS[wrapKey].surcharge : 0,
        },
      });
      window.toast("Added to cart 🛒");
      if (typeof refreshBadges === "function") refreshBadges();
    } else if (e.target.closest("#wish-btn")) {
      Store.toggleWishlist(product.id);
      render();
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "opt-wrap") refreshPrice();
  });

  document.addEventListener("DOMContentLoaded", function () {
    render();
    if (typeof renderHeader === "function") renderHeader();
    if (typeof renderBottomNav === "function") renderBottomNav();
    if (typeof refreshBadges === "function") refreshBadges();
  });
})();