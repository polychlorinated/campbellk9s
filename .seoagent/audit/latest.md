---
domain: campbellk9s.com
audited_at: 2026-12-21T17:40:29.593Z
evidence: .seoagent/audit/evidence.md
findings_source: .seoagent/audit/findings.md
pages_audited: 29
pages_discovered: 29
capture_complete: true
critical: 0
high: 1
medium: 6
low: 2
---

# Technical SEO & Design Audit — campbellk9s.com

Crawled https://campbellk9s.com live on 2026-12-21 at 15:27 UTC (incomplete, 29/30), then **re-audited after deployment at 17:40 UTC: 29/29 pages captured, sitemap 25 URLs, 0 machine findings**. Deployment `ff1fc885` is live from commit `8b684e8`. Items marked `[x]` are fixed and deployed; open items remain below. Every finding is **Confirmed** against `.seoagent/audit/evidence.md`, `.seoagent/audit/analytics.md`, `.seoagent/audit/indexing.md`, or live fetches on 2026-12-21 unless labeled otherwise.

## 🚨 Biggest Issue

### 1. [High] Crawl incomplete — one discovered URL returns 404 (inline-script false positive; fix in repo)

**Confirmed** · Evidence: `.seoagent/audit/evidence.md § Pages NOT captured`; `.seoagent/audit/findings.md § 1`

`https://campbellk9s.com/$%7Ba(e.url)%7D` returned HTTP 404 and was reported as linked from the homepage. The live homepage HTML contains `href="${a(e.url)}"` inside the inline Hero script, not in the rendered DOM. A browser does not create an anchor from that string, so users are not clicking a broken link; the crawler's link extractor read the script body as markup.

- URL: https://campbellk9s.com/$%7Ba(e.url)%7D
- Linked from: https://campbellk9s.com/
- Evidence: `evidence.md § https://campbellk9s.com/` (incomplete capture; script source in live HTML); browser DOM check on local production build — 0 broken links in DOM.
- **Fixed and verified live 2026-12-21:** `src/components/Hero.astro` builds the live-banner anchor with DOM APIs and validates the URL protocol, removing the inline `href="${...}"` template string. Post-deploy crawl captured 29/29 pages with 0 findings; live HTML no longer contains `href="${`.

## High

- [x] **Crawl incomplete — one discovered URL returns 404 (Hero inline-script false positive; fixed and re-crawl now 29/29 complete)** (Confirmed)
- [x] **Title tags exceed 60 characters on 9 pages (fixed and deployed)** (Confirmed)
- [x] **Factual conflict: Board & Train duration stated as one week, two-to-four weeks, and three weeks (fixed and deployed)** (Confirmed)
- [x] **Homepage plays five autoplay videos; mobile loads ~8.1 MB before scrolling (fixed and deployed)** (Confirmed)
- [x] **Horizontal overflow at tablet and small desktop widths (fixed and deployed)** (Confirmed)
- [x] **Low-contrast text across the design system (fixed and deployed)** (Confirmed)
- [x] **Orphan page `/e-collar-training-tips/` has zero inbound internal links (fixed and deployed)** (Confirmed)
- [x] **Legacy `blog.campbellk9s.com` 404 subdomain sends 142 sessions/28d (35% of GA4 sessions) and old URLs still fail** (Confirmed; fixed live 2026-12-21)
- [ ] **Organic Search sessions fell 65% (138→48) and GSC clicks fell 42% (45→26), with `campbell k9` dropping from avg pos 4.4 to 12.5** (Confirmed)

### 2. [High] Title tags exceed 60 characters on 8 pages (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: `evidence.md § https://campbellk9s.com/` — title: "Campbell K9's — Quietly Serious Dog Training | Boston & Providence" (74 chars); § `/blog/campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate` (87), § `/blog/participation-trophy-dog-training-earned-affection` (100), § `/blog/the-best-dog-training-eventually-becomes-invisible` (78), § `/blog/your-dog-probably-doesnt-need-more-training-they-need-less` (89), § `/clearer-dogs-club` (70), § `/dog-sitting-rhode-island` (67), § `/contact` (62), § `/reviews` (63).

- URLs: https://campbellk9s.com/, https://campbellk9s.com/blog/campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate/, https://campbellk9s.com/blog/participation-trophy-dog-training-earned-affection/, https://campbellk9s.com/blog/the-best-dog-training-eventually-becomes-invisible/, https://campbellk9s.com/blog/your-dog-probably-doesnt-need-more-training-they-need-less/, https://campbellk9s.com/clearer-dogs-club/, https://campbellk9s.com/dog-sitting-rhode-island/, https://campbellk9s.com/contact/, https://campbellk9s.com/reviews/
- Recommendation: keep titles 50–60 characters with primary keyword + location where useful. All page titles and blog titles now fit 31–60 characters in the built output; blog titles use per-slug overrides with a clean fallback.

