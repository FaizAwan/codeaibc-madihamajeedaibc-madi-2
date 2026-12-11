/* ShopBloomie.pk – data layer: cart, wishlist, auth, orders, coupons.
   Everything is stored in localStorage so the app works fully in the preview. */

const Store = (() => {
  const read = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.error("Storage read failed:", key, e);
      return fallback;
    }
  };

  const write = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("Storage write failed:", key, e);
    }
  };

  const uid = (prefix) => prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* ---------- Products ---------- */
  const getProducts = () => read(SB_KEYS.products, []);
  const getProduct = (id) => getProducts().find(p => p.id === id) || null;
  const saveProducts = (list) => write(SB_KEYS.products, list);

  const finalPrice = (p) => (p.salePrice && p.salePrice < p.price) ? p.salePrice : p.price;

  /* ---------- Cart ---------- */
  const getCart = () => read(SB_KEYS.cart, []);
  const saveCart = (items) => {
    write(SB_KEYS.cart, items);
    window.dispatchEvent(new CustomEvent("sb:cart"));
  };

  const addToCart = (item) => {
    const cart = getCart();
    const key = JSON.stringify([item.productId, item.color || "", item.size || "", item.personal || "", item.message || "", item.wrap || false]);
    const existing = cart.find(c => c.key === key);
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      cart.push({ ...item, key, qty: item.qty || 1 });
    }
    saveCart(cart);
    return cart;
  };

  const updateQty = (key, qty) => {
    let cart = getCart();
    cart = cart.map(c => c.key === key ? { ...c, qty: Math.max(1, qty) } : c);
    saveCart(cart);
  };

  const removeFromCart = (key) => saveCart(getCart().filter(c => c.key !== key));
  const clearCart = () => saveCart([]);
  const cartCount = () => getCart().reduce((sum, c) => sum + c.qty, 0);

  /* ---------- Wishlist ---------- */
  const getWishlist = () => read(SB_KEYS.wishlist, []);
  const isWished = (id) => getWishlist().includes(id);
  const toggleWishlist = (id) => {
    let list = getWishlist();
    list = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
    write(SB_KEYS.wishlist, list);
    window.dispatchEvent(new CustomEvent("sb:wishlist"));
    return list.includes(id);
  };

  /* ---------- Auth ---------- */
  const getUsers = () => read(SB_KEYS.users, []);
  const saveUsers = (list) => write(SB_KEYS.users, list);
  const currentUser = () => read(SB_KEYS.user, null);

  const login = (email, password) => {
    const user = getUsers().find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, error: "Invalid email or password." };
    write(SB_KEYS.user, user);
    logActivity("login", user.email);
    return { ok: true, user };
  };

  const register = ({ name, email, phone, password }) => {
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "This email is already registered." };
    }
    const user = { id: uid("u"), name, email, phone, password, role: "customer" };
    users.push(user);
    saveUsers(users);
    write(SB_KEYS.user, user);
    logActivity("register", email);
    return { ok: true, user };
  };

  const logout = () => {
    localStorage.removeItem(SB_KEYS.user);
    window.dispatchEvent(new CustomEvent("sb:auth"));
  };

  const hasPermission = (perm) => {
    const user = currentUser();
    if (!user) return false;
    const role = SB_ADMIN_ROLES[user.role];
    if (!role) return false;
    return role.permissions.includes("*") || role.permissions.includes(perm);
  };

  /* ---------- Validation ---------- */
  const isValidPkPhone = (phone) => /^03\d{9}$/.test((phone || "").replace(/[\s-]/g, ""));
  const normalizePhone = (phone) => (phone || "").replace(/[\s-]/g, "");

  /* ---------- Coupons ---------- */
  const getCoupons = () => read(SB_KEYS.coupons, []);
  const saveCoupons = (list) => write(SB_KEYS.coupons, list);

  const findCoupon = (code) => getCoupons().find(c => c.active && c.code.toLowerCase() === (code || "").trim().toLowerCase()) || null;

  const couponDiscount = (coupon, subtotal) => {
    if (!coupon || subtotal < coupon.minSubtotal) return 0;
    if (coupon.type === "percent") return Math.round(subtotal * coupon.value / 100);
    return Math.min(coupon.value, subtotal);
  };

  /* ---------- Shipping ---------- */
  const shippingFor = (city, subtotal) => {
    const settings = getSettings();
    if (subtotal >= settings.freeShippingAbove) return 0;
    return SB_CITY_SHIPPING[city] ?? SB_CITY_SHIPPING["Other cities"];
  };

  /* ---------- Orders ---------- */
  const getOrders = () => read(SB_KEYS.orders, []);
  const saveOrders = (list) => write(SB_KEYS.orders, list);

  const placeOrder = (order) => {
    const orders = getOrders();
    const record = {
      id: "SB-" + (1001 + orders.length),
      date: new Date().toISOString(),
      status: "Processing",
      timeline: ["Processing"],
      ...order
    };
    orders.unshift(record);
    saveOrders(orders);
    addNotification("Order " + record.id + " placed successfully. Thank you! 🎀");
    logActivity("order", record.id);
    clearCart();
    return record;
  };

  const updateOrderStatus = (id, status) => {
    const orders = getOrders().map(o => {
      if (o.id !== id) return o;
      const timeline = o.timeline.includes(status) ? o.timeline : [...o.timeline, status];
      return { ...o, status, timeline };
    });
    saveOrders(orders);
    addNotification("Order " + id + " is now: " + status);
  };

  /* ---------- Addresses ---------- */
  const getAddresses = () => read(SB_KEYS.addresses, []);
  const saveAddress = (addr) => {
    const list = getAddresses();
    list.push({ id: uid("a"), ...addr });
    write(SB_KEYS.addresses, list);
    return list;
  };
  const removeAddress = (id) => write(SB_KEYS.addresses, getAddresses().filter(a => a.id !== id));

  /* ---------- Notifications ---------- */
  const getNotifications = () => read(SB_KEYS.notifications, []);
  const addNotification = (text) => {
    const list = getNotifications();
    list.unshift({ id: uid("n"), text, date: new Date().toISOString(), read: false });
    write(SB_KEYS.notifications, list.slice(0, 50));
    window.dispatchEvent(new CustomEvent("sb:notify"));
  };
  const markNotificationsRead = () => {
    write(SB_KEYS.notifications, getNotifications().map(n => ({ ...n, read: true })));
    window.dispatchEvent(new CustomEvent("sb:notify"));
  };

  /* ---------- Reviews ---------- */
  const getReviews = () => read(SB_KEYS.reviews, []);
  const addReview = (review) => {
    const list = getReviews();
    list.unshift({ id: uid("r"), date: new Date().toISOString(), ...review });
    write(SB_KEYS.reviews, list);
  };

  /* ---------- Settings & logs ---------- */
  const getSettings = () => ({ ...SB_SETTINGS_DEFAULT, ...read(SB_KEYS.settings, {}) });
  const saveSettings = (s) => write(SB_KEYS.settings, s);
  const getLogs = () => read(SB_KEYS.logs, []);
  const logActivity = (action, detail) => {
    const logs = getLogs();
    logs.unshift({ id: uid("l"), action, detail, date: new Date().toISOString(), by: (currentUser() || {}).email || "guest" });
    write(SB_KEYS.logs, logs.slice(0, 200));
  };

  return {
    uid, read, write,
    getProducts, getProduct, saveProducts, finalPrice,
    getCart, saveCart, addToCart, updateQty, removeFromCart, clearCart, cartCount,
    getWishlist, isWished, toggleWishlist,
    getUsers, saveUsers, currentUser, login, register, logout, hasPermission,
    isValidPkPhone, normalizePhone,
    getCoupons, saveCoupons, findCoupon, couponDiscount,
    shippingFor,
    getOrders, saveOrders, placeOrder, updateOrderStatus,
    getAddresses, saveAddress, removeAddress,
    getNotifications, addNotification, markNotificationsRead,
    getReviews, addReview,
    getSettings, saveSettings, getLogs, logActivity
  };
})();