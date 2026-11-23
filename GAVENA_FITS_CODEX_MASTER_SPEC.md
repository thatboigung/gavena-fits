# GAvENa FIts — Artistic Design

> **Master product specification and Codex implementation brief**  
> Project: **GAvENa FIts**  
> Tagline: **Artistic Design**  
> Positioning: *A curated fashion discovery experience for people who see dressing well as an art form.*  
> Document status: Build-ready specification (v1)  
> Primary experience: **Vertical, scroll-driven outfit exhibitions + a curated buyer-to-seller WhatsApp marketplace.**

---

## 0. INSTRUCTIONS TO CODEX — READ FIRST

You are the lead product designer, creative developer, full-stack engineer, and quality assurance engineer responsible for implementing **GAvENa FIts** as a functioning, polished, responsive web application.

**Do not build a generic clothing store.** The product is a digital fashion exhibition and a controlled matching marketplace, with editorial art direction, sophisticated motion, and outfit-level discovery.

### Non-negotiable rules

1. **The page scrolls DOWN to reveal new full-screen fashion sections.** The central narrative motion is vertical, not a sideways hero carousel.
2. Every featured outfit has a **full-body styled figure/model** and a carefully arranged **breakdown of the constituent garments and accessories** (e.g., shirt, trousers, shoes, watch, bag, belt, eyewear). Only show the pieces actually present in or deliberately curated for that outfit.
3. Use user-provided outfit photos in `/public/reference-fits/` as **creative references and catalog inputs**. Inspect them, describe what is visible, and derive a structured outfit inventory. Do **not** claim a specific material, brand, item model, or color when it cannot be determined.
4. When supported by an available authorized image-generation tool/API, create **original, visually consistent catalog imagery**: model editorial shots, individual garment cutouts, and accessory cutouts. Do not copy a third-party photograph or identity, scrape shopping images without permission, or imply affiliation with brands.
5. If image generation is unavailable, **do not silently substitute random stock photos or pretend images were generated**. Build with the supplied assets and tasteful placeholders, generate a clear `image-generation-manifest.json`, and document exact missing outputs. The app must still run.
6. **No consumer login or account creation.** Browsing, searching, discovering sellers, and submitting a listing must work without an account.
7. Seller submissions do **not** automatically go live. A curated moderation workflow approves or rejects submissions. Only approved listings are searchable and public.
8. Seller submissions are allowed **only for item types explicitly present in the approved outfit catalog**. Validate this rule **on the server**, not only by disabling front-end controls.
9. Each approved seller listing contains at minimum: **item photo, item type/reference, asking price and currency, WhatsApp number**, and optional size, condition, location, description, and availability. Buyers reach sellers by tapping a WhatsApp CTA.
10. Don't build a checkout or platform payment gateway in v1. GAvENa FIts connects buyers and sellers; no cart/payment pipeline is needed.
11. Implement excellent mobile UX, fast loading, motion accessibility, privacy-conscious contact flows, and defensive security.
12. The public site has **no sign-in screens**. A private operator/admin interface can use server-side restricted access for moderation; this is not public user authentication.
13. Favor a functioning end-to-end product rather than an attractive static prototype. Avoid fake counts, dummy sellers presented as real, and buttons that do nothing.
14. Do not quietly change the name or visual direction: present branding exactly as **GAvENa FIts** and **Artistic Design**.

### Definition of success

A visitor opens a memorable art-directed landing page; scrolls vertically from one outfit aesthetic to the next; selects a figure or a garment/accessory; finds live, approved seller listings corresponding to that exact approved item type; and taps to contact a seller on WhatsApp. A prospective seller can submit an eligible item without an account and receive a moderation outcome through the operator's process.

---

## 1. PRODUCT VISION

### Brand identity

**Name:** GAvENa FIts  
**Signature:** Artistic Design  
**Proposed hero line:** *Style is an art form.*  
**Supporting copy:** *Discover carefully composed fits. Explore every detail. Find the pieces through selected sellers.*  
**Voice:** Confident, minimal, editorial, cultured, intentional; never noisy or aggressively salesy.

### What this product is

- **An outfit gallery:** aspirational full-look styling organized into art-directed fashion categories.
- **A fit breakdown:** each featured figure is paired with separate cards/cutouts for the actual outfit pieces and accessories.
- **A reference-driven catalog:** curated outfits define which styles and item types are eligible for listing.
- **A selective marketplace:** sellers propose matching pieces; the platform reviews them for fit, relevance, image quality, and authenticity before publication.
- **A direct-contact bridge:** buyers communicate with sellers on WhatsApp to confirm availability, shipping, price, and purchasing terms.

### What it is not

- Not an open classified-ads platform where anyone can list anything.
- Not a generic grid of thousands of unrelated products.
- Not a marketplace with a checkout, escrow, shipping fulfillment, or account dashboard in v1.
- Not an AI fashion classifier that claims to know brands or item provenance from appearance alone.

### Audience

Style-conscious shoppers who value cohesive outfits and carefully selected garments, accessories, and styling inspiration. Begin with men’s look categories (including **Clean Outfits for Men**), but model the data generically so women’s, unisex, and other editorial collections can be added without rewriting the app.

---

## 2. VISUAL DIRECTION AND ART DIRECTION

### Creative intent

Create the feeling of a premium digital fashion magazine crossed with a 3D-ish product exhibition: larger-than-life outfit imagery, generous negative space, large typographic labels, cinematic transitions, fine-grained item details, subtle perspective and parallax, and restrained editorial UI.

### Style system

