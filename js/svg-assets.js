/* Original studio-style SVG packshots (48 products), 12 category discs, 4 empty states, and line icons.
 * Zero real brand logos, zero blank images, zero broken external URLs.
 */
window.CHR_SVG = (function () {
  "use strict";

  var ICONS = {
    rx: '<path d="M6 4h7a4 4 0 0 1 0 8H6z"/><path d="M6 12v8M12 12l6 8M18 12l-6 8"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/>',
    pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    shield: '<path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/>',
    refresh: '<path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.8-3.4L23 10M1 14l4.7 4.4A9 9 0 0 0 20.5 15"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/>',
    truck: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    chevronLeft: '<path d="M15 18l-6-6 6-6"/>',
    chevronRight: '<path d="M9 18l6-6-6-6"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>'
  };

  function icon(name, size) {
    var s = size || 20;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.check) + '</svg>';
  }

  function packshot(product) {
    var accent = product.rxRequired ? "#0B2A4A" : (product.discountPct > 0 ? "#EA580C" : "#1280C7");
    var light = product.rxRequired ? "#DCE8F5" : (product.discountPct > 0 ? "#FFE8DA" : "#E5F2FC");
    var form = product.form || "box";
    var abbr = (product.brand || "CH").slice(0, 2).toUpperCase();
    var shape = "";

    if (form === "bottle" || form === "syrup" || form === "lotion") {
      shape =
        '<ellipse cx="100" cy="146" rx="34" ry="7" fill="#0B2A4A" opacity="0.1"/>' +
        '<rect x="78" y="34" width="44" height="18" rx="5" fill="' + accent + '"/>' +
        '<rect x="68" y="52" width="64" height="92" rx="14" fill="#FFFFFF" stroke="#B2CDE3" stroke-width="2.5"/>' +
        '<rect x="68" y="74" width="64" height="44" fill="' + light + '"/>' +
        '<rect x="86" y="84" width="28" height="20" rx="5" fill="' + accent + '"/>' +
        '<path d="M97 89h6v10h-6zM95 92h10v4H95z" fill="#FFFFFF"/>';
    } else if (form === "cream" || form === "tube") {
      shape =
        '<ellipse cx="100" cy="146" rx="32" ry="6" fill="#0B2A4A" opacity="0.1"/>' +
        '<path d="M72 44 L128 44 L118 128 L82 128 Z" fill="#FFFFFF" stroke="#B2CDE3" stroke-width="2.5"/>' +
        '<rect x="74" y="44" width="52" height="14" fill="' + accent + '"/>' +
        '<rect x="89" y="128" width="22" height="15" rx="3" fill="' + accent + '"/>' +
        '<rect x="83" y="76" width="34" height="26" rx="6" fill="' + light + '"/>';
    } else if (form === "device") {
      shape =
        '<ellipse cx="100" cy="146" rx="46" ry="7" fill="#0B2A4A" opacity="0.1"/>' +
        '<rect x="52" y="46" width="96" height="96" rx="16" fill="#FFFFFF" stroke="#B2CDE3" stroke-width="2.5"/>' +
        '<rect x="64" y="60" width="72" height="44" rx="8" fill="#0B2A4A"/>' +
        '<path d="M72 86h14l6-12 7 20 6-8h15" fill="none" stroke="#159A6C" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="100" cy="122" r="10" fill="' + accent + '"/>';
    } else if (form === "inhaler" || form === "spray" || form === "drops") {
      shape =
        '<ellipse cx="100" cy="146" rx="28" ry="6" fill="#0B2A4A" opacity="0.1"/>' +
        '<rect x="84" y="34" width="32" height="32" rx="6" fill="#DCE8F5" stroke="#B2CDE3" stroke-width="2"/>' +
        '<rect x="74" y="62" width="52" height="80" rx="12" fill="#FFFFFF" stroke="#B2CDE3" stroke-width="2.5"/>' +
        '<rect x="74" y="88" width="52" height="28" fill="' + accent + '"/>' +
        '<text x="100" y="106" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">' + abbr + '</text>';
    } else {
      shape =
        '<ellipse cx="100" cy="146" rx="48" ry="7" fill="#0B2A4A" opacity="0.1"/>' +
        '<rect x="52" y="48" width="96" height="94" rx="12" fill="#FFFFFF" stroke="#B2CDE3" stroke-width="2.5"/>' +
        '<rect x="52" y="48" width="96" height="24" rx="12" fill="' + accent + '"/>' +
        '<rect x="64" y="86" width="44" height="8" rx="4" fill="' + light + '"/>' +
        '<rect x="64" y="102" width="66" height="7" rx="3.5" fill="#E6EEF5"/>' +
        '<rect x="64" y="116" width="36" height="7" rx="3.5" fill="#E6EEF5"/>' +
        '<text x="100" y="64" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="800">' + abbr + '</text>';
    }

    return '<svg viewBox="0 0 200 160" role="img" aria-label="' + product.imageAlt.replace(/"/g, "") + '">' + shape + '</svg>';
  }

  function categoryIcon(cat) {
    var map = {
      medicines: "rx",
      vitamins: "shield",
      "pain-relief": "pulse",
      "cold-flu-allergy": "flask",
      digestive: "check",
      "baby-mother": "heart",
      "personal-care": "user",
      "beauty-skin": "heart",
      devices: "pulse",
      "first-aid": "shield",
      "sexual-family": "heart",
      "eye-ear-topicals": "flask"
    };
    return icon(map[cat.id] || "rx", 34);
  }

  function emptyIllustration(label) {
    return (
      '<svg width="200" height="140" viewBox="0 0 200 140" fill="none" aria-hidden="true">' +
      '<rect x="34" y="24" width="132" height="92" rx="16" fill="#F4F8FC" stroke="#B2CDE3" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<circle cx="100" cy="64" r="20" fill="#E8F3FC" stroke="#1280C7" stroke-width="2"/>' +
      '<path d="M94 64h12M100 58v12" stroke="#0B4F8C" stroke-width="2.5" stroke-linecap="round"/>' +
      '<text x="100" y="102" text-anchor="middle" fill="#3C4F61" font-size="11" font-weight="700">' + label + '</text>' +
      '</svg>'
    );
  }

  return { icon: icon, packshot: packshot, categoryIcon: categoryIcon, emptyIllustration: emptyIllustration };
})();
