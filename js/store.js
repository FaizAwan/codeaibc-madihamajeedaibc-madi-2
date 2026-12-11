// Shared data layer. Everything is kept in localStorage so the storefront works
// in the preview without a server. Exposes a single global: window.Store.
const Store = (() => {
  const KEYS = {
    products: "cab_products",
    cart: "cab_cart",
    customItems: "cab_custom_items",
    wishlist: "cab_wishlist",
    users: "cab_users",
    session: "cab_session",
    logs: "cab_logs",
    reviews: "cab_reviews",
    settings: "cab_settings",
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      console.warn("Store: could not read", key, e);
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Store: could not write", key, e);
    }
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  // ---- Products ----
  function getProducts() {
    let products = read(KEYS.products, null);
    if (products) return products;
    if (typeof sbSeed !== "function") {
      console.warn("Store: sbSeed() is not defined. Check that js/data.js is loaded before js/store.js is used.");
      return [];
    }
    products = sbSeed();
    write(KEYS.products, products);
    return products;
  }

  function getProduct(id) {
    return getProducts().find((p) => p.id === id) || null;
  }

  function saveProducts(products) {
    write(KEYS.products, products);
  }

  // Price after discount, in whole currency units.
  function finalPrice(product) {
    const discount = Number(product.discount) || 0;
    return Math.round(product.price * (1 - discount / 100));
  }

  // ---- Cart ----
  function getCart() {
    return read(KEYS.cart, []);
  }

  function saveCart(cart) {
    write(KEYS.cart, cart);
  }

  // Adds a line to the cart. Lines with identical productId and options merge.
  function addToCart(productId, qty = 1, options = {}, unitPrice = null) {
    const cart = getCart();
    const optionKey = JSON.stringify(options);
    const existing = cart.find((l) => l.productId === productId && JSON.stringify(l.options || {}) === optionKey);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        lineId: uid(),
        productId,
        qty,
        options,
        unitPrice,
      });
    }
    saveCart(cart);
    return cart;
  }

  function updateQty(lineId, qty) {
    const cart = getCart();
    const line = cart.find((l) => l.lineId === lineId);
    if (!line) return cart;
    if (qty <= 0) {
      return removeFromCart(lineId);
    }
    line.qty = qty;
    saveCart(cart);
    return cart;
  }

  function removeFromCart(lineId) {
    const cart = getCart().filter((l) => l.lineId !== lineId);
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function cartCount() {
    return getCart().reduce((sum, l) => sum + (Number(l.qty) || 0), 0);
  }

  // ---- Custom (personalised) items from design.html ----
  function getCustomItems() {
    return read(KEYS.customItems, []);
  }

  function saveCustomItems(items) {
    write(KEYS.customItems, items);
  }

  // Saves a personalised gift and adds it to the cart. saved carries the
  // design choices: base, color, wrap (boolean) and message.
  function addCustomItem(saved) {
    const items = getCustomItems();
    const id = uid();
    const record = {
      id,
      base: saved.base || "",
      color: saved.color || "",
      wrap: !!saved.wrap,
      message: saved.message || "",
      createdAt: new Date().toISOString(),
    };
    items.push(record);
    saveCustomItems(items);
    addToCart("custom:" + id, 1, {
      base: saved.base,
      color: saved.color,
      wrap: saved.wrap,
      message: saved.message || "",
    }, saved.unitPrice ?? null);
    return record;
  }

  // ---- Wishlist ----
  function getWishlist() {
    return read(KEYS.wishlist, []);
  }

  function isWished(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(productId);
    write(KEYS.wishlist, list);
    return list;
  }

  // ---- Users and session (simulated; not secure, demo only) ----
  function getUsers() {
    return read(KEYS.users, []);
  }

  function saveUsers(users) {
    write(KEYS.users, users);
  }

  function currentUser() {
    const session = read(KEYS.session, null);
    if (!session) return null;
    return getUsers().find((u) => u.id === session.userId) || null;
  }

  function login(email, password) {
    const user = getUsers().find((u) => u.email === email && u.password === password);
    if (!user) return null;
    write(KEYS.session, { userId: user.id });
    logActivity("login", user.email);
    return user;
  }

  function register(name, email, password, role = "customer") {
    const users = getUsers();
    if (users.some((u) => u.email === email)) return null;
    const user = { id: uid(), name, email, password, role };
    users.push(user);
    saveUsers(users);
    write(KEYS.session, { userId: user.id });
    logActivity("register", email);
    return user;
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
  }

  function hasPermission(permission) {
    const user = currentUser();
    if (!user) return false;
    if (user.role === "superadmin") return true;
    if (user.role === "admin") return permission !== "superadmin";
    return false;
  }

  // ---- Activity logs ----
  function getLogs() {
    return read(KEYS.logs, []);
  }

  function logActivity(action, detail) {
    const logs = getLogs();
    logs.unshift({ id: uid(), action, detail, at: new Date().toISOString() });
    write(KEYS.logs, logs.slice(0, 200));
  }

  // ---- Reviews ----
  function getReviews() {
    return read(KEYS.reviews, []);
  }

  function addReview(review) {
    const reviews = getReviews();
    reviews.unshift({ id: uid(), ...review, at: new Date().toISOString() });
    write(KEYS.reviews, reviews);
    return reviews;
  }

  // ---- Settings ----
  function getSettings() {
    return read(KEYS.settings, {
      shippingFee: 150,
      freeShippingOver: 3000,
      currency: "PKR",
    });
  }

  function saveSettings(settings) {
    write(KEYS.settings, settings);
  }

  // Shipping cost for a subtotal, using the saved settings.
  function shippingFor(subtotal) {
    const s = getSettings();
    if (subtotal <= 0) return 0;
    return subtotal >= s.freeShippingOver ? 0 : s.shippingFee;
  }

  return {
    getProducts,
    getProduct,
    saveProducts,
    finalPrice,
    getCart,
    saveCart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    cartCount,
    getCustomItems,
    saveCustomItems,
    addCustomItem,
    getWishlist,
    isWished,
    toggleWishlist,
    getUsers,
    saveUsers,
    currentUser,
    login,
    register,
    logout,
    hasPermission,
    getLogs,
    logActivity,
    getReviews,
    addReview,
    getSettings,
    saveSettings,
    shippingFor,
    uid,
  };
})();

window.Store = Store;