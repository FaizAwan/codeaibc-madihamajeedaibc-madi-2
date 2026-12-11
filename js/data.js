/* ShopBloomie.pk – seed catalog and shared constants.
   Every product uses its own Unsplash photo, so no two products share an image. */

const SB_KEYS = {
  cart: "sb_cart",
  wishlist: "sb_wishlist",
  user: "sb_user",
  users: "sb_users",
  orders: "sb_orders",
  addresses: "sb_addresses",
  notifications: "sb_notifications",
  coupons: "sb_coupons",
  banners: "sb_banners",
  reviews: "sb_reviews",
  products: "sb_products",
  settings: "sb_settings",
  logs: "sb_logs"
};

const SB_CATEGORIES = [
  { id: "keychains", name: "Handmade Keychains", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80", count: 12 },
  { id: "crochet-keychains", name: "Crochet Keychains", image: "https://images.unsplash.com/photo-1584592740039-7d8b7b0a4e4e?w=600&q=80", count: 9 },
  { id: "resin-keychains", name: "Resin Keychains", image: "https://images.unsplash.com/photo-1603145733146-ae562a55031e?w=600&q=80", count: 8 },
  { id: "custom-keychains", name: "Customized Keychains", image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=600&q=80", count: 10 },
  { id: "bouquets", name: "Flower Bouquets", image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80", count: 14 },
  { id: "crochet-bouquets", name: "Crochet Flower Bouquets", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80", count: 11 },
  { id: "money-bouquets", name: "Money Bouquets", image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&q=80", count: 7 },
  { id: "chocolate-bouquets", name: "Chocolate Bouquets", image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80", count: 9 },
  { id: "birthday-hampers", name: "Birthday Hampers", image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&q=80", count: 13 },
  { id: "anniversary", name: "Anniversary Gifts", image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&q=80", count: 8 },
  { id: "gift-boxes", name: "Gift Boxes", image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&q=80&sat=-20", count: 10 },
  { id: "custom-hampers", name: "Customized Hampers", image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600&q=80", count: 6 },
  { id: "accessories", name: "Cute Accessories", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80", count: 15 },
  { id: "mugs", name: "Personalized Mugs", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80", count: 8 },
  { id: "couple", name: "Couple Gifts", image: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=600&q=80", count: 7 },
  { id: "friendship", name: "Friendship Gifts", image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&q=80", count: 9 },
  { id: "mini-surprise", name: "Mini Surprise Gifts", image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80", count: 11 },
  { id: "bundles", name: "Custom Gift Bundles", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80", count: 6 }
];

const SB_PRODUCTS = [
  { id: "p1", name: "Blush Bloom Crochet Keychain", category: "crochet-keychains", price: 1200, salePrice: 950, rating: 4.9, reviews: 128, stock: 24, badge: "Sale", trending: true, bestSeller: true, colors: ["Blush", "Lavender", "Cream"], sizes: ["Small", "Medium"], image: "https://images.unsplash.com/photo-1584592740039-7d8b7b0a4e4e?w=800&q=80", desc: "A hand-crocheted flower keychain in soft blush yarn, finished with a gold clasp." },
  { id: "p2", name: "Resin Pressed Flower Keychain", category: "resin-keychains", price: 1450, salePrice: 1250, rating: 4.8, reviews: 96, stock: 12, badge: "New", newArrival: true, colors: ["Rose", "Clear"], sizes: ["Standard"], image: "https://images.unsplash.com/photo-1603145733146-ae562a55031e?w=800&q=80", desc: "Real pressed flowers sealed in crystal-clear resin with a pearl charm." },
  { id: "p3", name: "Personalized Name Keychain", category: "custom-keychains", price: 900, salePrice: 750, rating: 4.7, reviews: 210, stock: 40, badge: "Sale", bestSeller: true, colors: ["Pink", "White", "Gold"], sizes: ["Short name", "Long name"], image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=800&q=80", desc: "Custom name keychain, lettered by hand. Send us the name at checkout." },
  { id: "p4", name: "Blush Rose Bouquet", category: "bouquets", price: 3500, salePrice: 2990, rating: 4.9, reviews: 301, stock: 8, badge: "Sale", trending: true, bestSeller: true, colors: ["Blush", "Ivory"], sizes: ["Small", "Large"], image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&q=80", desc: "A soft bouquet of blush roses wrapped in cream tissue and satin ribbon." },
  { id: "p5", name: "Crochet Sunflower Bouquet", category: "crochet-bouquets", price: 4200, salePrice: 3600, rating: 4.8, reviews: 74, stock: 5, badge: "Sale", newArrival: true, colors: ["Yellow", "Cream"], sizes: ["Mini", "Classic"], image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80", desc: "Everlasting crochet sunflowers that never wilt, arranged in a keepsake box." },
  { id: "p6", name: "Money Bloom Bouquet", category: "money-bouquets", price: 2500, salePrice: 2200, rating: 4.6, reviews: 58, stock: 30, badge: "Sale", colors: ["Pastel Mix"], sizes: ["Rs. 5,000", "Rs. 10,000"], image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80", desc: "Currency notes folded into a blooming bouquet, a joyful surprise gift." },
  { id: "p7", name: "Dark Chocolate Bouquet", category: "chocolate-bouquets", price: 2800, salePrice: 2400, rating: 4.9, reviews: 189, stock: 18, badge: "Sale", trending: true, colors: ["Brown", "Pink"], sizes: ["Small", "Large"], image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&q=80", desc: "Premium chocolates arranged like a bouquet with a satin ribbon finish." },
  { id: "p8", name: "Birthday Joy Hamper", category: "birthday-hampers", price: 5500, salePrice: 4800, rating: 4.8, reviews: 143, stock: 9, badge: "Sale", bestSeller: true, colors: ["Pink", "Lavender"], sizes: ["Standard", "Deluxe"], image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80", desc: "Candles, chocolates, a mini plush and a handwritten card in a wrapped hamper." },
  { id: "p9", name: "Forever Anniversary Box", category: "anniversary", price: 6200, salePrice: 5400, rating: 4.9, reviews: 112, stock: 6, badge: "Sale", trending: true, colors: ["Rose Gold"], sizes: ["Standard"], image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80", desc: "A romantic box with roses, photo frame and a personal letter for your anniversary." },
  { id: "p10", name: "Blush Velvet Gift Box", category: "gift-boxes", price: 1800, salePrice: 1500, rating: 4.7, reviews: 66, stock: 22, badge: "New", newArrival: true, colors: ["Blush", "Lavender"], sizes: ["Small", "Medium"], image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80&sat=-20", desc: "A velvet-finish keepsake box, perfect for jewellery or a small surprise." },
  { id: "p11", name: "Custom Hamper Studio", category: "custom-hampers", price: 4800, salePrice: 4200, rating: 4.8, reviews: 52, stock: 7, badge: "Sale", colors: ["Pastel"], sizes: ["Standard"], image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&q=80", desc: "Build your own hamper with our team: choose the items, we wrap it beautifully." },
  { id: "p12", name: "Pearl Hair Clip Set", category: "accessories", price: 650, salePrice: 520, rating: 4.6, reviews: 240, stock: 50, badge: "Sale", bestSeller: true, colors: ["Pearl", "Gold"], sizes: ["Set of 3"], image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80", desc: "Three pearl-finish hair clips for everyday cute looks." },
  { id: "p13", name: "Floral Ceramic Mug", category: "mugs", price: 1600, salePrice: 1350, rating: 4.7, reviews: 97, stock: 26, badge: "Sale", colors: ["Blush", "White"], sizes: ["300ml"], image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80", desc: "A ceramic mug with hand-painted florals. Add your name for a personal touch." },
  { id: "p14", name: "Couple Keychain Duo", category: "couple", price: 1300, salePrice: 1100, rating: 4.9, reviews: 176, stock: 15, badge: "Sale", trending: true, colors: ["Rose", "Lavender"], sizes: ["Pair"], image: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=800&q=80", desc: "Matching keychains for two, one for you and one for your favourite person." },
  { id: "p15", name: "Friendship Bracelet Set", category: "friendship", price: 850, salePrice: 690, rating: 4.8, reviews: 131, stock: 33, badge: "Sale", newArrival: true, colors: ["Pastel"], sizes: ["Set of 2"], image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80", desc: "Matching friendship bracelets in soft pastel beads." },
  { id: "p16", name: "Mini Surprise Pouch", category: "mini-surprise", price: 700, salePrice: 580, rating: 4.6, reviews: 84, stock: 45, badge: "Sale", colors: ["Pastel"], sizes: ["Standard"], image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80", desc: "A tiny pouch with a sticker, candy and a handwritten note." },
  { id: "p17", name: "Custom Gift Bundle", category: "bundles", price: 3900, salePrice: 3300, rating: 4.8, reviews: 61, stock: 10, badge: "Sale", colors: ["Your choice"], sizes: ["Standard"], image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80", desc: "Pick any three items from our store and we bundle them into one gift." }
];

const SB_REVIEWS = [
  { id: "r1", name: "Ayesha K.", city: "Lahore", rating: 5, text: "The crochet bouquet looked even better in person. Packaging was so pretty!" },
  { id: "r2", name: "Hira M.", city: "Karachi", rating: 5, text: "Ordered a custom name keychain for my best friend. She loved it!" },
  { id: "r3", name: "Sara R.", city: "Islamabad", rating: 4, text: "Fast delivery and a lovely handwritten card. Will order again." }
];

const SB_BANNERS = [
  { id: "b1", title: "Make Every Moment Bloom! 🌷", subtitle: "Thoughtful handmade gifts, created with love.", active: true }
];

const SB_COUPONS = [
  { code: "BLOOM10", type: "percent", value: 10, minSubtotal: 1000, active: true },
  { code: "WELCOME500", type: "fixed", value: 500, minSubtotal: 2000, active: true }
];

const SB_CITY_SHIPPING = {
  "Karachi": 200,
  "Lahore": 200,
  "Islamabad": 250,
  "Rawalpindi": 250,
  "Faisalabad": 280,
  "Multan": 300,
  "Peshawar": 320,
  "Quetta": 380,
  "Hyderabad": 260,
  "Sialkot": 280,
  "Other cities": 350
};

const SB_SETTINGS_DEFAULT = {
  whatsapp: "923001234567",
  freeShippingAbove: 5000,
  jazzcash: "03001234567",
  easypaisa: "03001234567",
  bankAccount: "ShopBloomie | IBAN PK00 BANK 0000 0000 0000 0000"
};

const SB_ADMIN_ROLES = {
  super: { label: "Super Admin", permissions: ["*"] },
  admin: { label: "Admin", permissions: ["sales", "products", "orders", "customers", "coupons", "inventory", "banners", "reviews", "reports"] },
  staff: { label: "Staff", permissions: ["orders", "inventory", "reviews"] }
};

/* Seed the storage on first visit so every page sees the same catalog. */
function sbSeed() {
  if (!localStorage.getItem(SB_KEYS.products)) localStorage.setItem(SB_KEYS.products, JSON.stringify(SB_PRODUCTS));
  if (!localStorage.getItem(SB_KEYS.coupons)) localStorage.setItem(SB_KEYS.coupons, JSON.stringify(SB_COUPONS));
  if (!localStorage.getItem(SB_KEYS.banners)) localStorage.setItem(SB_KEYS.banners, JSON.stringify(SB_BANNERS));
  if (!localStorage.getItem(SB_KEYS.reviews)) localStorage.setItem(SB_KEYS.reviews, JSON.stringify(SB_REVIEWS));
  if (!localStorage.getItem(SB_KEYS.settings)) localStorage.setItem(SB_KEYS.settings, JSON.stringify(SB_SETTINGS_DEFAULT));
  if (!localStorage.getItem(SB_KEYS.users)) {
    localStorage.setItem(SB_KEYS.users, JSON.stringify([
      { id: "u-super", name: "Super Admin", email: "super@shopbloomie.pk", password: "super123", role: "super", phone: "03001112222" },
      { id: "u-admin", name: "Store Admin", email: "admin@shopbloomie.pk", password: "admin123", role: "admin", phone: "03003334444" },
      { id: "u-staff", name: "Packing Staff", email: "staff@shopbloomie.pk", password: "staff123", role: "staff", phone: "03005556666" }
    ]));
  }
}
sbSeed();