| Element | Direction |
|---|---|
| Backgrounds | Bone/ivory, warm off-white, charcoal/ink; each section may have its own complementary muted background |
| Typography | Elegant editorial display type paired with a modern precise sans-serif; use legally available web fonts |
| Colors | Base: `#F4F1EB` ivory, `#121212` ink, `#93897E` taupe, `#D8D0C5` stone; subtle accent allowed per collection |
| Layout | Oversized model, asymmetric item clusters, generous margins, gallery-style whitespace |
| Motion | Vertical reveal, scrubbed parallax, refined scale, controlled fades, gallery transitions |
| UI | Thin lines, minimal borders, pill filters, restrained buttons, compact editorial annotations |
| Image treatment | Clean studio/model editorials, consistent lighting, isolated product accessories where appropriate |
| Texture | Optional subtle grain, never distracting |

Do not implement a loud green/gradient template, neon glows, cartoon icons, or default e-commerce cards. Design should still be accessible, readable, and usable.

### Suggested type hierarchy

- Masthead / hero display: 64–130px desktop (fluid), 44–64px mobile.
- Section title: 48–96px desktop (fluid), 32–56px mobile.
- Small uppercase category labels with intentional tracking.
- Product and price text prioritized for readability, not stylized beyond recognition.

### Brand mark

Type-driven **GAvENa FIts** wordmark and understated `Artistic Design` subline. Implement as text/CSS initially so it remains crisp, accessible and easy to revise. No unauthorized designer logos.

---

## 3. LANDING PAGE — THE CORE EXPERIENCE

### 3.1 Page structure

1. **Minimal fixed or sticky header** — left wordmark; right `Explore Fits`, `Find Pieces`, `List an Item`, optional menu; mobile condensed.
2. **Opening editorial intro** — strong full-screen or near-full-screen hero, bold creative statement, single powerful styled model visual, downward scroll cue.
3. **Scroll-driven outfit-category chapters** — vertically stacked, approximately viewport-height presentations, each with a featured figure, category name, mood descriptor, and curated items/accessories.
4. **Fit-level expansion** — selecting a look reveals its detailed composition and shopping-match affordances.
5. **Find pieces section** — search and filters scoped to approved item taxonomy and active listings.
6. **List a matching piece section** — explain that only approved catalog pieces are eligible, then offer submission.
7. **Footer** — brand manifesto, moderation policy, safety guidance, contact and legal links.

### 3.2 Vertical storytelling behavior

The signature interaction is **vertical**, corresponding to the visitor's ordinary downward scrolling.

At each major chapter:

- The category heading enters as the previous section recedes.
- A full-height model/figure becomes the focal point.
- Item cutouts (top, pants, shoes, accessories) emerge **around** the figure on a staggered vertical reveal.
- Item labels and connector lines (if used) appear only after the figure is established.
- As the viewer scrolls further, the pieces gently spread, separate, or reposition, exposing the fit breakdown.
- The next fashion category enters **from below**, replacing the former stage in a seamless, composed transition.
- The entire progression follows **scroll position**, not a rapid automatic slideshow.

**Important:** A smaller horizontal scroller *inside* a product list is allowed if necessary, but the category-to-category landing-page narrative must remain **vertical**.

### 3.3 Motion implementation guidelines

Use semantic document scrolling, CSS transforms, IntersectionObserver, and a well-supported animation library such as Motion for React / Framer Motion; if ScrollTrigger is used, check its current license and integration. Avoid fragile, scroll-hijacking implementations.

Recommended choreography (tune visually):

1. `0–20%`: title fades/slides into view, hero figure scales subtly from ~0.96 to 1.
2. `20–55%`: individual clothing cutouts reveal in small staggered steps, with 12–45px offset and opacity transitions.
3. `55–80%`: model stays visually stable while item names/prices/`Find this piece` controls become available.
4. `80–100%`: chapter hands off to the next category through vertical movement and a soft crossfade/clip transition.

Motion should feel premium; no exaggerated bounce or constant spinning. For touch devices, choose stable threshold-based transitions rather than costly continuous scroll effects where needed.

### 3.4 Reduced motion

Honor `prefers-reduced-motion: reduce`: disable scroll scrubbing and parallax, show all content in normal vertical flow with simple/no transitions. All controls must remain reachable by keyboard and usable without animations.

### 3.5 Outfit category examples

These are **seed categories**, not a fixed list. User-supplied reference fits should control what is eventually featured.

| Category | Mood | Typical pieces (illustrative, not assumed from reference images) |
|---|---|---|
| Clean Outfits for Men | Polished, understated, crisp | Shirt/knit, tailored pants, loafers/sneakers, watch, belt |
| Minimal Streetwear | Relaxed, deliberate silhouette | Oversized top, trousers/denim, sneakers, cap, bag |
| Smart Casual | Everyday elevated dressing | Knit/polo, chinos/trousers, leather shoes, watch |
| Contemporary Formal | Tailoring with a modern edge | Blazer, shirt, tailored pants, dress shoes, accessories |
| Creative / Artistic Fits | Expressive styling | Statement layers, distinctive pants, unique accessories |

For launch, prioritize **quality over quantity**: 3–5 exceptional category chapters with 1–3 curated looks each are preferable to 20 unfinished categories. No category should appear populated unless genuine reference or explicitly approved placeholder content exists.

### 3.6 Figure + outfit-piece layout

Desktop concept:

```text
+--------------------------------------------------------------------------+
| GAvENa FIts                       Explore Fits  Find Pieces  List an Item |
|                                                                          |
|  01 / CLEAN OUTFITS                                                    |
|  The art of                                                             |
|  looking effortless.               [ WATCH ]                             |
|                                   [ item tag ]                          |
|                       [TOP]          FULL-BODY           [BAG]          |
|                     [card]          STYLED MODEL        [card]          |
|                                                                          |
|                      [PANTS]                           [SHOES]         |
|                      [card]                            [card]          |
|                                                                          |
|                         Explore this fit  ↓                              |
+--------------------------------------------------------------------------+
      ↓ downward scroll => pieces reveal => next category emerges ↓
```

