# Tidy SEO Page Structure — Canonical Spec

**Every page on tidy-seo (current 20 + every new one) must follow this structure.** This document is the source of truth. If a generator script, Claude session, or human adds a new page that does not follow this, fix it before deploy.

---

## Where data comes from

| Layer | File | What it contains |
|---|---|---|
| **Page-specific** | `data/pages.json` (one entry per slug) | headline, subheadline, benefits, FAQ, internalLinks, whyTidyHere, localRelevance |
| **Service-wide** | `data/services.json` (3 entries: cleaning / lawn / detail) | includedServices, howItWorks, pricing, trustSignals |
| **Location-wide** | `data/locations.json` (3 entries: Pinecrest / Kendall / Palmetto Bay) | neighborhoods, areaContext, localFacts |

The template merges all three at render time. **Never duplicate service or location content into pages.json** — keep it DRY so updates propagate.

---

## Required render order (every landing page, top to bottom)

1. **Header** — sticky, logo + nav (3 services + 3 locations) + Get-$50-Off CTA
2. **Breadcrumbs** — Home / Service Hub / Location Hub / Current Page (with `BreadcrumbList` JSON-LD)
3. **Hero** — eyebrow (LOCATION · ZIP · FREQUENCY), H1 (`headline`), subheadline, primary CTA + secondary CTA + tel link
4. **Trust Bar** — 6 service-wide trust signals from `services[cat].trustSignals`
5. **Benefits** — 5 page-specific benefits from `page.benefits`
6. **What's Included** — 4 service-wide groups from `services[cat].includedServices.groups`
7. **How It Works** — 4 service-wide steps from `services[cat].howItWorks.steps`
8. **Why Here** — `page.whyTidyHere` + `page.localRelevance` + `locations[loc].areaContext` + neighborhood pills
9. **Pricing** — 3 service-wide tiers; the page's frequency tier is highlighted
10. **Mid CTA** — "$50 off your first month"
11. **FAQ** — 3 page-specific questions from `page.faq` (with `FAQPage` JSON-LD)
12. **Internal Links** — 6 page-specific links from `page.internalLinks`
13. **Final CTA** — headline + promo + primary CTA + tel
14. **Footer** — 4-column site footer with full nav

**Total visible word count target: 800–1200 words per page.**

---

## Required schema (JSON-LD blocks per page)

Every landing page must inject:
- `Service` (with nested `LocalBusiness` provider, `areaServed`, `offers` from pricing tiers)
- `FAQPage` (from page.faq)
- `BreadcrumbList` (from Breadcrumbs component)

Service hubs additionally inject `Service` schema scoped to the service.
Location hubs additionally inject `LocalBusiness` schema scoped to the location.
Homepage injects `LocalBusiness`/`Organization`.

---

## Page schema (data/pages.json) — required fields

```json
{
  "slug": "biweekly-house-cleaning-pinecrest",
  "priority": "P1",
  "keyword": "biweekly house cleaning pinecrest",
  "service": "House Cleaning",
  "serviceCategory": "cleaning",          // 'cleaning' | 'lawn' | 'detail'
  "location": "Pinecrest",                // must match key in locations.json
  "zipCodes": ["33156"],
  "frequency": "Biweekly",                // or null for service-location pages
  "pageType": "frequency-service-location",
  "headline": "...",                      // 4-8 words, lowercase, ends with "."
  "subheadline": "...",                   // 1-2 sentences, sentence case
  "primaryCTA": "Get $50 Off",
  "primaryCTAUrl": "/signup?promo=NEW50&service=cleaning&plan=biweekly",
  "secondaryCTA": "See Plans",
  "secondaryCTAUrl": "/services#cleaning",
  "benefits": ["...", "...", "...", "...", "..."],   // exactly 5
  "localRelevance": "...",                // 1 paragraph, mentions location specifics
  "whyTidyHere": "...",                   // 1 paragraph, mentions ZIP + service
  "metaTitle": "Biweekly House Cleaning in Pinecrest | Tidy",  // 50-60 chars
  "metaDescription": "...",               // 150-160 chars
  "faq": [                                 // exactly 3
    {"q": "...", "a": "..."},
    {"q": "...", "a": "..."},
    {"q": "...", "a": "..."}
  ],
  "internalLinks": [                       // exactly 6
    {"label": "...", "url": "/..."},
    ...
  ]
}
```

