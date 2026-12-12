# Bade Miyan Chote Miyan – Menu Catalog

Next.js (App Router) landing site for the **Bade Miyan Chote Miyan** catering service. It showcases the full menu
catalog with category filters, veg / non-veg toggle and search. Prerendered as static content.

## Structure

| Path | Purpose |
| --- | --- |
| `app/page.jsx` | Page (hero, menu, contact footer) |
| `app/layout.jsx` | Root layout, fonts, metadata |
| `app/globals.css` | Styling |
| `components/Menu.jsx` | Client component: search, category and veg/non-veg filters |
| `lib/data.js` | Menu data transcribed from the catalog PDFs (edit this to change items or prices) |
| `lib/menu.js` | Parses the data into a product list |
| `public/img/` | Logo and photos cropped from the catalogs |

## Editing the menu

Open `lib/data.js`. Each group lists items as `Name|price` (or `Name|half|full`). Prefix a price with
`!` to force non-veg, `^` to force veg, `?` for unspecified.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy

Import the GitHub repo in Vercel. The Next.js preset is detected automatically; every push to `main` redeploys.