On mobile, do not cram floating product cards around a tiny model. Use a cinematic model stage followed by an organized 2-column item gallery or vertically arranged cards, all within ordinary page scrolling.

### 3.7 User interactions

- Clicking the featured figure or `Explore this fit` opens `/fits/[slug]` or an accessible in-page expanded view.
- Clicking an outfit piece goes to `/pieces/[slug]` with imagery, clear description, relevant approved seller listings, and contact actions.
- If no sellers currently match the piece, show `No approved sellers for this piece yet` with an option for an eligible seller to submit a matching listing. Never show fabricated sellers.
- Hover reveals precise details on desktop, but all information must also be available by click/tap.
- Smooth page navigation must not block back navigation or keyboard usage.

---

## 4. REFERENCE IMAGES — HOW CODEX MUST PROCESS THEM

### 4.1 Input conventions

The owner will place look photographs and optional product photos in the repository:

```text
public/
  reference-fits/
    clean-outfits/
      clean-01.jpg
      clean-02.png
    minimal-streetwear/
      street-01.webp
    smart-casual/
      smart-01.jpg
    creative-fits/
      artistic-01.png
  generated/
    looks/
    pieces/
    accessories/
  placeholders/
```

Folders and file names are examples; discover actual files and retain stable mappings. Do not silently delete or replace original reference images.

### 4.2 Required analysis workflow

For each supplied reference image:

1. Read the image visually with a **vision-capable tool/model available to Codex**; do not merely derive attributes from filenames.
2. Determine its category (or propose one for human approval if uncertain).
3. Record observable composition: model pose, silhouette, framing, camera angle, lighting, palette, background, and editorial style.
4. Identify each **visibly discernible** garment and accessory. Example: top, outerwear, trousers, shoes, watch, necklace, sunglasses, bag, belt, headwear.
5. For each identified piece: assign a controlled item type, visible color(s), silhouette, optional pattern, position on model, and confidence/uncertainty notes.
6. If an item is obscured or uncertain, mark `needsReview` rather than inventing it. Never infer invisible accessories or logos.
7. Draft the fit title, a short editorial description, and specific piece descriptions.
8. Save a structured inventory to `data/fit-manifest.json` (schema below).
9. Produce an image-generation request manifest for each desired output.
10. Present a concise reference-analysis summary in the repository's `REFERENCE_ANALYSIS.md` so the owner can review/correct it.

Example analysis schema (illustrative):

```json
{
  "referenceId": "clean-01",
  "sourcePath": "/reference-fits/clean-outfits/clean-01.jpg",
  "categorySlug": "clean-outfits",
  "fitSlug": "clean-01",
  "title": "Ivory & Stone",
  "description": "A restrained, tailored composition.",
  "observedPalette": ["ivory", "stone", "black"],
  "modelComposition": {
    "pose": "standing, front three-quarter view",
    "background": "plain studio backdrop",
    "lighting": "soft directional studio lighting"
  },
  "pieces": [
    {
      "slug": "clean-01-trousers",
      "type": "trousers",
      "displayName": "Tailored Trousers",
      "visibleColors": ["stone"],
      "description": "Straight-leg trousers; exact fabric unknown",
      "needsReview": false,
      "imagePath": null
    }
  ],
  "needsHumanReview": true
}
```

**The above object is an example, not an assertion about any actual photograph.** Never enter example observations into the live catalog unless they correspond to real images or owner-approved seed content.

### 4.3 Image generation requirements

Preferred final output set for every approved look:

- **One vertical full-body fashion editorial** (`3:4` or `4:5`) for the figure/model.
- **One isolated clean product image per visible clothing piece**, on transparent or neutral background (depending on generator capability).
- **One isolated accessory image per visible accessory** (watch, bag, belt, jewelry, glasses, etc.).
- **Optional alternate close-up** for texture/detail, only when the look supports it.
- **Responsive variants** in optimized WebP/AVIF where possible.

Generated images must be original assets inspired by **outfit styling and visual structure**, not direct duplications of the reference photography. Avoid reproducing identifiable people without appropriate authorization. If a third-party brand/logo is visible, do not invent or reproduce it for a generated product depiction.

**Visual continuity requirement:** a jacket shown beside the model must look like the jacket worn by that model in the same curated look. Match observable colors, silhouettes, patterns and accessories as closely as supported by the reference; review mismatches rather than hiding them. Do not portray generated visualizations as actual seller-item photos.

### 4.4 Tool availability and permissions

Codex may not automatically have access to an image generator or a vision-capable endpoint. Therefore:

- Inspect available tools and environment first.
- If available, use an authorized image-generation integration and respect its costs/usage limits.
- Never hardcode API keys. Use environment variables and a server-only script where appropriate.
- Do not pretend a text-only code generator can generate true photographic assets without an image model/tool.
- If no suitable tool exists, create `data/image-generation-manifest.json` containing **ready-to-use creative prompts, input reference paths, intended filenames and status `pending`**. Render from supplied references (if licensed/authorized) or explicit placeholders until images are supplied.
- Record generation provenance and license/usage notes. Keep editorial/generated images separate from seller-uploaded actual-item images.

Example output manifest entry:

```json
{
  "fitSlug": "clean-01",
  "assetRole": "model-editorial",
  "referencePath": "/reference-fits/clean-outfits/clean-01.jpg",
  "destination": "/generated/looks/clean-01-model.webp",
  "aspectRatio": "4:5",
  "prompt": "Original premium editorial fashion photograph ... [fill from actual observed outfit]",
  "status": "pending",
  "requiresHumanReview": true
}
```

