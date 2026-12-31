/* Homepage renderer: exact V3.6 sections 3-19 counts & interactions */
(function () {
  "use strict";

  var site = window.CHR_SITE;
  var svg = window.CHR_SVG;
  var store = window.CHR_STORE;
  var products = window.CHR_PRODUCTS || [];
  var cats = window.CHR_CATEGORIES || [];
  var needs = window.CHR_HEALTH_NEEDS || [];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 4. Service Chips (7) */
  var chipsEl = document.getElementById("service-chips");
  if (chipsEl) {
    chipsEl.innerHTML = site.serviceChips.map(function (c, i) {
      return (
        '<a class="svc-chip' + (i % 2 === 1 ? ' svc-chip--alt' : '') + '" href="' + c.href + '">' +
        '<span class="svc-chip__disc">' + svg.icon(c.icon, 22) + '</span>' +
        '<span class="svc-chip__label">' + c.label + '</span>' +
        '</a>'
      );
    }).join("");
  }

  /* 5. Promo Carousel (6 slides, distinct visual per slide) */
  var track = document.getElementById("promo-track");
  var dotsEl = document.getElementById("promo-dots");
  if (track && dotsEl) {
    var slideVisuals = [
      '<div style="display:grid;place-items:center;">' + svg.packshot(products[1] || products[0]) + '</div>',
      '<img src="assets/images/blog-bp-check-001.jpg" alt="Blood pressure monitor cuff on desk" style="width:100%;max-height:240px;object-fit:cover;border-radius:16px;box-shadow:var(--shadow-card);">',
      '<img src="assets/images/blog-vitamins-001.jpg" alt="Amber vitamin bottles on pale blue linen" style="width:100%;max-height:240px;object-fit:cover;border-radius:16px;box-shadow:var(--shadow-card);">',
      '<div style="display:grid;place-items:center;">' + svg.packshot(products[30] || products[0]) + '</div>',
      '<div style="display:grid;place-items:center;">' + svg.packshot(products[41] || products[0]) + '</div>',
      '<img src="assets/images/consult-clinician-001.jpg" alt="Friendly pharmacist portrait in consultation room" style="width:100%;max-height:240px;object-fit:cover;object-position:top;border-radius:16px;box-shadow:var(--shadow-card);">'
    ];
    track.innerHTML = site.promoSlides.map(function (s, idx) {
      return (
        '<div class="promo-slide" style="background:' + s.bg + ';">' +
        '<div><span class="eyebrow">' + s.tag + '</span><h3>' + s.title + '</h3><p>' + s.sub + '</p>' +
        '<a class="btn btn--primary btn--sm" style="margin-top:16px;" href="' + s.href + '">' + s.cta + '</a></div>' +
        '<div>' + slideVisuals[idx % slideVisuals.length] + '</div>' +
        '</div>'
      );
    }).join("");
    dotsEl.innerHTML = site.promoSlides.map(function (_, i) {
      return '<button class="promo-dot" type="button" aria-label="Slide ' + (i + 1) + '" aria-current="' + (i === 0) + '"></button>';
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
      window.setInterval(function () { if (!paused) go(idx + 1); }, 6000);
    }
  }

  /* 6. Trending Rail (12) */
  var trendEl = document.getElementById("trending-rail");
  if (trendEl) {
    trendEl.innerHTML = products.filter(function (p) { return p.featuredRails.includes("trending"); }).slice(0, 12).map(store.renderCard).join("");
  }

  /* 7. Category Discs (12) */
  var catEl = document.getElementById("category-grid");
  if (catEl) {
    catEl.innerHTML = cats.map(function (c) {
      return (
        '<a class="cat-disc" href="shop.html?category=' + encodeURIComponent(c.id) + '">' +
        '<span class="cat-disc__circle" style="background:' + c.tint + ';color:' + c.accent + ';">' + svg.categoryIcon(c) + '</span>' +
        '<span class="cat-disc__name">' + c.name + '</span></a>'
      );
    }).join("");
  }

  /* 8. Health-Need Chips (8) */
  var needEl = document.getElementById("health-need-chips");
  if (needEl) {
    needEl.innerHTML = needs.map(function (n) {
      return '<a class="need-chip" href="shop.html?need=' + encodeURIComponent(n.id) + '">' + n.label + '</a>';
    }).join("");
  }

  /* 9. Care Services Grid (6) */
  var svcEl = document.getElementById("care-services-grid");
  if (svcEl) {
    svcEl.innerHTML = site.careServices.map(function (s) {
      return (
        '<article class="svc-card' + (s.featured ? ' svc-card--featured' : '') + '">' +
        '<div>' + svg.icon(s.icon, 26) + '</div>' +
        '<h3>' + s.title + '</h3>' +
        '<p class="' + (s.featured ? '' : 'muted') + '">' + s.desc + '</p>' +
        '<a href="' + s.href + '" style="margin-top:auto;font-weight:700;text-decoration:none;">' + s.cta + '</a>' +
        '</article>'
      );
    }).join("");
  }

  /* 10. Hot Deals Grid (6) */
  var dealEl = document.getElementById("hot-deals-grid");
  if (dealEl) {
    dealEl.innerHTML = products.filter(function (p) { return p.featuredRails.includes("deal"); }).slice(0, 6).map(store.renderCard).join("");
  }

  /* 12. New Arrivals Rail (12) */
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

  /* 13. Why Us (4) */
  var whyEl = document.getElementById("why-grid");
  if (whyEl) {
    whyEl.innerHTML = site.whyUs.map(function (w) {
      return '<article class="why-card"><div style="color:var(--blue);margin-bottom:10px;">' + svg.icon(w.icon, 24) + '</div><h3>' + w.title + '</h3><p class="small muted" style="margin-top:6px;">' + w.desc + '</p></article>';
    }).join("");
  }

  /* 15. Reviews (6 DEMO) */
  var revEl = document.getElementById("reviews-grid");
  if (revEl) {
    revEl.innerHTML = site.reviewsDemo.map(function (r) {
      return (
        '<article class="rev-card"><div class="rev-head"><span class="rev-avatar">' + r.initials + '</span>' +
        '<div><strong style="font-size:0.9rem;">' + r.name + '</strong><div class="small muted">' + r.area + '</div></div></div>' +
        '<p class="small muted">' + r.text + '</p></article>'
      );
    }).join("");
  }

  /* 16. Blog (3) */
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

  /* 18. FAQ (5, first open) */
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

  /* 19. Newsletter */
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
      nStatus.textContent = "Thanks! Preview mode only, nothing was sent.";
      nForm.reset();
    });
  }

  /* GSAP subtle entrance & section choreography */
  if (!reduceMotion && typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    gsap.from(".hero-copy > *", { y: 20, opacity: 0, duration: 0.65, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" });
    gsap.from(".hero-media", { scale: 0.96, opacity: 0, duration: 0.75, delay: 0.15, ease: "power3.out", clearProps: "transform,opacity" });

    [
      { sel: "#category-grid .cat-disc", trig: "#category-grid", stag: 0.04 },
      { sel: "#care-services-grid .svc-card", trig: "#care-services-grid", stag: 0.07 },
      { sel: "#hot-deals-grid .p-card", trig: "#hot-deals-grid", stag: 0.06 },
      { sel: "#why-grid .why-card", trig: "#why-grid", stag: 0.07 },
      { sel: "#reviews-grid .rev-card", trig: "#reviews-grid", stag: 0.07 },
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
