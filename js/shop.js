/* Shop listing controller: filters, sort 5, search, pagination (24/page), shareable URL query params */
(function () {
  "use strict";

  var products = window.CHR_PRODUCTS || [];
  var cats = window.CHR_CATEGORIES || [];
  var store = window.CHR_STORE;
  var svg = window.CHR_SVG;
  var PER_PAGE = 24;

  var state = {
    category: "", need: "", q: "", sort: "relevance", rx: "all",
    deals: false, instock: false, maxPrice: 45000, brand: "", page: 1
  };

  /* Hydrate from URL query params */
  var params = new URLSearchParams(window.location.search);
  state.category = params.get("category") || "";
  state.need = params.get("need") || "";
  state.q = params.get("q") || "";
  state.sort = params.get("sort") || "relevance";
  state.deals = params.get("deals") === "1";
  state.page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);

  var grid = document.getElementById("shop-grid");
  var countEl = document.getElementById("shop-count");
  var pagEl = document.getElementById("shop-pagination");
  var searchEl = document.getElementById("shop-search");
  var sortEl = document.getElementById("shop-sort");
  var priceRange = document.getElementById("filter-price-range");
  var priceLabel = document.getElementById("filter-price-label");
  var dealsBox = document.getElementById("filter-deals");
  var instockBox = document.getElementById("filter-instock");
  var catsWrap = document.getElementById("filter-cats");
  var brandsWrap = document.getElementById("filter-brands");
  var brandQ = document.getElementById("filter-brand-q");

  var allBrands = Array.from(new Set(products.map(function (p) { return p.brand; }))).sort();

  function renderFilterOptions() {
    if (catsWrap) {
      catsWrap.innerHTML = '<label><input type="radio" name="catRadio" value=""' + (!state.category ? ' checked' : '') + '> All categories</label>' +
        cats.map(function (c) {
          return '<label><input type="radio" name="catRadio" value="' + c.id + '"' + (state.category === c.id ? ' checked' : '') + '> ' + c.name + '</label>';
        }).join("");
      catsWrap.querySelectorAll('input[name="catRadio"]').forEach(function (r) {
        r.addEventListener("change", function () { state.category = r.value; state.page = 1; apply(); });
      });
    }
    renderBrands("");
  }

  function renderBrands(filterText) {
    if (!brandsWrap) return;
    var q = (filterText || "").toLowerCase();
    var list = allBrands.filter(function (b) { return b.toLowerCase().includes(q); });
    brandsWrap.innerHTML = '<label><input type="radio" name="brandRadio" value=""' + (!state.brand ? ' checked' : '') + '> All brands</label>' +
      list.map(function (b) {
        return '<label><input type="radio" name="brandRadio" value="' + b + '"' + (state.brand === b ? ' checked' : '') + '> ' + b + '</label>';
      }).join("");
    brandsWrap.querySelectorAll('input[name="brandRadio"]').forEach(function (r) {
      r.addEventListener("change", function () { state.brand = r.value; state.page = 1; apply(); });
    });
  }

  function syncUrl() {
    var np = new URLSearchParams();
    if (state.category) np.set("category", state.category);
    if (state.need) np.set("need", state.need);
    if (state.q) np.set("q", state.q);
    if (state.sort !== "relevance") np.set("sort", state.sort);
    if (state.deals) np.set("deals", "1");
    if (state.page > 1) np.set("page", String(state.page));
    var qs = np.toString();
    window.history.replaceState(null, "", qs ? "shop.html?" + qs : "shop.html");
  }

  function apply() {
    var list = products.filter(function (p) {
      if (state.category && p.category !== state.category) return false;
      if (state.need && !p.healthNeeds.includes(state.need)) return false;
      if (state.rx === "rx" && !p.rxRequired) return false;
      if (state.rx === "otc" && p.rxRequired) return false;
      if (state.deals && p.discountPct <= 0) return false;
      if (state.instock && p.stockStatus === "out") return false;
      if (state.brand && p.brand !== state.brand) return false;
      if (p.priceNGN > state.maxPrice) return false;
      if (state.q) {
        var ql = state.q.toLowerCase();
        if (!(p.name.toLowerCase().includes(ql) || p.brand.toLowerCase().includes(ql) || p.subcategory.toLowerCase().includes(ql))) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") list.sort(function (a, b) { return a.priceNGN - b.priceNGN; });
    else if (state.sort === "price-desc") list.sort(function (a, b) { return b.priceNGN - a.priceNGN; });
    else if (state.sort === "popular") list.sort(function (a, b) { return (b.featuredRails.includes("trending") ? 1 : 0) - (a.featuredRails.includes("trending") ? 1 : 0); });
    else if (state.sort === "newest") list.sort(function (a, b) { return b.createdAt.localeCompare(a.createdAt); });

    var totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (state.page > totalPages) state.page = totalPages;
    var slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    countEl.textContent = "Showing " + list.length + " product" + (list.length === 1 ? "" : "s") + " (Page " + state.page + " of " + totalPages + ")";
    if (!slice.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px 16px;">' +
        '<img src="assets/images/empty/empty-search.jpg" alt="No matching products" width="220" height="160" style="margin:0 auto 12px;border-radius:14px;object-fit:cover;">' +
        '<strong>No matching products</strong><p class="muted" style="margin-top:8px;">Try clearing your search or widening your price range.</p></div>';
    } else {
      grid.innerHTML = slice.map(store.renderCard).join("");
    }

    var btns = '<button class="page-btn" type="button" data-page="' + (state.page - 1) + '"' + (state.page === 1 ? ' disabled' : '') + '>Prev</button>';
    for (var i = 1; i <= totalPages; i++) {
      btns += '<button class="page-btn" type="button" data-page="' + i + '" aria-current="' + (i === state.page ? 'page' : 'false') + '">' + i + '</button>';
    }
    btns += '<button class="page-btn" type="button" data-page="' + (state.page + 1) + '"' + (state.page === totalPages ? ' disabled' : '') + '>Next</button>';
    pagEl.innerHTML = btns;
    pagEl.querySelectorAll("[data-page]").forEach(function (b) {
      b.addEventListener("click", function () {
        var pg = Number(b.getAttribute("data-page"));
        if (pg >= 1 && pg <= totalPages) { state.page = pg; apply(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      });
    });

    syncUrl();
  }

  /* Bind controls */
  if (searchEl) { searchEl.value = state.q; searchEl.addEventListener("input", function () { state.q = searchEl.value.trim(); state.page = 1; apply(); }); }
  if (sortEl) { sortEl.value = state.sort; sortEl.addEventListener("change", function () { state.sort = sortEl.value; state.page = 1; apply(); }); }
  if (dealsBox) { dealsBox.checked = state.deals; dealsBox.addEventListener("change", function () { state.deals = dealsBox.checked; state.page = 1; apply(); }); }
  if (instockBox) { instockBox.addEventListener("change", function () { state.instock = instockBox.checked; state.page = 1; apply(); }); }
  if (priceRange) {
    priceRange.addEventListener("input", function () {
      state.maxPrice = Number(priceRange.value);
      priceLabel.textContent = "Up to " + store.formatNGN(state.maxPrice);
      state.page = 1; apply();
    });
  }
  if (brandQ) brandQ.addEventListener("input", function () { renderBrands(brandQ.value); });

  document.querySelectorAll('input[name="rxFilter"]').forEach(function (r) {
    r.addEventListener("change", function () { state.rx = r.value; state.page = 1; apply(); });
  });

  document.getElementById("shop-reset").addEventListener("click", function () {
    state = { category: "", need: "", q: "", sort: "relevance", rx: "all", deals: false, instock: false, maxPrice: 45000, brand: "", page: 1 };
    searchEl.value = ""; sortEl.value = "relevance"; dealsBox.checked = false; instockBox.checked = false;
    priceRange.value = "45000"; priceLabel.textContent = "Up to " + store.formatNGN(45000);
    document.querySelector('input[name="rxFilter"][value="all"]').checked = true;
    renderFilterOptions(); apply();
  });

  /* Mobile bottom-sheet filters */
  var mOpen = document.getElementById("mob-filter-open");
  var mClose = document.getElementById("mob-filter-close");
  var mSheet = document.getElementById("filter-sheet");
  var mBack = document.getElementById("sheet-backdrop");
  var mBody = document.getElementById("mob-filter-body");
  function setSheet(open) {
    mSheet.hidden = !open; mBack.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      mBody.innerHTML = cats.map(function (c) {
        return '<label style="display:flex;gap:8px;font-weight:600;"><input type="radio" name="mcat" value="' + c.id + '"' + (state.category === c.id ? ' checked' : '') + '> ' + c.name + '</label>';
      }).join("");
    }
  }
  if (mOpen) mOpen.addEventListener("click", function () { setSheet(true); });
  if (mClose) mClose.addEventListener("click", function () { setSheet(false); });
  if (mBack) mBack.addEventListener("click", function () { setSheet(false); });
  document.getElementById("mob-filter-clear").addEventListener("click", function () {
    state.category = ""; apply(); setSheet(false);
  });
  document.getElementById("mob-filter-apply").addEventListener("click", function () {
    var sel = mBody.querySelector('input[name="mcat"]:checked');
    state.category = sel ? sel.value : ""; state.page = 1;
    renderFilterOptions(); apply(); setSheet(false);
  });

  renderFilterOptions();
  apply();
})();