### 3. [High] Factual conflict: Board & Train duration is stated as one week, two-to-four weeks, and three weeks (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: `evidence.md § /dog-board-and-train-bootcamp/` — meta description says "A two-to-four-week in-residence bootcamp"; live page body fetched 2026-12-21 says "One week in residence with our family and pack" and "$2,500 for the one-week program"; live `https://campbellk9s.com/llms.txt` says "3-week residential training program".

- URL: https://campbellk9s.com/dog-board-and-train-bootcamp/
- Recommendation: use one-week everywhere (matches body, FAQ "full week of bootcamp", services card, and reviews). Fixed in repo meta description and `public/llms.txt`; `public/llms.txt` was kept curated because `seoagent llms` regenerated stale live snippets.

### 4. [High] Homepage plays five autoplay videos; mobile loads ~8.1 MB of video before scrolling (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: Playwright production-build run of `https://campbellk9s.com/` equivalent local build, 2026-12-21 — mobile 390×844: 28 requests, 8.14 MB transfer in first 4 s, 13 video requests, all five videos playing (`ck9-header-5.mp4`, `woody-path.mp4`, `river-dogs.mp4`, `boot-camp-pack.mp4`, `swimming-dog.mp4`); desktop 1440×1000: 18.17 MB transfer, 14 video requests. Live source files total 56 MB (`ck9-header-5` 12 MB, `river-dogs` 17 MB, `swimming-dog` 14 MB, `boot-camp-pack` 6.2 MB, `woody-path` 5.3 MB).

- URL: https://campbellk9s.com/
- Recommendation: poster-first hero, no video on small screens/reduced-motion/save-data; lazy-load below-fold videos near viewport; compress source videos. Done in repo: created `/video/*-720.mp4` or `-960.mp4` + `.webp` posters; hero video 12 MB → 3.9 MB, inline videos 17→3.2 MB, 6.2→2.6 MB, 14→1.9 MB, 5.3→2.9 MB; `InlineVideo.astro` now preloads none and plays only when near viewport; mobile initial run shows 0 videos playing and poster images only (735 KB total transfer).

### 5. [High] Horizontal overflow at tablet and small desktop widths (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: live Playwright checks 2026-12-21 — at 768 px: `innerWidth=768`, `scrollWidth=841`; at 1024 px: `innerWidth=1024`, `scrollWidth=1038`. Offenders: desktop nav links + Contact CTA at 768 (overlaps/overflows), and footer email `k9campbellmatt@gmail.com` in a 2-column span at 768/1024.

- URL: https://campbellk9s.com/ (shared header/footer on all pages)
- Recommendation: switch full nav to `lg` breakpoint; give footer a 2-column tablet layout and a 3-column Direct column on desktop; allow email to break. Fixed in repo; verified 0 horizontal overflow across 17 page types at 390, 768, 1024, and 1440 px.

### 6. [High] Low-contrast text across the design system (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: live HTML/CSS classes + computed contrast on tokens: copper `#b87333` on off-white `#faf9f6` = 3.60:1; `brand-primary` at 45% on off-white = 2.84:1; at 55% = 3.83:1; placeholder at 35% = 2.20:1; light text at 45% on navy = 4.25:1. Used on captions, price labels, form placeholders, footer legal, and decorative numbers.

- Recommendation: add separate accent text tokens that meet 4.5:1. Done in repo: `--color-brand-accent-ink: #9c5a1e` (5.12:1 on off-white), `--color-brand-accent-light: #d99a52` (7.09:1 on navy); muted text raised to `/65` on light (5.28:1) and `/60` on dark (6.58:1); all non-club `src/` classes updated. Club pages with in-progress staged edits were left untouched apart from shared header/footer.

### 7. [High] Orphan page: `/e-collar-training-tips/` has zero inbound internal links (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: internal-link analysis of 26 sitemap URLs and built HTML, 2026-12-21 — 0 inbound internal links to `/e-collar-training-tips/` anywhere in nav, footer, FAQ, glossary, or posts; it is in the live sitemap (Evidence: `evidence.md § sitemap.xml (Confirmed)`).