### 4.5 Prompt template for editorial image generation

```text
Create an ORIGINAL high-end fashion editorial catalog photograph for
GAvENa FIts — Artistic Design.
Use the authorized reference as inspiration for the VISIBLY OBSERVABLE
outfit composition only: [observed garments, colors, silhouettes,
accessories]. Maintain consistent styling across this look's model
photograph and separate product illustrations. Full-body adult fashion
model, art-directed studio scene, premium natural fabric details,
sophisticated pose, controlled directional soft light, muted editorial
color palette, clean background, luxury design magazine quality.
Vertical 4:5 framing; leave negative space for web UI overlays.
No text, watermarks, invented brand logos, or unauthorized likeness.
```

For separate product assets, describe the exact **observed piece**, cutout framing, angle, color, silhouette, background/transparency requirement, and stylistic lighting. Do not guess product brands or manufacturing specifics.

---

## 5. DISCOVERY AND SEARCH EXPERIENCE

### 5.1 Core journey

**Landing look → outfit detail → individual piece → approved sellers → WhatsApp**.

A visitor seeing an appealing pair of pants in a curated fit can tap those pants and receive seller offers for the **matching approved pants type**. They should not have to search the whole internet or scroll unrelated listings.

### 5.2 Main navigation

- `Explore Fits`: scroll to curated looks or go to `/fits`.
- `Find Pieces`: `/pieces` searchable taxonomy and listings.
- `List an Item`: `/sell` submission and guidelines.
- `About`: brand positioning, curation standards, safety.

### 5.3 Fit page `/fits/[slug]`

Show:

- Editorial figure/model image.
- Category, look name, short aesthetic notes.
- A labeled **composition of all approved constituent pieces**.
- Gallery of product/accessory images.
- Each piece is independently clickable with `Find this piece`.
- Optional related fits, based only on real approved catalog relationships.

### 5.4 Piece page `/pieces/[slug]`

Show:

- Canonical approved piece type and the associated curated outfit(s).
- Editorial/generated reference image, clearly labeled `Style reference` if not a real sale item.
- Human-readable description of intended style, color, and silhouette.
- Approved active seller listings matching that piece and filters.
- Filters: size (when available), color, condition, price range, location, currency (no unverified FX conversion), availability.
- Sort: newest, price low-to-high, price high-to-low; default to relevance/recency.
- Zero-result state with no fictional inventory.

### 5.5 Catalog taxonomy and matching

Use an **approved taxonomy** (top / shirt / knitwear / jacket / blazer / trousers / denim / shoes / watch / bag / belt / sunglasses / jewelry / etc.) and **specific `approvedPieceId` references**, not free-text seller-created categories.

Allow a seller to select only a piece that the curator has made **listing-eligible**. If a reference image contains a style of pants but there are no approved `Piece` records, that item cannot be listed until approved by the curator.

Matching levels:

- **Exact catalog reference**: listing is attached to `approvedPieceId`.
- **Optional editorial attributes**: approved colors, silhouettes, style descriptors and sizes allow finer filtering.
- Do not imply an item is an identical brand/product just because it looks similar. Use wording such as **`Matches this style`** or **`Seller offers for this piece type`** unless exact manufacturer/model identity has been independently verified.

---

## 6. SELLER-SUBMISSION FLOW — NO PUBLIC LOGIN

### 6.1 Seller flow

1. Seller visits `/sell`.
2. Seller chooses a **specific approved fit piece** from a visual selector (search/category/fit navigation).
3. Seller uploads a genuine photo of the **actual item offered for sale**.
4. Seller enters the asking price, selects currency, and provides their WhatsApp number.
5. Seller can optionally enter size, condition, location, short description, and quantity/availability.
6. Seller explicitly agrees that the listing and their WhatsApp number will be publicly visible **after approval**, and accepts marketplace guidelines.
7. Form uses anti-spam protections; valid submission is stored in status `pending`.
8. Show a confirmation page with a random reference ID, **without implying approval or publication**.
9. Operator reviews the listing and approves/rejects or asks for correction through available contact methods.
10. Once approved, it appears on the relevant piece page and in search.

### 6.2 Mandatory fields

- Approved piece ID selected from live catalog.
- Real seller item photo (not a generated editorial image).
- Price as a valid positive decimal or integer with explicit currency.
- WhatsApp number with country code.
- Seller's acknowledgment of publicity and guidelines.

Optional fields: display name, size, color, condition, city/region, short description, availability.

**Initial geographic assumption:** Zimbabwe-first experience with selectable currencies such as USD and supported regional currencies; make geography/currency configurable. Do not assume a currency from IP geolocation. Zimbabwe number entry may use `+263` as an example, but allow valid international-format numbers.

### 6.3 What "only specific sellers" means

**No open publishing.** Anyone may *apply* with an eligible item, but **only platform-approved offers** become public. Optional later enhancement: maintain an internal seller quality/approval record for consistent sellers, but do not require shoppers or applicants to create accounts.

Curation criteria:

- The item falls under a currently approved `Piece`.
- Seller-provided photo represents the actual offered product.
- Images are legible, clear, and not stolen/obviously misleading.
- Style, color, silhouette and item details reasonably match the approved catalog reference.
- Price and WhatsApp number are present and plausible.
- No counterfeit or otherwise prohibited merchandise.
- Duplicate/spam submissions rejected.

Do **not** market curated listings as authenticated or guaranteed unless there is an actual verification process.

### 6.4 WhatsApp interaction

