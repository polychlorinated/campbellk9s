---
domain: campbellk9s.com
pulled_at: 2026-12-21T17:35:00Z
ga4_property: properties/500344582
ga4_measurement_id: G-DF93Y2YJV9
gsc_property: sc-domain:campbellk9s.com
ga4_timezone: America/New_York
---

# Analytics & Search Console Baseline — campbellk9s.com

Source: GA4 Data API and Google Search Console API (Search Analytics, Sitemaps, URL Inspection), queried 2026-12-21 with service account `gcp-api-access@nodal-isotope-514421-i3.iam.gserviceaccount.com`. GA4 property **500344582 "Campbell K9s"**, timezone America/New_York, web stream **G-DF93Y2YJV9**. GSC property **sc-domain:campbellk9s.com** (`siteOwner`). Dates: last 28 complete days **2026-11-23 → 2026-12-20**; previous 28 days **2026-10-26 → 2026-11-22**; 90 days **2026-09-22 → 2026-12-20**.

## Headline

1. **Real site traffic is smaller than the raw GA4 total, and organic search dropped.** Raw GA4 28d = 357 active users / 408 sessions, but **142 sessions are the legacy `blog.campbellk9s.com` 404 page** with 7.7% engagement and 3-second average session. Excluding that host, the live site did **214 users / 264 sessions / 385 views**, engagement **72.3%**, average session **105s**. Previous 28d live site: 185 users / 305 sessions / 457 views, engagement 75.1%, average session 181s.
2. **Organic Search fell sharply:** 48 sessions / 30 users (last 28d) vs 138 sessions / 66 users (previous 28d) = **-65% sessions**. GSC clicks fell 45 → 26 (-42%) while impressions rose 490 → 897 because of low-intent/competitor and long-tail impressions. Brand query `campbell k9` fell from avg position 4.4 to 12.5 in the current 28d window.
3. **Brand SERP is confused with other businesses.** 90d visible queries include `campbell k9 university & daycare llc` (292 impressions, 0 clicks), `campbells canine training` (242 impressions, 2 clicks), and `campbell k9's reviews` (195 impressions, 0 clicks at avg pos 2.4). These drive impression growth but not qualified traffic.
4. **Search Console indexing was 22/26 pre-deploy; after deploy it is 21/25 (84%)** because the indexed member home `/clearer-dogs-club/home/` was removed from the sitemap and noindexed. Four URLs are still not indexed: `/blog/your-small-dog-is-still-a-dog/`, `/dog-aggression-training-tips/`, `/dog-behavior-modification/`, `/dog-training-scholarship-new-england/`. See `.seoagent/audit/indexing.md`.
5. **www is still a live duplicate** (`www.campbellk9s.com` 200; GSC shows 21 clicks/649 impressions/90d vs apex 79/1456). Old www sitemap is still submitted. A repo middleware now 301s www → apex (pending deploy).
6. **GA4 key events are misconfigured.** `page_view`, `session_start`, `first_visit`, `scroll`, `user_engagement`, and `click` are all marked as key events. The custom `contactFormSubmit` and `scholarshipFormSubmit` events are not key events. `purchase` has 0 events. Key-event totals are therefore unusable for conversion reporting.

## GA4 — last 28 days vs previous 28 days

### All hosts (raw)

| Metric | Current 28d | Previous 28d | Change |
|---|---:|---:|---:|
| Active users | 357 | 196 | +82% |
| Sessions | 408 | 316 | +29% |
| Views | 528 | 468 | +13% |
| Engagement rate | 49.8% | 72.8% | -23.0 pts |
| Avg session duration | 69s | 175s | -61% |
| Key events (polluted metric) | 587 | 628 | -7% |

The apparent growth is not real: `blog.campbellk9s.com` (404) contributed **142 sessions / 142 users** in the current 28d (11 sessions previous). It is the single largest “landing page” in raw GA4.

### Live site host (`campbellk9s.com`) only

| Metric | Current 28d | Previous 28d | Change |
|---|---:|---:|---:|
| Active users | 214 | 185 | +16% |
| Sessions | 264 | 305 | -13% |
| Views | 385 | 457 | -16% |
| Engagement rate | 72.3% | 75.1% | -2.8 pts |
| Avg session duration | 105s | 181s | -42% |

Host breakdown (28d): `campbellk9s.com` 264 sessions; `blog.campbellk9s.com` 142 sessions (7.7% engagement, 3.0s); `go.campbellk9s.com` 1 session.

