# Gavena Fits

Gavena Fits is a fashion store, style guide and journal. Gavena Fits handles customer orders directly on WhatsApp at +263 78 851 3666.

- `#/` is the landing page with Shop by Mood, wardrobe staples, the budget guide and About.
- `#/shop` is the catalogue. `?view=looks` opens full looks, and `?piece=<item-id>` opens an item.
- `#/investors` introduces investment, collaboration and stock partnerships.
- `#/investors/stock` lets suppliers select catalogue fits or items and prepare a WhatsApp proposal.
- `#/journal` contains 30 original articles with AI-generated editorial covers styled for Gavena Fits.

Buyers add pieces to their browser bag, review the WhatsApp draft and send it to Gavena Fits. Stock proposals are kept in memory until the visitor copies the draft or opens it in WhatsApp. There are no seller accounts, checkout APIs or GitHub database credentials required.

## Deploy on Cloudflare Workers

Use `npm run build` as the build command and `npx wrangler deploy` as the deploy command. Wrangler serves the static files in `dist/` using `wrangler.jsonc`. The matching-seller API from previous builds is retired.

## Run locally

Requires Node.js 24. `npm ci`, then `npm run dev` (http://127.0.0.1:3000). `npm run build` outputs a static site to `dist/`. `npm test` checks the catalogue data.

## Code map

- `src/data.js` – collections, looks, pieces, images, and each piece type's personality line
- `src/cart.js` – bag (localStorage) and the WhatsApp message builder
- `src/config.js` – Gavena Fits checkout and developer contact details
- `src/ui.jsx` – logo, header, footer, cards, piece/look popups, bag drawer
- `src/pages/Landing.jsx`, `src/pages/Shop.jsx`
- `src/style.css` – the design system (warm paper, Fraunces + Caveat + DM Sans, breathing organic shapes)
- `legacy/exhibition-v1/` – the original exhibition UI, kept for reference