Use a clickable URL of the form:

```text
https://wa.me/<international-digits-only>?text=<URL-encoded-message>
```

Sample message:

```text
Hi, I found your listing on GAvENa FIts.
I'm interested in: [item title]
Listing reference: [public listing reference]
Is it still available?
```

Always normalize WhatsApp phone numbers on the server (e.g. E.164 through a proven parsing library) and construct the message using proper URL encoding. Open via a normal safe link; the buyer must intentionally tap the CTA. Do not send unsolicited WhatsApp messages or expose WhatsApp API credentials in frontend code.

### 6.5 Buyer safety and seller privacy

- Say explicitly that the buyer and seller transact **independently** and GAvENa FIts does not process payments in v1.
- Provide a visible `Report listing` mechanism, plus admin hide/takedown.
- Display basic buyer advice: independently inspect details, meet safely, confirm terms, beware prepayment scams.
- Confirm sellers understand their contact number is **public** on approved listings; allow a simple removal/correction request without requiring an account.
- Retain only necessary seller data; publish a concise privacy policy and deletion/contact process.
- Do not expose phone numbers for pending or rejected listings through the API or public pages.

---

## 7. DATA MODEL

Choose a maintainable relational database. The preferred implementation is **PostgreSQL with Prisma** (or Drizzle if it is already established in the repository). Keep application-level validation separate from database constraints.

### 7.1 Entities

**Category**

- `id`, `slug` (unique), `name`, `subtitle`, `description`
- `heroImagePath`, `themeColor`, `sortOrder`, `isPublished`
- `createdAt`, `updatedAt`

**Fit**

- `id`, `slug` (unique), `categoryId`, `title`, `editorialDescription`
- `referenceImagePath`, `modelImagePath`, `imageProvenance` (`original|generated|reference|placeholder`)
- `paletteJson`, `sortOrder`, `isPublished`, `createdAt`, `updatedAt`

**Piece** (curator-approved catalog element)

- `id`, `slug` (unique), `fitId`, `categoryId`
- `type` (enum or controlled slug), `displayName`, `editorialDescription`
- `imagePath`, `imageProvenance`, `visibleColorsJson`, `silhouette`, `attributesJson`
- `placementJson` (for desktop editorial composition)
- `sortOrder`, `isListingEligible`, `isPublished`
- `createdAt`, `updatedAt`

**Listing**

- `id` (random UUID), `publicReference` (nonsequential, safe short ID)
- `pieceId` (mandatory FK to an approved piece), `title`, `description`
- `priceMinorUnits` (integer), `currencyCode` (ISO 4217), `size`, `color`, `condition`, `locationText`
- `sellerDisplayName`, `whatsappE164`
- `actualItemImagePath` (upload, **not** editorial image)
- `status` (`pending|approved|rejected|hidden|sold|expired`)
- `moderationNotes` (private), `createdAt`, `updatedAt`, `approvedAt`, `expiresAt`
- `sellerConsentAt`, `reportCount` (optional; ensure abuse-resistant)

**ListingReport**

- `id`, `listingId`, `reason`, `details`, `createdAt`, `reviewStatus`
- Add throttling and prevent reports from being used for unbounded spam.

**ModerationEvent**

- `id`, `listingId`, `action`, `reason`, `actor`, `timestamp`
- Admin-only audit log.

### 7.2 Integrity rules

- Every Listing belongs to an existing Piece.
- A `pending` submission is allowed only when the target Piece is `isPublished = true` **and** `isListingEligible = true` at submission time.
- Only `approved` listings are returned in public listing queries.
- If a Piece becomes inactive, remove linked listings from public results until reviewed.
- Store price in integer minor currency units, not floating-point arithmetic; display with correct currency formatting.
- Every photo upload gets randomized storage filename, file type inspection, size limit, and access control; never use seller-supplied path directly.
- Unknown attributes must be nullable or explicitly flagged for owner review.

### 7.3 Seed strategy

Seed only actual curated categories/fits/pieces from the reference manifest. Use a small **clearly marked development-only demo seed** when owner images are not supplied, and never surface a fake seller/WhatsApp listing as real in production.

---

## 8. ROUTES AND PAGES

| Route | Function | Public? |
|---|---|---|
| `/` | Vertical editorial landing experience | Yes |
| `/fits` | Browse curated fit collections | Yes |
| `/fits/[slug]` | Detailed outfit composition | Yes |
| `/pieces` | Approved pieces directory/search | Yes |
| `/pieces/[slug]` | Style reference and approved seller matches | Yes |
| `/sell` | Seller submission (no account) | Yes |
| `/sell/success` | Confirmation/ref number | Yes |
| `/about` | Manifesto, curation method, buyer guidance | Yes |
| `/privacy` | Data and phone-number handling policy | Yes |
| `/terms` | Marketplace rules/disclaimer | Yes |
| `/report/[reference]` | Report listing / request review | Yes |
| `/admin` | Queue summary | Restricted |
| `/admin/listings` | Review/approve/reject/hide listings | Restricted |
| `/admin/catalog` | Manage categories, fits, approved pieces | Restricted |
| `/api/listings` | Public GET approved listings; controlled POST submissions | Split behavior |
| `/api/pieces` | Public GET published/eligible catalog pieces | Yes |
| `/api/report` | Submit a report, abuse-protected | Yes |
| `/api/admin/...` | All moderation and catalog mutations | Restricted |

Do not expose administrator functionality as a public unprotected API. Public app must not display login prompts; operator-only access can be via an admin access method protected by real server-side authentication and authorization.

---

## 9. RECOMMENDED TECH STACK

Default to the following if the repository has no established architecture:

- **Frontend:** Next.js (current stable, App Router), React, TypeScript.
- **Design:** Tailwind CSS, well-organized CSS variables/design tokens; optional accessible UI primitives.
- **Motion:** Motion for React / Framer Motion + CSS / IntersectionObserver. Use the current supported API.
- **Database:** PostgreSQL with Prisma ORM.
- **Assets:** Next.js Image, WebP/AVIF optimization, responsive image sizes; server-side object storage for uploads.
- **Storage:** S3-compatible bucket or Supabase Storage with separate editorial and seller-item buckets.
- **Forms:** React Hook Form + Zod or equivalent accessible form patterns.
- **Phone parsing:** Established international phone validation library.
- **Abuse protection:** server-side rate limits, bot challenge if needed, upload checks.
- **Hosting:** Vercel or another reliable Next.js host, with hosted PostgreSQL and object storage.
- **Testing:** Vitest + React Testing Library for units; Playwright for main journeys.

**Adapt to the existing repo rather than wiping a working project.** Check runtime versions and dependencies before locking specific package versions. Do not add fragile dependencies solely for visual flourish.

---

## 10. FILE STRUCTURE (SUGGESTED)

```text
app/
  page.tsx
  layout.tsx
  globals.css
  fits/page.tsx
  fits/[slug]/page.tsx
  pieces/page.tsx
  pieces/[slug]/page.tsx
  sell/page.tsx
  sell/success/page.tsx
  about/page.tsx
  privacy/page.tsx
  terms/page.tsx
  report/[reference]/page.tsx
  admin/page.tsx
  admin/listings/page.tsx
  admin/catalog/page.tsx
  api/listings/route.ts
  api/pieces/route.ts
  api/report/route.ts
  api/admin/...
components/
  brand/Wordmark.tsx
  layout/Header.tsx
  layout/Footer.tsx
  editorial/IntroHero.tsx
  editorial/VerticalFitStory.tsx
  editorial/FitChapter.tsx
  editorial/ModelStage.tsx
  editorial/PieceFloatingCard.tsx
  editorial/ScrollProgress.tsx
  editorial/ReducedMotionFitChapter.tsx
  catalog/FitCard.tsx
  catalog/PieceCard.tsx
  catalog/PieceFilters.tsx
  marketplace/ListingCard.tsx
  marketplace/WhatsAppContactButton.tsx
  marketplace/ListingSubmissionForm.tsx
  marketplace/PhotoUpload.tsx
  admin/ModerationQueue.tsx
lib/
  db.ts
  catalog.ts
  listings.ts
  currency.ts
  whatsapp.ts
  upload.ts
  rate-limit.ts
  validation.ts
  admin-auth.ts
prisma/
  schema.prisma
  seed.ts
public/
  reference-fits/
  generated/looks/
  generated/pieces/
  generated/accessories/
  placeholders/
data/
  fit-manifest.json
  image-generation-manifest.json
scripts/
  analyze-reference-fits.ts
  prepare-image-prompts.ts
  verify-assets.ts
REFERENCE_ANALYSIS.md
README.md
.env.example
```

You may improve directory naming, but preserve a clear separation between editorial media, public sale listings, admin moderation, and reference inputs.

---

## 11. API REQUIREMENTS

### `GET /api/pieces`

Query only published pieces. Support category/type/search pagination. Do not return private moderation fields.

### `GET /api/listings?pieceId=...`

Return only approved, active, non-expired listings whose pieces remain public. Include safe public fields and the contact URL or supported public contact number only as intended by seller consent. Support filters and pagination.

### `POST /api/listings`

Server-validate request and file upload. Requirements:

1. Rate limit by IP/session fingerprint with privacy-conscious retention.
2. Confirm piece exists, is published, and accepts listings.
3. Validate price/currency/phone/image/description lengths and consent.
4. Verify upload MIME by content sniffing, file size, and allowable formats; strip unnecessary metadata where possible.
5. Store photo safely in an object store; never trust public URL input as proof of upload.
6. Create `pending` listing atomically.
7. Return a non-sensitive confirmation reference; do not expose admin metadata.
8. Use proper errors with actionable form messages.

### Moderation APIs

Require a server-verified admin session or equivalent protected operator mechanism for every endpoint. Never treat hidden URLs, client-side flags, environment variables embedded in browser JS, or obscured UI as authentication.

### Reports and removal

Implement spam-resistant `POST /api/report`. Support takedown and correction requests through a documented channel. Avoid requiring an account to request removal; the operator may verify ownership privately before editing a listing.

---

## 12. DETAILS THAT MAKE THE EXPERIENCE SPECIAL

Build these into the editorial experience if performance and accessibility allow:

- **Section index / progress rail:** `01 / CLEAN`, `02 / STREET`, etc., updates while scrolling down.
- **Outfit anatomy:** subtle connector strokes that trace each cutout back to the area it represents on the model; hide on mobile if cluttered.
- **Transition typography:** category titles transition like pages in a fashion magazine.
- **Real-world item context:** each piece card distinguishes `Style reference` from `Seller's actual photo`.
- **Deliberate microinteractions:** refined card hover, cursor feedback, button transitions, and focus states.
- **Theme shifts by chapter:** background color fades between restrained palettes, without reducing contrast.
- **Editorial numbering:** `LOOK 001`, `PIECE 03 / 06`, etc.
- **Page restoration:** navigating back from piece details returns the visitor near the previous look.
- **Meaningful loading:** tasteful skeletons, no giant blocking animation or perpetual splash screen.

Avoid fake 3D if it distorts products. A convincing 2D/2.5D composition with exceptional art direction is better than a buggy Three.js scene.

---

## 13. RESPONSIVENESS AND ACCESSIBILITY