- URL: https://campbellk9s.com/e-collar-training-tips/
- Recommendation: link from relevant pages. Done in repo: FAQ answer on training tools, glossary E-Collar term, and every blog post's related-resources block now link to the guide; blog posts also link to bootcamp, behavior modification, and contact.

## Medium

- [x] **Blog meta descriptions are auto-generated excerpts, cut mid-sentence and up to 346 characters (fixed and deployed)** (Confirmed)
- [x] **Team meta description calls Joe "Joe Campbell"; his surname is Bergeron (fixed and deployed)** (Confirmed)
- [ ] **Overnight boarding service-model wording conflicts across pages (llms neutralized in repo; owner confirmation needed)** (Confirmed)
- [x] **Member home `/clearer-dogs-club/home/` is indexable and in the sitemap (fixed and deployed)** (Confirmed)
- [ ] **`robots.txt` gives conflicting instructions for AI crawlers (deployed; edge cache expires within 1h; cache-buster shows corrected policy)** (Confirmed)
- [x] **`https://www.campbellk9s.com/` serves 200 instead of redirecting to apex canonical host, splitting 90d organic performance (21 clicks/649 impressions) and old www sitemap is still submitted (deployed; 301 verified live)** (Confirmed)
- [x] **OKF bundle missing live; filled and mirrored in repo (live 200 verified)** (Confirmed)
- [ ] **GA4 key events are misconfigured: six non-conversion events are marked as key events while `contactFormSubmit` and `scholarshipFormSubmit` are not; `purchase` has 0 events** (Confirmed)
- [ ] **4 of 25 sitemap URLs are not indexed: `/blog/your-small-dog-is-still-a-dog/` and `/dog-aggression-training-tips/` are "Discovered - currently not indexed"; `/dog-behavior-modification/` and `/dog-training-scholarship-new-england/` are "URL is unknown to Google"** (Confirmed)
- [x] **Old `https://www.campbellk9s.com/sitemap.xml` remains submitted in GSC** (Confirmed; fixed live 2026-12-21)
- [ ] **`cms.campbellk9s.com` WordPress is indexable with self-canonicals, competing with the main blog** (Confirmed)
- [ ] **Brand/local SERP confusion: `campbell k9's reviews` gets 195 impressions/0 clicks while competitor names `campbell k9 university & daycare` (292 impr) and `campbells canine training` (242 impr) earn impressions** (Confirmed)
- [x] **E-collar guide earns 174 impressions/90d (141 in last 28d) at avg pos 29.0 with 0 clicks; expanded how-to + FAQ + schema added in repo (expanded and deployed)** (Confirmed)

### 8. [Medium] Blog meta descriptions are auto-generated excerpts, cut mid-sentence and up to 346 characters (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: `evidence.md § /blog/the-best-dog-training-eventually-becomes-invisible` — 331-char description ending "And [&#38;hellip;]"; § `/blog/your-dog-probably-doesnt-need-more-training-they-need-less` — 346 chars ending "And here's [&#38;hellip;]"; § `/blog/campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate` — 300 chars ending "But there's a big difference between a dog [&#38;hellip;]"; § `/blog/your-small-dog-is-still-a-dog` — 310 chars ending "We recognize a [&#38;hellip;]". Only `/blog/participation-trophy-dog-training-earned-affection` (153 chars) was usable.

- URLs: https://campbellk9s.com/blog/campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate/, https://campbellk9s.com/blog/the-best-dog-training-eventually-becomes-invisible/, https://campbellk9s.com/blog/your-dog-probably-doesnt-need-more-training-they-need-less/, https://campbellk9s.com/blog/your-small-dog-is-still-a-dog/
- Recommendation: per-post descriptions (140–155 chars) plus a clean fallback. Done in repo in `src/lib/wordpress.ts`; verified all 5 built post descriptions are 132–154 chars with no `[&hellip;]`.

### 9. [Medium] Team meta description calls Joe "Joe Campbell"; his surname is Bergeron (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: `evidence.md § /our-team/` — meta description "Meet Matt, Mary, and Joe Campbell"; live page body fetches 2026-12-21 show "Joe Bergeron" (2 body mentions; 4 "Joe Campbell" occurrences are meta/OG/JSON-LD copies of the same meta description).

- URL: https://campbellk9s.com/our-team/
- Recommendation: correct meta/OG/schema description. Done in repo: "Meet Matt Campbell, Mary Campbell, and Joe Bergeron, the small team behind Campbell K9s dog training in Greater Boston and Providence." (134 chars).