---

## Internal linking rules (per page)

Every page must link to **6 distinct destinations**, drawn from these buckets:

1. Same-service / same-location, different frequency (1-2 links)
2. Same-service / different location (1-2 links)
3. Different-service / same-location (1-2 links)
4. Service hub (`/house-cleaning` | `/lawn-care` | `/car-detailing`) — always include
5. Location hub (`/pinecrest` | `/kendall` | `/palmetto-bay`) — always include

This produces a dense, contextually-relevant link graph that search engines reward.

---

## Forbidden patterns (will hurt indexability)

- ❌ Duplicate `headline` across pages
- ❌ Same `whyTidyHere` reused on multiple pages
- ❌ Empty or stub `benefits` arrays
- ❌ FAQ count != 3 (Google's FAQ rich result requires consistency)
- ❌ Internal link count < 5
- ❌ Pages with no breadcrumbs
- ❌ Pages without Header + Footer (looks like doorway page)
- ❌ Hero CTA pointing at a 404 route
- ❌ Word count under 700 visible words per page
- ❌ More than 1 page sharing the same `metaTitle`
- ❌ More than 1 page sharing the same `metaDescription`

---

## Required Pages: Hub Architecture

**Service hubs** (must exist):
- `/house-cleaning` → uses HubPage with type='service', key='cleaning'
- `/lawn-care` → uses HubPage with type='service', key='lawn'
- `/car-detailing` → uses HubPage with type='service', key='detail'

**Location hubs** (must exist):
- `/pinecrest` → uses HubPage with type='location', key='Pinecrest'
- `/kendall` → uses HubPage with type='location', key='Kendall'
- `/palmetto-bay` → uses HubPage with type='location', key='Palmetto Bay'

**Master hubs**:
- `/services` — index of all service hubs
- `/locations` — index of all location hubs
- `/about` — entity / E-E-A-T page
- `/how-it-works` — generic process page
- `/signup` — conversion landing page (pulls from Lovable signup flow)

---

## When adding a new page

1. Add a new entry to `data/pages.json` matching the schema above
2. Verify slug uniqueness
3. Verify `serviceCategory` matches a key in `services.json`
4. Verify `location` matches a key in `locations.json`
5. Verify metaTitle + metaDescription are unique across the corpus
6. Run `npm run build` locally (or push to GitHub → let Vercel auto-build)
7. Inspect rendered page — confirm visible word count ≥ 700 and all 14 sections render
8. Inspect HTML — confirm 3 JSON-LD blocks present (Service, FAQPage, BreadcrumbList)
9. Submit URL via Google Search Console → URL Inspection → Request Indexing

## When adding a new location (e.g., Coral Gables, Coconut Grove)

1. Add entry to `data/locations.json` (name, zipCodes, neighborhoods, areaContext, etc.)
2. Add `app/<location-slug>/page.tsx` calling HubPage
3. Add the location to Header.tsx and Footer.tsx nav
4. Generate at least 5 `<service>-<location>` and 6 `<frequency>-<service>-<location>` page entries in `data/pages.json`

## When adding a new service (e.g., Pool, Pest Control)

1. Add entry to `data/services.json`
2. Add `app/<service-slug>/page.tsx` calling HubPage
3. Add the service to Header.tsx and Footer.tsx nav
4. Update `serviceHubMap` in `app/[slug]/page.tsx`
5. Generate at least 6 `<service>-<location>` and 9 `<frequency>-<service>-<location>` page entries

---

## Build verification checklist (before any deploy)

- [ ] `npm run build` succeeds with 0 errors
- [ ] Every page in pages.json has a unique slug
- [ ] Every page has unique metaTitle + metaDescription
- [ ] Every page passes word-count check (≥ 700 visible)
- [ ] sitemap.xml generated correctly (check at `/sitemap.xml`)
- [ ] robots.txt allows crawling
- [ ] All internal links resolve to real pages (no 404s)
- [ ] Hero primary CTA either points to working `/signup` or to the canonical `https://jointidy.co/signup` URL

---

**Last updated**: May 2026 — initial canonical structure post-audit
