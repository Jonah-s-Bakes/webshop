# Project progress and agent handoff

Last updated: 2026-12-23

## Current state

- The site is on the `main` branch of `origin` (`https://github.com/Jonah-s-Bakes/webshop.git`). Vercel deployment setup was introduced in `e3962b7` (`Configure Vercel Next.js deployment`).
- The GitHub repository is connected to the Vercel project `webshop` in the `bryan-villafuertes-projects` scope.
- The production branch is `main`. A push to `main` triggered a production deployment successfully.
- `vercel.json` sets the framework to `nextjs`. The first production deployment from this setup completed with status **Ready**.
- The homepage is currently a temporary coming-soon landing page with the hero video and poster as its background. The shared header and footer are hidden on `/`; other routes keep them.
- Production URL: <https://webshop-bryan-villafuertes-projects.vercel.app>
- Vercel project ID: `prj_Vs4lg2T6rXZY2AN91a07I9PNJxWL`

## Site scope

This is Jonah’s Bakes brochure storefront. It has a homepage with a video hero, cake and bread/pastry catalogues and detail pages, an About page, and an order enquiry page. Orders currently go through email/SMS links. See [`plan.md`](plan.md) for the fuller feature and launch checklist.

Routes:

- `/` — home and featured cakes
- `/cakes` and `/cakes/[slug]` — cake catalogue and detail pages
- `/bread-pastries` and `/bread-pastries/[slug]` — bread and pastry catalogue and detail pages
- `/about` — Jonah’s story
- `/order` — enquiry guidance

Main implementation areas:

- `src/content/site.ts` — bakery details and product content
- `src/app/` — route pages and global layout/styles
- `src/components/` — shared header, footer, product, hero, and order UI
- `public/images/` and `public/videos/` — site media

## Important unfinished launch work

1. Replace `site.orderEmail` and `site.orderSms` in `src/content/site.ts` with Jonah’s real contact details. The `.example` email and 555 number are intentional placeholders.
2. Confirm product availability, sizes and quantities, prices, recipes, and allergen details with Jonah. Sample prices are currently retained for review but hidden from visitors.
3. Add the chosen production domain to Next.js metadata so canonical, sitemap, and social preview URLs are correct.
4. Replace the shared `public/images/product-placeholder.svg` illustrations as product photography becomes available.
5. Review the CapCut watermark in the hero video and replace the clip if needed.

## Local workflow

```bash
npm install
npm run dev
```

- `npm run lint` — ESLint
- `npm run build` — production build
- `npm run test:e2e` — build and Playwright suite

Vercel deploys from GitHub when commits reach `main`; other branches can produce preview deployments. Do not push to `main` unless the change is ready for production.

## Deployment notes

- The Vercel project was initially created with the `Other` framework preset. `vercel.json` explicitly sets `framework` to `nextjs`, and the production build succeeded using that configuration.
- Vercel currently reports Node.js `26.x` for the project. The deployment from commit `e3962b7` reached **Ready**.
- `.vercel/` is ignored by Git. Local CLI project linking is stored there; the project ID is recorded above for reference.