### Channels — all hosts (28d vs previous 28d)

| Channel | Current sessions | Current users | Current engagement | Previous sessions | Previous users |
|---|---:|---:|---:|---:|---:|
| Direct | 320 | 291 | 39.7% | 169 | 124 |
| Organic Search | 48 | 30 | 91.7% | 138 | 66 |
| Organic Social | 36 | 36 | 80.6% | 2 | 2 |
| Referral | 3 | 1 | 100% | 3 | 1 |
| Unassigned | 0 | 0 | — | 4 | 4 |

Direct is inflated by 142 legacy-subdomain 404 sessions. Excluding those, Direct is ~178 sessions vs ~158 previous (+13%). Organic Social grew from Facebook/Instagram link clicks (including `fbclid` links, 36 sessions; 16 from `l.instagram.com`, 16 from `facebook.com`/`m.facebook.com`).

### Live-site landing pages (28d, `campbellk9s.com`)

| Page | Sessions | Users | Engagement | Avg duration |
|---|---:|---:|---:|---:|
| `/` | 128 | 100 | 75.0% | 57.4s |
| `/services/` | 39 | 33 | 92.3% | 94.6s |
| `/contact/` | 32 | 30 | 93.8% | 136.3s |
| `/dog-board-and-train-bootcamp/` | 16 | 14 | 87.5% | 70.9s |
| `/faqs/` | 14 | 12 | 92.9% | 227.3s |
| `/shop/` | 14 | 14 | 85.7% | 43.3s |
| `/blog/` | 12 | 10 | 58.3% | 29.7s |
| `/clearer-dogs-club/` | 12 | 12 | 91.7% | 31.5s |
| `/our-team/` | 8 | 8 | 87.5% | 46.6s |
| `/clearer-dogs-club/login/` | 8 | 8 | 75.0% | 7.2s |
| `/clearer-dogs-club/home/` | 7 | 2 | 57.1% | 395.0s |
| `/testimonials/` | 6 | 6 | 100% | 41.5s |
| `/dog-behavior-modification/` | 4 | 4 | 75% | 25.7s |
| `/dog-sitting-rhode-island/` | 4 | 4 | 75% | — |

Organic Search landing pages (28d): `/` 38 sessions; `/services/` 16; `/contact/` 14; `/faqs/` 8; `/clearer-dogs-club/` 4; `/dog-board-and-train-bootcamp/` 4; `/our-team/` 4; `/shop/` 4. Organic visitors are highly engaged (89–100% on those pages).

### Conversions (real event counts)

| Event | Current 28d | Users | 90d | 90d users |
|---|---:|---:|---:|---:|
| `generate_lead` | 7 | 6 | 28 | 23 |
| `contactFormSubmit` | 3 | 3 | 14 | 14 |
| `form_start` | 7 | 7 | 27 | 25 |
| `scholarshipFormSubmit` | 0 | 0 | 1 | 1 |
| `purchase` | 0 | 0 | 0 | 0 |

`generate_lead` in 28d: Organic Social 3 (2 users), Direct 2, Organic Search 1, Referral 1. `contactFormSubmit` in 28d: Direct mobile 2, Organic Social mobile 1. In 90d, `contactFormSubmit` fired on `/` (8 events) and `/contact/` (4 events), plus 2 Instagram `fbclid` sessions; `generate_lead` fired on `/` (11), `/contact/` (4), `/reviews/` (2), `/dog-training-scholarship-new-england/` (1), `/clearer-dogs-club/login/` (1).

**Key-event configuration (GA4 Admin API):** custom key events currently include `page_view`, `first_visit`, `scroll`, `user_engagement`, `click`, `session_start`, `generate_lead`, `purchase`, `close_convert_lead`, `qualify_lead`. Recommended cleanup: keep `purchase`, `generate_lead`, add `contactFormSubmit` and `scholarshipFormSubmit`, remove the six non-conversion events, and decide whether `generate_lead` and `contactFormSubmit` should be one event to avoid double counting. `generate_lead` has a default value of $10 configured; confirm that is intentional.

### Data-quality / traffic notes

- 28d geography includes Singapore 49 users, France 12, Hong Kong 8, United Kingdom 7, plus US data-center cities (Ashburn, Boardman, Prineville). Direct engagement is 39.7% vs 91.7% for Organic Search. Add GA4 data filters / bot exclusions and remove `blog.campbellk9s.com` tracking or redirect it.
- `go.campbellk9s.com` also resolves through the property (1 session, 18s). Check what that subdomain is used for.
- `keyEvents` totals in GA4 reports are not usable until the key-event list is cleaned up.

