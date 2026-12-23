# Jonah’s Bakes

A small bakery website for Jonah’s home-baked cakes, breads, pastries, and Filipino favourites. The site includes product catalogues, Jonah’s story, and email/SMS enquiry links.

For current implementation status and agent handoff context, see [`docs/progress.md`](docs/progress.md). The product and launch checklist is in [`docs/plan.md`](docs/plan.md).

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project commands

- `npm run lint` — run ESLint
- `npm run build` — create a production build
- `npm run test:e2e` — build the site and run the Playwright suite

## Routes

- `/` — home page and featured cakes
- `/cakes` and `/cakes/[slug]` — cake catalogue and product details
- `/bread-pastries` and `/bread-pastries/[slug]` — bread and pastry catalogue and details
- `/about` — Jonah’s story
- `/order` — enquiry guidance and current contact placeholders

## Before launch

- Replace `site.orderEmail` and `site.orderSms` in `src/content/site.ts` with Jonah’s real contact details. The current `.example` email and 555 number are intentional placeholders.
- Confirm product availability, recipes, serving sizes, pack sizes, and allergen details with Jonah. Sample price fields are retained in the content data for review and are not currently shown to visitors.
- Add the production base URL to Next.js metadata once the domain is selected. Canonical URLs, sitemap URLs, and absolute social preview URLs depend on it.
- Replace the shared illustration at `public/images/product-placeholder.svg` as product photos become available.

The homepage hero uses the web-optimized `public/videos/hero-banner.mp4` with `public/images/hero-poster.jpg` as its poster and reduced-motion fallback.
