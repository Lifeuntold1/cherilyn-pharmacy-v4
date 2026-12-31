/* Cherilyn Pharmacy v4: 48 unique fictional DEMO products (strict V3.3 counts)
 * Medicines:10, Vitamins:8, Pain:4, Cold/Flu:4, Digestive:3, Baby/Mother:4,
 * Personal:4, Beauty:4, Devices:3, First Aid:2, Sexual/Family:1, Eye/Ear/Topicals:1
 * Rx >= 8, Discounted >= 10, Low stock >= 4, Out of stock >= 2
 * Rails: trending 12, deal 6, new 12, best 10, discount 10
 */
(function () {
  "use strict";

  function calcDiscount(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return 0;
    var pct = Math.round(((oldPrice - price) / oldPrice) * 100);
    return pct >= 5 ? pct : 0;
  }

  var RAW = [
    /* Medicines (10) */
    ["CHR-DEMO-001", "amoxi-care-500", "AmoxiCare 500mg Capsules", "ClearMed", "medicines", "Antibiotics (Rx)", ["immunity"], "10 capsules", "capsule", 4800, null, "in", 18, true, "rx", ["trending"]],
    ["CHR-DEMO-002", "malaclear-act", "MalaClear ACT Tablets", "CareLine", "medicines", "Antimalarials", ["immunity"], "24 tablets", "tablet", 6200, 7500, "in", 22, true, "rx", ["trending", "deal", "discount", "best"]],
    ["CHR-DEMO-003", "tensoguard-10", "TensoGuard 10mg Tablets", "ClearMed", "medicines", "BP & Heart (Rx)", ["heart-bp"], "30 tablets", "tablet", 8900, null, "low", 4, true, "rx", ["best"]],
    ["CHR-DEMO-004", "glucobalance-500", "GlucoBalance 500mg Tablets", "WellRoot", "medicines", "Diabetes (Rx)", ["diabetes-care"], "30 tablets", "tablet", 7400, null, "in", 15, true, "rx", ["new"]],
    ["CHR-DEMO-005", "breathe-ease-inhaler", "BreatheEase Metered Inhaler", "CareLine", "medicines", "Asthma (Rx)", ["cold-flu"], "200 doses", "inhaler", 12500, null, "low", 3, true, "rx", ["trending"]],
    ["CHR-DEMO-006", "azithroline-500", "AzithroLine 500mg Tablets", "ClearMed", "medicines", "Antibiotics (Rx)", ["immunity"], "3 tablets", "tablet", 5400, null, "in", 14, true, "rx", []],
    ["CHR-DEMO-007", "cardioprime-5", "CardioPrime 5mg Tablets", "WellRoot", "medicines", "BP & Heart (Rx)", ["heart-bp"], "28 tablets", "tablet", 9200, null, "out", 0, true, "rx", []],
    ["CHR-DEMO-008", "metaform-850", "MetaForm 850mg Tablets", "ClearMed", "medicines", "Diabetes (Rx)", ["diabetes-care"], "30 tablets", "tablet", 6800, null, "in", 19, true, "rx", ["new"]],
    ["CHR-DEMO-009", "cefcare-250", "CefCare 250mg Suspension", "CareLine", "medicines", "Antibiotics (Rx)", ["immunity"], "100ml", "syrup", 8000, 10000, "in", 9, true, "rx", ["discount"]],
    ["CHR-DEMO-010", "calmrest-melatonin", "CalmRest Night Support Tablets", "PurePath", "medicines", "General Medicines", ["sleep-stress"], "30 tablets", "tablet", 6500, null, "in", 20, false, "otc", ["trending", "new"]],

    /* Vitamins & Supplements (8) */
    ["CHR-DEMO-011", "vitaplus-c-1000", "VitaPlus Vitamin C 1000mg", "VitaPlus", "vitamins", "Vitamin C & Zinc", ["immunity"], "30 effervescent tabs", "tablet", 8000, 10000, "in", 32, false, "otc", ["trending", "deal", "discount", "best"]],
    ["CHR-DEMO-012", "sunshine-d3-2000", "Sunshine Vitamin D3 2000 IU", "VitaPlus", "vitamins", "Vitamin D & Calcium", ["immunity"], "60 softgels", "capsule", 11500, 14000, "in", 24, false, "otc", ["trending", "discount", "new"]],
    ["CHR-DEMO-013", "dailycore-multi", "DailyCore Adult Multivitamin", "PurePath", "vitamins", "Daily Multivitamins", ["immunity"], "60 tablets", "tablet", 14800, null, "in", 27, false, "otc", ["best"]],
    ["CHR-DEMO-014", "ironbloom-folate", "IronBloom with Folate", "WellRoot", "vitamins", "Iron & Folate", ["immunity"], "30 capsules", "capsule", 7200, null, "low", 5, false, "otc", ["new"]],
    ["CHR-DEMO-015", "omegaheart-1000", "OmegaHeart Fish Oil 1000mg", "VitaPlus", "vitamins", "Omega & Heart", ["heart-bp"], "60 softgels", "capsule", 18500, 22000, "in", 16, false, "otc", ["deal", "discount", "best"]],
    ["CHR-DEMO-016", "zincshield-25", "ZincShield 25mg Tablets", "PurePath", "vitamins", "Vitamin C & Zinc", ["immunity"], "60 tablets", "tablet", 5900, null, "in", 28, false, "otc", []],
    ["CHR-DEMO-017", "magcalm-glycinate", "MagCalm Magnesium Glycinate", "WellRoot", "vitamins", "Daily Multivitamins", ["sleep-stress"], "60 capsules", "capsule", 16400, null, "in", 12, false, "otc", ["new"]],
    ["CHR-DEMO-018", "calcistrong-plus", "CalciStrong Calcium + D3", "VitaPlus", "vitamins", "Vitamin D & Calcium", ["heart-bp"], "60 tablets", "tablet", 9600, 11500, "in", 14, false, "otc", ["discount"]],

    /* Pain Relief (4) */
    ["CHR-DEMO-019", "rapidrelief-para", "RapidRelief Paracetamol 500mg", "CareLine", "pain-relief", "Headache & Fever", ["pain-relief"], "20 tablets", "tablet", 1500, null, "in", 60, false, "otc", ["trending", "best"]],
    ["CHR-DEMO-020", "flexease-ibu-400", "FlexEase Ibuprofen 400mg", "CareLine", "pain-relief", "Joint & Muscle", ["pain-relief"], "20 tablets", "tablet", 2800, 3500, "in", 42, false, "otc", ["deal", "discount"]],
    ["CHR-DEMO-021", "soothegel-rub", "SootheGel Muscle Relief Rub", "PurePath", "pain-relief", "Topical Gels", ["pain-relief"], "50g tube", "cream", 4200, null, "in", 21, false, "otc", ["trending"]],
    ["CHR-DEMO-022", "migracalm-extra", "MigraCalm Extra Caplets", "ClearMed", "pain-relief", "Headache & Fever", ["pain-relief"], "16 caplets", "tablet", 3400, null, "in", 19, false, "otc", ["new"]],

    /* Cold, Flu & Allergy (4) */
    ["CHR-DEMO-023", "clearcough-syrup", "ClearCough Honey & Thyme Syrup", "PurePath", "cold-flu-allergy", "Cough Syrups", ["cold-flu"], "100ml", "syrup", 4600, null, "in", 25, false, "otc", ["trending"]],
    ["CHR-DEMO-024", "salinemist-spray", "SalineMist Nasal Spray", "CareLine", "cold-flu-allergy", "Nasal Care", ["cold-flu"], "30ml", "spray", 3800, 4500, "in", 17, false, "otc", ["discount"]],
    ["CHR-DEMO-025", "allerclear-10", "AllerClear 10mg Relief", "ClearMed", "cold-flu-allergy", "Allergy Relief", ["cold-flu"], "14 tablets", "tablet", 3200, null, "in", 30, false, "otc", ["best"]],
    ["CHR-DEMO-026", "warmsteam-balm", "WarmSteam Vapour Balm", "PurePath", "cold-flu-allergy", "Nasal Care", ["cold-flu", "sleep-stress"], "50g jar", "cream", 3600, null, "out", 0, false, "otc", []],

    /* Digestive Health (3) */
    ["CHR-DEMO-027", "antacalm-chews", "AntaCalm Mint Chewables", "CareLine", "digestive", "Antacids", ["digestive"], "24 tablets", "tablet", 2900, null, "in", 38, false, "otc", ["trending"]],
    ["CHR-DEMO-028", "hydralyte-ors", "HydraLyte Oral Rehydration", "WellRoot", "digestive", "Rehydration (ORS)", ["digestive"], "10 sachets", "sachet", 2400, null, "in", 44, false, "otc", ["best"]],
    ["CHR-DEMO-029", "gutbloom-probiotic", "GutBloom Daily Probiotic", "VitaPlus", "digestive", "Probiotics", ["digestive", "immunity"], "30 capsules", "capsule", 15200, 18000, "in", 11, false, "otc", ["deal", "discount", "new"]],

    /* Baby & Mother (4) */
    ["CHR-DEMO-030", "softbaby-wash", "SoftBaby Gentle Wash", "PureNest", "baby-mother", "Baby Skincare", ["skin"], "250ml", "lotion", 5600, null, "in", 16, false, "otc", ["new"]],
    ["CHR-DEMO-031", "nappysafe-balm", "NappySafe Barrier Balm", "PureNest", "baby-mother", "Baby Skincare", ["skin"], "100g tube", "cream", 4800, 5800, "in", 22, false, "otc", ["discount"]],
    ["CHR-DEMO-032", "maternacare-daily", "MaternaCare Prenatal Tabs", "VitaPlus", "baby-mother", "Prenatal Support", ["immunity"], "30 tablets", "tablet", 12900, null, "low", 4, false, "otc", ["trending"]],
    ["CHR-DEMO-033", "babycalm-drops", "BabyCalm Tummy Drops", "PureNest", "baby-mother", "Feeding & Care", ["digestive"], "30ml", "drops", 6100, null, "in", 13, false, "otc", []],

    /* Personal Care (4) */
    ["CHR-DEMO-034", "freshsmile-paste", "FreshSmile Fluoride Toothpaste", "CleanCo", "personal-care", "Oral Care", ["immunity"], "100ml", "tube", 2600, null, "in", 45, false, "otc", []],
    ["CHR-DEMO-035", "gentlerins-wash", "GentleRinse Daily Body Wash", "CleanCo", "personal-care", "Hygiene & Bath", ["skin"], "400ml", "lotion", 5200, null, "in", 20, false, "otc", ["new"]],
    ["CHR-DEMO-036", "purefresh-rollon", "PureFresh Sensitive Roll-On", "CleanCo", "personal-care", "Deodorants", ["skin"], "50ml", "bottle", 3500, null, "in", 26, false, "otc", []],
    ["CHR-DEMO-037", "softcare-wipes", "SoftCare Cleansing Wipes", "CleanCo", "personal-care", "Hygiene & Bath", ["skin"], "60 wipes", "pack", 2700, 2700, "in", 33, false, "otc", []],

    /* Beauty & Skin (4) */
    ["CHR-DEMO-038", "hydraglow-cleanser", "HydraGlow Cream Cleanser", "DermaLeaf", "beauty-skin", "Cleansers", ["skin"], "150ml", "lotion", 9400, null, "in", 15, false, "otc", ["trending"]],
    ["CHR-DEMO-039", "calmdew-moist", "CalmDew Barrier Moisturiser", "DermaLeaf", "beauty-skin", "Moisturisers", ["skin"], "100ml", "cream", 11800, null, "in", 18, false, "otc", ["new"]],
    ["CHR-DEMO-040", "sunshield-spf50", "SunShield Daily SPF 50", "DermaLeaf", "beauty-skin", "Sun Care", ["skin"], "50ml", "cream", 13600, 16000, "in", 10, false, "otc", ["deal", "best"]],
    ["CHR-DEMO-041", "niacinpure-serum", "NiacinPure Balance Serum", "DermaLeaf", "beauty-skin", "Moisturisers", ["skin"], "30ml", "drops", 12200, null, "in", 14, false, "otc", ["new"]],

    /* Medical Devices & Diagnostics (3) */
    ["CHR-DEMO-042", "pulsetrack-bp", "PulseTrack Arm BP Monitor", "MediCheck", "devices", "BP Monitors", ["heart-bp"], "1 device", "device", 36000, 42000, "in", 8, false, "otc", ["best"]],
    ["CHR-DEMO-043", "glucotrack-meter", "GlucoTrack Home Meter Kit", "MediCheck", "devices", "Glucose Meters", ["diabetes-care"], "1 kit", "device", 24500, null, "in", 7, false, "otc", []],
    ["CHR-DEMO-044", "thermosure-digital", "ThermoSure Digital Thermometer", "MediCheck", "devices", "Thermometers", ["cold-flu"], "1 device", "device", 4500, null, "in", 29, false, "otc", []],

    /* First Aid (2) */
    ["CHR-DEMO-045", "safewound-kit", "SafeWound First Aid Pack", "CareLine", "first-aid", "Bandages & Dressings", ["pain-relief"], "25 pieces", "box", 6800, null, "in", 17, false, "otc", []],
    ["CHR-DEMO-046", "cleansept-liquid", "CleanSept Antiseptic Solution", "CareLine", "first-aid", "Antiseptics", ["skin"], "250ml", "bottle", 3900, null, "in", 31, false, "otc", []],

    /* Sexual & Family Health (1) */
    ["CHR-DEMO-047", "famcare-protect", "FamCare Protection Pack", "PurePath", "sexual-family", "Family Planning", ["immunity"], "12 pack", "box", 3600, null, "in", 24, false, "otc", []],

    /* Eye, Ear & Topicals (1) */
    ["CHR-DEMO-048", "moisteye-drops", "MoistEye Comfort Drops", "CareLine", "eye-ear-topicals", "Eye Drops", ["skin"], "10ml", "drops", 4400, null, "in", 21, false, "otc", []]
  ];

  window.CHR_DISCOUNT_FN = calcDiscount;
  window.CHR_PRODUCTS = RAW.map(function (r, i) {
    var price = r[9];
    var oldPrice = r[10];
    var discountPct = calcDiscount(price, oldPrice);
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
      stockQtyDemo: r[12],
      rxRequired: r[13],
      badges: discountPct > 0 ? ["-" + discountPct + "%"] : (r[13] ? ["Rx required"] : []),
      ratingDemo: null,
      reviewCountDemo: 0,
      image: "packshot://" + r[0],
      imageAlt: r[2] + ", " + r[7] + " (" + r[3] + " demo pack)",
      shortDesc: r[2] + " (" + r[7] + ") by " + r[3] + ". Demo preview entry; confirm exact brand, stock and price with Cherilyn Pharmacy.",
      usage: r[13]
        ? "Prescription-only demo entry. Follow your doctor's exact instructions and consult our pharmacist before use."
        : "Read the pack leaflet carefully before use. Ask our pharmacist if you are pregnant, breastfeeding, or taking other medicines.",
      warnings: "Keep out of reach of children. Stop use and speak with a pharmacist or doctor if you notice unwanted symptoms.",
      storage: "Store in a cool, dry place below 25C, away from direct sunlight and moisture.",
      deliveryNote: "Delivery area, timing and fee confirmed by Cherilyn Pharmacy before payment.",
      featuredRails: r[15],
      demoPrice: true,
      createdAt: "2026-12-" + String(Math.max(1, 30 - (i % 28))).padStart(2, "0")
    };
  });
})();
