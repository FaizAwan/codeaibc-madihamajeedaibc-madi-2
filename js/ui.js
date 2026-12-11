/* Shared UI helpers for ShopBloomie. Loaded after store.js. */
(function () {
  "use strict";

  /* Escape text before inserting it with innerHTML. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Render an image when a URL or data URI is provided, otherwise the emoji. */
  function productMedia(p) {
    if (p && p.img && /^(https?:|data:image|\.{0,2}\/|[\w-]+\/)/.test(p.img)) {
      return '<img src="' + escapeHtml(p.img) + '" alt="' + escapeHtml(p.name) + '" loading="lazy">';
    }
    return '<span class="emoji" aria-hidden="true">' + escapeHtml((p && p.emoji) || "🎁") + "</span>";
  }

  function activeKey() {
    var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "" || path === "index.html") return "home";
    if (path.indexOf("shop") === 0) return "shop";
    if (path.indexOf("design") === 0) return "design";
    if (path.indexOf("cart") === 0) return "cart";
    return path.replace(".html", "");
  }

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var user = Store.currentUser();
    host.innerHTML =
      '<div class="header-inner">' +
        '<a class="brand" href="index.html" aria-label="ShopBloomie home">' +
          '<span class="brand-mark">🌸</span>' +
          '<span class="brand-text">ShopBloomie<span class="brand-tld">.pk</span></span>' +
        "</a>" +
        '<nav class="main-nav" aria-label="Main">' +
          '<a href="index.html">Home</a>' +
          '<a href="shop.html">Shop</a>' +
          '<a href="design.html">Build Your Own</a>' +
        "</nav>" +
        '<form class="search" role="search" action="shop.html" method="get">' +
          '<input type="search" name="q" placeholder="Search keychains, bouquets…" aria-label="Search">' +
        "</form>" +
        '<div class="header-actions">' +
          '<a class="icon-btn" href="wishlist.html" aria-label="Wishlist">♡<span class="badge" id="wish-badge" hidden>0</span></a>' +
          '<a class="icon-btn" href="cart.html" aria-label="Cart">🛍<span class="badge" id="cart-badge" hidden>0</span></a>' +
          (user
            ? '<a class="icon-btn" href="profile.html" aria-label="Profile">👤</a>'
            : '<a class="btn btn-sm btn-primary" href="login.html">Login</a>') +
        "</div>" +
      "</div>";
  }

  function renderBottomNav() {
    var host = document.getElementById("bottom-nav");
    if (!host) return;
    var current = activeKey();
    var items = [
      { key: "home", href: "index.html", icon: "🏠", label: "Home" },
      { key: "shop", href: "shop.html", icon: "🛍", label: "Shop" },
      { key: "design", href: "design.html", icon: "🎀", label: "Design" },
      { key: "cart", href: "cart.html", icon: "🧺", label: "Cart" }
    ];
    host.className = "bottom-nav";
    host.innerHTML = items.map(function (it) {
      return '<a href="' + it.href + '" class="' + (it.key === current ? "active" : "") + '">' +
        '<span class="nav-icon">' + it.icon + "</span>" +
        '<span class="nav-label">' + it.label + "</span></a>";
    }).join("");
  }

  function setBadge(id, count) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = count;
    el.hidden = !count;
  }

  function refreshBadges() {
    setBadge("cart-badge", Store.cartCount());
    setBadge("wish-badge", Store.getWishlist().length);
  }

  /* Toast notifications in #toast-wrap (created on demand). */
  function toast(message) {
    var wrap = document.getElementById("toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "toast-wrap";
      wrap.className = "toast-wrap";
      wrap.setAttribute("aria-live", "polite");
      document.body.appendChild(wrap);
    }
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(function () { el.classList.add("out"); }, 2200);
    setTimeout(function () { el.remove(); }, 2600);
  }

  /* Simple modal. Returns a close function. */
  function openModal(title, bodyHtml) {
    var overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML =
      '<div class="modal card" role="dialog" aria-modal="true">' +
        '<button class="modal-close" aria-label="Close">×</button>' +
        "<h3>" + escapeHtml(title) + "</h3>" +
        '<div class="modal-body">' + bodyHtml + "</div>" +
      "</div>";
    document.body.appendChild(overlay);
    function close() { overlay.remove(); }
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay || e.target.classList.contains("modal-close")) close();
    });
    return close;
  }

  window.UI = {
    escapeHtml: escapeHtml,
    productMedia: productMedia,
    renderHeader: renderHeader,
    renderBottomNav: renderBottomNav,
    refreshBadges: refreshBadges,
    setBadge: setBadge,
    toast: toast,
    openModal: openModal
  };

  // Global shortcuts used by the page scripts.
  window.escapeHtml = escapeHtml;
  window.productMedia = productMedia;
  window.renderHeader = renderHeader;
  window.renderBottomNav = renderBottomNav;
  window.refreshBadges = refreshBadges;
  window.toast = toast;
  window.openModal = openModal;

  // Initialise the shared chrome on every page.
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderBottomNav();
    refreshBadges();
  });
})();