### 10. [Medium] Overnight boarding service-model wording conflicts across pages (llms neutralized in repo; owner confirmation needed)

**Confirmed** · Evidence: live `https://campbellk9s.com/llms.txt` says "Overnight care in your home across Rhode Island and coastal Massachusetts"; live `/dog-sitting-rhode-island/` body says "Your dog stays in our home, not a commercial kennel" and "boarding happens in our home alongside our own dogs"; `/services/` card says "in the comfort of their own environment." Services title is "In-Home Pet Sitting."

- URL: https://campbellk9s.com/dog-sitting-rhode-island/
- Recommendation: confirm with the owner whether overnight care happens in the trainer's home, the client's home, or both, then align the services card, sitting page, contact option label, and llms.txt. Repo `public/llms.txt` now uses neutral wording ("in a calm, structured home environment"); visible services copy is unchanged pending confirmation.

### 11. [Medium] Member home `/clearer-dogs-club/home/` is indexable and in the sitemap (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: `evidence.md § /clearer-dogs-club/home/` — HTTP 200, 534 body words, no `noindex`; `evidence.md § sitemap.xml` — 26 sitemap URLs include it. It is a signed-in member area and has no inbound links.

- URL: https://campbellk9s.com/clearer-dogs-club/home/
- Recommendation: noindex + remove from sitemap. Done in repo: `robots="noindex, follow"` added to the page and `/clearer-dogs-club/home/` excluded in `astro.config.mjs`; built sitemap is now 25 URLs and the page carries `noindex`.

### 12. [Medium] `robots.txt` gives conflicting instructions for AI crawlers (local policy aligned in repo; Cloudflare edge policy still authoritative)

**Confirmed** · Evidence: `evidence.md § robots.txt (Confirmed)` — Cloudflare managed block lists `User-agent: GPTBot Disallow: /`, `User-agent: ClaudeBot Disallow: /`, `User-agent: Google-Extended Disallow: /`, plus other training bots; local block below then lists `User-agent: GPTBot Allow: /` and `User-agent: ClaudeBot Allow: /`. `Content-Signal: search=yes,ai-train=no,use=reference` appears in the Cloudflare block.

- URL: https://campbellk9s.com/robots.txt
- Recommendation: decide policy at Cloudflare edge (Managed robots.txt) and make the local file agree. Done in repo: removed conflicting GPTBot/ClaudeBot Allow groups, kept Googlebot/Bingbot and AI search bots (OAI-SearchBot, PerplexityBot, Claude-SearchBot) allowed; Cloudflare-managed edge policy must be checked in the Cloudflare dashboard for AI training bots.

### 13. [Medium] `https://www.campbellk9s.com/` serves 200 instead of redirecting to the apex canonical host

**Confirmed** · Evidence: live fetch 2026-12-21 — `https://www.campbellk9s.com/` → HTTP 200; `http://campbellk9s.com/` → 301 to `https://campbellk9s.com/`; canonicals/sitemap use the apex host.

- URL: https://www.campbellk9s.com/
- Evidence: live fetch 2026-12-21 — `https://www.campbellk9s.com/` → HTTP 200; `http://campbellk9s.com/` → 301 to `https://campbellk9s.com/`. GSC 90d: www pages earned **21 clicks / 649 impressions** while apex earned **79 clicks / 1,456 impressions**; GSC URL Inspection: `https://www.campbellk9s.com/` is "Alternate page with proper canonical tag" → `https://campbellk9s.com/`. Search Console still lists old `https://www.campbellk9s.com/sitemap.xml` (submitted 2025-08-05, last downloaded 2026-12-14).
- Fix in repo (pending deploy): added `functions/_middleware.js` to 301 `www.campbellk9s.com/*` → `https://campbellk9s.com/*` preserving path/query. After deploy, remove the old www sitemap in GSC and request re-crawl.

### 14. [Medium] OKF bundle missing live; filled and mirrored in repo (pending deploy)

**Confirmed** · Evidence: live fetch 2026-12-21 `https://campbellk9s.com/.well-known/okf/index.md` → HTTP 404; `.seoagent/okf/` was still scaffold.

- URL: https://campbellk9s.com/.well-known/okf/index.md
- Fix in repo (pending deploy): 14 validated OKF files (Organization index, 4 services, 3 FAQs, 5 article summaries, log) written in `.seoagent/okf/` and mirrored to `public/.well-known/okf/` (CLI validator: 14 files, 0 warnings; CLI publish copied 9, remaining 5 mirrored manually and relative links checked).

