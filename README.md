# Bade Miyan Chote Miyan – Menu Catalog

Static landing site for the **Bade Miyan Chote Miyan** catering service. It showcases the full menu
catalog with category filters, veg / non-veg toggle and search. No build step, no dependencies.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup (hero, menu, footer with contact details) |
| `styles.css` | Styling |
| `app.js` | Search + category + diet filtering and rendering |
| `data.js` | Menu data transcribed from the catalog PDFs (edit this to change items or prices) |
| `assets/img/` | Photos cropped from the catalogs |
| `vercel.json` | Vercel static deployment config |

## Editing the menu

Open `data.js`. Each group lists items as `Name|price` (or `Name|half|full`). Prefix a price with
`!` to force non-veg, `^` to force veg, `?` for unspecified.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy

Import the GitHub repo in Vercel (Framework preset: **Other**). `vercel.json` takes care of the rest;
every push to `main` redeploys.
