# Gavena Fits

Clothes with character. Approved outfits for men and women, sourced from the best dealers in town.

A React + Vite site with two pages and no accounts:

- `#/` – landing page: hero, our story ("Why Gavena Fits came about"), meet the cast, the approved standard, the edit (moods + fresh looks), how to order, men/women, FAQ.
- `#/shop` – every piece and every full look, with search, type, mood (`?c=<collection-id>`) and colour filters. `?view=looks` opens the looks tab.

Customers add pieces (or a whole look) to their **bag**. The bag is saved on their device and sent to you as a ready-written **WhatsApp message**; prices, sizes and delivery are confirmed in the chat.

## Set your WhatsApp number

Edit `src/config.js` and set `WHATSAPP_NUMBER` to your number in international format, digits only (e.g. `263771234567`). If it is empty, WhatsApp opens and the customer chooses who to send to.

## Run locally

Requires Node.js 24. `npm ci`, then `npm run dev` (http://127.0.0.1:3000). `npm run build` outputs a static site to `dist/`. `npm test` checks the catalogue data.

## Code map

- `src/data.js` – collections, looks, pieces, images, and each piece type's personality line
- `src/cart.js` – bag (localStorage) and the WhatsApp message builder
- `src/config.js` – WhatsApp number
- `src/ui.jsx` – logo, header, footer, cards, piece/look popups, bag drawer
- `src/pages/Landing.jsx`, `src/pages/Shop.jsx`
- `src/style.css` – the design system (warm paper, Fraunces + Caveat + DM Sans, breathing organic shapes)
- `legacy/exhibition-v1/` – the original exhibition UI, kept for reference
