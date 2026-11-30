# Cubigo Exports website

Static site (plain HTML, CSS and JavaScript — no build step) for Cubigo Exports: oud, bakhoor and Arabian fragrance exporters.

## Folder structure

```
cubigo-exports/
├── index.html          Page markup
├── css/
│   └── style.css       All styles
├── js/
│   ├── main.js         Menu, animations, scroll effects, quote form
│   └── shop.js         Product catalogue, product pages, cart, WhatsApp ordering
├── images/
│   ├── photos/         p1w, p2 ... p10 (.webp) — hero, gallery and product photos
│   └── flags/          Country flags (.svg) for the "countries we export to" strip
├── .nojekyll           Tells GitHub Pages to serve files as-is
└── README.md
```

## Deploy on GitHub Pages

1. Create a new repository on GitHub (e.g. `cubigo-exports`).
2. From this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/cubigo-exports.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After a minute the site is live at `https://<your-username>.github.io/cubigo-exports/`.

To use a custom domain, add it under **Settings → Pages → Custom domain** and point your DNS at GitHub.

## Common edits

| What | Where |
| --- | --- |
| Products, prices, sizes, descriptions | `js/shop.js` (the `C` array near the top) |
| WhatsApp order number and currency symbol | `js/shop.js` (`WA` and `CUR` on the first line) |
| Quote-form destination email | `js/main.js` (search for `mailto:`) |
| Phone, email, address, social links | `index.html` (the "Registered Office" section) |
| Colours and fonts | `css/style.css` (variables at the top, `:root`) |
| Photos | Replace files in `images/photos/` keeping the same names |

> The photo paths are declared in a small `<style>` block in `index.html` (not in `style.css`) on purpose. Paths in CSS variables resolve relative to the page, so declaring them there keeps the images working when the site is hosted under a repo sub-path on GitHub Pages.

## Local preview

Open `index.html` in a browser, or run a tiny server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Performance notes

The page has a lot of motion, so the animation code is built to stay cheap:

- `js/main.js` runs **one** animation loop (about 30 fps) that only draws canvases currently on screen, and stops entirely when the tab is hidden, nothing is visible, or a product page is open.
- Smoke/bokeh effects use a pre-rendered sprite and half-resolution canvases (they are soft, so it is not visible).
- Endless CSS animations (Ken Burns, marquees, slideshow, shimmer) are paused while their section is off-screen (`.off` class, set in `main.js`).
- The gold band shimmer and hero mouse glow move with `transform`, not by repainting gradients.
- Scroll/pointer handlers run at most once per frame.
- Photos are WebP. If you replace one, export WebP at roughly 80% quality and keep widths under about 1000px.
- Avoid adding `backdrop-filter`, `mix-blend-mode`, or large animated `background-position` effects; those are the most expensive things on a phone.

