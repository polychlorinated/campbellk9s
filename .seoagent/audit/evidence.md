---
domain: campbellk9s.com
origin: https://campbellk9s.com
origin_source: flag
source_render: false
captured_at: 2026-12-21T17:40:29.593Z
pages_crawled: 29
pages_discovered: 29
pages_captured: 29
capture_complete: true
note: >-
  Live-crawl evidence base. Every fact here was fetched from the live site.
  The audit must ground all Confirmed claims on THIS file, never on repo
  source or priors. Do NOT recommend adding schema / robots rules /
  canonical tags that already appear below.
---

# Live-Crawl Evidence — campbellk9s.com

**Crawled origin:** https://campbellk9s.com at 2026-12-21T17:40:29.593Z

## robots.txt (Confirmed)
- Fetched: HTTP 200
- Disallow rules present: `/`
- Sitemap declarations: https://campbellk9s.com/sitemap-index.xml
- Raw contents:
```
# As a condition of accessing this website, you agree to abide by the following
# content signals:

# (a)  If a Content-Signal = yes, you may collect content for the corresponding
#      use.
# (b)  If a Content-Signal = no, you may not collect content for the
#      corresponding use.
# (c)  If the website operator does not include a Content-Signal for a
#      corresponding use, the website operator neither grants nor restricts
#      permission via Content-Signal with respect to the corresponding use.

# The content signals and their meanings are:

# search:   building a search index and providing search results (e.g., returning
#           hyperlinks and short excerpts from your website's contents). Search does not
#           include providing AI-generated search summaries.
# ai-input: inputting content into one or more AI models (e.g., retrieval
#           augmented generation, grounding, or other real-time taking of content for
#           generative AI search answers).
# ai-train: training or fine-tuning AI models.
# use:      how AI systems may consume the content (immediate, reference, or full).

# ANY RESTRICTIONS EXPRESSED VIA CONTENT SIGNALS ARE EXPRESS RESERVATIONS OF
# RIGHTS UNDER ARTICLE 4 OF THE EUROPEAN UNION DIRECTIVE 2019/790 ON COPYRIGHT
# AND RELATED RIGHTS IN THE DIGITAL SINGLE MARKET.

# BEGIN Cloudflare Managed content


User-agent: *
Content-Signal: search=yes,ai-train=no,use=reference
Allow: /

# Training crawlers
User-agent: Amazonbot
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Diffbot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: GPTBot
Disallow: /

User-agent: omgili
Disallow: /

User-agent: anthropic-ai
Disallow: /

User-agent: Claude-Web
Disallow: /

User-agent: cohere-ai
Disallow: /

User-agent: MistralAI-Training
Disallow: /

User-agent: meta-externalagent
Disallow: /

User-agent: GoogleOther
Disallow: /

User-agent: Baiduspider
Disallow: /

User-agent: PetalBot
Disallow: /

User-agent: AwarioSmartBot
User-agent: AwarioRssBot
Disallow: /

User-agent: Google-CloudVertexBot
Disallow: /

User-agent: QualifiedBot
Disallow: /

User-agent: Cotoyogi
Disallow: /

User-agent: ICC-Crawler
Disallow: /

User-agent: atlassian-bot
Disallow: /

User-agent: FishBot
Disallow: /

User-agent: BorderxBot
Disallow: /

User-agent: NavuBot
Disallow: /

User-agent: SemrushBot-SWA
Disallow: /

User-agent: WARDBot
Disallow: /

User-agent: magpie-crawler
Disallow: /

User-agent: KimiBot
Disallow: /

User-agent: CitibotSiteCrawler
Disallow: /

# END Cloudflare Managed Content

# Campbell K9s — search & AI crawler access policy
# Everyone is welcome by default; the explicit groups below
# document first-class access for search and AI engines.

User-agent: *
Allow: /

# Search engines
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

# AI search & assistants (explicitly invited)
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: https://campbellk9s.com/sitemap-index.xml
```

