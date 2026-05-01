# tidy-seo

Programmatic SEO landing page engine for Tidy Home Concierge LLC. Separate Next.js app served at `jointidy.co/*` paths via Vercel rewrites. Generates high-intent local landing pages from `data/pages.json` keyed by slug.

## Run locally

```
npm install
npm run dev
```

Open http://localhost:3000 — you'll see the index. Visit any slug from `data/pages.json`, e.g.:
- http://localhost:3000/biweekly-house-cleaning-pinecrest
- http://localhost:3000/monthly-lawn-care-kendall
- http://localhost:3000/car-detailing-palmetto-bay

## Stack

- Next.js 14 (App Router, static generation)
- Tailwind CSS
- TypeScript

## Architecture

Each programmatic page is a row in `data/pages.json`. The dynamic route `app/[slug]/page.tsx` renders any page object using a single premium template. Sitemap and robots are auto-generated from the same data source.

When you add a new page:
1. Append a new object to `data/pages.json`
2. Commit + push
3. Vercel rebuilds, the page is live, sitemap updates

## Deploy

- Connect this repo to a new Vercel project
- Configure custom domain (subdomain or rewrite from main jointidy.co project)
- Submit `/sitemap.xml` to Google Search Console

## Rewrites for jointidy.co integration

If running on the main domain via Vercel rewrites, add this to the **main jointidy.co Vercel project's** `vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/:slug((?!admin|api|signup|customer|_next).*)",
      "destination": "https://tidy-seo.vercel.app/:slug"
    }
  ]
}
```

This sends paths that don't match the main app (admin, signup, customer, etc.) to the SEO project.