## Search Console — performance

### Totals

| Window | Clicks | Impressions | CTR | Avg position |
|---|---:|---:|---:|---:|
| Current 28d (Nov 23–Dec 20) | 26 | 897 | 2.9% | 22.7 |
| Previous 28d (Oct 26–Nov 22) | 45 | 490 | 9.2% | 16.9 |
| Last 90d (Sep 22–Dec 20) | 108 | 2,845 | 3.8% | 14.2 |
| Last 180d (Jun 22–Dec 20) | 276 | 9,087 | 3.0% | 32.4 |

Caveat: query-level rows are partly anonymized. The 90d query dimension returns 16 clicks / 1,725 impressions across 107 visible rows while the property total is 108 clicks / 2,845 impressions. Use page-level and property totals for totals; use query rows for directional keyword insight.

### Weekly clicks / impressions (last 13 weeks)

| Week starting | Clicks | Impressions | CTR | Avg position |
|---|---:|---:|---:|---:|
| 2026-09-21 | 5 | 238 | 2.1% | 11.8 |
| 2026-09-28 | 10 | 254 | 3.9% | 11.4 |
| 2026-10-05 | 6 | 449 | 1.3% | 5.2 |
| 2026-10-12 | 11 | 452 | 2.4% | 6.3 |
| 2026-10-19 | 6 | 107 | 5.6% | 11.6 |
| 2026-10-26 | 16 | 106 | 15.1% | 13.0 |
| 2026-11-02 | 7 | 88 | 8.0% | 12.3 |
| 2026-11-09 | 16 | 125 | 12.8% | 17.1 |
| 2026-11-16 | 6 | 171 | 3.5% | 21.4 |
| 2026-11-23 | 7 | 280 | 2.5% | 22.0 |
| 2026-11-30 | 12 | 254 | 4.7% | 25.0 |
| 2026-12-07 | 2 | 209 | 1.0% | 20.8 |
| 2026-12-14 | 5 | 154 | 3.2% | 23.0 |

Weekly impressions roughly doubled in late November/December while clicks stayed flat or fell; average position worsened as impressions came from low-position e-collar/glossary and competitor-brand queries.

### Top pages (90d)

| Page | Clicks | Impressions | CTR | Avg position |
|---|---:|---:|---:|---:|
| `https://campbellk9s.com/` | 79 | 1,456 | 5.4% | 8.2 |
| `https://www.campbellk9s.com/` | 21 | 649 | 3.2% | 4.7 |
| `https://campbellk9s.com/contact/` | 3 | 296 | 1.0% | 24.4 |
| `https://campbellk9s.com/reviews/` | 2 | 177 | 1.1% | 11.7 |
| `https://campbellk9s.com/services/` | 2 | 322 | 0.6% | 12.8 |
| `https://campbellk9s.com/our-team/` | 1 | 284 | 0.4% | 3.8 |
| `https://campbellk9s.com/testimonials/` | 1 | 305 | 0.3% | 5.5 |
| `https://www.campbellk9s.com/reviews/` | 1 | 297 | 0.3% | 7.7 |
| `https://campbellk9s.com/faqs/` | 0 | 329 | 0% | 15.6 |
| `https://campbellk9s.com/e-collar-training-tips/` | 0 | 174 | 0% | 29.0 |
| `https://campbellk9s.com/dog-training-glossary-definitions/` | 0 | 201 | 0% | 27.5 |
| `https://campbellk9s.com/dog-board-and-train-bootcamp/` | 0 | 68 | 0% | 20.4 |
| `https://campbellk9s.com/dog-sitting-rhode-island/` | 0 | 42 | 0% | 10.9 |
| `https://campbellk9s.com/shop/` | 0 | 74 | 0% | 3.9 |
| `https://campbellk9s.com/blog/` | 0 | 141 | 0% | 6.5 |
| `https://www.campbellk9s.com/services/` | 1 | 46 | 2.2% | 29.2 |
| `https://www.campbellk9s.com/our-team/` | 0 | 4 | 0% | 4.0 |
| `https://www.campbellk9s.com/dog-training-scholarship-new-england/` | 0 | 1 | 0% | 2.0 |