## sitemap.xml (Confirmed)
- **25 URLs**, 6 blog/article posts
- Sitemap INDEX: 1 of 1 child sitemap read; the URL count above is the pages they declare (child `.xml` files are not pages and were not crawled)
- Other sitemaps robots.txt declares: 1 of 1 read (https://campbellk9s.com/sitemap-index.xml), **25 more URLs**. A page listed there IS in the site's sitemaps

## Site-wide rollup (Confirmed)
- **Pages missing canonical:** _(none — all pages pass)_
- **Pages missing meta description:** _(none — all pages pass)_
- **Pages with multiple H1s:** _(none — all pages pass)_
- **Pages with no structured data (zero JSON-LD):** _(none — all pages pass)_
- **Images missing alt:** _(none — every crawled image has an alt attribute)_

## https://campbellk9s.com/
- HTTP 200 · 1114 body words
- **title:** Dog Training in Boston & Providence | Campbell K9s
- **meta description:** Board & train bootcamp, adventure hikes, behavior modification, and overnight boarding across Greater Boston and Providence, RI. By appointment.
- **h1(s):** `Where dogs become themselves.`
- **canonical:** `https://campbellk9s.com/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 5 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/blog
- HTTP 200 · 369 body words
- **title:** Dog Training Field Notes & Stories | Campbell K9s
- **meta description:** Training insights, field notes, and stories from Campbell K9s, a quietly serious dog training practice in Greater Boston and Providence.
- **h1(s):** `The Journal`
- **canonical:** `https://campbellk9s.com/blog/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Blog` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 7 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/blog/campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate
- HTTP 200 · 848 body words
- **title:** Stop Teaching Your Dog to Anticipate | Campbell K9s
- **meta description:** Duration means a dog stays in place until released. Learn why anticipating the next command creates a dog who waits for cues instead of relaxing in place.
- **h1(s):** `Campbell K9’s Pro Tip: Stop Teaching Your Dog to Anticipate`
- **canonical:** `https://campbellk9s.com/blog/campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Article` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 3 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/blog/participation-trophy-dog-training-earned-affection
- HTTP 200 · 860 body words
- **title:** Don’t Be a Participation Trophy | Campbell K9s
- **meta description:** Are you a “participation trophy” to your dog? See how earned affection builds leadership, respect, and a reliable off-leash bond with your dog.
- **h1(s):** `Don’t Be a Participation Trophy: Why Your Dog Should Earn Your Affection`
- **canonical:** `https://campbellk9s.com/blog/participation-trophy-dog-training-earned-affection/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Article` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 3 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/blog/the-best-dog-training-eventually-becomes-invisible
- HTTP 200 · 752 body words
- **title:** The Best Dog Training Becomes Invisible | Campbell K9s
- **meta description:** The best dog training is the training nobody notices. See why clear communication and quiet structure beat constant commands and management.
- **h1(s):** `The Best Dog Training Eventually Becomes Invisible`
- **canonical:** `https://campbellk9s.com/blog/the-best-dog-training-eventually-becomes-invisible/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Article` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 3 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/blog/your-dog-probably-doesnt-need-more-training-they-need-less
- HTTP 200 · 931 body words
- **title:** Your Dog Probably Needs Less Training | Campbell K9s
- **meta description:** Dog training gets complicated. See why talking less, meaning more, and keeping clear expectations can help your dog actually listen.
- **h1(s):** `Your Dog Probably Doesn’t Need More Training. They Need Less.`
- **canonical:** `https://campbellk9s.com/blog/your-dog-probably-doesnt-need-more-training-they-need-less/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Article` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 3 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/blog/your-small-dog-is-still-a-dog
- HTTP 200 · 1185 body words
- **title:** Your Small Dog Is Still a Dog | Campbell K9s
- **meta description:** Small dogs get away with behavior we would never accept from a big dog. See why treating your small dog like a dog matters for safety and calm.
- **h1(s):** `Your Small Dog Is Still a Dog`
- **canonical:** `https://campbellk9s.com/blog/your-small-dog-is-still-a-dog/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Article` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 3 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/clearer-dogs-club
- HTTP 200 · 793 body words
- **title:** Clearer Dogs Club | Private Dog Training Community
- **meta description:** A private dog training community from Campbell K9s: live Q&As, personalized video feedback, and a private Facebook group. $29/month.
- **h1(s):** `A clearer path forward with your dog.`
- **canonical:** `https://campbellk9s.com/clearer-dogs-club/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/clearer-dogs-club/gift
- HTTP 200 · 355 body words
- **title:** Gift a Clearer Dogs Club Membership | Campbell K9's
- **meta description:** Members gift 3-, 6-, or 12-month Clearer Dogs Club memberships at 20% off. Send the gift email now or on a date you choose.
- **h1(s):** `Give the gift of a clearer dog.`
- **canonical:** `https://campbellk9s.com/clearer-dogs-club/gift/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/contact
- HTTP 200 · 232 body words
- **title:** Contact Campbell K9s | Dog Training in Boston & Providence
- **meta description:** Get in touch with Campbell K9s for board and train bootcamp, adventure hikes, behavior work, and boarding across Greater Boston and Providence.
- **h1(s):** `Tell us about your dog.`
- **canonical:** `https://campbellk9s.com/contact/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/dog-aggression-training-tips
- HTTP 200 · 452 body words
- **title:** Dog Aggression & Reactivity Training Tips | Campbell K9s
- **meta description:** Practical guidance on dog aggression and leash reactivity from Campbell K9s, and how professional training can help dogs feel safe and calm.
- **h1(s):** `Dog aggression: what it is and isn't.`
- **canonical:** `https://campbellk9s.com/dog-aggression-training-tips/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/dog-behavior-modification
- HTTP 200 · 307 body words
- **title:** Dog Behavior Modification | Campbell K9s
- **meta description:** Professional behavior modification for reactivity, aggression, anxiety, and resource guarding across Greater Boston and Providence.
- **h1(s):** `Change the behavior from the inside out.`
- **canonical:** `https://campbellk9s.com/dog-behavior-modification/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Service` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/dog-board-and-train-bootcamp
- HTTP 200 · 319 body words
- **title:** Board & Train Bootcamp in Boston & Providence | Campbell K9s
- **meta description:** A one-week in-residence dog bootcamp for Greater Boston and Providence. Daily training, off-leash reliability, and an owner transfer session.
- **h1(s):** `A bootcamp that sends home a different dog.`
- **canonical:** `https://campbellk9s.com/dog-board-and-train-bootcamp/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Service` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/dog-sitting-rhode-island
- HTTP 200 · 288 body words
- **title:** Overnight Dog Boarding in Rhode Island | Campbell K9s
- **meta description:** Overnight dog boarding and sitting in Rhode Island. Your dog stays in our calm, structured home with trainers who know them. From $125/night.
- **h1(s):** `Sitting where your dog feels at home.`
- **canonical:** `https://campbellk9s.com/dog-sitting-rhode-island/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Service` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/dog-training-glossary-definitions
- HTTP 200 · 559 body words
- **title:** Dog Training Glossary: Key Terms Defined | Campbell K9s
- **meta description:** A plain-English glossary of dog training terms from Campbell K9s, covering behavior, tools, training methods, and program vocabulary.
- **h1(s):** `The language of good training.`
- **canonical:** `https://campbellk9s.com/dog-training-glossary-definitions/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `DefinedTermSet` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/dog-training-scholarship-new-england
- HTTP 200 · 548 body words
- **title:** Dog Training Scholarship for New England | Campbell K9s
- **meta description:** Apply for a dog training scholarship or contribute to fund professional training that keeps New England dogs out of shelters and more adoptable.
- **h1(s):** `Help for dogs who need a way in.`
- **canonical:** `https://campbellk9s.com/dog-training-scholarship-new-england/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 6 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/e-collar-training-tips
- HTTP 200 · 768 body words
- **title:** E-Collar Training Tips & Best Practices | Campbell K9s
- **meta description:** Ethical e-collar training tips from Campbell K9s. Learn how modern remote collars work, when they are appropriate, and why conditioning must come first.
- **h1(s):** `E-collar training: clarity at a distance.`
- **canonical:** `https://campbellk9s.com/e-collar-training-tips/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `HowTo`, `FAQPage` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/faqs
- HTTP 200 · 805 body words
- **title:** Campbell K9s FAQs: Dog Training Questions Answered
- **meta description:** Answers to common questions about Campbell K9s dog training, bootcamp, adventure hikes, behavior issues, tools, and follow-up support.
- **h1(s):** `Questions, answered directly.`
- **canonical:** `https://campbellk9s.com/faqs/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `FAQPage` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/our-team
- HTTP 200 · 215 body words
- **title:** Meet Our Boston & Providence Dog Trainers | Campbell K9s
- **meta description:** Meet Matt Campbell, Mary Campbell, and Joe Bergeron, the small team behind Campbell K9s dog training in Greater Boston and Providence.
- **h1(s):** `The people behind the work.`
- **canonical:** `https://campbellk9s.com/our-team/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 5 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/privacy
- HTTP 200 · 471 body words
- **title:** Campbell K9s Privacy Policy — How We Protect Your Data
- **meta description:** Campbell K9s privacy policy: what information we collect, how we use it, how we protect it, and your rights.
- **h1(s):** `Privacy Policy`
- **canonical:** `https://campbellk9s.com/privacy/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/reviews
- HTTP 200 · 375 body words
- **title:** Campbell K9s Reviews | Boston & Providence Dog Owners
- **meta description:** Read real Google reviews from dog owners across Greater Boston and Providence who trusted Campbell K9s with their dogs, from bootcamp to hikes.
- **h1(s):** `From the pack, in their words.`
- **canonical:** `https://campbellk9s.com/reviews/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/services
- HTTP 200 · 333 body words
- **title:** Dog Training Services in Boston & Providence | Campbell K9s
- **meta description:** Board and train bootcamp, adventure hikes, behavior modification, overnight boarding, and hourly training across Greater Boston and Providence.
- **h1(s):** `A continuum of serious training.`
- **canonical:** `https://campbellk9s.com/services/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `ItemList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/shop
- HTTP 200 · 78 body words
- **title:** Shop Digital Dog Training Guides & Gear | Campbell K9s
- **meta description:** Digital dog training guides, apparel, and field gear from Campbell K9s. Instant download delivery on digital products; gear ships from our partner.
- **h1(s):** `The Store`
- **canonical:** `https://campbellk9s.com/shop/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Store` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/terms
- HTTP 200 · 791 body words
- **title:** Terms of Service — Campbell K9s
- **meta description:** Campbell K9s Terms of Service Agreement governing use of our website, training services, club memberships, and shop purchases.
- **h1(s):** `Terms of Service`
- **canonical:** `https://campbellk9s.com/terms/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/testimonials
- HTTP 200 · 355 body words
- **title:** Campbell K9s Client Stories & Board & Train Results
- **meta description:** Real results from families across Greater Boston and Providence. Watch Maverick's Board & Train story and read what clients say about Campbell K9s.
- **h1(s):** `The work, in their words.`
- **canonical:** `https://campbellk9s.com/testimonials/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/clearer-dogs-club/login
- HTTP 200 · 163 body words
- **title:** Clearer Dogs Club — Sign In | Campbell K9's
- **meta description:** Sign in to Clearer Dogs Club or create your account.
- **robots:** noindex — the page asks search engines not to index it (Confirmed). On-page SEO findings do NOT apply, and it must NOT be added to sitemap.xml or llms.txt.
- **h1(s):** `Member Login`
- **canonical:** `https://campbellk9s.com/clearer-dogs-club/login/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/blog-reader
- HTTP 200 · 44 body words
- **title:** Campbell K9's Journal — Dog Training Field Notes & Stories
- **meta description:** Training insights, field notes, and stories from New England's most dedicated dog training practice.
- **robots:** noindex — the page asks search engines not to index it (Confirmed). On-page SEO findings do NOT apply, and it must NOT be added to sitemap.xml or llms.txt.
- **h1(s):** `Loading field note&hellip;`
- **canonical:** `https://campbellk9s.com/blog-reader/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 3 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/clearer-dogs-club/cancel
- HTTP 200 · 148 body words
- **title:** Cancel Clearer Dogs Club Membership | Campbell K9's
- **meta description:** Cancel your Clearer Dogs Club subscription. Access continues until the end of your current billing period.
- **robots:** noindex — the page asks search engines not to index it (Confirmed). On-page SEO findings do NOT apply, and it must NOT be added to sitemap.xml or llms.txt.
- **h1(s):** `Cancel your subscription.`
- **canonical:** `https://campbellk9s.com/clearer-dogs-club/cancel/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 2 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.

## https://campbellk9s.com/clearer-dogs-club/home
- HTTP 200 · 540 body words
- **title:** Clearer Dogs Club — Member Home | Campbell K9's
- **meta description:** Member home for Clearer Dogs Club by Campbell K9s — private Facebook community, live Q&As, and video submissions.
- **robots:** noindex — the page asks search engines not to index it (Confirmed). On-page SEO findings do NOT apply, and it must NOT be added to sitemap.xml or llms.txt.
- **h1(s):** `Welcome to the Club.`
- **canonical:** `https://campbellk9s.com/clearer-dogs-club/home/` (server-rendered)
- **JSON-LD @types present:** `WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList` — **already present; do NOT recommend adding these**
- **Open Graph:** og:title, og:type, og:image, og:image:alt, og:url, og:description, og:site_name, og:locale
- **Twitter:** twitter:card, twitter:title, twitter:description, twitter:image
- **images:** 3 total, all have alt
- **Already present (do NOT recommend adding):** <title>, meta description, canonical, Open Graph tags, Twitter card, JSON-LD schema — verified in the server `<head>`.