- **Mobile-first usability**, desktop-level visual ambition.
- Screen widths to test: approximately 320, 375, 390, 768, 1024, 1440, and wide desktop.
- Desktop figure stage can use floating item composition; mobile uses a full-bleed or portrait stage plus legible item cards.
- 44px-ish comfortable tap targets, visible focus outlines, logical heading hierarchy, descriptive alt text.
- All content and actions usable with keyboard and screen reader.
- No essential detail accessible on hover only.
- Provide enough text/background contrast even when photos overlap.
- Respect reduced-motion and data-saving preferences where technically feasible.
- Avoid scroll-jank; use GPU-friendly transforms/opacity, lazy load below-the-fold media and keep layout sizes stable.

---

## 14. SECURITY, MODERATION, AND PRIVACY

This is a marketplace with contact information and user-generated uploads. Treat it as a real web application.

1. **Server-side permission checks** for all catalog mutations and moderation decisions.
2. **No public authentication ≠ no backend security.** Seller form is anonymous but strictly validated and rate-limited.
3. Prevent malicious uploads, XSS, injection, cross-site request misuse and accidental disclosure of private moderation data.
4. Validate and normalize phone number; don't render the unvalidated seller input as an executable URL.
5. Publicly display only the data the seller expressly consented to publish.
6. Pending/rejected/suspended entries must be invisible to unauthenticated searches and detail endpoints.
7. Allow fast unpublishing of suspicious listings, plus report handling and audit logs.
8. Do not make statements like `Verified seller`, `Authentic luxury`, or `Guaranteed` without an actual substantiating process.
9. Include clear guidelines against counterfeit, stolen, misleading, prohibited, or unauthorized inventory.
10. Protect admin endpoints, secrets, storage credentials, and private review notes.
11. Provide consent language and a privacy/deletion pathway compliant with applicable law; seek local legal review before production launch.
12. For minors and other vulnerable buyers, use appropriate safety wording and do not create an age-restricted product section.

---

## 15. ENVIRONMENT VARIABLES

Provide `.env.example` with placeholders, such as:

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB"
DIRECT_URL="postgresql://USER:PASSWORD@HOST:5432/DB"
OBJECT_STORAGE_BUCKET=""
OBJECT_STORAGE_ENDPOINT=""
OBJECT_STORAGE_REGION=""
OBJECT_STORAGE_ACCESS_KEY_ID=""
OBJECT_STORAGE_SECRET_ACCESS_KEY=""
ADMIN_AUTH_SECRET=""
# Optional, only if image generation is genuinely integrated:
IMAGE_GENERATION_API_KEY=""
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Do not expose DB credentials, object-storage credentials, image-generation tokens, or admin secrets via any `NEXT_PUBLIC_` variable. Document each variable and a secure production setup.

---

## 16. IMPLEMENTATION PLAN — EXECUTE IN THIS ORDER

### Phase 1 — Inspect and initialize

- Inspect repository and installed tooling. Preserve useful existing code.
- Create application shell, design tokens, header, typography, metadata, footer.
- Create database schema/migrations and `.env.example`.
- Ensure local dev/build/test commands execute.

**Exit criteria:** functional Next.js shell and documented environment setup.

### Phase 2 — Reference image analysis and catalog

- Discover all supplied `/public/reference-fits/` imagery.
- Visually analyze with available vision capabilities; identify each look's actual pieces and accessories.
- Write `REFERENCE_ANALYSIS.md`, `data/fit-manifest.json`, and asset-generation manifest.
- If generation is available and authorized, generate approved original editorial and piece assets. Otherwise leave pending outputs honestly documented and the UI functional with available references/placeholders.
- Seed only approved catalog categories/fits/pieces.

**Exit criteria:** catalog has traceable reference-to-fit-to-piece relationships and an audit-friendly image manifest.

### Phase 3 — Editorial landing experience

- Build intro and 3–5 high-quality vertical category chapters or as many valid references as provided.
- Add scroll-reveal model and accessory composition, progress index and reduced-motion variant.
- Build accessible fit detail routes and functioning piece links.

**Exit criteria:** desktop/mobile storytelling feels like a polished vertical fashion exhibition rather than a horizontal product carousel.

### Phase 4 — Search and listing discovery

- Build searchable piece directory, `/pieces/[slug]`, filtering and seller results.
- Implement WhatsApp deep links with exact listing reference and correct phone encoding.
- Build trustworthy empty states, loading and error states.

**Exit criteria:** a visitor can navigate from outfit to an actual approved listing and initiate WhatsApp contact.

### Phase 5 — Anonymous seller applications

- Implement reference-locked piece selection.
- Actual-item photo upload, input validation, WhatsApp phone, pricing and explicit consent.
- Server-side rate limit and spam defenses.
- Pending-submission creation and confirmation.

**Exit criteria:** an anonymous seller can propose only an eligible piece, and submission never bypasses review.

### Phase 6 — Restricted admin moderation

- Add secure operator-only sign-in/access for `/admin` without creating public account flows.
- Review queue with seller photos, reference comparison, approve/reject/hide and audit events.
- Curator ability to manage which pieces are eligible and published.
- Reporting and takedown handling.

**Exit criteria:** a real end-to-end review workflow controls what buyers see.

### Phase 7 — Polish and ship

- Test responsive layouts, mobile performance, SEO metadata, Open Graph previews and structured data where appropriate.
- Accessibility and reduced-motion review.
- Security test API boundaries and media upload edge cases.
- Provide deployment instructions and known limitations.

**Exit criteria:** production-ready build and clear deployment README; no fake features or unreviewed listings.

---

## 17. USER STORIES AND ACCEPTANCE TESTS

