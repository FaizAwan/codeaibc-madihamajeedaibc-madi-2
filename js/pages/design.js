/* ShopBloomie.pk — Build Your Own Gift. Custom gifts are stored in their own
   cart entry (customItems), never in the shared product list. */
(function () {
  const Store = window.Store;
  const $ = function (id) { return document.getElementById(id); };

  function money(n) {
    return "PKR " + Number(n).toLocaleString("en-PK");
  }

  function selectedLabel(select) {
    const opt = select.options[select.selectedIndex];
    return opt ? opt.getAttribute("data-label") || opt.textContent : "";
  }

  function update() {
    const base = Number($("d-base").value) || 0;
    const wrap = Number($("d-wrap").value) || 0;
    const total = $("d-total");
    if (total) total.textContent = money(base + wrap);
  }

  document.addEventListener("DOMContentLoaded", function () {
    ["d-base", "d-wrap", "d-color"].forEach(function (id) {
      const el = $(id);
      if (el) el.addEventListener("change", update);
    });
    update();

    const form = $("design-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const baseSel = $("d-base");
        const wrapSel = $("d-wrap");
        const colorSel = $("d-color");
        const msg = $("d-msg").value.trim();
        const base = Number(baseSel.value) || 0;
        const wrap = Number(wrapSel.value) || 0;

        Store.addCustomItem({
          name: selectedLabel(baseSel) + " — " + selectedLabel(colorSel),
          base: selectedLabel(baseSel),
          color: selectedLabel(colorSel),
          wrap: selectedLabel(wrapSel),
          message: msg,
          price: base + wrap,
        });

        window.toast("Custom gift added to cart 🎀");
        if (typeof refreshBadges === "function") refreshBadges();
        form.reset();
        update();
      });
    }

    if (typeof renderHeader === "function") renderHeader();
    if (typeof renderBottomNav === "function") renderBottomNav();
    if (typeof refreshBadges === "function") refreshBadges();
  });
})();