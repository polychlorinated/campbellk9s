# SEO Roadmap — campbellk9s.com

Generated 2026-12-21 from the live crawl, production-build audit, GA4 property `500344582`, and Search Console `sc-domain:campbellk9s.com` (evidence: `.seoagent/audit/evidence.md`, `.seoagent/audit/latest.md`, `.seoagent/audit/analytics.md`, `.seoagent/audit/indexing.md`).

## High

- [x] **Deploy repo fixes (commit `8b684e8`, Cloudflare Pages deployment `ff1fc885`, 2026-12-21).** Live verification: crawl 29/29 complete with 0 machine findings; homepage metadata/Hero script updated; sitemap 25 URLs; member home noindex; OKF 200; llms corrected; e-collar HowTo+FAQPage live; www→apex 301 live. URL Inspection re-run pending below.
- [x] **Connect Google Search Console + GA4** — GA4 property `500344582` ("Campbell K9s", stream `G-DF93Y2YJV9`) and GSC `sc-domain:campbellk9s.com` verified via service account, 2026-12-21. Baseline in `audit/analytics.md` and `audit/indexing.md`.
- [ ] **Fix GA4 key events + conversion tracking** — key-event Admin API calls return 403 (service account is Viewer; needs Editor/Admin). Conversion code implemented in repo: `/api/track` Measurement Protocol endpoint + `begin_checkout`/`purchase`/`club_signup` hooks (shop, club login, gift checkout) and `purchase` payload from Square delivery resolve; needs `GA4_API_SECRET` env secret after Editor access. Then delete `page_view`, `session_start`, `first_visit`, `scroll`, `user_engagement`, `click`, `generate_lead`, `close_convert_lead`, `qualify_lead` key events; create `contactFormSubmit`, `scholarshipFormSubmit`, `club_signup` (and keep `purchase`); add bot/data filters. Legacy 404 host was redirected 2026-12-21 so Direct noise from that host should stop.
- [x] **Redirect legacy `blog.campbellk9s.com` (404 GoHighLevel host)** — deployed Cloudflare Worker `campbellk9s-blog-redirect` route `blog.campbellk9s.com/*`; verified 301 → `https://campbellk9s.com/blog/` for `/`, `/post/...`, and tag URLs. Source in `cloudflare/blog-redirect-worker/`.
- [x] **Verify `www.campbellk9s.com` 301 after deploy** — verified live 2026-12-21: `https://www.campbellk9s.com/services/?x=1` → 301 `https://campbellk9s.com/services/?x=1`; `/robots.txt` also 301s. Still to do: remove old `https://www.campbellk9s.com/sitemap.xml` from Search Console (it was still listed after deploy). GSC 90d: www = 21 clicks/649 impressions vs apex 79/1,456.
- [ ] **Noindex `cms.campbellk9s.com`** — Hostinger-hosted WordPress (`82.198.232.153`, LiteSpeed, not behind Cloudflare); add `X-Robots-Tag: noindex, nofollow` via `.htaccess`/Hostinger or enable "Discourage search engines" in WP Settings → Reading. Blocked: no WordPress/Hostinger admin credentials or Cloudflare DNS edit scope in this session.
- [x] **Remove old `https://www.campbellk9s.com/sitemap.xml` from Search Console** — deleted via API (204); GSC Sitemaps now lists only apex `sitemap-index.xml` (lastSubmitted 2026-12-21T17:40:47Z, lastDownloaded 2026-12-21T17:40:49Z).
- [ ] **Request indexing** for the 4 non-indexed sitemap URLs (Google Search Console API has no request-indexing endpoint; user must click Request indexing in GSC UI for each): `/blog/your-small-dog-is-still-a-dog/`, `/dog-aggression-training-tips/`, `/dog-behavior-modification/`, `/dog-training-scholarship-new-england/`. Re-inspect in URL Inspection.
- [ ] **Brand SERP + local SEO / Google Business Profile** — `campbell k9's reviews` gets 195 impressions/0 clicks; competitor brand names `campbell k9 university & daycare` (292 impr) and `campbells canine training` (242 impr) drive brand-noise impressions; `campbell k9` clicks fell from 32/241 (180d) to 10/99 (90d). Claim/optimize GBP (services, service area, photos, posts, reviews), request reviews from the three named Google reviewers, keep NAP/schema consistent.
- [ ] **Confirm overnight boarding service model with owner** (trainer's home vs client's home vs both) and align `/services/`, `/dog-sitting-rhode-island/`, contact option, and `llms.txt`.
- [ ] **Approve and add visible FAQ + outcome sections to service pages** (deepen commercial pages; current GSC 90d: `/dog-board-and-train-bootcamp/` 68 impr/0 clicks, `/dog-sitting-rhode-island/` 42/0, `/dog-behavior-modification/` 307 words, `/dog-aggression-training-tips/` not indexed):
  - Bootcamp: "How long is bootcamp?" (one week), "What does the $2,500 include?", "What happens at pickup/owner transfer?", "Is bootcamp right for every dog?", "Do you offer payment plans?", "Do you serve Rhode Island / Boston?" Target `board and train` (33 impr, pos 27.2), `dog board and train` (11 impr, pos 10.5), `board and train rhode island` (4 impr, pos 20.5), `board and train ct` (6 impr, pos 10.0).
  - Behavior: "What behaviors do you work with?", "Do you guarantee a cure?", "How is pricing set?", "Do you work in my home?" Target `dog aggression training` (8 impr, pos 20.0), `dog behavior modification`.
  - Boarding: "Where does my dog stay?", "What vaccinations are required?", "Do you accept new dogs?", "How do holidays book?" Target `dog boarding rhode island` (3 impr, pos 9.3).