### 15. [Medium] GA4 key events are misconfigured and conversion reporting is unreliable

**Confirmed** · Evidence: GA4 Admin API `properties/500344582/keyEvents` (2026-12-21) and GA4 Data API event report. Custom key events include `page_view`, `session_start`, `first_visit`, `scroll`, `user_engagement`, and `click` alongside `generate_lead` and `purchase`. In the last 28d, raw `keyEvents` = 587, of which page_view 190, session_start 128, first_visit 105, user_engagement 100, scroll 48, click 6. Real event counts: `generate_lead` 7 (6 users), `contactFormSubmit` 3 (3 users), `purchase` 0. `contactFormSubmit` and `scholarshipFormSubmit` are not key events.

- URL: GA4 property https://analytics.google.com/ (property 500344582; stream G-DF93Y2YJV9; GTM container GTM-PHL4WNF6)
- Recommendation: unmark the six non-conversion events; mark real conversions (`contactFormSubmit`, `scholarshipFormSubmit`, `purchase`, and new `club_signup`); remove duplicate/unused `generate_lead`, `close_convert_lead`, `qualify_lead`; add bot/data filters. **Blocked:** service account has GA4 Viewer role; `POST/DELETE` key-event calls return 403. Conversion tracking code **deployed live 2026-12-21** in commit `fc1d470`: `/api/track` uses GA4 Measurement Protocol with `GA4_API_SECRET` (returns 202 `{skipped:true}` until secret is set); shop purchase fires `purchase` after verified Square resolve; club activation fires `club_signup`; gift checkout fires `purchase`; shop Buy fires `begin_checkout`. Needs GA4 Editor role to create key events + Measurement Protocol secret, then set `GA4_API_SECRET` in Cloudflare Pages.

### 19. [High] Legacy `blog.campbellk9s.com` 404 subdomain receives 142 sessions in 28 days

**Confirmed** · Evidence: live fetch 2026-12-21 — `https://blog.campbellk9s.com/` returns HTTP 404 (GoHighLevel origin headers `x-ghl-serve-region: us`); GSC URL Inspection: "Not found (404)", last crawl 2026-08-30. GA4 28d: `blog.campbellk9s.com` = **142 sessions / 142 users** (34.8% of all GA4 sessions), 7.7% engagement, 3.0s avg session; 118 on `/` plus legacy paths `/start-here/tag/...`, `/post/maverick-off-leash-recall-training`. Previous 28d: 11 sessions.

- URL: https://blog.campbellk9s.com/
- **Fixed live 2026-12-21:** deployed Cloudflare Worker `campbellk9s-blog-redirect` with route `blog.campbellk9s.com/*`; source saved in `cloudflare/blog-redirect-worker/`. Verified: `/`, `/post/maverick-off-leash-recall-training`, and `/start-here/tag/dog%20training` all return `301` → `https://campbellk9s.com/blog/`. Legacy host no longer serves a 404 or records 404 sessions.

### 20. [High] Organic Search sessions fell 65% and brand query `campbell k9` lost position

**Confirmed** · Evidence: GA4 all-host channel report (Organic Search 48 sessions/30 users current 28d vs 138/66 previous); live-site host sessions 264 vs 305 (-13%). GSC: 26 clicks/897 impressions (CTR 2.9%, pos 22.7) current 28d vs 45/490 (CTR 9.2%, pos 16.9) previous. Query history: `campbell k9` clicks 1–5/week Aug–Oct, then 0–1/week Nov 16–Dec 20; avg position 4.4 previous 28d vs 12.5 current; week of Dec 14 avg pos 24.8. Impressions rose because of low-position/competitor queries (`campbells canine training` 53→151, pos 24→44; `pawpath... glossary` 46→91), not qualified demand.

- URL: https://campbellk9s.com/
- Likely contributing causes (not yet isolated): brand/competitor confusion, www duplicate host, indexable CMS/legacy subdomains, and weak non-brand content depth. Recommendation: deploy the repo fixes, monitor `campbell k9` position/clicks weekly, fix www/blog/CMS duplicates, optimize Google Business Profile/reviews, and build non-brand e-collar/board-and-train service depth. See `.seoagent/audit/analytics.md`.

### 21. [Medium] 4 of 25 sitemap URLs are not indexed

