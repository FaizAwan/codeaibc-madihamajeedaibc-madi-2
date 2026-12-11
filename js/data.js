// Seed data for the storefront. Defines sbSeed(), which returns the starter
// product list. It must never touch window.Store at load time, so it can be
// loaded before or after store.js on any page.
function P(id, name, category, price, opts = {}) {
  return {
    id,
    name,
    category,
    price,
    discount: opts.discount || 0,
    stock: opts.stock ?? 10,
    rating: opts.rating || 4.5,
    description: opts.description || "",
    image: opts.image || "",
    emoji: opts.emoji || "🎁",
    colors: opts.colors || [],
    bases: opts.bases || [],
  };
}

// Category values used everywhere in the app. home.js and shop.js must use
// exactly these strings.
const SB_CATEGORIES = ["Keychains", "Bouquets", "Gift Boxes", "Accessories"];

function sbSeed() {
  return [
    P("p1", "Rose Keychain", "Keychains", 150, { emoji: "🌹", colors: ["Red", "Pink"], description: "Preserved rose keychain." }),
    P("p2", "Pastel Bouquet", "Bouquets", 1200, { emoji: "💐", discount: 10, colors: ["Pastel", "Warm"], bases: ["Wooden", "Ceramic"], description: "Hand-tied pastel bouquet." }),
    P("p3", "Luxury Gift Box", "Gift Boxes", 2500, { emoji: "🎁", colors: ["Gold", "Black"], description: "Premium box with ribbon and card." }),
    P("p4", "Mini Accessory Set", "Accessories", 400, { emoji: "🎀", stock: 4, description: "Bows, pins and clips." }),
  ];
}