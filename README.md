# Gavena Fits

Clothes with character. Approved outfits for men and women, sourced from the best dealers in town.

A React + Vite storefront with seller accounts and guest checkout:

- `#/` – landing page: hero, our story ("Why Gavena Fits came about"), meet the cast, the approved standard, the edit (moods + fresh looks), how to order, men/women, FAQ.
- `#/shop` – every piece and every full look, with search, type, mood (`?c=<collection-id>`) and colour filters. `?view=looks` opens the looks tab.

- `#/sellers` – seller information and a link to register or log in.
- `#/sellers/register` – seller account and catalogue stock selection.

Customers add pieces to their **bag**, choose a seller who lists every item, then open a **WhatsApp draft** with the selected items and their links. Customers send the message and confirm prices, sizes and delivery in the chat.

## Seller storage

The local dev server uses `.runtime/sellers.json` for test accounts. It is ignored by Git and stays separate from the hosted database.

For hosting, run `npm run build` and `npm start` on a Node.js 24 host behind HTTPS. The Node server serves both the site and its same-origin seller API. Static-only hosting cannot run the signup and checkout API. Set these values in the host's server environment or its private `.env`:

- `SELLER_GITHUB_REPO` defaults to `thatboigung/gavena-fits`.
- `SELLER_GITHUB_BRANCH` defaults to `seller-data`. Create this branch in GitHub before using it. Keep it separate from deployment branches.
- `SELLER_GITHUB_TOKEN` is a fine-grained token limited to that repository with Contents read/write permission.
- `SELLER_DATA_KEY` is a stable, backed-up 32-byte base64 secret. Generate it with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`. Reuse it across restarts and replicas so existing records can be opened.

GitHub stores only the encrypted account file at `data/seller-accounts.enc`. Keep both credentials server-side. Passwords are salted and hashed. Seller phone ownership is self-declared during registration.

### Cloudflare Workers

Use `npm run build` as the build command and `npx wrangler deploy` as the deploy command. Wrangler uses `wrangler.jsonc` to serve `dist/` and run the seller API. Add `SELLER_GITHUB_TOKEN` and `SELLER_DATA_KEY` as Worker runtime secrets. Set `SELLER_GITHUB_REPO` or `SELLER_GITHUB_BRANCH` as Worker runtime variables if you use different values from the defaults above.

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