**Confirmed** · Evidence: `.seoagent/audit/indexing.md` — post-deploy URL Inspection (25 URLs): **21 PASS, 4 NEUTRAL**: `https://campbellk9s.com/blog/your-small-dog-is-still-a-dog/` (Discovered - currently not indexed), `https://campbellk9s.com/dog-aggression-training-tips/` (Discovered - currently not indexed), `https://campbellk9s.com/dog-behavior-modification/` (URL is unknown to Google), `https://campbellk9s.com/dog-training-scholarship-new-england/` (URL is unknown to Google). Member home was removed from the sitemap and is now noindex.

- URLs: https://campbellk9s.com/blog/your-small-dog-is-still-a-dog/, https://campbellk9s.com/dog-aggression-training-tips/, https://campbellk9s.com/dog-behavior-modification/, https://campbellk9s.com/dog-training-scholarship-new-england/
- Recommendation: internal links are live (FAQ, glossary, related posts) and the apex sitemap was resubmitted via GSC API (204; lastSubmitted 2026-12-21T17:40:47Z). Search Console API has no request-indexing endpoint, so click **Request indexing** for each URL in the GSC UI, then re-inspect after Google crawls.

### 25. [Medium] Old `https://www.campbellk9s.com/sitemap.xml` remains submitted in Search Console

**Confirmed** · Evidence: GSC Sitemaps API (2026-12-21): apex `sitemap-index.xml` lastSubmitted 2026-12-21T17:40:47Z, old www `sitemap.xml` lastSubmitted 2025-08-05T17:04:41Z, lastDownloaded 2026-12-14T05:07:21Z. Live www now 301s to apex via deployment `ff1fc885`, but GSC URL Inspection still shows www as "Alternate page with proper canonical tag" (last crawl 2026-12-14, before deploy).

- URL: https://www.campbellk9s.com/sitemap.xml
- **Fixed live 2026-12-21:** old www sitemap removed via Search Console API (`DELETE` 204). GSC Sitemaps API now lists only `https://campbellk9s.com/sitemap-index.xml` (lastSubmitted 2026-12-21T17:40:47Z, lastDownloaded 2026-12-21T17:40:49Z). Re-inspect www after Google recrawls the 301.

### 22. [Medium] `cms.campbellk9s.com` WordPress is indexable and duplicates blog content

**Confirmed** · Evidence: live fetch 2026-12-21 — `https://cms.campbellk9s.com/` returns 200 (LiteSpeed) with title `cms.campbellk9s.com`; `https://cms.campbellk9s.com/your-small-dog-is-still-a-dog/` returns 200 with self-canonical `https://cms.campbellk9s.com/your-small-dog-is-still-a-dog/`, no noindex. GSC 90d shows `cms.campbellk9s.com` (22 impressions, 0 clicks) and CMS post URLs; query `campbell k9's reviews` maps to `https://cms.campbellk9s.com/` (10 impressions).

- URL: https://cms.campbellk9s.com/
- Recommendation: noindex the CMS host (Cloudflare `X-Robots-Tag: noindex` response header or WordPress search-engine visibility off) and ensure CMS posts point canonical URLs at `https://campbellk9s.com/blog/<slug>/` if crawlers can reach them. Keep it as the headless build source.

### 23. [Medium] Brand/local SERP confusion and review query with zero clicks

**Confirmed** · Evidence: GSC 90d visible queries: `campbell k9's reviews` 195 impressions/0 clicks avg pos 2.4; `campbell k9's` 293 impressions/1 click avg pos 1.1 (impressions mostly Sep 21–Oct 19); `campbell k9 university & daycare llc` 292 impressions/0 clicks avg pos 6.0; `campbells canine training` 242 impressions/2 clicks avg pos 33.9; `dog kennels campbell` 22 impr, `dog walker campbell` 25 impr. `campbell k9` brand clicks fell from 32/241 (180d) to 10/99 (90d). Full data in `.seoagent/audit/analytics.md`.

- URL: https://campbellk9s.com/reviews/ and https://campbellk9s.com/
- Recommendation: claim/optimize Google Business Profile (name, services, service area, photos, posts, reviews), keep NAP/schema consistent (`LocalBusiness` now includes telephone, founder/employees, expanded areaServed, Facebook sameAs), and monitor brand queries weekly. Consider a dedicated Google Business Profile review-request workflow; do not add unverifiable aggregate rating schema.

### 24. [Medium] E-collar guide has impressions but no clicks; expanded in repo (pending deploy)

**Confirmed** · Evidence: GSC — `/e-collar-training-tips/` 174 impressions/0 clicks/avg pos 29.0 over 90d (141 impressions in last 28d vs 29 previous); non-brand queries include `how to train a dog with an electric collar` 23 impr pos 51.1, `when to start e collar training` 13 impr pos 16.9, `e collar training tips` 10 impr pos 53.2, `e collar training` 9 impr pos 22.6. It was also an orphan page before this session.