- [ ] **Align Cloudflare managed robots.txt policy** with AI-search intent; review edge blocks for GPTBot/ClaudeBot/Google-Extended vs local AI search allows.

## Medium

- [x] **Fill OKF bundle** — 14 validated files in `.seoagent/okf/` and mirrored to `public/.well-known/okf/`; still to mount live (verify 200 at `/.well-known/okf/index.md` after deploy).
- [x] **Expand e-collar guide from GSC query data** — added 5-step how-to (“How to train a dog with an electric collar”), 5-question FAQ, HowTo + FAQPage schema, internal links (pending deploy). Monitor `how to train a dog with an electric collar` (23 impr, pos 51.1), `when to start e collar training` (13 impr, pos 16.9), `e collar training tips`, `e collar training`.
- [ ] **Get owner approval for homepage hero copy tweak**: include "dog training in Greater Boston and Providence" in the first 100 words (see audit/latest.md § Copy suggestions) to support non-brand/local queries and reduce brand ambiguity.
- [ ] **Build unique local landing pages** (only after adding real local proof, not doorway duplicates): `/dog-training-providence-ri/`, `/dog-training-boston-ma/`, `/dog-boarding-rhode-island/`. GSC non-brand local queries are small but present: `dog training rhode island` (3 impr, pos 15.0), `dog trainer near me` (3 impr, pos 11.7), `dog training near me` (3 impr, pos 3.3), `dog training pawtucket` (3 impr, pos 61.3), `k9 training boston` (6 impr, pos 65.0).
- [ ] **Server-render the shop catalog** in `src/pages/shop.astro` at build time: Clearer Dogs eBook ($14.99), Product/Offer schema, 250–400 word buying guide. GSC `/shop/` 74 impr/0 clicks over 90d, avg pos 3.9; GA4 14 sessions/28d.
- [ ] **Content cluster — local dog training & behavior** (existing pages first, then new):
  - [ ] PILLAR (existing, strengthen) `dog-board-and-train-bootcamp` — "board and train Boston" / "board and train Rhode Island"
  - [ ] SUB (existing, strengthen) `dog-sitting-rhode-island` — "dog boarding Rhode Island"
  - [ ] SUB (existing, strengthen) `dog-behavior-modification` — "dog behavior modification Boston"
  - [ ] LONGTAIL (existing, expanded) `e-collar-training-tips` — "how to train a dog with an electric collar" / "when to start e collar training"
  - [ ] LONGTAIL (existing) `dog-aggression-training-tips` — "dog aggression training tips"
  - [ ] LONGTAIL (existing) `dog-training-glossary-definitions` — glossary terms; 201 impr/0 clicks/90d, avg pos 27.5; many impressions come from irrelevant/competitor query `pawpath training task vs trick glossary` (137 impr). Keep for topical authority; do not over-invest.
  - [ ] LONGTAIL (existing) `e-collar-training-tips` and 5 existing blog posts; add related links after each new post.
  - [ ] LONGTAIL (new) `how-to-choose-a-board-and-train-program` — "how to choose a board and train program" (informational, links to bootcamp page)
  - [ ] LONGTAIL (new) `dog-reactivity-training-new-england` — "leash reactivity training" (links to behavior page)
  - [ ] Optional travel-intent test: `dog-friendly-block-island` or similar (180d GSC: `dog friendly block island` 23 impr/1 click, `block island dog friendly restaurants` 44 impr, beaches 27 impr; low commercial intent).
  - [ ] Publish 1–2 field notes per month; link each new post to one service page and one related post.
