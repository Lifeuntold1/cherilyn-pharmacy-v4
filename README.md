# Cherilyn Pharmacy v4 — Full E-Commerce Platform Preview

Private, `noindex, nofollow` pharmacy e-commerce preview combining reference patterns from Purelife Health and Medplus Nigeria into one original Cherilyn Pharmacy platform (Woji, Port Harcourt, Nigeria).

## Run locally

```powershell
python -m http.server 8083 --directory "cherilyn-pharmacy-v4"
```

Open `http://localhost:8083/`.

## Pages (14)
- `index.html` (20-section homepage with announcement bar, cycling search, 6-slide promo carousel, Trending 12 rail, 12 category discs, 8 health needs, 6 care services, Hot Deals 6, New Arrivals 12 rail, reviews, blog, safety band, FAQ, newsletter, grouped footer)
- `shop.html` (48 demo products, 4 filter groups, Rx radio filter, 5 sort options, 24/page pagination, shareable URL query params, mobile bottom-sheet filters)
- `product.html` (dynamic PDP, hard Rx gating, 3 accordions, 5 similar products, sticky mobile buy bar)
- `cart.html` (persistent `localStorage` cart, validated `CHERILYN10` demo `-10%` promo code)
- `checkout.html` (5-step preview-safe checkout mock, zero real payment)
- `account.html` (UI tabs + live wishlist)
- `prescription.html` (local-only preview Rx upload flow)
- `consultation.html` (typing headline, clinician portrait, preview booking form)
- `services.html`, `stores.html` (1 real Woji location, zero invented branches), `about.html`, `faq.html`, `blog.html`, `contact.html`

## Preview data notice
All 48 products and prices are fictional DEMO entries (`demoPrice: true`). Final prices, stock, hours, phone/WhatsApp, delivery areas/fees, branches, licences and verified reviews come from Cherilyn Pharmacy before any live launch.
