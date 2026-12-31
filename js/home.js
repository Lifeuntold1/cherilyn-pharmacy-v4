/* Homepage renderer: real photography everywhere, zero representational SVGs, zero partner boxes, zero fake reviews */
(function () {
  "use strict";

  var site = window.CHR_SITE;
  var svg = window.CHR_SVG;
  var store = window.CHR_STORE;
  var products = window.CHR_PRODUCTS || [];
  var cats = window.CHR_CATEGORIES || [];
  var needs = window.CHR_HEALTH_NEEDS || [];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Service Chips (7) with real photo thumbs */
  var chipsEl = document.getElementById("service-chips");
  if (chipsEl) {
    chipsEl.innerHTML = site.serviceChips.map(function (c) {
      return (
        '<a class="svc-chip" href="' + c.href + '">' +
        '<img class="svc-chip__thumb" src="' + c.image + '" alt="' + c.label + '" width="56" height="56" loading="lazy">' +
        '<span class="svc-chip__label">' + c.label + '</span>' +
        '</a>'
      );
    }).join("");
  }

  /* Promo Carousel (6 full-bleed photo slides with dark scrim for contrast) */
  var track = document.getElementById("promo-track");
  var dotsEl = document.getElementById("promo-dots");
  if (track && dotsEl) {
    track.innerHTML = site.promoSlides.map(function (s) {
      return (
        '<div class="promo-slide promo-slide--img">' +
        '<img class="promo-slide__bg" src="' + s.image + '" alt="' + s.title + '" width="1600" height="700" loading="lazy">' +
        '<div class="promo-slide__scrim" aria-hidden="true"></div>' +
        '<div class="promo-slide__content">' +
        '<span class="eyebrow promo-eyebrow">' + s.tag + '</span>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.sub + '</p>' +
        '<a class="btn btn--orange btn--sm" style="margin-top:16px;" href="' + s.href + '">' + s.cta + '</a>' +
        '</div></div>'
      );
    }).join("");
    dotsEl.innerHTML = site.promoSlides.map(function (_, i) {
      return '<button class="promo-dot promo-dot--light" type="button" aria-label="Slide ' + (i + 1) + '" aria-current="' + (i === 0) + '"></button>';
    }).join("");

    var idx = 0;
    var paused = false;
    var dots = dotsEl.querySelectorAll(".promo-dot");
    function go(n) {
      idx = (n + site.promoSlides.length) % site.promoSlides.length;
      track.style.transform = "translateX(-" + idx * 100 + "%)";
      dots.forEach(function (d, i) { d.setAttribute("aria-current", String(i === idx)); });
    }
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    document.getElementById("promo-prev").addEventListener("click", function () { go(idx - 1); });
    document.getElementById("promo-next").addEventListener("click", function () { go(idx + 1); });
    var wrap = track.closest(".promo-wrap");
    wrap.addEventListener("mouseenter", function () { paused = true; });
    wrap.addEventListener("mouseleave", function () { paused = false; });
    wrap.addEventListener("focusin", function () { paused = true; });
    wrap.addEventListener("focusout", function () { paused = false; });
    if (!reduceMotion) {
      window.setInterval(function () { if (!paused) go(idx + 1); }, 5000);
    }
  }

  /* Trending Rail (12) */
  var trendEl = document.getElementById("trending-rail");
  if (trendEl) {
    trendEl.innerHTML = products.filter(function (p) { return p.featuredRails.includes("trending"); }).slice(0, 12).map(store.renderCard).join("");
  }

  /* Category Cards (12 real drug packshots, no discs/circles/icons) */
  var catEl = document.getElementById("category-grid");
  if (catEl) {
    catEl.innerHTML = cats.map(function (c) {
      return (
        '<a class="cat-card" href="shop.html?category=' + encodeURIComponent(c.id) + '">' +
        '<div class="cat-card__media"><img src="' + c.image + '" alt="' + c.alt + '" width="400" height="300" loading="lazy" decoding="async"></div>' +
        '<span class="cat-card__name">' + c.name + '</span>' +
        '</a>'
      );
    }).join("");
  }

  /* Health-Need Chips (8) */
  var needEl = document.getElementById("health-need-chips");
  if (needEl) {
    needEl.innerHTML = needs.map(function (n) {
      return '<a class="need-chip" href="shop.html?need=' + encodeURIComponent(n.id) + '">' + n.label + '</a>';
    }).join("");
  }

  /* Care Services (6 photo-top cards) */
  var svcEl = document.getElementById("care-services-grid");
  if (svcEl) {
    svcEl.innerHTML = site.careServices.map(function (s) {
      return (
        '<article class="svc-card svc-card--photo">' +
        '<div class="svc-card__media"><img src="' + s.image + '" alt="' + s.title + '" width="600" height="375" loading="lazy"></div>' +
        '<div class="svc-card__body">' +
        '<h3>' + s.title + '</h3>' +
        '<p class="small muted">' + s.desc + '</p>' +
        '<a class="svc-card__link" href="' + s.href + '">' + s.cta + '</a>' +
        '</div></article>'
      );
    }).join("");
  }

  /* Hot Deals Grid (6) */
  var dealEl = document.getElementById("hot-deals-grid");
  if (dealEl) {
    dealEl.innerHTML = products.filter(function (p) { return p.featuredRails.includes("deal"); }).slice(0, 6).map(store.renderCard).join("");
  }

  /* New Arrivals Rail (12) */
  var newEl = document.getElementById("new-arrivals-rail");
  if (newEl) {
    newEl.innerHTML = products.filter(function (p) { return p.featuredRails.includes("new"); }).slice(0, 12).map(store.renderCard).join("");
  }

  /* Rail arrow buttons */
  document.querySelectorAll("[data-rail-scroll]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-rail-scroll"));
      var dir = Number(btn.getAttribute("data-dir")) || 1;
      if (target) target.scrollBy({ left: dir * 320, behavior: "smooth" });
    });
  });

  /* Why Cherilyn (4 clean numeral cards, no icons) */
  var whyEl = document.getElementById("why-grid");
  if (whyEl) {
    whyEl.innerHTML = site.whyUs.map(function (w) {
      return '<article class="why-card"><span class="why-num tabular">' + w.num + '</span><h3>' + w.title + '</h3><p class="small muted" style="margin-top:6px;">' + w.desc + '</p></article>';
    }).join("");
  }

  /* Care you can talk to (verified facts, replaces fake reviews) */
  var trustEl = document.getElementById("trust-points");
  if (trustEl) {
    trustEl.innerHTML = site.trustPoints.map(function (t) {
      return '<div class="trust-row"><h3>' + t.title + '</h3><p class="small muted">' + t.desc + '</p></div>';
    }).join("");
  }

  /* Blog (3) */
  var blogEl = document.getElementById("blog-grid");
  if (blogEl) {
    blogEl.innerHTML = site.blog.map(function (b) {
      return (
        '<article class="blog-card"><img src="' + b.image + '" alt="' + b.title + '" loading="lazy" width="600" height="375">' +
        '<div class="blog-card__body"><span class="small" style="color:var(--blue-action);font-weight:700;">' + b.tag + '</span>' +
        '<h3>' + b.title + '</h3><p class="small muted">' + b.excerpt + '</p>' +
        '<a href="blog.html#' + b.id + '" style="margin-top:auto;font-weight:700;font-size:0.88rem;">Read article</a></div></article>'
      );
    }).join("");
  }

  /* FAQ (5, first open) */
  var faqEl = document.getElementById("home-faq");
  if (faqEl) {
    faqEl.innerHTML = site.faqs.map(function (f, i) {
      return (
        '<div class="faq-item">' +
        '<button class="faq-btn" type="button" aria-expanded="' + (i === 0) + '" aria-controls="hfaq-' + i + '"><span>' + f.q + '</span>' + svg.icon("chevronDown", 18) + '</button>' +
        '<div class="faq-panel" id="hfaq-' + i + '"' + (i === 0 ? '' : ' hidden') + '><p>' + f.a + '</p></div></div>'
      );
    }).join("");
    faqEl.querySelectorAll(".faq-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        faqEl.querySelectorAll(".faq-btn").forEach(function (o) {
          o.setAttribute("aria-expanded", "false");
          document.getElementById(o.getAttribute("aria-controls")).hidden = true;
        });
        if (!open) {
          btn.setAttribute("aria-expanded", "true");
          document.getElementById(btn.getAttribute("aria-controls")).hidden = false;
        }
      });
    });
  }

  /* Newsletter */
  var nForm = document.getElementById("newsletter-form");
  var nStatus = document.getElementById("newsletter-status");
  if (nForm && nStatus) {
    nForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = document.getElementById("newsletter-email").value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        nStatus.style.color = "var(--red)";
        nStatus.textContent = "Enter a valid email address.";
        return;
      }
      nStatus.style.color = "var(--green-dark)";
      nStatus.textContent = "Thanks for subscribing.";
      nForm.reset();
    });
  }

  /* GSAP subtle reveals */
  if (!reduceMotion && typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    gsap.from(".hero-copy > *", { y: 20, opacity: 0, duration: 0.65, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" });
    gsap.from(".hero-media", { scale: 0.97, opacity: 0, duration: 0.75, delay: 0.12, ease: "power3.out", clearProps: "transform,opacity" });

    [
      { sel: "#category-grid .cat-card", trig: "#category-grid", stag: 0.04 },
      { sel: "#care-services-grid .svc-card", trig: "#care-services-grid", stag: 0.07 },
      { sel: "#hot-deals-grid .p-card", trig: "#hot-deals-grid", stag: 0.06 },
      { sel: "#why-grid .why-card", trig: "#why-grid", stag: 0.07 },
      { sel: "#blog-grid .blog-card", trig: "#blog-grid", stag: 0.08 }
    ].forEach(function (g) {
      var els = gsap.utils.toArray(g.sel);
      if (!els.length) return;
      gsap.from(els, {
        y: 22, opacity: 0, duration: 0.6, stagger: g.stag, ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: g.trig, start: "top 86%", once: true }
      });
    });
  }
})();