- URL: https://campbellk9s.com/e-collar-training-tips/
- Fix in repo (pending deploy): added a 5-step how-to section directly answering how to train with an electric collar, a 5-question FAQ matching query intent, `HowTo` + `FAQPage` JSON-LD built from the same visible content, and internal links to bootcamp/behavior; FAQ, glossary, and blog related links now point to the guide.

## Low

- [x] **Large team/group images ship oversized (fixed and deployed)** (Confirmed)
- [ ] **Service pages are thin for commercial queries; no visible FAQ sections on bootcamp/behavior/boarding** (Confirmed)
- [ ] **Shop product grid is client-rendered; `/shop/` has only 78 server HTML words** (Confirmed)

### 16. [Low] Large team/group images ship oversized (fixed and deployed 2026-12-21)

**Confirmed** · Evidence: repo asset audit — `matt-campbell-about.webp` 987 KB (1320×1320 displayed at 307×307), `mary-campbell-about.webp` 284 KB, `joe-bergeron-about.webp` 116 KB, `groupclass.webp` 560 KB.

- Recommendation: resize/compress to display size. Done in repo: Matt 987→134 KB, Mary 284→41 KB, Joe 116→64 KB, group class 560→326 KB (WebP quality 80).

### 17. [Low] Service pages are thin for commercial queries; no visible FAQ sections on bootcamp/behavior/boarding

**Confirmed** · Evidence: `evidence.md § body word counts` — `/dog-board-and-train-bootcamp/` 319, `/dog-behavior-modification/` 307, `/dog-sitting-rhode-island/` 288, `/contact/` 232, `/our-team/` 215, `/shop/` 78 words. Homepage is 1,114 and FAQ is 763.

- Recommendation: add owner-approved FAQs and outcome detail to each service page (not edited here — existing designed pages keep their copy under the landing-page protocol). See roadmap for suggested questions and target terms.

### 18. [Low] Shop product grid is client-rendered; `/shop/` has only 78 server HTML words

**Confirmed** · Evidence: built `/shop/` HTML body text: only intro/gear copy and a noscript message; product grid is populated by `/api/square/catalog` (live returns one product: Clearer Dogs eBook, $14.99).

- Recommendation: server-render the catalog at build time with product links/descriptions and Product/Offer schema; add static buying-guide copy. See roadmap.

## Design Audit (impeccable)

Method: production build inspected in Chromium at 390, 768, 1024, and 1440 px, keyboard/menu/keyboard-escape checks, source/token review, and `impeccable/scripts/detect.mjs` (CLI scan returned `[]` for the sampled pages before edits; final pass rerun after edits). No browser overlay injection was used; no prior critique snapshot existed.

| # | Dimension | Before | After (repo, pending deploy) | Key Finding |
|---|---|---|---|---|
| 1 | Accessibility | 1/4 | 3/4 | Pervasive low-contrast copper/muted captions and placeholders; instant auto-dismissing promo dialog; mobile menu lacked Escape/label update; fixed tokens, labels, 44 px close target, deferred popup, focus/Escape behavior. |
| 2 | Performance | 1/4 | 3/4 | Five autoplay videos loaded on initial mobile view (8.1 MB); optimized/lazy-loaded video with posters reduces initial mobile transfer to ~0.7 MB with no video playback until scroll. |
| 3 | Responsive Design | 1/4 | 4/4 | Horizontal overflow at 768 px (841 px wide) and 1024 px (1038 px wide); fixed nav breakpoint and footer grid; 0 overflow across 17 page types at 4 widths. |
| 4 | Theming | 3/4 | 4/4 | Strong navy/cream/copper editorial system already tokenized; added accent-ink/accent-light text tokens so copper works on both surfaces. |
| 5 | Implementation Integrity | 3/4 | 4/4 | Distinct, authored coastal-editorial identity (Playfair/Inter, full-bleed field footage, restrained rules). Weak points were asset discipline and repeated inline styles, not generic design. |
| **Total** | | **9/20** | **18/20** | Poor → Excellent (after repo fixes ship). |

### What's Working

