/* ShopBloomie.pk — shared UI helpers. Requires js/store.js (window.Store). */
(function () {
  const Store = window.Store;

  /* Escape text before inserting into innerHTML. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Image when a URL/data URI exists, otherwise the emoji fallback. */
  function productMedia(p, cls) {
    const css = cls || "media";
    if (p && p.img) {
      return '<img class="' + css + '" src="' + escapeHtml(p.img) + '" alt="' + escapeHtml(p.name) + '" loading="lazy">';
    }
    return '<span class="' + css + ' media-emoji" aria-hidden="true">' + escapeHtml((p && p.emoji) || "🎁") + "</span>";
  }

  function activeKey() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (file === "" || file === "index.html") return "home";
    if (file.indexOf("shop") === 0) return "shop";
    if (file.indexOf("design") === 0) return "design";
    if (file.indexOf("cart") === 0) return "cart";
    return "";
  }

  function renderHeader() {
    const el = document.getElementById("site-header");
    if (!el) return;
    const user = Store.currentUser();
    el.innerHTML =
      '<div class="header-inner">' +
      '<a class="brand" href="index.html"><span class="brand-logo">🌸</span><span>ShopBloomie<span class="brand-tld">.pk</span></span></a>' +
      '<form class="search" action="shop.html" method="get" role="search">' +
      '<input type="search" name="q" placeholder="Search keychains, bouquets, hampers…" aria-label="Search">' +
      "</form>" +
      '<nav class="header-actions" aria-label="Main">' +
      '<a class="icon-btn" href="shop.html" title="Shop" aria-label="Shop">🛍️</a>' +
      '<a class="icon-btn" href="design.html" title="Build your gift" aria-label="Build your gift">🎀</a>' +
      '<span class="badge-wrap"><a class="icon-btn" href="cart.html" title="Cart" aria-label="Cart">🛒</a><span class="badge" data-badge="cart">0</span></span>' +
      '<span class="badge-wrap"><a class="icon-btn" href="wishlist.html" title="Wishlist" aria-label="Wishlist">💗</a><span class="badge" data-badge="wish">0</span></span>' +
      (user
        ? '<a class="btn btn-sm" href="account.html">' + escapeHtml(user.name) + "</a>"
        : '<a class="btn btn-sm btn-primary" href="login.html">Login</a>') +
      "</nav></div>";
  }

  function renderBottomNav() {
    const el = document.getElementById("bottom-nav");
    if (!el) return;
    const key = activeKey();
    const items = [
      { key: "home", href: "index.html", icon: "🏠", label: "Home" },
      { key: "shop", href: "shop.html", icon: "🛍️", label: "Shop" },
      { key: "design", href: "design.html", icon: "🎀", label: "Design" },
      { key: "cart", href: "cart.html", icon: "🛒", label: "Cart" },
    ];
    el.innerHTML = items
      .map(function (i) {
        return '<a href="' + i.href + '" class="' + (i.key === key ? "active" : "") + '"><span>' + i.icon + "</span><small>" + i.label + "</small></a>";
      })
      .join("");
  }

  function setBadge(name, value) {
    document.querySelectorAll('[data-badge="' + name + '"]').forEach(function (b) {
      b.textContent = value;
      b.classList.toggle("show", Number(value) > 0);
    });
  }

  function refreshBadges() {
    setBadge("cart", Store.cartCount());
    setBadge("wish", Store.getWishlist().length);
  }

  function toast(message) {
    let wrap = document.getElementById("toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "toast-wrap";
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = message;
    wrap.appendChild(t);
    setTimeout(function () {
      t.classList.add("out");
      setTimeout(function () {
        t.remove();
      }, 300);
    }, 2400);
  }

  function openModal(title, bodyHtml) {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML =
      '<div class="modal card">' +
      '<button class="modal-close" aria-label="Close">✕</button>' +
      '<h3>' + escapeHtml(title) + "</h3>" +
      '<div class="modal-body">' + bodyHtml + "</div></div>";
    document.body.appendChild(overlay);
    function close() {
      overlay.remove();
    }
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    overlay.querySelector(".modal-close").addEventListener("click", close);
    return { el: overlay, close: close };
  }

  window.escapeHtml = escapeHtml;
  window.productMedia = productMedia;
  window.renderHeader = renderHeader;
  window.renderBottomNav = renderBottomNav;
  window.setBadge = setBadge;
  window.refreshBadges = refreshBadges;
  window.toast = toast;
  window.openModal = openModal;
})();