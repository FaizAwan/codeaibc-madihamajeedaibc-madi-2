/* ShopBloomie store: all data lives in localStorage. Replace with a real API later. */
window.Store = (function () {
  "use strict";

  var KEYS = {
    products: "sb_products",
    cart: "sb_cart",
    customItems: "sb_custom_items",
    wishlist: "sb_wishlist",
    users: "sb_users",
    session: "sb_session",
    orders: "sb_orders",
    coupons: "sb_coupons",
    reviews: "sb_reviews",
    notifications: "sb_notifications",
    addresses: "sb_addresses",
    settings: "sb_settings",
    logs: "sb_logs"
  };

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  /* ---------- Products ---------- */
  function getProducts() {
    if (!localStorage.getItem(KEYS.products) && typeof sbSeed === "function") {
      write(KEYS.products, sbSeed());
    }
    return read(KEYS.products, []);
  }

  function getProduct(id) {
    return getProducts().find(function (p) { return p.id === id; }) || null;
  }

  function saveProducts(list) {
    write(KEYS.products, list);
  }

  function finalPrice(p) {
    if (!p) return 0;
    var base = Number(p.price) || 0;
    var disc = Number(p.discount) || 0;
    return Math.round(base * (1 - disc / 100));
  }

  /* ---------- Cart ---------- */
  function getCart() {
    return read(KEYS.cart, []);
  }

  function saveCart(cart) {
    write(KEYS.cart, cart);
  }

  /*
    Product cart line:  { id, qty, opts: { msg, wrap } }
    Custom gift line:   { custom: true, customId, qty }
  */
  function addToCart(productId, qty, opts) {
    var cart = getCart();
    qty = Math.max(1, Number(qty) || 1);
    opts = opts || {};
    var msg = opts.msg || "";
    var wrap = opts.wrap || "";
    var existing = cart.find(function (l) {
      return !l.custom && l.id === productId &&
        (l.opts ? l.opts.msg : "") === msg &&
        (l.opts ? l.opts.wrap : "") === wrap;
    });
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty: qty, opts: { msg: msg, wrap: wrap } });
    }
    saveCart(cart);
    return cart;
  }

  function updateQty(index, qty) {
    var cart = getCart();
    if (!cart[index]) return cart;
    cart[index].qty = Math.max(1, Number(qty) || 1);
    saveCart(cart);
    return cart;
  }

  function removeFromCart(index) {
    var cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function cartCount() {
    return getCart().reduce(function (sum, l) { return sum + (Number(l.qty) || 0); }, 0);
  }

  /* ---------- Custom gifts (Build Your Own Gift) ---------- */
  function getCustomItems() {
    return read(KEYS.customItems, []);
  }

  function saveCustomItems(list) {
    write(KEYS.customItems, list);
  }

  function addCustomItem(item) {
    var list = getCustomItems();
    var entry = {
      id: "cust_" + uid(),
      name: item.name || "Custom Gift",
      price: Number(item.price) || 0,
      message: item.message || "",
      color: item.color || "",
      wrap: item.wrap || "",
      emoji: item.emoji || "🎁"
    };
    list.push(entry);
    saveCustomItems(list);
    var cart = getCart();
    cart.push({ custom: true, customId: entry.id, qty: 1 });
    saveCart(cart);
    return entry;
  }

  /* ---------- Wishlist ---------- */
  function getWishlist() {
    return read(KEYS.wishlist, []);
  }

  function isWished(id) {
    return getWishlist().indexOf(id) !== -1;
  }

  function toggleWishlist(id) {
    var list = getWishlist();
    var idx = list.indexOf(id);
    if (idx === -1) list.push(id); else list.splice(idx, 1);
    write(KEYS.wishlist, list);
    return idx === -1;
  }

  /* ---------- Users / auth (local demo) ---------- */
  function getUsers() { return read(KEYS.users, []); }
  function saveUsers(list) { write(KEYS.users, list); }
  function currentUser() { return read(KEYS.session, null); }

  function login(email, password) {
    var user = getUsers().find(function (u) {
      return u.email === email && u.password === password;
    });
    if (!user) return null;
    write(KEYS.session, { id: user.id, name: user.name, email: user.email, role: user.role });
    logActivity("login", user.email);
    return user;
  }

  function register(name, email, password) {
    var users = getUsers();
    if (users.some(function (u) { return u.email === email; })) return null;
    var user = { id: uid(), name: name, email: email, password: password, role: "customer" };
    users.push(user);
    saveUsers(users);
    write(KEYS.session, { id: user.id, name: user.name, email: user.email, role: user.role });
    logActivity("register", email);
    return user;
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
  }

  function hasPermission(role) {
    var user = currentUser();
    return !!user && (user.role === role || user.role === "super_admin");
  }

  /* ---------- Logs ---------- */
  function getLogs() { return read(KEYS.logs, []); }

  function logActivity(action, detail) {
    var logs = getLogs();
    logs.unshift({ id: uid(), action: action, detail: detail || "", at: new Date().toISOString() });
    write(KEYS.logs, logs.slice(0, 200));
  }

  /* ---------- Reviews ---------- */
  function getReviews() { return read(KEYS.reviews, []); }

  function addReview(productId, author, rating, text) {
    var list = getReviews();
    list.push({ id: uid(), productId: productId, author: author, rating: rating, text: text, at: new Date().toISOString() });
    write(KEYS.reviews, list);
  }

  /* ---------- Settings / shipping ---------- */
  function getSettings() {
    return read(KEYS.settings, {
      currency: "PKR",
      freeShippingOver: 3000,
      shippingFee: 250,
      wrapFee: 150
    });
  }

  function saveSettings(s) { write(KEYS.settings, s); }

  function shippingFor(subtotal) {
    var s = getSettings();
    return subtotal >= s.freeShippingOver ? 0 : s.shippingFee;
  }

  return {
    KEYS: KEYS,
    read: read,
    write: write,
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
    shippingFor: shippingFor
  };
})();

// Global shortcuts used by the page scripts (store.js is loaded before them).
var getProducts = Store.getProducts, getProduct = Store.getProduct, saveProducts = Store.saveProducts;
var finalPrice = Store.finalPrice, getCart = Store.getCart, saveCart = Store.saveCart;
var addToCart = Store.addToCart, updateQty = Store.updateQty, removeFromCart = Store.removeFromCart;
var clearCart = Store.clearCart, cartCount = Store.cartCount;
var getCustomItems = Store.getCustomItems, saveCustomItems = Store.saveCustomItems, addCustomItem = Store.addCustomItem;
var getWishlist = Store.getWishlist, isWished = Store.isWished, toggleWishlist = Store.toggleWishlist;
var currentUser = Store.currentUser, login = Store.login, register = Store.register, logout = Store.logout;
var hasPermission = Store.hasPermission, getReviews = Store.getReviews, addReview = Store.addReview;
var getSettings = Store.getSettings, shippingFor = Store.shippingFor, uid = Store.uid;