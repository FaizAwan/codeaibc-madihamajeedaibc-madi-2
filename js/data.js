/* Seed data for ShopBloomie. Images: set img to a URL or data URI; empty = emoji fallback. */
function sbSeed() {
  var P = function (id, name, category, price, discount, emoji, img, description, stock) {
    return {
      id: id, name: name, category: category, price: price, discount: discount,
      emoji: emoji, img: img || "", description: description, stock: stock
    };
  };
  return [
    P("kc-01", "Pastel Daisy Crochet Keychain", "Crochet Keychains", 650, 0, "🌼", "", "Hand-crocheted daisy keychain in soft cream and butter yellow.", 25),
    P("kc-02", "Lavender Bunny Crochet Keychain", "Crochet Keychains", 750, 10, "🐰", "", "Cute crochet bunny with lavender ears and a tiny bow.", 18),
    P("kc-03", "Pink Heart Resin Keychain", "Resin Keychains", 900, 0, "💖", "", "Glossy resin heart with dried petals inside.", 30),
    P("kc-04", "Blossom Resin Charm", "Resin Keychains", 1100, 15, "🌸", "", "Clear resin charm sealed with real pressed flowers.", 12),
    P("kc-05", "Handmade Beaded Keychain", "Handmade Keychains", 450, 0, "📿", "", "Pastel beaded keychain with a gold clasp.", 40),
    P("bq-01", "Pink Rose Bouquet", "Flower Bouquets", 2500, 0, "🌹", "", "Twelve fresh pink roses wrapped in cream paper.", 10),
    P("bq-02", "Lavender Dream Bouquet", "Flower Bouquets", 3200, 10, "💐", "", "Mixed lavender and white blooms with ribbon.", 8),
    P("bq-03", "Money Bouquet 5K", "Money Bouquets", 5000, 0, "💸", "", "Crisp PKR notes folded into a lovely bouquet.", 15),
    P("bq-04", "Money Bouquet 10K", "Money Bouquets", 10000, 5, "💰", "", "Premium money bouquet with ribbon and tiny plush.", 6),
    P("bq-05", "Chocolate Bouquet Classic", "Chocolate Bouquets", 2200, 0, "🍫", "", "Ferrero and Dairy Milk arranged with ribbon.", 20),
    P("bq-06", "Chocolate Rose Bouquet", "Chocolate Bouquets", 2800, 10, "🍬", "", "Chocolate roses with pastel wrap and a card.", 14),
    P("gb-01", "Pastel Gift Box", "Gift Boxes & Hampers", 3500, 0, "🎁", "", "Customizable box with cards, ribbon and a sweet treat.", 9),
    P("gb-02", "Ramadan / Eid Hamper", "Gift Boxes & Hampers", 6500, 12, "🌙", "", "Festive hamper with dates, chocolates and a handmade card.", 7),
    P("ac-01", "Bow Hair Clip Set", "Cute Accessories", 550, 0, "🎀", "", "Set of three pastel bow hair clips.", 50),
    P("ac-02", "Pearl Phone Charm", "Cute Accessories", 700, 0, "📱", "", "Pearl and bead phone charm in lavender tones.", 35)
  ];
}