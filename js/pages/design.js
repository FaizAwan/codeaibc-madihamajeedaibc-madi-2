// Build Your Own Gift: price preview and add a custom item to the cart.
(function () {
  const form = document.getElementById("design-form");
  const base = document.getElementById("d-base");
  const wrap = document.getElementById("d-wrap");
  const total = document.getElementById("d-total");
  const money = (n) => "PKR " + Number(n).toLocaleString("en-PK");

  const update = () => {
    total.textContent = money(Number(base.value) + Number(wrap.value));
  };
  base.addEventListener("change", update);
  wrap.addEventListener("change", update);
  update();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const label = base.options[base.selectedIndex].text.split("–")[0].trim();
    const custom = {
      id: "custom-" + uid(),
      name: "Custom: " + label + " (" + document.getElementById("d-color").value + ")",
      category: "Custom",
      price: Number(base.value) + Number(wrap.value),
      emoji: "🎀",
      bg: "#f3e8ff",
      message: document.getElementById("d-msg").value,
    };
    const products = getProducts();
    products.push(custom);
    saveProducts(products);
    addToCart(custom.id, 1);
    toast("Custom gift added 🎀");
    refreshBadges();
    form.reset();
    update();
  });

  renderHeader && renderHeader();
  renderBottomNav && renderBottomNav();
  refreshBadges();
})();