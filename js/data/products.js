/* Cherilyn Pharmacy: 48 catalogue products with real packshots & CHR-### SKUs.
 * Internal flag `internalCatalogue: true` stays in code only and is never rendered.
 */
(function () {
  "use strict";

  function calcDiscount(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return 0;
    var pct = Math.round(((oldPrice - price) / oldPrice) * 100);
    return pct >= 5 ? pct : 0;
  }

  var RAW = [
    ["CHR-001", "amoxi-care-500", "AmoxiCare 500mg Capsules", "ClearMed", "medicines", "Antibiotics (Rx)", ["immunity"], "10 capsules", "capsule", 4800, null, "in", 18, true, "rx", ["trending"]],
    ["CHR-002", "malaclear-act", "MalaClear ACT Tablets", "CareLine", "medicines", "Antimalarials", ["immunity"], "24 tablets", "tablet", 6200, 7500, "in", 22, true, "rx", ["trending", "deal", "discount", "best"]],
    ["CHR-003", "tensoguard-10", "TensoGuard 10mg Tablets", "ClearMed", "medicines", "BP & Heart (Rx)", ["heart-bp"], "30 tablets", "tablet", 8900, null, "low", 4, true, "rx", ["best"]],
    ["CHR-004", "glucobalance-500", "GlucoBalance 500mg Tablets", "WellRoot", "medicines", "Diabetes (Rx)", ["diabetes-care"], "30 tablets", "tablet", 7400, null, "in", 15, true, "rx", ["new"]],
    ["CHR-005", "breathe-ease-inhaler", "BreatheEase Metered Inhaler", "CareLine", "medicines", "Asthma (Rx)", ["cold-flu"], "200 doses", "inhaler", 12500, null, "low", 3, true, "rx", ["trending"]],
    ["CHR-006", "azithroline-500", "AzithroLine 500mg Tablets", "ClearMed", "medicines", "Antibiotics (Rx)", ["immunity"], "3 tablets", "tablet", 5400, null, "in", 14, true, "rx", []],
    ["CHR-007", "cardioprime-5", "CardioPrime 5mg Tablets", "WellRoot", "medicines", "BP & Heart (Rx)", ["heart-bp"], "28 tablets", "tablet", 9200, null, "out", 0, true, "rx", []],
    ["CHR-008", "metaform-850", "MetaForm 850mg Tablets", "ClearMed", "medicines", "Diabetes (Rx)", ["diabetes-care"], "30 tablets", "tablet", 6800, null, "in", 19, true, "rx", ["new"]],
    ["CHR-009", "cefcare-250", "CefCare 250mg Suspension", "CareLine", "medicines", "Antibiotics (Rx)", ["immunity"], "100ml", "syrup", 8000, 10000, "in", 9, true, "rx", ["discount"]],
    ["CHR-010", "calmrest-melatonin", "CalmRest Night Support Tablets", "PurePath", "medicines", "General Medicines", ["sleep-stress"], "30 tablets", "tablet", 6500, null, "in", 20, false, "otc", ["trending", "new"]],

    ["CHR-011", "vitaplus-c-1000", "VitaPlus Vitamin C 1000mg", "VitaPlus", "vitamins", "Vitamin C & Zinc", ["immunity"], "30 effervescent tabs", "tablet", 8000, 10000, "in", 32, false, "otc", ["trending", "deal", "discount", "best"]],
    ["CHR-012", "sunshine-d3-2000", "Sunshine Vitamin D3 2000 IU", "VitaPlus", "vitamins", "Vitamin D & Calcium", ["immunity"], "60 softgels", "capsule", 11500, 14000, "in", 24, false, "otc", ["trending", "discount", "new"]],
    ["CHR-013", "dailycore-multi", "DailyCore Adult Multivitamin", "PurePath", "vitamins", "Daily Multivitamins", ["immunity"], "60 tablets", "tablet", 14800, null, "in", 27, false, "otc", ["best"]],
    ["CHR-014", "ironbloom-folate", "IronBloom with Folate", "WellRoot", "vitamins", "Iron & Folate", ["immunity"], "30 capsules", "capsule", 7200, null, "low", 5, false, "otc", ["new"]],
    ["CHR-015", "omegaheart-1000", "OmegaHeart Fish Oil 1000mg", "VitaPlus", "vitamins", "Omega & Heart", ["heart-bp"], "60 softgels", "capsule", 18500, 22000, "in", 16, false, "otc", ["deal", "discount", "best"]],
    ["CHR-016", "zincshield-25", "ZincShield 25mg Tablets", "PurePath", "vitamins", "Vitamin C & Zinc", ["immunity"], "60 tablets", "tablet", 5900, null, "in", 28, false, "otc", []],
    ["CHR-017", "magcalm-glycinate", "MagCalm Magnesium Glycinate", "WellRoot", "vitamins", "Daily Multivitamins", ["sleep-stress"], "60 capsules", "capsule", 16400, null, "in", 12, false, "otc", ["new"]],
    ["CHR-018", "calcistrong-plus", "CalciStrong Calcium + D3", "VitaPlus", "vitamins", "Vitamin D & Calcium", ["heart-bp"], "60 tablets", "tablet", 9600, 11500, "in", 14, false, "otc", ["discount"]],

    ["CHR-019", "rapidrelief-para", "RapidRelief Paracetamol 500mg", "CareLine", "pain-relief", "Headache & Fever", ["pain-relief"], "20 tablets", "tablet", 1500, null, "in", 60, false, "otc", ["trending", "best"]],
    ["CHR-020", "flexease-ibu-400", "FlexEase Ibuprofen 400mg", "CareLine", "pain-relief", "Joint & Muscle", ["pain-relief"], "20 tablets", "tablet", 2800, 3500, "in", 42, false, "otc", ["deal", "discount"]],
    ["CHR-021", "soothegel-rub", "SootheGel Muscle Relief Rub", "PurePath", "pain-relief", "Topical Gels", ["pain-relief"], "50g tube", "cream", 4200, null, "in", 21, false, "otc", ["trending"]],
    ["CHR-022", "migracalm-extra", "MigraCalm Extra Caplets", "ClearMed", "pain-relief", "Headache & Fever", ["pain-relief"], "16 caplets", "tablet", 3400, null, "in", 19, false, "otc", ["new"]],

    ["CHR-023", "clearcough-syrup", "ClearCough Honey & Thyme Syrup", "PurePath", "cold-flu-allergy", "Cough Syrups", ["cold-flu"], "100ml", "syrup", 4600, null, "in", 25, false, "otc", ["trending"]],
    ["CHR-024", "salinemist-spray", "SalineMist Nasal Spray", "CareLine", "cold-flu-allergy", "Nasal Care", ["cold-flu"], "30ml", "spray", 3800, 4500, "in", 17, false, "otc", ["discount"]],
    ["CHR-025", "allerclear-10", "AllerClear 10mg Relief", "ClearMed", "cold-flu-allergy", "Allergy Relief", ["cold-flu"], "14 tablets", "tablet", 3200, null, "in", 30, false, "otc", ["best"]],
    ["CHR-026", "warmsteam-balm", "WarmSteam Vapour Balm", "PurePath", "cold-flu-allergy", "Nasal Care", ["cold-flu", "sleep-stress"], "50g jar", "cream", 3600, null, "out", 0, false, "otc", []],

    ["CHR-027", "antacalm-chews", "AntaCalm Mint Chewables", "CareLine", "digestive", "Antacids", ["digestive"], "24 tablets", "tablet", 2900, null, "in", 38, false, "otc", ["trending"]],
    ["CHR-028", "hydralyte-ors", "HydraLyte Oral Rehydration", "WellRoot", "digestive", "Rehydration (ORS)", ["digestive"], "10 sachets", "sachet", 2400, null, "in", 44, false, "otc", ["best"]],
    ["CHR-029", "gutbloom-probiotic", "GutBloom Daily Probiotic", "VitaPlus", "digestive", "Probiotics", ["digestive", "immunity"], "30 capsules", "capsule", 15200, 18000, "in", 11, false, "otc", ["deal", "discount", "new"]],

    ["CHR-030", "softbaby-wash", "SoftBaby Gentle Wash", "PureNest", "baby-mother", "Baby Skincare", ["skin"], "250ml", "lotion", 5600, null, "in", 16, false, "otc", ["new"]],
    ["CHR-031", "nappysafe-balm", "NappySafe Barrier Balm", "PureNest", "baby-mother", "Baby Skincare", ["skin"], "100g tube", "cream", 4800, 5800, "in", 22, false, "otc", ["discount"]],
    ["CHR-032", "maternacare-daily", "MaternaCare Prenatal Tabs", "VitaPlus", "baby-mother", "Prenatal Support", ["immunity"], "30 tablets", "tablet", 12900, null, "low", 4, false, "otc", ["trending"]],
    ["CHR-033", "babycalm-drops", "BabyCalm Tummy Drops", "PureNest", "baby-mother", "Feeding & Care", ["digestive"], "30ml", "drops", 6100, null, "in", 13, false, "otc", []],

    ["CHR-034", "freshsmile-paste", "FreshSmile Fluoride Toothpaste", "CleanCo", "personal-care", "Oral Care", ["immunity"], "100ml", "tube", 2600, null, "in", 45, false, "otc", []],
    ["CHR-035", "gentlerins-wash", "GentleRinse Daily Body Wash", "CleanCo", "personal-care", "Hygiene & Bath", ["skin"], "400ml", "lotion", 5200, null, "in", 20, false, "otc", ["new"]],
    ["CHR-036", "purefresh-rollon", "PureFresh Sensitive Roll-On", "CleanCo", "personal-care", "Deodorants", ["skin"], "50ml", "bottle", 3500, null, "in", 26, false, "otc", []],
    ["CHR-037", "softcare-wipes", "SoftCare Cleansing Wipes", "CleanCo", "personal-care", "Hygiene & Bath", ["skin"], "60 wipes", "pack", 2700, 2700, "in", 33, false, "otc", []],

    ["CHR-038", "hydraglow-cleanser", "HydraGlow Cream Cleanser", "DermaLeaf", "beauty-skin", "Cleansers", ["skin"], "150ml", "lotion", 9400, null, "in", 15, false, "otc", ["trending"]],
    ["CHR-039", "calmdew-moist", "CalmDew Barrier Moisturiser", "DermaLeaf", "beauty-skin", "Moisturisers", ["skin"], "100ml", "cream", 11800, null, "in", 18, false, "otc", ["new"]],
    ["CHR-040", "sunshield-spf50", "SunShield Daily SPF 50", "DermaLeaf", "beauty-skin", "Sun Care", ["skin"], "50ml", "cream", 13600, 16000, "in", 10, false, "otc", ["deal", "best"]],
    ["CHR-041", "niacinpure-serum", "NiacinPure Balance Serum", "DermaLeaf", "beauty-skin", "Moisturisers", ["skin"], "30ml", "drops", 12200, null, "in", 14, false, "otc", ["new"]],

    ["CHR-042", "pulsetrack-bp", "PulseTrack Arm BP Monitor", "MediCheck", "devices", "BP Monitors", ["heart-bp"], "1 device", "device", 36000, 42000, "in", 8, false, "otc", ["best"]],
    ["CHR-043", "glucotrack-meter", "GlucoTrack Home Meter Kit", "MediCheck", "devices", "Glucose Meters", ["diabetes-care"], "1 kit", "device", 24500, null, "in", 7, false, "otc", []],
    ["CHR-044", "thermosure-digital", "ThermoSure Digital Thermometer", "MediCheck", "devices", "Thermometers", ["cold-flu"], "1 device", "device", 4500, null, "in", 29, false, "otc", []],

    ["CHR-045", "safewound-kit", "SafeWound First Aid Pack", "CareLine", "first-aid", "Bandages & Dressings", ["pain-relief"], "25 pieces", "box", 6800, null, "in", 17, false, "otc", []],
    ["CHR-046", "cleansept-liquid", "CleanSept Antiseptic Solution", "CareLine", "first-aid", "Antiseptics", ["skin"], "250ml", "bottle", 3900, null, "in", 31, false, "otc", []],

    ["CHR-047", "famcare-protect", "FamCare Protection Pack", "PurePath", "sexual-family", "Family Planning", ["immunity"], "12 pack", "box", 3600, null, "in", 24, false, "otc", []],

    ["CHR-048", "moisteye-drops", "MoistEye Comfort Drops", "CareLine", "eye-ear-topicals", "Eye Drops", ["skin"], "10ml", "drops", 4400, null, "in", 21, false, "otc", []]
  ];

  window.CHR_DISCOUNT_FN = calcDiscount;
  window.CHR_PRODUCTS = RAW.map(function (r, i) {
    var price = r[9];
    var oldPrice = r[10];
    var discountPct = calcDiscount(price, oldPrice);
    var imgPath = "assets/images/products/" + r[0].toLowerCase() + "-" + r[1] + ".jpg";
    return {
      id: r[0],
      sku: r[0],
      slug: r[1],
      name: r[2],
      brand: r[3],
      category: r[4],
      subcategory: r[5],
      healthNeeds: r[6],
      packSize: r[7],
      form: r[8],
      priceNGN: price,
      oldPriceNGN: oldPrice,
      discountPct: discountPct,
      stockStatus: r[11],
      stockQty: r[12],
      rxRequired: r[13],
      badges: discountPct > 0 ? ["-" + discountPct + "%"] : (r[13] ? ["Rx required"] : []),
      image: imgPath,
      imageAlt: r[2] + ", " + r[7] + " by " + r[3],
      shortDesc: r[2] + " (" + r[7] + ") by " + r[3] + ". Available through Cherilyn Pharmacy, Woji.",
      usage: r[13]
        ? "Prescription-only medicine. Follow your doctor's exact instructions and consult our pharmacist before use."
        : "Read the pack leaflet carefully before use. Ask our pharmacist if you are pregnant, breastfeeding, or taking other medicines.",
      warnings: "Keep out of reach of children. Stop use and speak with a pharmacist or doctor if you notice unwanted symptoms.",
      storage: "Store in a cool, dry place below 25C, away from direct sunlight and moisture.",
      deliveryNote: "Message our team so we can verify your delivery area, timing and fee before payment.",
      featuredRails: r[15],
      internalCatalogue: true,
      createdAt: "2026-12-" + String(Math.max(1, 30 - (i % 28))).padStart(2, "0")
    };
  });
})();