- Coherent, specific visual world: coastal editorial typography, quiet palette, documentary field video/photography, strong section rhythm and CTAs.
- All 29 captured pages have canonical, meta description, single H1, and JSON-LD; FAQPage, ItemList, Store, Article, WebSite, LocalBusiness, BreadcrumbList schema are server-rendered (`evidence.md § Site-wide rollup`).
- Good technical foundations: HTTPS + HTTP→HTTPS 301, trailing-slash 301s, 25–26 URL sitemap, `llms.txt` present live, intentional `noindex` on login/cancel/blog-reader, strong blog article quality (708–1,141 words).
- The site is genuinely differentiated: "Where dogs become themselves", "Quietly serious", and "A finer life, already nearby" do not read like generic dog-training copy.

### Copy suggestions for owner (not edited; designed pages keep their copy)

- **Homepage hero subheading**: replace "Quietly serious training — with room for mud, mischief, and real progress..." with a version that names the service and place in the first 100 words, e.g. "Quietly serious dog training in Greater Boston and Providence — with room for mud, mischief, and real progress. For dogs who need more than a transaction, and families who want a life with them." This puts "dog training" + locations in the hero without losing voice.
- **Bootcamp page**: add a visible FAQ block (one-week format, $2,500, what's included, pickup/transfer, payment plans, not a good fit) and mark it up as FAQPage; clarify "one week" in the meta + hero (meta fixed).
- **Behavior / boarding pages**: add 4–5 real FAQs each and localized proof (Rhode Island towns served, evaluation process, vaccination requirements, holiday booking windows).
- **New local pages** (only with unique local content, not doorway duplicates): Providence dog training, Boston dog training, Rhode Island dog boarding.

## Pages excluded from search on purpose

- `noindex`: `/clearer-dogs-club/login`, `/clearer-dogs-club/cancel`, `/blog-reader` — intentional (`evidence.md § those URLs`). Member home will join them after deploy.
- `blog-reader` has 1 static `<img>` missing `alt` before JS fills it (`evidence.md § Site-wide rollup`); repo now includes `alt=""` as a static baseline.

## Verified analytics & Search Console data (2026-12-21)

GA4 property **500344582 "Campbell K9s"** (stream G-DF93Y2YJV9) and Search Console **sc-domain:campbellk9s.com** were accessed via service account after the user granted Viewer/Search Console access. Full baseline and charts/tables: `.seoagent/audit/analytics.md` and `.seoagent/audit/indexing.md`.

- URLs with **0 clicks but meaningful impressions** by page over 90d: `/e-collar-training-tips/` (174 impr), `/dog-training-glossary-definitions/` (201), `/faqs/` (329), `/services/` (322), `/contact/` (296), `/shop/` (74), `/blog/` (141), `/dog-board-and-train-bootcamp/` (68), `/dog-sitting-rhode-island/` (42).
- Indexed: **22/26 sitemap URLs (85%)** via URL Inspection; see `.seoagent/audit/indexing.md`. Not indexed: 4 URLs listed in Medium #21.
- GA4 live-host 28d baseline: 214 users / 264 sessions / 385 views; top live pages: home 128 sessions, services 39, contact 32, bootcamp 16, FAQs 14, shop 14, blog 12, club 12.
- GSC 28d: 26 clicks / 897 impressions / 2.9% CTR / avg pos 22.7; previous 28d: 45 / 490 / 9.2% / 16.9. 90d: 108 clicks / 2,845 impressions / 3.8% / 14.2.
- GA4 real events 28d: `generate_lead` 7, `contactFormSubmit` 3, `form_start` 7, `purchase` 0; 90d: `generate_lead` 28, `contactFormSubmit` 14, `scholarshipFormSubmit` 1, `purchase` 0.

## Not verified

- **Core Web Vitals field data:** PageSpeed Insights API quota was exhausted; no CrUX field data. Performance findings are lab measurements from a local production build and source asset sizes.
- **Live post-deploy state:** deployment `ff1fc885` (commit `8b684e8`) is live. Verified live: homepage metadata/Hero script, sitemap 25 URLs, member-home noindex, OKF 200, corrected llms.txt, e-collar HowTo/FAQPage, `www` 301. Edge-cached `robots.txt` still serves the previous file until its 1-hour max-age expires; a cache-busted fetch shows the corrected policy. Legacy `blog.campbellk9s.com`, `cms.campbellk9s.com`, GA4 key events, and Google Business Profile remain open roadmap items.
- **Google Business Profile / local pack:** not connected or checked; recommended in roadmap with brand-SERP context.
- **GTM container internals:** container `GTM-PHL4WNF6` configuration is not accessible; event observations come from live GA4 data. GA4 key-event cleanup requires Editor/Admin access.

See `.seoagent/roadmap.md` for the prioritized action plan.
