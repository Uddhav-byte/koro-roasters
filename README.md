# KŌRO — Single-Brand Specialty Coffee & Brewing Instruments Storefront

An editorial single-brand e-commerce storefront crafted for **Kōro Roasters** (small-batch single-origin coffee, precision brewing hardware, Hasami stoneware, and curated tasting flights). Built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Vite**, and **Vitest**.

> **Note:** This is a client-side demo storefront. Checkout, payment authorization, and order receipts are simulated locally with `localStorage` persistence—no real payments are processed, and card numbers/CVCs are never stored.

---

## Highlights & Features

- **Editorial Single-Brand UI** — Warm alabaster stone palette, `Cormorant Garamond` display serif + `Inter` UI + `JetBrains Mono` tabular figures, and cohesive studio product photography.
- **Rich Multi-Dimensional Variant Selectors** — Every product lets shoppers configure:
  - **Color / Finish** (visual swatches with live finish preview badges & image cues)
  - **Size / Grind Profile** (Whole Bean / Pour Over / Espresso / Coarse, or vessel capacities like 600 ml / 900 ml)
  - **Weight / Tier** (250 g / 500 g / 1 kg with unit price per 100 g, or hardware kit editions)
  - Live SKU generation (`KRO-ETH04-250G-RA-WH`), pricing deltas, compare-at savings, and stock status (`In Stock`, `Low Stock`, `Sold Out`).
- **Dynamic Variant-Aware Cart State** — Slide-over bag drawer keyed by `(product, color, size, weight, purchaseType, cadence)` so distinct configurations stay separate. Includes quantity steppers, remove + undo toast, free shipping progress bar (`$75` threshold), promo codes, optional roastery/gift note, and persistent `localStorage`.
- **Multi-Step Checkout Flow** — 4-step guided checkout with clickable stepper, inline validation, sticky order summary, **Fill Demo Address** & **Fill Test Card** helpers, live card brand detection & Luhn check, shipping method selector, roast scheduling, gift card toggle, simulated order confirmation receipt (printable), and local order history archive.
- **Interactive Extras** — Command-palette search (`⌘K` / `Ctrl+K`), wishlist filtering, single-origin cupping comparison matrix, interactive **Brew Ratio Recipe Calculator**, Subscribe & Save toggle (15% off), journal reader modal, and verified reviews.

---

## Demo Promo Codes

| Code | Discount | Rule |
| --- | --- | --- |
| `ROAST15` | 15% off subtotal | Any order |
| `BUNDLE10` | $10 off subtotal | Minimum $100 subtotal |
| `FREESHIP` | Free standard shipping | Any order |

---

## Quick Start

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server at `http://localhost:5173` |
| `npm run build` | Type-check and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm test` | Run Vitest unit tests (variants, cart reducer, pricing, validation) |

---

## Project Structure

```text
koro-roasters/
├── public/
│   ├── favicon.svg
│   └── images/               # Cohesive studio & editorial photography
├── src/
│   ├── components/
│   │   ├── cart/             # Cart drawer, line items, free shipping meter, promo panel
│   │   ├── checkout/         # 4-step checkout, confirmation receipt, order history
│   │   ├── home/             # Hero, filter toolbar, product cards/grid, tasting matrix, craft, journal
│   │   ├── layout/           # Announcement bar, sticky header, search overlay, footer, toasts
│   │   ├── pdp/              # Gallery, color/size/weight selector, subscription, brew calculator, specs
│   │   └── ui/               # Brand mark, rating stars, status badges
│   ├── context/              # Cart reducer/context, wishlist context, checkout/orders context
│   ├── data/                 # Catalog definitions, promos, shipping tiers, reviews, journal
│   ├── hooks/                # Hash router, keyboard shortcuts, scroll lock, toast queue
│   ├── styles/               # Design tokens, base primitives, motion keyframes
│   ├── types/                # Strict TypeScript interfaces
│   └── utils/                # Formatting, SKU/variant resolution, pricing, validation, storage
├── tests/
│   └── storefront.test.ts    # Unit tests for core commerce logic
└── vite.config.ts
```

---

## Architecture Notes

- **Hash Routing (`useHashRoute`)**: Supports deep linking (`#/product/:slug`, `#/checkout`, `#/orders`) with zero server rewrite configuration required.
- **Deterministic Cart Keys**: `buildCartItemKey` combines product ID, color, size, weight, purchase type, and subscription cadence so modifying one variant never collides with another.
- **Safe Draft Persistence**: Checkout contact and delivery drafts persist to `localStorage`, while card numbers and CVCs are strictly excluded from storage.