### Story A — Explore a clean outfit

**Given** a published clean-outfit chapter, **when** a visitor scrolls downward, **then** the model becomes visible first, the constituent pieces reveal gracefully, and the visitor can tap any clothing/accessory piece to view its dedicated page.

### Story B — Find matching pants

**Given** a published trousers piece and a real approved seller listing for it, **when** the visitor taps the trousers from the fit composition, **then** they reach a page with matching approved seller offers, relevant images, price/currency, and contact CTA.

### Story C — WhatsApp contact

**Given** an approved listing with a valid WhatsApp number, **when** the visitor taps `Message seller on WhatsApp`, **then** a valid wa.me link opens with an encoded, useful item and listing reference message.

### Story D — Restricted listing taxonomy

**Given** a piece that is not published/eligible, **when** an anonymous user attempts a direct API submission referencing its ID, **then** the server rejects it. A submitted arbitrary item type must not create a new piece.

### Story E — Moderation

**Given** a new valid submission, **then** it is `pending` and invisible on public pages. Only a restricted authorized admin action can make it `approved` and public.

### Story F — Real seller imagery

**Given** a listing submission, **then** the actual seller-item photo is stored distinctly from all editorial/reference/generated imagery and appears as that listing's photo only after approval.

### Story G — No public accounts

**Given** a shopper or seller, **then** they can browse, contact, and submit eligible listings without seeing a login/signup barrier. Admin access stays protected separately.

### Story H — Graceful missing imagery

**Given** that an image-generation tool is unavailable, **then** the app still builds, uses existing permitted assets/placeholders, lists missing assets in its manifest, and does not claim generated work was completed.

### Story I — Reduced motion

**Given** `prefers-reduced-motion`, **then** every fit, label, action, and item remains visible and operable without scroll animation.

### Story J — Abuse cases

- Invalid or private listing status never appears publicly.
- Malicious file upload is rejected.
- Invalid/unsafe WhatsApp number cannot form a dangerous CTA.
- Repeated anonymous submissions can be throttled.
- Unprotected admin requests fail.
- Listings for disabled pieces are hidden from search.

---

## 18. DESIGN AND ENGINEERING QUALITY BAR

The homepage should be worthy of a creative agency portfolio, but the marketplace should work like a dependable real product.

### Visual review checklist

- [ ] Brand typography feels authored and distinct.
- [ ] **Vertical** story dominates the landing page.
- [ ] Strong model imagery and separate piece breakdown per look.
- [ ] Watches and other **actually present** accessories receive their own visuals and affordances.
- [ ] No unrelated stock images, fabricated products, or accidentally repeated pieces.
- [ ] Desktop and phone layouts are both intentional.
- [ ] Animations are refined, smooth and restrained.

### Functionality checklist

- [ ] Every featured piece leads somewhere useful.
- [ ] Empty catalog/listing states are truthful.
- [ ] Seller can submit without creating an account.
- [ ] Seller cannot bypass approved taxonomy.
- [ ] Unreviewed listings are never public.
- [ ] Seller's photo, price, and WhatsApp are collected correctly.
- [ ] WhatsApp contact links work.
- [ ] Reporting, hiding and moderation are operable.
- [ ] Error/loading/disabled states are designed.
- [ ] Server routes validate and protect data.

---

## 19. WHAT CODEX MUST DELIVER

Provide **working source code**, not a mockup or a high-level design essay. At a minimum:

1. Responsive, scroll-driven GAvENa FIts landing page with vertical fashion chapters.
2. Fit pages, individually clickable garments and accessories.
3. Approved piece taxonomy and searchable approved seller listings.
4. Anonymous seller submission with actual-item image, asking price, currency and WhatsApp contact.
5. Server-enforced curation restriction and moderation queue.
6. WhatsApp deep-link contact action.
7. Reference image analysis and output manifests (as supported by available vision/image-generation tooling).
8. Secure storage/database integration, migrations and seed scripts.
9. Tests covering the critical flows.
10. README with setup, env variables, image workflow, moderation workflow, deployment and limitations.

### Final work report to owner

When implementation is complete, include:

- What was built (screens, flows, APIs).
- Which reference images were successfully inspected.
- Which visual assets were generated versus left pending, and why.
- How to add more outfits/accessories to `/public/reference-fits/` and re-run analysis.
- How to approve/reject listings and manage eligible pieces.
- How the owner configures database, storage, admin protection and deployment.
- Which automated tests passed and which were not run.
- What is still needed before accepting public sellers.

---

## 20. READY-TO-PASTE START COMMAND FOR CODEX

> **Codex, implement the GAvENa FIts project according to `GAVENA_FITS_CODEX_MASTER_SPEC.md`. Start by auditing the existing repository and the actual images in `public/reference-fits/`. Build a premium vertically scroll-driven editorial landing page with full-body outfit figures and individually selectable clothing and accessory pieces. Create a real curated buyer-seller workflow: public users need no login, sellers may submit only against curator-approved outfit pieces with actual-item photo, price, currency and WhatsApp number, submissions remain pending until operator approval, and buyers use WhatsApp to contact approved sellers. Use server-side validation, real storage and database architecture, a protected moderation interface, accessible reduced-motion fallback, and responsive layouts. Analyze the outfit photos using available vision tools and produce original consistent visual assets only when an authorized image-generation tool is available; otherwise create accurate generation prompts/manifests and work from existing authorized assets without fabricating images or claims. Implement and test the app incrementally, and finish with a clear setup/usage report.**

---

### The principle behind GAvENa FIts

**The outfits inspire the shopping. The approved pieces define the marketplace. The sellers supply the real items. WhatsApp connects the people.**
