---
domain: campbellk9s.com
origin: https://campbellk9s.com
source_render: false
generated_at: 2026-12-21T15:27:01.405Z
findings: 1
source_evidence: .seoagent/audit/evidence.md
note: >-
  MACHINE-GENERATED findings report derived from the live-crawl evidence.
  The audit (audit/latest.md) BUILDS ON this file — it must carry every
  finding below forward (adding GSC context and prioritization on top),
  never re-derive or truncate the list. Do not hand-edit; re-run
  `seoagent crawl` to regenerate.
---

# Technical findings — campbellk9s.com (from the live crawl)

Derived by code from `.seoagent/audit/evidence.md` (crawled https://campbellk9s.com at 2026-12-21T15:27:01.405Z). Every finding below is **Confirmed** against that evidence. Reporting every one of these is non-negotiable — session economy trims bookkeeping, never findings.

## [High] 1 discovered page could not be crawled — evidence is incomplete

**Confirmed** · Evidence: evidence.md § Pages NOT captured

**Check:** `crawl_incomplete`

These URLs were discovered by the crawl (sitemap, nav links, or repo routes) but did not return a usable 2xx response even after retries and a sequential re-fetch. The crawl is INCOMPLETE: every other finding in this report is a lower bound, and no check result exists for these pages — an uncaptured page must never be treated as passing. The crawled pages that link to them are listed under "Linked from" — that is where the broken links are.

Affected URLs:
- https://campbellk9s.com/$%7Ba(e.url)%7D (HTTP 404)

Linked from:
- https://campbellk9s.com/

**Why it matters:** Linked or sitemap-listed URLs that error waste crawl budget, break user journeys, and (if they used to rank) bleed accumulated authority — and every page the crawl could not capture is a blind spot in this audit.

**Suggested fix:** Fix or 301-redirect each URL (remove permanently dead ones from the sitemap and internal links); if the failure was network/timeout, re-run `seoagent crawl` to complete the evidence before treating the audit as final.

## 3 crawled pages are excluded from search on purpose

These pages were captured by the crawl but are held out of the page-scoped findings above: the site itself excludes them from Google, so on-page gaps on them cost no traffic. Listed here so nothing is dropped silently — if one of these should be indexable, that is the finding.

**3 pages — declares `noindex` (robots meta tag or X-Robots-Tag header):**
- https://campbellk9s.com/clearer-dogs-club/login
- https://campbellk9s.com/blog-reader
- https://campbellk9s.com/clearer-dogs-club/cancel

## Already present on the live site — never recommend adding these

The crawl confirms the following already exist in the live server HTML. If the repo source lacks any of them, the **repo source is stale — the live page already serves it; reconcile the source** with what is live. Never phrase these as "add X".

- https://campbellk9s.com/ — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/blog — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/blog/campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, Article)
- https://campbellk9s.com/blog/participation-trophy-dog-training-earned-affection — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, Article)
- https://campbellk9s.com/blog/the-best-dog-training-eventually-becomes-invisible — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, Article)
- https://campbellk9s.com/blog/your-dog-probably-doesnt-need-more-training-they-need-less — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, Article)
- https://campbellk9s.com/blog/your-small-dog-is-still-a-dog — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, Article)
- https://campbellk9s.com/clearer-dogs-club — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/clearer-dogs-club/gift — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/clearer-dogs-club/home — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/contact — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/dog-aggression-training-tips — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/dog-behavior-modification — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/dog-board-and-train-bootcamp — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/dog-sitting-rhode-island — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/dog-training-glossary-definitions — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/dog-training-scholarship-new-england — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/e-collar-training-tips — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/faqs — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, FAQPage)
- https://campbellk9s.com/our-team — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/privacy — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/reviews — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/services — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, ItemList)
- https://campbellk9s.com/shop — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList, Store)
- https://campbellk9s.com/terms — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/testimonials — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/clearer-dogs-club/login — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/blog-reader — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
- https://campbellk9s.com/clearer-dogs-club/cancel — <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema (WebSite, LocalBusiness, WebPage, BreadcrumbList)
