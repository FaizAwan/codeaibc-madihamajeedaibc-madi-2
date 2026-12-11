/* ShopBloomie.pk – shared UI: header, bottom navigation, toasts, modals.
   Depends on store.js (cartCount, getWishlist, currentUser). */

(function () {
  const NAV_ITEMS = [
    { key: "home", label: "Home", href: "index.html", icon: "🏠" },
    { key: "categories", label: "Categories", href: "shop.html", icon: "🎀" },
    { key: "wishlist", label: "Wishlist", href: "account.html#wishlist", icon: "💖" },
    { key: "cart", label: "Cart", href: "cart.html", icon: "🛍️" },
    { key: "profile", label: "Profile", href: "account.html", icon: "🌸" }
  ];

  // Mark the active page so the nav can animate the selected tab
  function activeKey() {
    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (page === "" || page === "index.html") return "home";
    if (page === "shop.html" || page === "product.html") return "categories";
    if (page === "cart.html" || page === "checkout.html") return "cart";
    if (page === "account.html") return location.hash === "#wishlist" ? "wishlist" : "profile";
    return "";
  }

  function renderHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    host.classList.add("site-header");
    host.innerHTML = `
      <a class="brand" href="index.html" aria-label="ShopBloomie.pk home">
        <span class="brand-mark">🌸</span>
        <span class="brand-text">
          <span class="brand-name">ShopBloomie<span class="brand-dot">.pk</span></span>
          <span class="brand-tag">Little Gifts, Endless Happiness! 🎀</span>
        </span>
      </a>
      <form class="search" role="search" action="shop.html" method="get">
        <span aria-hidden="true">🔍</span>
        <input type="search" name="q" placeholder="Search keychains, bouquets, hampers…" aria-label="Search products" />
      </form>
      <div class="header-actions">
        <a class="icon-btn" href="account.html#wishlist" aria-label="Wishlist">
          💖<span class="badge-dot" id="wish-count" hidden></span>
        </a>
        <a class="icon-btn" href="cart.html" aria-label="Cart">
          🛍️<span class="badge-dot" id="cart-count" hidden></span>
        </a>
      </div>`;
  }

  function renderBottomNav() {
    const host = document.getElementById("bottom-nav");
    if (!host) return;
    host.classList.add("bottom-nav");
    const current = activeKey();
    host.innerHTML = `<nav class="bottom-nav-inner" aria-label="Main navigation">${NAV_ITEMS.map(item => `
      <a href="${item.href}" class="nav-item${item.key === current ? " is-active" : ""}" data-key="${item.key}">
        <span class="nav-icon" aria-hidden="true">${item.icon}</span>
        <span class="nav-label">${item.label}</span>
        ${item.key === "cart" ? '<span class="badge-dot" id="nav-cart-count" hidden></span>' : ""}
      </a>`).join("")}</nav>`;
  }

  function refreshBadges() {
    const cart = typeof cartCount === "function" ? cartCount() : 0;
    const wish = typeof getWishlist === "function" ? getWishlist().length : 0;
    setBadge("cart-count", cart);
    setBadge("nav-cart-count", cart);
    setBadge("wish-count", wish);
  }

  function setBadge(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = value;
    el.hidden = !value;
  }

  // Toast notifications
  function toast(message, type = "info") {
    let wrap = document.getElementById("toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "toast-wrap";
      wrap.className = "toast-wrap";
      wrap.setAttribute("aria-live", "polite");
      document.body.appendChild(wrap);
    }
    const el = document.createElement("div");
    el.className = `toast toast-${type}`;
    el.textContent = message;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 350);
    }, 2800);
  }

  // Modal dialog: returns { close }
  function openModal({ title = "", bodyHtml = "", actions = [] } = {}) {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${title}">
        <button class="modal-close" aria-label="Close">✕</button>
        ${title ? `<h3 class="modal-title">${title}</h3>` : ""}
        <div class="modal-body">${bodyHtml}</div>
        <div class="modal-actions"></div>
      </div>`;
    const actionHost = overlay.querySelector(".modal-actions");
    actions.forEach(a => {
      const b = document.createElement("button");
      b.className = `btn ${a.variant || "btn-primary"}`;
      b.textContent = a.label;
      b.addEventListener("click", () => { if (a.onClick) a.onClick(); if (a.close !== false) close(); });
      actionHost.appendChild(b);
    });
    if (!actions.length) actionHost.remove();

    function close() {
      overlay.classList.remove("show");
      setTimeout(() => overlay.remove(), 250);
    }
    overlay.querySelector(".modal-close").addEventListener("click", close);
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add("show"));
    return { close };
  }

  // Expose helpers globally for other page scripts
  window.ShopUI = { renderHeader, renderBottomNav, refreshBadges, toast, openModal };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderBottomNav();
    refreshBadges();
    window.addEventListener("storage", refreshBadges);
  });
})();