Current 28d vs previous 28d page movement: homepage 34→18 clicks (233→286 impr), `www` homepage 8→4 (121→88), reviews 2→0 (89→75), services 2→0 (92→74), contact 0→2 (101→71), our-team 0→1 (66→71), testimonials 0→1 (64→62), FAQs 0→0 (88→79), shop 0→0 (39→28). Bootcamp 0→0 (40→23) and sitting 0→0 (19→18).

### Query insights

Brand-ish queries dominate visible data: 90d visible rows contain 15 clicks / 1,299 impressions across 22 brand-ish queries vs 1 click / 426 impressions across 85 non-brand queries. The query dimension excludes anonymized long-tail queries (see caveat above), but the pattern is clear: the site earns impressions on brand and competitor-brand names, while non-brand commercial queries are mostly positions 10–60 with zero clicks.

**Brand/competitor confusion**

| Query (90d) | Clicks | Impressions | Avg position | Notes |
|---|---:|---:|---:|---|
| `campbell k9's` | 1 | 293 | 1.1 | Almost all impressions appeared Sep 21–Oct 19; 0 clicks in most weeks |
| `campbell k9 university & daycare llc` | 0 | 292 | 6.0 | Separate business name; spikes Sep 21–Oct 12 and one week of Nov 30 |
| `campbells canine training` | 2 | 242 | 33.9 | Competitor-like query; position moved from 2–8 (early Nov) to ~42–45 from Nov 16 onward |
| `campbell k9's reviews` | 0 | 195 | 2.4 | High-intent review query with zero clicks; maps to homepage, www/reviews, and cms.campbellk9s.com |
| `campbell k9` | 10 | 99 | 10.9 | Weekly clicks fell from 1–5/week in Aug–Oct to 0–1/week in Nov 16–Dec 20; avg pos 24.8 in week of Dec 14 |
| `campbells k9` | 2 | 50 | 6.8 | Misspelling/brand variant |
| `dog walker campbell` | 0 | 25 | 26.9 | Misattributed local service query |
| `dog kennels campbell` | 0 | 22 | 15.6 | Misattributed local service query |

**Non-brand opportunities (visible queries, 90d)**

| Query | Impressions | Clicks | Avg position | Target page |
|---|---:|---:|---:|---|
| `pawpath training ‘task vs. trick’ glossary` | 137 | 0 | 25.3 | `/dog-training-glossary-definitions/` (competitor/irrelevant query; low priority) |
| `board and train` | 33 | 0 | 27.2 | `/dog-board-and-train-bootcamp/` |
| `how to train a dog with an electric collar` | 23 | 0 | 51.1 | `/e-collar-training-tips/` |
| `training glossary` | 17 | 0 | 62.7 | `/dog-training-glossary-definitions/` |
| `when to start e collar training` | 13 | 0 | 16.9 | `/e-collar-training-tips/` |
| `dog board and train` | 11 | 0 | 10.5 | `/dog-board-and-train-bootcamp/` |
| `e collar training tips` | 10 | 0 | 53.2 | `/e-collar-training-tips/` |
| `how to train dog with electric collar` | 10 | 0 | 47.8 | `/e-collar-training-tips/` |
| `e collar training` | 9 | 0 | 22.6 | `/e-collar-training-tips/` |
| `dog aggression training` | 8 | 0 | 20.0 | `/dog-aggression-training-tips/` (maps to www version) |
| `dog trainer` | 7 | 0 | 15.3 | homepage/services |
| `board and train ct` | 6 | 0 | 10.0 | `/dog-board-and-train-bootcamp/` |
| `e-collar training` | 5 | 0 | 17.6 | `/e-collar-training-tips/` |
| `board and train rhode island` | 4 | 0 | 20.5 | `/dog-board-and-train-bootcamp/` |
| `dog boarding rhode island` | 3 | 0 | 9.3 | `/dog-sitting-rhode-island/` |
| `dog training rhode island` | 3 | 0 | 15.0 | homepage/services |
| `dog trainer near me` | 3 | 0 | 11.7 | homepage/services |
| `e collar training for puppies` | 4 | 0 | 54.5 | `/e-collar-training-tips/` |
| `how to start e collar training` | 2 | 0 | 16.0 | `/e-collar-training-tips/` |
| `ecollar training` | 2 | 0 | 5.0 | `/e-collar-training-tips/` |

Also in the 180d non-brand set: `dog friendly block island` (23 impr, 1 click at pos 12.1), `block island dog friendly restaurants` (44 impr, 0 clicks, pos 13.5), `block island dog friendly beaches` (27 impr, 0 clicks, pos 20.2), `block island dog friendly` (24 impr, 0 clicks, pos 15.2), `e-collar training` (63 impr, pos 42). These are travel-intent queries, likely low commercial value for training services but relevant for content/affiliate/traffic.

