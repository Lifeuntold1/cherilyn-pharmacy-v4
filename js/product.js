/* Product Detail Page controller: real packshot, Rx gate, accordions 3, similar 5, sticky mobile buy bar */
(function () {
  "use strict";
  var store = window.CHR_STORE;
  var svg = window.CHR_SVG;
  var products = window.CHR_PRODUCTS || [];
  var params = new URLSearchParams(window.location.search);
  var key = params.get("slug") || params.get("id") || (products[0] ? products[0].slug : "");
  var p = store.getProduct(key) || products[0];
  var root = document.getElementById("pdp-root");
  if (!p || !root) return;

  document.title = p.name + " | Cherilyn Pharmacy Woji";
  var stockText = p.stockStatus === "out" ? "Out of stock" : (p.stockStatus === "low" ? "Low stock" : "In stock");
  var qty = 1;

  var buyHtml = p.rxRequired
    ? '<div class="rx-panel"><strong>Prescription required</strong><p class="small">This medicine cannot be added directly to cart. Upload your prescription for pharmacist review.</p><a class="btn btn--orange" href="prescription.html">Upload prescription</a></div>'
    : (p.stockStatus === "out"
        ? '<div class="rx-panel"><strong style="color:var(--red);">Currently out of stock</strong><a class="btn btn--outline" href="consultation.html">Ask pharmacist for alternatives</a></div>'
        : '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">' +
          '<div class="qty-step"><button type="button" id="pdp-dec" aria-label="Decrease quantity">-</button><span id="pdp-qty">1</span><button type="button" id="pdp-inc" aria-label="Increase quantity">+</button></div>' +
          '<button class="btn btn--primary" type="button" id="pdp-add">Add to cart</button>' +
          '<a class="btn btn--outline" href="consultation.html">Ask pharmacist</a></div>');

  root.innerHTML =
    '<nav class="breadcrumb"><a href="index.html">Home</a><span>/</span><a href="shop.html?category=' + p.category + '">' + p.category + '</a><span>/</span><span>' + p.name + '</span></nav>' +
    '<div class="pdp-grid">' +
    '<div class="pdp-gallery">' + (p.discountPct > 0 ? '<span class="p-badge">-' + p.discountPct + '%</span>' : '') +
    '<img src="' + p.image + '" alt="' + p.imageAlt.replace(/"/g, "") + '" width="800" height="600" style="width:100%;height:100%;object-fit:cover;border-radius:22px;"></div>' +
    '<div style="display:grid;gap:14px;">' +
    '<span class="p-stock ' + (p.stockStatus === "out" ? 'p-stock--out' : p.stockStatus === "low" ? 'p-stock--low' : '') + '">' + stockText + '</span>' +
    '<h1>' + p.name + '</h1>' +
    '<p class="small muted">' + p.brand + ' &middot; ' + p.packSize + ' &middot; SKU: ' + p.sku + '</p>' +
    '<div style="display:flex;align-items:baseline;gap:12px;"><span style="font-size:1.75rem;font-weight:800;color:var(--navy);">' + store.formatNGN(p.priceNGN) + '</span>' +
    (p.discountPct > 0 ? '<span style="font-size:1.1rem;color:var(--muted);text-decoration:line-through;">' + store.formatNGN(p.oldPriceNGN) + '</span>' : '') + '</div>' +
    '<p class="muted">' + p.shortDesc + '</p>' +
    buyHtml +
    '<div class="faq-list" style="margin-top:12px;">' +
    '<div class="faq-item"><button class="faq-btn" type="button" aria-expanded="true" aria-controls="pa1"><span>Description</span>' + svg.icon("chevronDown", 18) + '</button><div class="faq-panel" id="pa1"><p>' + p.shortDesc + '</p></div></div>' +
    '<div class="faq-item"><button class="faq-btn" type="button" aria-expanded="false" aria-controls="pa2"><span>Usage and warnings</span>' + svg.icon("chevronDown", 18) + '</button><div class="faq-panel" id="pa2" hidden><p>' + p.usage + ' ' + p.warnings + ' ' + p.storage + '</p></div></div>' +
    '<div class="faq-item"><button class="faq-btn" type="button" aria-expanded="false" aria-controls="pa3"><span>Delivery and returns</span>' + svg.icon("chevronDown", 18) + '</button><div class="faq-panel" id="pa3" hidden><p>' + p.deliveryNote + '</p></div></div>' +
    '</div></div></div>';

  root.querySelectorAll(".faq-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    });
  });

  var dec = document.getElementById("pdp-dec");
  var inc = document.getElementById("pdp-inc");
  var qtyEl = document.getElementById("pdp-qty");
  var addBtn = document.getElementById("pdp-add");
  if (dec && inc && qtyEl) {
    dec.addEventListener("click", function () { qty = Math.max(1, qty - 1); qtyEl.textContent = String(qty); });
    inc.addEventListener("click", function () { qty += 1; qtyEl.textContent = String(qty); });
  }
  if (addBtn) addBtn.addEventListener("click", function () { store.addToCart(p.id, qty); });

  var sticky = document.getElementById("pdp-sticky");
  if (sticky) {
    sticky.innerHTML = '<div><div class="small muted">Price</div><strong>' + store.formatNGN(p.priceNGN) + '</strong></div>' +
      (p.rxRequired ? '<a class="btn btn--orange btn--sm" href="prescription.html">Upload Rx</a>' : '<button class="btn btn--primary btn--sm" type="button" id="pdp-sticky-add">Add to cart</button>');
    var sAdd = document.getElementById("pdp-sticky-add");
    if (sAdd) sAdd.addEventListener("click", function () { store.addToCart(p.id, qty); });
  }

  var sim = products.filter(function (x) { return x.id !== p.id && x.category === p.category; });
  while (sim.length < 5) {
    var extra = products.find(function (x) { return x.id !== p.id && !sim.includes(x); });
    if (!extra) break;
    sim.push(extra);
  }
  document.getElementById("pdp-similar").innerHTML = sim.slice(0, 5).map(store.renderCard).join("");
})();
