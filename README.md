# DA OUD by CubiGo Exports

Website for DA OUD by CubiGo Exports: oud, bakhoor, attars and Arabian fragrance exporters.
Plain static site. There is no build step.

## Structure

```
index.html       page markup (all sections, including the Instagram follow section #follow)
css/style.css    all styles
js/main.js       navigation, product catalogue and product pages, loader
images/          every photo, logo and the Instagram QR code
```

## Hosting on GitHub Pages

Repository Settings, then Pages, then "Deploy from a branch", branch `main`, folder `/ (root)`.

## Editing

- Product photos are listed by name in `js/main.js` (the `_IMG` list at the top). To swap a photo,
  replace the file in `images/` with one of the same name, or change the path in that list.
- Instagram: the link and QR code are in the `#follow` section of `index.html`
  (`images/instagram-qr.png`) and in the Registered Office social icons.
- Fonts load from Google Fonts. Open the site through GitHub Pages or a local server
  (for example `python3 -m http.server`), not by double-clicking `index.html`,
  so the logo images load correctly.