- [ ] **Review title/description CTR in GSC after deploy** — current 28d CTR is 2.9% vs 9.2% previous; query-level data is partly anonymized (90d visible query rows 16 clicks vs property 108), so use page-level totals for decisions. Iterate on pages with high impressions/low CTR after deploy.
- [ ] **Fix `llms.txt` ownership** — current `public/llms.txt` is curated and corrected; if using `seoagent llms` later, first update `.seoagent/pages.md`/evidence so generated output doesn't revert to stale live snippets or re-add noindex member home.

## Low

- [ ] **Archive unreferenced original videos out of `public/`** (keep masters in `downloads/` or object storage) to shrink deployment artifact; originals are no longer referenced by pages.
- [ ] **Remove unused legacy files from public/** only after confirming no email/campaign links use them (`ck9-hero-video.mp4`, `ck9-header-5.mp4`, `river-dogs.mp4`, `swimming-dog.mp4`, `woody-path.mp4`, `boot-camp-pack.mp4`).
- [ ] **Add dimensions/srcset** to team and collection images where crops allow; test on slow 3G after deployment.
- [ ] **Run `impeccable init`** to capture PRODUCT.md and DESIGN.md for future design work; current audit used incumbent CSS/components as authority.
- [ ] **Re-measure Core Web Vitals via PageSpeed Insights/CrUX** once the API quota resets and fixes are deployed.
- [ ] **Check `go.campbellk9s.com`** — 1 GA4 session/28d, 18.5s engagement; confirm subdomain purpose and redirect or track intentionally.

## Migration planning

Search Console data exists (`sc-domain:campbellk9s.com`). No repositioning mismatch: visible non-brand queries (board and train, e-collar training, behavior/aggression, dog boarding Rhode Island) match the services offered; brand-name confusion with similarly named businesses is a reputation/GBP issue, not a product-positioning pivot. Legacy `www`, `blog.campbellk9s.com`, and `cms.campbellk9s.com` URLs are duplicate-domain cleanup covered in High items; no separate migration plan generated.

## Verification log

- [x] Repo fixes built successfully (`npm run build`, 2026-12-21): 30 pages, sitemap 25 URLs.
- [x] Responsive check: 0 overflow at 390/768/1024/1440 across 17 page types (rerun after e-collar expansion if needed).
- [x] Metadata check: all page/blog titles <=60 chars; descriptions 108–154 chars (login intentionally short noindex).
- [x] JSON-LD parse check: all pages valid JSON-LD; no parse errors; e-collar HowTo + FAQPage now added.
- [x] OKF bundle: 14 files, validator clean, mirrored to `public/.well-known/okf/` with 0 broken relative links.
- [x] Internal links: e-collar page now has inbound links from FAQ, glossary, and blog templates; post pages link to service pages.
- [x] Performance lab check (local build): mobile initial load no video playback; desktop hero plays only after idle; below-fold videos remain idle until near viewport.
- [x] GA4 baseline pulled (property 500344582, 28d/90d, channels, pages, events, geography, devices).
- [x] Deployed commit 8b684e8 (Cloudflare Pages deployment ff1fc885, 2026-12-21); live crawl 29/29 complete, 25 sitemap URLs, www 301 verified, OKF 200, e-collar schema live.
- [x] Apex sitemap resubmitted via Search Console API (204 success, lastSubmitted 2026-12-21T17:40:47Z; lastDownloaded 2026-12-21T17:40:49Z).
- [x] Old www sitemap deleted from GSC (204); only apex sitemap remains.
- [x] Legacy blog subdomain redirected via Cloudflare Worker `campbellk9s-blog-redirect` (301 verified for /, /post/..., tag URLs).
- [x] Conversion tracking code deployed (commit fc1d470): `/api/track` live, returns 202 skipped until `GA4_API_SECRET` is configured; hooks live for shop purchase/begin_checkout, club signup, gift purchase.
- [ ] GA4 Editor/Admin role for service account + Measurement Protocol secret + key-event cleanup (blocked at Viewer role).
- [ ] `cms.campbellk9s.com` noindex (blocked: Hostinger-hosted WordPress; needs WP admin or .htaccess access).
- [x] URL Inspection re-run after deployment (25 URLs): 21 PASS, 4 not indexed — `/blog/your-small-dog-is-still-a-dog/` and `/dog-aggression-training-tips/` are now "Discovered - currently not indexed"; `/dog-behavior-modification/` and `/dog-training-scholarship-new-england/` are "URL is unknown to Google". www still shows old canonical verdict (last crawl Dec 14); re-inspect after recrawl.
- [ ] Request indexing for 4 not-indexed URLs (GSC UI; API has no request-indexing endpoint).
- [x] GSC baseline pulled (property totals, queries, pages, weekly trend) and URL Inspection for all 26 live sitemap URLs: 22 indexed, 4 not indexed.