## Indexing & crawl findings

- URL Inspection pre-deploy: **22 PASS / 26 inspected**; post-deploy: **21 PASS / 25 inspected**; 4 not indexed listed above; details in `.seoagent/audit/indexing.md`.
- **www duplicate:** `https://www.campbellk9s.com/` → HTTP 200; GSC says "Alternate page with proper canonical tag" → `https://campbellk9s.com/`; 21 clicks / 649 impressions / 90d. Old `https://www.campbellk9s.com/sitemap.xml` remains submitted (last downloaded 2026-12-14). Repo fix: `functions/_middleware.js` sends www → apex 301 (pending deploy). After deploy, remove old www sitemap in GSC.
- **Legacy blog subdomain:** `https://blog.campbellk9s.com/` returns 404 with GoHighLevel headers (`x-ghl-serve-region: us`), while GA4 records 142 sessions/28d (118 on `/`, 24 on legacy tag URLs) with 7.7% engagement. GSC URL Inspection: "Not found (404)" (last crawl 2026-08-30). Old URLs include `/post/maverick-off-leash-recall-training`, `/start-here/tag/...`, `/start-here/category/canine-travel-adventure`. Needs a Cloudflare/GHL redirect to `https://campbellk9s.com/blog/` or DNS removal.
- **WordPress CMS duplicate:** `https://cms.campbellk9s.com/` returns 200 (LiteSpeed) with self-canonical post URLs such as `/your-small-dog-is-still-a-dog/`, no noindex or canonical-to-main. GSC shows impressions for `cms.campbellk9s.com` and CMS posts (22 impressions/90d, 0 clicks). Recommend noindexing the CMS host (robots/header/WordPress setting) and keeping it as a headless content source only; ensure canonical/main post URLs consolidate.

## Recommended actions tied to data

1. **Deploy current repo fixes** (titles/descriptions, schema, e-collar guide expansion, related links, lazy video, responsive/contrast, noindex member home, www middleware) then re-crawl and request indexing for the 4 non-indexed URLs.
2. **Fix hosting/duplicate issues:** confirm www 301 in Cloudflare/Pages; add 301 for `blog.campbellk9s.com` → main blog; remove old www sitemap in GSC; noindex `cms.campbellk9s.com`.
3. **Fix GA4 measurement:** unmark `page_view`, `session_start`, `first_visit`, `scroll`, `user_engagement`, `click` as key events; mark `contactFormSubmit` + `scholarshipFormSubmit` only if `generate_lead` is not the single canonical lead event; remove duplicate form events; add purchase tracking for the Clearer Dogs eBook/club checkout (Square webhook or Measurement Protocol); add GA4 data filter/bot exclusion.
4. **Double down on the e-collar guide:** it already earns 174 impressions/90d and 141 in the last 28d with 0 clicks and avg pos 29.0; repo now adds a direct-answer how-to process, FAQ, HowTo + FAQPage schema, and internal links to bootcamp/behavior. Monitor positions for `how to train a dog with an electric collar`, `when to start e collar training`, `e collar training`, and `e collar training tips`.
5. **Build service-page depth and local proof:** board-and-train (`board and train` 33 impr, pos 27.2; `dog board and train` 11 impr, pos 10.5) and boarding/local queries (`dog boarding rhode island` pos 9.3) have impressions but zero clicks. Add owner-approved FAQ/outcome sections and unique city pages after deploy; see roadmap.
6. **Brand SERP + local:** optimize Google Business Profile, reviews, and service categories; brand/competitor queries (`campbell k9's reviews` 195 impr/0 clicks; `campbell k9 university & daycare` 292 impr; `campbells canine training` 242 impr) show material confusion. Keep NAP/service-area consistent and monitor `campbell k9` position/clicks weekly.
7. **Monitor weekly:** GA4 live-host sessions/users, organic sessions, GSC clicks/impressions by page, `campbell k9` position/CTR, indexed count, and form/lead events after cleanup.

## Query limitations

- GA4 property timezone America/New_York; last 28 complete days end 2026-12-20.
- GSC data excludes anonymized queries at the query-row level; page-level and property totals are authoritative.
- GSC URL Inspection was run for all 26 live sitemap URLs; `www` and legacy subdomains inspected separately.
- No Search Console API quota errors occurred; requests succeeded with service account siteOwner access.
