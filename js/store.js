/* ShopBloomie.pk — shared data layer (localStorage). */
window.Store = (function () {
  const KEYS = {
    products: "sb_products",
    cart: "sb_cart",
    customItems: "sb_custom_items",
    wishlist: "sb_wishlist",
    users: "sb_users",
    session: "sb_session",
    logs: "sb_logs",
    reviews: "sb_reviews",
    settings: "sb_settings",
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function uid(prefix) {
    return (prefix || "id") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  /* ---------- Products ---------- */
  function getProducts() {
    let list = read(KEYS.products, null);
    if (!list) {
      list = (typeof sbSeed === "function" ? sbSeed() : []);
      write(KEYS.products, list);
    }
    return list;
  }

  function getProduct(id) {
    return getProducts().find((p) => p.id === id) || null;
  }

  function saveProducts(list) {
    write(KEYS.products, list);
  }

  /* Final unit price after a percentage discount. */
  function finalPrice(p) {
    const discount = Number(p.discount) || 0;
    return Math.round(Number(p.price) * (1 - discount / 100));
  }

  /* ---------- Cart ----------
     Each line: { key, kind: "product"|"custom", refId, name, unitPrice,
                  qty, img, options: {...}, lineTotal }
     Custom gifts live in their own store (customItems) and are referenced by refId. */
  function getCart() {
    return read(KEYS.cart, []);
  }

  function saveCart(cart) {
    write(KEYS.cart, cart);
  }

  function addToCart(line) {
    const cart = getCart();
    const qty = Math.max(1, Number(line.qty) || 1);
    const options = line.options || {};
    const optKey = JSON.stringify(options);
    const existing = cart.find((c) => c.kind === line.kind && c.refId === line.refId && JSON.stringify(c.options || {}) === optKey);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key: uid("line"),
        kind: line.kind || "product",
        refId: line.refId,
        name: line.name,
        unitPrice: Number(line.unitPrice) || 0,
        qty: qty,
        img: line.img || "",
        emoji: line.emoji || "🎁",
        options: options,
      });
    }
    saveCart(cart);
    return cart;
  }

  function updateQty(key, qty) {
    const cart = getCart();
    const item = cart.find((c) => c.key === key);
    if (!item) return cart;
    item.qty = Math.max(1, Number(qty) || 1);
    saveCart(cart);
    return cart;
  }

  function removeFromCart(key) {
    const cart = getCart().filter((c) => c.key !== key);
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function cartCount() {
    return getCart().reduce((n, c) => n + c.qty, 0);
  }

  /* ---------- Custom gifts (Build Your Own Gift) ---------- */
  function getCustomItems() {
    return read(KEYS.customItems, []);
  }

  function saveCustomItems(list) {
    write(KEYS.customItems, list);
  }

  function addCustomItem(item) {
    const list = getCustomItems();
    const saved = Object.assign({ id: uid("custom"), createdAt: Date.now() }, item);
    list.push(saved);
    saveCustomItems(list);
    addToCart({
      kind: "custom",
      refId: saved.id,
      name: saved.name,
      unitPrice: saved.price,
      qty: 1,
      emoji: "🎀",
      options: { message: saved.message || "", color: saved.color || "" },
    });
    return saved;
  }

  /* ---------- Wishlist ---------- */
  function getWishlist() {
    return read(KEYS.wishlist, []);
  }

  function isWished(id) {
    return getWishlist().includes(id);
  }

  function toggleWishlist(id) {
    let list = getWishlist();
    list = list.includes(id) ? list.filter((x) => x !== id) : list.concat(id);
    write(KEYS.wishlist, list);
    return list;
  }

  /* ---------- Users / auth (demo) ---------- */
  function getUsers() {
    return read(KEYS.users, []);
  }

  function saveUsers(list) {
    write(KEYS.users, list);
  }

  function currentUser() {
    const session = read(KEYS.session, null);
    if (!session) return null;
    return getUsers().find((u) => u.id === session.userId) || null;
  }

  function login(email, password) {
    const user = getUsers().find((u) => u.email.toLowerCase() === String(email).toLowerCase() && u.password === password);
    if (!user) return null;
    write(KEYS.session, { userId: user.id, at: Date.now() });
    logActivity("login", user.email);
    return user;
  }

  function register(data) {
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === String(data.email).toLowerCase())) return null;
    const user = { id: uid("user"), role: "customer", createdAt: Date.now(), name: data.name, email: data.email, password: data.password };
    users.push(user);
    saveUsers(users);
    write(KEYS.session, { userId: user.id, at: Date.now() });
    logActivity("register", user.email);
    return user;
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
  }

  function hasPermission(perm) {
    const user = currentUser();
    if (!user) return false;
    if (user.role === "superadmin") return true;
    if (user.role === "admin") return perm !== "superadmin";
    return false;
  }

  /* ---------- Activity logs ---------- */
  function getLogs() {
    return read(KEYS.logs, []);
  }

  function logActivity(action, detail) {
    const logs = getLogs();
    logs.unshift({ id: uid("log"), action: action, detail: detail || "", at: Date.now() });
    write(KEYS.logs, logs.slice(0, 500));
  }

  /* ---------- Reviews ---------- */
  function getReviews() {
    return read(KEYS.reviews, []);
  }

  function addReview(review) {
    const list = getReviews();
    list.unshift(Object.assign({ id: uid("rev"), at: Date.now() }, review));
    write(KEYS.reviews, list);
    return list;
  }

  /* ---------- Settings / shipping ---------- */
  function getSettings() {
    return read(KEYS.settings, {
      currency: "PKR",
      freeShippingOver: 5000,
      shippingCities: { Karachi: 150, Lahore: 180, Islamabad: 200, Other: 250 },
      codEnabled: true,
    });
  }

  function saveSettings(s) {
    write(KEYS.settings, s);
  }

  function shippingFor(city, subtotal) {
    const s = getSettings();
    if (subtotal >= s.freeShippingOver) return 0;
    return s.shippingCities[city] != null ? s.shippingCities[city] : s.shippingCities.Other;
  }

  return {
    uid: uid,
    getProducts: getProducts,
    getProduct: getProduct,
    saveProducts: saveProducts,
    finalPrice: finalPrice,
    getCart: getCart,
    saveCart: saveCart,
    addToCart: addToCart,
    updateQty: updateQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    cartCount: cartCount,
    getCustomItems: getCustomItems,
    saveCustomItems: saveCustomItems,
    addCustomItem: addCustomItem,
    getWishlist: getWishlist,
    isWished: isWished,
    toggleWishlist: toggleWishlist,
    getUsers: getUsers,
    saveUsers: saveUsers,
    currentUser: currentUser,
    login: login,
    register: register,
    logout: logout,
    hasPermission: hasPermission,
    getLogs: getLogs,
    logActivity: logActivity,
    getReviews: getReviews,
    addReview: addReview,
    getSettings: getSettings,
    saveSettings: saveSettings,
    shippingFor: shippingFor,
  };
})();