# Complete SEO Plan — renameseofiles.in

Goal: Rank #1 for "SEO file renamer" type queries in India + globally, and capture long-tail traffic ("rename images for SEO", "bulk file rename online", "SEO filename generator"). The site is brand new (no Semrush data yet), so the plan focuses on **fast indexing → long-tail wins → topical authority → backlinks**.

---

## Phase 1 — Technical SEO foundation (Week 1)

Most already done. Verify + finish:

- [x] Google Search Console verified (URL prefix + Domain property)
- [x] sitemap.xml live at `/sitemap.xml`
- [x] robots.txt allows all crawlers + points to sitemap
- [x] Canonical + og:url on every route
- [x] JSON-LD (Organization/WebSite) in `__root.tsx`
- [ ] **Submit sitemap** in GSC → Sitemaps → `sitemap.xml`
- [ ] **Request indexing** for top 6 pages (home, bulk-file-renamer, seo-filename-generator, image-seo-renamer, seo-guide, faq)
- [ ] **Bing Webmaster Tools** — add site, import from GSC (1-click), submit sitemap
- [ ] **IndexNow** ping (Bing + Yandex instant indexing) — add API key file in `public/`
- [ ] **Core Web Vitals check** — PageSpeed Insights for each route, target LCP <2.5s, CLS <0.1, INP <200ms
- [ ] **Mobile usability** — verify all routes pass in GSC Mobile Usability

## Phase 2 — On-page SEO (Week 1–2)

Per-route audit. Each route must have:

| Element | Rule |
|---|---|
| `<title>` | 50–60 chars, primary keyword first, brand at end |
| `meta description` | 140–160 chars, includes keyword + CTA |
| Single `<h1>` | Contains primary keyword |
| `h2/h3` | Use related/long-tail terms |
| Canonical | Self-referencing |
| og:image | 1200×630 page-specific (not generic) |
| JSON-LD | Page-appropriate: SoftwareApplication on tool pages, Article on guide, FAQPage on /faq, BreadcrumbList on deep pages |
| Internal links | 3–5 contextual links to other routes |
| Alt text | Every image, descriptive + keyword where natural |

**Target keyword per route:**

| Route | Primary keyword | Secondary |
|---|---|---|
| `/` | SEO file renamer | rename files for SEO, free |
| `/bulk-file-renamer` | bulk file rename online | bulk rename files (480/mo, KD 54) |
| `/seo-filename-generator` | SEO filename generator | SEO file name generator (20/mo, KD 0) |
| `/image-seo-renamer` | rename images for SEO | image SEO filename |
| `/rename-images-for-seo` | rename images for SEO | image SEO (4,400/mo, KD 53) |
| `/free-seo-file-renamer` | free SEO file renamer | online file renamer |
| `/seo-guide` | SEO file naming guide | filename best practices |
| `/how-it-works` | how to rename files for SEO | step-by-step |
| `/faq` | SEO file rename FAQ | (long-tail Q&A) |

## Phase 3 — Content & topical authority (Week 2–4)

The tool pages alone won't rank — Google needs to see you as a topic authority. Add a **blog/guides hub**:

New routes to create (`src/routes/blog.*.tsx`):
1. **"How to name images for SEO (2026 guide)"** — pillar, 2000+ words
2. **"WordPress: bulk rename media library for SEO"** — captures WP traffic
3. **"Shopify product image SEO: filename + alt text checklist"** — e-commerce traffic
4. **"Filename vs alt text vs title: what actually moves rankings"**
5. **"50+ SEO-friendly filename examples by industry"** — listicle, easy backlinks
6. **"Why hyphens beat underscores in URLs and filenames"** — quick win, low competition
7. **"Bulk rename 1000+ files for SEO in one click (tutorial)"** — links back to tool

Each post:
- Targets 1 long-tail keyword (volume 20–500, KD <30)
- Links to the relevant tool page
- Includes JSON-LD Article + BreadcrumbList
- Has FAQPage schema for the FAQ section

## Phase 4 — Schema enhancements

Add structured data the scanner & Google reward:

- `SoftwareApplication` on each tool page (with `aggregateRating` only if real reviews exist)
- `HowTo` schema on `/how-it-works`
- `FAQPage` on `/faq` and every blog post with a FAQ
- `BreadcrumbList` on every non-home route
- `WebSite` with `SearchAction` (sitelinks search box) in `__root.tsx`

## Phase 5 — Off-page SEO / backlinks (Week 3–8)

New domains rank only after they earn trust. Action list:

1. **Product directories** — submit to: Product Hunt, AlternativeTo, SaaSHub, ToolsPedia, There's An AI For That, FuturePedia, G2 (free listing), Capterra
2. **Free tool aggregators** — TinyWow alternatives lists, "free SEO tools" roundups (email outreach)
3. **Reddit** — r/SEO, r/bigseo, r/juststart, r/wordpress (genuine help, link only when relevant)
4. **Indie Hackers / Hacker News** — Show HN launch post
5. **YouTube** — 1 short demo video → description link
6. **Guest posts** — 2–3 on small SEO blogs (write for them, link back)
7. **HARO / Qwoted / Featured.com** — answer queries on SEO/filenames
8. **Internal blog cross-links** — every blog post links to 2 tool pages

Target: 10–20 referring domains in first 60 days.

## Phase 6 — Local + India signals

Since `.in` domain:

- Add `hreflang="en-in"` + `hreflang="en"` (x-default) in `__root.tsx`
- GSC International Targeting → set country = India (Domain property doesn't allow this, use URL-prefix property)
- Submit to Indian directories: IndiaMART tools, Justdial (if applicable)
- Create Google Business Profile if there's a business address

## Phase 7 — Tracking & iteration (ongoing)

- **GA4** — install via Lovable Cloud, track tool usage events (file_renamed, download_zip)
- **GSC weekly** — check Performance → impressions, CTR, position
- **Semrush rerun** in 30 days — by then the domain should have data; rerun `domain_analysis` and `top_pages`
- **Monthly content cadence** — 2 blog posts/month minimum
- **Quarterly audit** — broken links, slow pages, outdated content (use `lib/freshness.ts` already in repo)

---

## Quick-win priority order (do these first)

1. Submit sitemap in GSC + request indexing (5 min)
2. Add Bing Webmaster + IndexNow (15 min)
3. Verify titles/descriptions on all 14 routes match Phase 2 table (1 hr)
4. Add `SoftwareApplication` + `HowTo` + `FAQPage` JSON-LD (1 hr)
5. Write first 3 blog posts (#1, #2, #6 above) — biggest traffic-per-effort (3–4 hrs)
6. Submit to top 5 directories (Product Hunt, AlternativeTo, SaaSHub, FuturePedia, There's An AI For That) (1 hr)

---

## Honest expectations

- **Weeks 1–4**: Indexing + 0–50 impressions/day from brand + long-tail
- **Months 2–3**: First page 1 rankings for low-competition terms ("SEO file name generator", "bulk rename files online")
- **Months 4–6**: Climbing for "image SEO" / "bulk file rename" (KD 53–54) if backlinks come in
- **Month 6+**: Compounding traffic from blog cluster

New sites need 3–6 months before Google trusts them. Consistency beats intensity.

---

## What I'll implement now (if you approve)

Tell me which phase to start with. Default suggestion: **Phase 1 finishing touches + Phase 4 schema upgrades** today (technical, fast), then **Phase 3 blog scaffolding** next.
