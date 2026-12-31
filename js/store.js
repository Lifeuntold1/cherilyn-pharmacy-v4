/* Cherilyn Pharmacy: Cart, Wishlist, Promo & Hard Rx Gate */
window.CHR_STORE = (function () {
  "use strict";

  var CART_KEY = "chr_v5_cart";
  var WISH_KEY = "chr_v5_wish";
  var PROMO_KEY = "chr_v5_promo";

  function readJson(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeJson(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function formatNGN(amount) {
    var num = Math.round(Number(amount) || 0);
    return "\u20A6" + num.toLocaleString("en-NG");
  }

  function getProduct(idOrSlug) {
    return (window.CHR_PRODUCTS || []).find(function (p) {
      return p.id === idOrSlug || p.slug === idOrSlug;
    }) || null;
  }

  function getCart() { return readJson(CART_KEY, []); }
  function getWish() { return readJson(WISH_KEY, []); }
  function getPromo() { return readJson(PROMO_KEY, ""); }

  function toast(msg) {
    var el = document.getElementById("chr-toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(toast._t);
    toast._t = window.setTimeout(function () { el.hidden = true; }, 2600);
  }

  function emit() {
    document.dispatchEvent(new CustomEvent("chr:store-update"));
  }

  function addToCart(productId, qty) {
    var p = getProduct(productId);
    if (!p) return false;
    if (p.rxRequired) {
      toast("Prescription required. Use Upload prescription.");
      return false;
    }
    if (p.stockStatus === "out") {
      toast("Currently out of stock.");
      return false;
    }
    var cart = getCart();
    var item = cart.find(function (i) { return i.id === p.id; });
    var addQty = Math.max(1, Number(qty) || 1);
    if (item) item.qty += addQty;
    else cart.push({ id: p.id, qty: addQty });
    writeJson(CART_KEY, cart);
    toast("Added " + p.name + " to cart");
    emit();
    return true;
  }

  function updateQty(productId, delta) {
    var cart = getCart();
    var item = cart.find(function (i) { return i.id === productId; });
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(function (i) { return i.id !== productId; });
    writeJson(CART_KEY, cart);
    emit();
  }

  function removeItem(productId) {
    writeJson(CART_KEY, getCart().filter(function (i) { return i.id !== productId; }));
    emit();
  }

  function clearCart() {
    writeJson(CART_KEY, []);
    emit();
  }

  function toggleWish(productId) {
    var wish = getWish();
    var idx = wish.indexOf(productId);
    if (idx === -1) { wish.push(productId); toast("Saved to wishlist"); }
    else { wish.splice(idx, 1); toast("Removed from wishlist"); }
    writeJson(WISH_KEY, wish);
    emit();
    return idx === -1;
  }

  function applyPromo(code) {
    var clean = String(code || "").trim().toUpperCase();
    if (clean === "CHERILYN10") {
      writeJson(PROMO_KEY, clean);
      emit();
      return { ok: true, msg: "Code CHERILYN10 applied (-10%)." };
    }
    return { ok: false, msg: "Try code CHERILYN10." };
  }

  function clearPromo() {
    writeJson(PROMO_KEY, "");
    emit();
  }

  function getTotals() {
    var cart = getCart();
    var subtotal = 0;
    var count = 0;
    cart.forEach(function (i) {
      var p = getProduct(i.id);
      if (p) { subtotal += p.priceNGN * i.qty; count += i.qty; }
    });
    var promo = getPromo();
    var discount = promo === "CHERILYN10" ? Math.round(subtotal * 0.1) : 0;
    return { count: count, subtotal: subtotal, discount: discount, total: subtotal - discount, promo: promo };
  }

  function renderCard(p) {
    var wish = getWish().indexOf(p.id) !== -1;
    var badgeHtml = p.discountPct > 0
      ? '<span class="p-badge">-' + p.discountPct + '%</span>'
      : (p.rxRequired ? '<span class="p-badge p-badge--rx">Rx</span>' : "");
    var stockHtml = p.stockStatus === "out"
      ? '<span class="p-stock p-stock--out">Out of stock</span>'
      : (p.stockStatus === "low" ? '<span class="p-stock p-stock--low">Low stock</span>' : '<span class="p-stock">In stock</span>');
    var catObj = (window.CHR_CATEGORIES || []).find(function (c) { return c.id === p.category; });
    var catLabel = catObj ? catObj.name : p.category;

    var ctaHtml = p.rxRequired
      ? '<a class="btn btn--outline btn--sm btn--block" href="product.html?slug=' + encodeURIComponent(p.slug) + '">View details</a>' +
        '<a class="btn btn--primary btn--sm btn--block" href="prescription.html">Upload Rx</a>'
      : (p.stockStatus === "out"
          ? '<a class="btn btn--outline btn--sm btn--block" href="product.html?slug=' + encodeURIComponent(p.slug) + '">View details</a>'
          : '<button class="btn btn--primary btn--sm btn--block" type="button" data-add-cart="' + p.id + '">Add to cart</button>');

    return (
      '<article class="p-card">' +
      '<a class="p-card__media" href="product.html?slug=' + encodeURIComponent(p.slug) + '">' +
      badgeHtml +
      '<img src="' + p.image + '" alt="' + p.imageAlt.replace(/"/g, "") + '" loading="lazy" decoding="async" width="400" height="300">' +
      '</a>' +
      '<button class="p-wish" type="button" data-wish="' + p.id + '" aria-pressed="' + wish + '" aria-label="Save ' + p.name.replace(/"/g, "") + ' to wishlist">' + window.CHR_SVG.icon("heart", 16) + '</button>' +
      '<span class="p-card__cat">' + catLabel + '</span>' +
      '<a class="p-card__title" href="product.html?slug=' + encodeURIComponent(p.slug) + '">' + p.name + '</a>' +
      '<span class="p-card__pack">' + p.packSize + '</span>' +
      stockHtml +
      '<div class="p-card__price-row">' +
      '<span class="p-price">' + formatNGN(p.priceNGN) + '</span>' +
      (p.discountPct > 0 ? '<span class="p-old">' + formatNGN(p.oldPriceNGN) + '</span>' : '') +
      '</div>' +
      '<div class="p-card__actions">' + ctaHtml + '</div>' +
      '</article>'
    );
  }

  return {
    formatNGN: formatNGN, getProduct: getProduct,
    getCart: getCart, getWish: getWish, getPromo: getPromo,
    addToCart: addToCart, updateQty: updateQty, removeItem: removeItem, clearCart: clearCart,
    toggleWish: toggleWish, applyPromo: applyPromo, clearPromo: clearPromo,
    getTotals: getTotals, renderCard: renderCard, toast: toast
  };
})();
