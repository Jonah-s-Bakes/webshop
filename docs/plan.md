# Jonah’s Bakes — project status

## Current site

The site has a homepage with an optimized video hero, cake and bread/pastry catalogues, product detail pages, Jonah’s story, and an ordering guidance page. Orders are enquiries by email or SMS. Current contact destinations are explicit placeholders in `src/content/site.ts`.

Product descriptions and SEO metadata use the bakery story and catalogue content. Sample price fields are retained for review but hidden from the rendered pages. Product sizes, pack quantities, recipes, and allergen information still need confirmation before they are published as definitive product facts.

## Routes and shared components

- `/` — brand introduction, featured cakes, and links to the story and enquiry guide
- `/cakes` and `/cakes/[slug]` — cake catalogue and details
- `/bread-pastries` and `/bread-pastries/[slug]` — bread and pastry catalogue and details
- `/about` — Jonah’s story
- `/order` — contact placeholders and enquiry guidance
- `SiteHeader`, `SiteFooter`, `ProductCard`, `ProductDetails`, and `OrderActions` provide shared site UI

## Outstanding launch work

1. Replace the placeholder email and SMS number with Jonah’s real contact details.
2. Confirm the live menu, product sizes and quantities, prices, recipes, and allergen information.
3. Add the production domain to metadata and configure canonical and sitemap URLs and absolute social preview images.
4. Replace `public/images/product-placeholder.svg` for products without individual photography.
5. Review the CapCut watermark visible in the hero video source and replace the clip if needed.

## Verification

The Playwright suite is maintained in `tests/brochure.spec.ts` and should be run with `npm run test:e2e` after changes to the order flow or page content. ESLint is available through `npm run lint`.
