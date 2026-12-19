# Cubigo Exports / DA OUD

Website for **Cubigo Exports** — Oud, Bakhoor & Arabian Fragrance Exporters (DA OUD).
A static site: no build step, no dependencies.

## Structure

```
index.html          page markup
css/
  style.css         main styles
  logo.css          logo lockups and loader logo
  nav-logo.css      nav logo and Instagram follow section
  hero.css          light hero overrides
js/
  main.js           nav, hero effects, animations, enquiry form
  shop.js           products, cart and wishlist
  loader.js         page loader
images/
  hero/             hero backgrounds (landscape + portrait)
  products/         product photos
  services/         service cards
  gallery/          gallery photos
  logo/             logo artwork
  flags/            export-country flags
  favicon.png, instagram-qr.png
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

Works on any static host. For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## Notes

- Fonts load from Google Fonts (Cormorant Garamond, Manrope, Instrument Sans).
- Enquiry form opens the visitor's email app addressed to sales@cubigoexports.com.
- Cart and wishlist are stored in the visitor's browser (localStorage).
- Instagram: https://www.instagram.com/da_oud_official/
