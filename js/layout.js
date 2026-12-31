/* Shared Chrome Injector: Announcement, Header, Nav (10 + 3 dropdowns),
 * Mobile Menu, Cart Drawer, Floating Rx/Chat, Cookie Bar, Toast & Footer.
 */
(function () {
  "use strict";

  var site = window.CHR_SITE;
  var svg = window.CHR_SVG;
  var store = window.CHR_STORE;
  var cats = window.CHR_CATEGORIES || [];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function renderAnnouncement() {
    if (window.sessionStorage.getItem("chr_ann_dismissed") === "1") return "";
    var first = site.announcements[0];
    return (
      '<div class="announce-bar" id="announce-bar" role="region" aria-label="Announcements">' +
      '<div class="container announce-bar__inner">' +
      '<span id="announce-text">' + first.text + '</span>' +
      '<a id="announce-link" href="' + first.href + '">' + first.cta + '</a>' +
      '</div>' +
      '<button class="announce-close" id="announce-close" type="button" aria-label="Dismiss announcement">' + svg.icon("close", 16) + '</button>' +
      '</div>'
    );
  }

  function renderHeader() {
    var catLinks = cats.map(function (c) {
      return '<a href="shop.html?category=' + encodeURIComponent(c.id) + '">' + c.name + '</a>';
    }).join("");

    return (
      '<header class="site-header" id="site-header">' +
      '<div class="container">' +
      '<div class="header-top">' +
      '<button class="hamburger" type="button" id="menu-open" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">' + svg.icon("menu", 22) + '</button>' +
      '<a class="brand" href="index.html" aria-label="Cherilyn Pharmacy home">' +
      '<img src="assets/brand/cherilyn-logo-150.jpg" alt="Cherilyn Pharmacy" width="42" height="42">' +
      '<span><span class="brand__name">Cherilyn Pharmacy</span><span class="brand__tag">The Pinnacle of Healthcare</span></span>' +
      '</a>' +

      '<form class="header-search" action="shop.html" method="get" role="search">' +
      '<label class="sr-only" for="desktop-search">Search medicines and essentials</label>' +
      '<input id="desktop-search" name="q" type="search" autocomplete="off" placeholder="' + site.searchPlaceholders[0] + '">' +
      '<button type="submit" aria-label="Search">' + svg.icon("search", 18) + '</button>' +
      '<div class="search-suggest" id="search-suggest" hidden></div>' +
      '</form>' +

      '<div class="header-utils">' +
      '<a class="util-btn" href="stores.html" title="Woji, Port Harcourt">' + svg.icon("pin", 18) + '<span class="util-label">Woji</span></a>' +
      '<a class="util-btn" href="account.html">' + svg.icon("user", 18) + '<span class="util-label">Account</span></a>' +
      '<button class="util-btn" type="button" id="cart-open" aria-label="Open shopping cart">' + svg.icon("cart", 20) + '<span class="util-label">Cart</span><span class="cart-badge" id="cart-badge">0</span></button>' +
      '</div>' +
      '</div>' +

      '<form class="mobile-search" action="shop.html" method="get" role="search">' +
      '<label class="sr-only" for="mobile-search-input">Search medicines</label>' +
      '<input id="mobile-search-input" name="q" type="search" placeholder="' + site.searchPlaceholders[0] + '">' +
      '</form>' +
      '</div>' +

      '<nav class="nav-bar" aria-label="Primary">' +
      '<div class="container">' +
      '<ul class="nav-list">' +
      '<li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>' +
      '<li class="nav-item"><button class="nav-link" type="button" aria-haspopup="true">Pharmacy ' + svg.icon("chevronDown", 14) + '</button><div class="nav-dropdown">' +
      '<a href="shop.html">All Products</a><a href="shop.html?category=medicines">Medicines</a><a href="shop.html?category=pain-relief">Pain Relief</a>' +
      '<a href="shop.html?category=cold-flu-allergy">Cold, Flu &amp; Allergy</a><a href="shop.html?category=digestive">Digestive Health</a><a href="prescription.html">Upload Prescription</a></div></li>' +
      '<li class="nav-item"><button class="nav-link" type="button" aria-haspopup="true">Clinic &amp; Care ' + svg.icon("chevronDown", 14) + '</button><div class="nav-dropdown">' +
      '<a href="consultation.html">Talk to a Pharmacist</a><a href="services.html#bp">Blood Pressure Check</a><a href="services.html#refill">Refill Medicines</a><a href="services.html#vaccination">Vaccination</a></div></li>' +
      '<li class="nav-item"><button class="nav-link" type="button" aria-haspopup="true">Lab &amp; Info ' + svg.icon("chevronDown", 14) + '</button><div class="nav-dropdown">' +
      '<a href="services.html#lab">Lab Tests (To confirm)</a><a href="services.html#safety">Report Side Effect</a></div></li>' +
      '<li class="nav-item"><a class="nav-link" href="shop.html?category=vitamins">Vitamins</a></li>' +
      '<li class="nav-item"><a class="nav-link" href="shop.html?category=baby-mother">Baby &amp; Mother</a></li>' +
      '<li class="nav-item"><a class="nav-link" href="shop.html?deals=1">Hot Deals</a></li>' +
      '<li class="nav-item"><a class="nav-link" href="blog.html">Health Tips</a></li>' +
      '<li class="nav-item"><a class="nav-link" href="stores.html">Stores</a></li>' +
      '<li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>' +
      '</ul>' +
      '</div>' +
      '</nav>' +
      '</header>' +

      '<div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile menu" hidden>' +
      '<div class="mobile-menu__head">' +
      '<span class="brand__name">Cherilyn Pharmacy</span>' +
      '<button class="btn btn--outline btn--sm" type="button" id="menu-close">Close</button>' +
      '</div>' +
      '<div class="mobile-menu__body">' +
      '<a class="mobile-menu__link" href="index.html">Home</a>' +
      '<button class="mobile-menu__link" type="button" id="mob-cat-toggle" aria-expanded="false">All Categories ' + svg.icon("chevronDown", 16) + '</button>' +
      '<div class="mobile-cat-tree" id="mob-cat-tree" hidden>' + catLinks + '</div>' +
      '<a class="mobile-menu__link" href="shop.html">Shop All (48 Demo)</a>' +
      '<a class="mobile-menu__link" href="prescription.html">Upload Prescription</a>' +
      '<a class="mobile-menu__link" href="consultation.html">Talk to a Pharmacist</a>' +
      '<a class="mobile-menu__link" href="services.html">Services</a>' +
      '<a class="mobile-menu__link" href="stores.html">Store Location</a>' +
      '<a class="mobile-menu__link" href="blog.html">Health Tips</a>' +
      '<a class="mobile-menu__link" href="faq.html">FAQ</a>' +
      '<a class="mobile-menu__link" href="contact.html">Contact</a>' +
      '</div>' +
      '<div class="mobile-menu__foot">' +
      '<a class="btn btn--outline btn--sm" href="account.html">Log in</a>' +
      '<a class="btn btn--primary btn--sm" href="account.html?tab=signup">Sign up</a>' +
      '</div>' +
      '</div>'
    );
  }

  function renderFooter() {
    return (
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div>' +
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">' +
      '<img src="assets/brand/cherilyn-logo-150.jpg" alt="Cherilyn Pharmacy" width="38" height="38" style="border-radius:50%;">' +
      '<strong style="color:#fff;font-size:1.05rem;">Cherilyn Pharmacy</strong>' +
      '</div>' +
      '<p class="small" style="color:#d6e8f8;">' + site.footerBlurb + '</p>' +
      '<p class="small" style="margin-top:10px;color:#ffd9be;">' + site.demoNote + '</p>' +
      '</div>' +
      '<div><h3>Shop</h3><ul class="footer-list">' +
      '<li><a href="shop.html">All Products</a></li>' +
      '<li><a href="shop.html?category=medicines">Medicines</a></li>' +
      '<li><a href="shop.html?category=vitamins">Vitamins</a></li>' +
      '<li><a href="shop.html?deals=1">Hot Deals</a></li>' +
      '<li><a href="shop.html?category=devices">Devices</a></li>' +
      '</ul></div>' +
      '<div><h3>Services</h3><ul class="footer-list">' +
      '<li><a href="prescription.html">Upload Prescription</a></li>' +
      '<li><a href="consultation.html">Consultation</a></li>' +
      '<li><a href="services.html#bp">Blood Pressure Check</a></li>' +
      '<li><a href="services.html#refill">Medicine Refills</a></li>' +
      '<li><a href="services.html#safety">Report Side Effect</a></li>' +
      '</ul></div>' +
      '<div><h3>Company</h3><ul class="footer-list">' +
      '<li><a href="about.html">About Cherilyn</a></li>' +
      '<li><a href="stores.html">Store Location</a></li>' +
      '<li><a href="blog.html">Health Tips</a></li>' +
      '<li><a href="faq.html">FAQ</a></li>' +
      '</ul></div>' +
      '<div><h3>Contact</h3><ul class="footer-list">' +
      '<li class="small">31 Circular Road, off Alcon Road, Woji, Port Harcourt</li>' +
      '<li><a href="mailto:' + site.email + '">' + site.email + '</a></li>' +
      '<li><a href="' + site.instagramUrl + '" target="_blank" rel="noopener noreferrer">Instagram: ' + site.instagramHandle + '</a></li>' +
      '<li class="small" style="color:#b8d1ea;">Phone / WhatsApp: To confirm</li>' +
      '<li class="small" style="color:#b8d1ea;">Hours: To confirm</li>' +
      '</ul></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
      '<span>Cherilyn Pharmacy. Private preview, noindex. Not for live orders.</span>' +
      '<span>Emergency? Visit the nearest hospital immediately.</span>' +
      '</div>' +
      '</div>' +
      '</footer>' +

      /* Cart Drawer */
      '<div class="drawer-backdrop" id="drawer-backdrop" hidden></div>' +
      '<aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart" hidden>' +
      '<div class="cart-drawer__head"><strong>Your Cart</strong><button class="btn btn--outline btn--sm" type="button" id="cart-close">Close</button></div>' +
      '<div class="cart-drawer__body" id="cart-drawer-body"></div>' +
      '<div class="cart-drawer__foot" id="cart-drawer-foot"></div>' +
      '</aside>' +

      /* Floating Rx + Chat + Collapse */
      '<div class="floating-stack" id="floating-stack">' +
      '<a class="float-pill float-pill--orange" href="prescription.html">' + svg.icon("rx", 16) + '<span>Upload Rx</span></a>' +
      '<a class="float-pill" href="consultation.html">' + svg.icon("chat", 16) + '<span>Ask Pharmacist</span></a>' +
      '<button class="float-pill float-pill--toggle" type="button" id="float-toggle" aria-label="Toggle quick actions">' + svg.icon("chevronDown", 16) + '</button>' +
      '</div>' +

      /* Cookie Banner */
      '<div class="cookie-bar" id="cookie-bar" hidden role="region" aria-label="Cookie preferences">' +
      '<p class="small">This preview uses local browser storage only for your demo cart and preferences.</p>' +
      '<div class="cookie-bar__btns">' +
      '<button class="btn btn--outline btn--sm" type="button" data-cookie="reject">Reject</button>' +
      '<button class="btn btn--primary btn--sm" type="button" data-cookie="accept">Accept</button>' +
      '</div></div>' +

      '<div class="toast" id="chr-toast" role="status" aria-live="polite" hidden></div>'
    );
  }

  function updateCartUI() {
    var totals = store.getTotals();
    var badge = document.getElementById("cart-badge");
    if (badge) badge.textContent = String(totals.count);

    var body = document.getElementById("cart-drawer-body");
    var foot = document.getElementById("cart-drawer-foot");
    if (!body || !foot) return;

    var cart = store.getCart();
    if (!cart.length) {
      body.innerHTML = '<div style="text-align:center;margin:auto;">' + svg.emptyIllustration("Your cart is empty") +
        '<p class="small muted" style="margin-top:8px;">Add everyday essentials or upload a prescription.</p>' +
        '<a class="btn btn--primary btn--sm" style="margin-top:12px;" href="shop.html">Browse shop</a></div>';
      foot.innerHTML = "";
      return;
    }

    body.innerHTML = cart.map(function (item) {
      var p = store.getProduct(item.id);
      if (!p) return "";
      return (
        '<div class="cart-item">' +
        '<div class="cart-item__img">' + svg.packshot(p) + '</div>' +
        '<div><a href="product.html?slug=' + encodeURIComponent(p.slug) + '" style="font-weight:700;font-size:0.88rem;color:var(--navy);text-decoration:none;">' + p.name + '</a>' +
        '<div class="small muted">' + store.formatNGN(p.priceNGN) + '</div>' +
        '<div class="qty-step" style="margin-top:6px;">' +
        '<button type="button" data-qty-dec="' + p.id + '" aria-label="Decrease quantity">-</button>' +
        '<span>' + item.qty + '</span>' +
        '<button type="button" data-qty-inc="' + p.id + '" aria-label="Increase quantity">+</button>' +
        '</div></div>' +
        '<button class="btn btn--outline btn--sm" type="button" data-remove-cart="' + p.id + '" aria-label="Remove item">Remove</button>' +
        '</div>'
      );
    }).join("");

    foot.innerHTML =
      '<div style="display:flex;justify-content:space-between;font-weight:800;"><span>Subtotal (demo)</span><span>' + store.formatNGN(totals.subtotal) + '</span></div>' +
      '<p class="small muted">Delivery calculated after confirmation.</p>' +
      '<a class="btn btn--primary btn--block" href="cart.html">View full cart</a>' +
      '<a class="btn btn--orange btn--block" href="checkout.html">Preview checkout</a>';
  }

  function mountChrome() {
    var topSlot = document.getElementById("chr-header-slot");
    var footSlot = document.getElementById("chr-footer-slot");
    if (topSlot) topSlot.innerHTML = renderAnnouncement() + renderHeader();
    if (footSlot) footSlot.innerHTML = renderFooter();

    /* Sticky header shadow */
    var hdr = document.getElementById("site-header");
    if (hdr) {
      window.addEventListener("scroll", function () {
        hdr.classList.toggle("is-scrolled", window.scrollY > 12);
      }, { passive: true });
    }

    /* Announcement rotate + pause + dismiss */
    var annBar = document.getElementById("announce-bar");
    var annText = document.getElementById("announce-text");
    var annLink = document.getElementById("announce-link");
    var annIdx = 0;
    var annPaused = false;
    if (annBar && annText && annLink) {
      annBar.addEventListener("mouseenter", function () { annPaused = true; });
      annBar.addEventListener("mouseleave", function () { annPaused = false; });
      annBar.addEventListener("focusin", function () { annPaused = true; });
      annBar.addEventListener("focusout", function () { annPaused = false; });
      document.getElementById("announce-close").addEventListener("click", function () {
        annBar.hidden = true;
        window.sessionStorage.setItem("chr_ann_dismissed", "1");
      });
      if (!reduceMotion) {
        window.setInterval(function () {
          if (annPaused || annBar.hidden) return;
          annIdx = (annIdx + 1) % site.announcements.length;
          var item = site.announcements[annIdx];
          annText.textContent = item.text;
          annLink.textContent = item.cta;
          annLink.href = item.href;
        }, 5000);
      }
    }

    /* Cycling search placeholder + live suggestions */
    var dSearch = document.getElementById("desktop-search");
    var mSearch = document.getElementById("mobile-search-input");
    var suggest = document.getElementById("search-suggest");
    if (!reduceMotion && dSearch) {
      var phIdx = 0;
      window.setInterval(function () {
        if (document.activeElement === dSearch) return;
        phIdx = (phIdx + 1) % site.searchPlaceholders.length;
        dSearch.placeholder = site.searchPlaceholders[phIdx];
        if (mSearch) mSearch.placeholder = site.searchPlaceholders[phIdx];
      }, 2500);
    }
    if (dSearch && suggest) {
      dSearch.addEventListener("input", function () {
        var q = dSearch.value.trim().toLowerCase();
        if (q.length < 2) { suggest.hidden = true; return; }
        var hits = (window.CHR_PRODUCTS || []).filter(function (p) {
          return p.name.toLowerCase().includes(q) || p.category.includes(q) || p.brand.toLowerCase().includes(q);
        }).slice(0, 6);
        if (!hits.length) {
          suggest.innerHTML = '<div style="padding:12px 14px;font-size:0.88rem;color:var(--muted);">No demo matches found.</div>';
        } else {
          suggest.innerHTML = hits.map(function (p) {
            return '<a href="product.html?slug=' + encodeURIComponent(p.slug) + '"><span>' + p.name + '</span><strong>' + store.formatNGN(p.priceNGN) + '</strong></a>';
          }).join("");
        }
        suggest.hidden = false;
      });
      document.addEventListener("click", function (e) {
        if (!e.target.closest(".header-search")) suggest.hidden = true;
      });
    }

    /* Mobile Menu */
    var menuOpen = document.getElementById("menu-open");
    var menuClose = document.getElementById("menu-close");
    var menu = document.getElementById("mobile-menu");
    if (menuOpen && menuClose && menu) {
      menuOpen.addEventListener("click", function () {
        menu.hidden = false;
        menuOpen.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      });
      menuClose.addEventListener("click", function () {
        menu.hidden = true;
        menuOpen.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
      var catToggle = document.getElementById("mob-cat-toggle");
      var catTree = document.getElementById("mob-cat-tree");
      if (catToggle && catTree) {
        catToggle.addEventListener("click", function () {
          var open = catTree.hidden;
          catTree.hidden = !open;
          catToggle.setAttribute("aria-expanded", String(open));
        });
      }
    }

    /* Cart Drawer */
    var cartOpen = document.getElementById("cart-open");
    var cartClose = document.getElementById("cart-close");
    var drawer = document.getElementById("cart-drawer");
    var backdrop = document.getElementById("drawer-backdrop");
    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.hidden = !open;
      backdrop.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (cartOpen) cartOpen.addEventListener("click", function () { setDrawer(true); });
    if (cartClose) cartClose.addEventListener("click", function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setDrawer(false); });

    /* Floating collapse */
    var fStack = document.getElementById("floating-stack");
    var fToggle = document.getElementById("float-toggle");
    if (fStack && fToggle) {
      fToggle.addEventListener("click", function () {
        fStack.classList.toggle("is-collapsed");
      });
    }

    /* Cookie Bar */
    var cookieBar = document.getElementById("cookie-bar");
    if (cookieBar && !window.localStorage.getItem("chr_cookie_choice")) {
      cookieBar.hidden = false;
      cookieBar.querySelectorAll("[data-cookie]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          window.localStorage.setItem("chr_cookie_choice", btn.getAttribute("data-cookie"));
          cookieBar.hidden = true;
        });
      });
    }

    /* Global Delegated Actions (Add to cart, Wish, Qty, Remove) */
    document.addEventListener("click", function (e) {
      var add = e.target.closest("[data-add-cart]");
      if (add) { store.addToCart(add.getAttribute("data-add-cart"), 1); return; }

      var wish = e.target.closest("[data-wish]");
      if (wish) {
        var added = store.toggleWish(wish.getAttribute("data-wish"));
        wish.setAttribute("aria-pressed", String(added));
        return;
      }

      var inc = e.target.closest("[data-qty-inc]");
      if (inc) { store.updateQty(inc.getAttribute("data-qty-inc"), 1); return; }

      var dec = e.target.closest("[data-qty-dec]");
      if (dec) { store.updateQty(dec.getAttribute("data-qty-dec"), -1); return; }

      var rem = e.target.closest("[data-remove-cart]");
      if (rem) { store.removeItem(rem.getAttribute("data-remove-cart")); return; }
    });

    document.addEventListener("chr:store-update", updateCartUI);
    updateCartUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountChrome);
  } else {
    mountChrome();
  }
})();
