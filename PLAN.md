# Kitchen Watcher — Launch Plan (source of truth)

Full plan with diagrams and chart: https://claude.ai/code/artifact/44660dde-2542-48f1-896e-e1d36110631c
Launch: 2026-10-01 (soft, ~22 pages). Organic only. Built and run with Claude Code.

**Model change (2026-09-27):** no hands-on testing. Kitchen Watcher is research-based: independent lab data, manufacturer specs, owner reports and recalls, every source named. Recipes are paused (they need real cooking). Rules in CLAUDE.md.

## Positioning
Gear reviews + price watch (core) · smart kitchen & kitchen safety (differentiator) · price-alert tool + weekly newsletter (moat) · appliance-specific recipes (paused: needs hands-on cooking).

| Pillar | Role | Revenue | Share yr 1 |
|---|---|---|---|
| Reviews / best / vs | Money pages | Affiliate | 40% |
| Smart kitchen + safety | Differentiator, high AOV | Affiliate, later ads | 20% |
| Deals + /watch/ tool | Retention, email | Affiliate, subs | 15% |
| Recipes (paused) | Top of funnel → gear pages | Ads later, internal links | 0% until resumed |
| Guides | Topical authority | Ads later | 5% |

## Content scale plan (decided 2026-09-27)
Target: **~1,000 published pages by 2027-03-27**, research-based (no hands-on testing; CLAUDE.md rules apply to every page).
- **Ramp with gates, never skip a gate for a date:** month 1 ~60 pages → month 2 ~120 → then ~200/month **only if** GSC shows ≥60% of submitted pages indexed after 4 weeks, no manual action, no "Crawled – currently not indexed" spike (>30% of new pages). Miss → hold volume, improve/merge thin pages, re-check in 2 weeks.
- **Stop immediately** on a manual action or a sitewide traffic drop >40% after a core/spam update; audit before resuming.
- **Page-type mix** (research wins here): problems & error codes, recall checks, model-vs-model, how-to/cleaning/troubleshooting, spec explainers, buying guides by budget/household, safety explainers; research reviews ≤25%; `/watch/` price pages once price data exists (≥30 days).
- **Anti-thin rules:** one search intent per page (no near-duplicates; merge instead), every page ≥3 cited primary/independent sources, a table with sourced numbers, FAQ from real search demand, linked from its hub.
- **Production:** batch workflow (research → /seo-content-brief → sourced draft → adversarial source check → /seo-content → checks), ~25 pages/batch, drafts only; owner spot-checks ~10% before a batch is published. Build clusters deep one at a time.
- **Cluster order:** air fryers + kitchen safety (deepen now) → coffee & espresso → small appliances (blenders, stand mixers, food processors, toasters, microwaves, pressure/rice cookers) → cookware & knives → smart kitchen & induction → clusters 7–11 below (owner approved "any other category that fits the domain", 2026-09-27; order by research score). Each new cluster starts with /research (products + topics) before any drafting.

## Launch clusters
1. **Air fryers** — /best/air-fryers/, 6 reviews, 2 vs, 1 guide at launch.
2. **Kitchen safety devices** — /best/kitchen-safety-devices/, 3 reviews, 2 guides at launch.
3. Coffee & espresso — /best/espresso-machines/, /best/coffee-makers/ (next after the two launch clusters).
4. Small appliances — blenders, stand mixers, food processors, toasters, microwaves, pressure & rice cookers.
5. Cookware & knives — nonstick, cast iron, stainless, knife sets, sharpeners.
6. Smart kitchen & induction — smart ovens, induction cooktops, smart plugs/sensors.
7. Kitchen tools & measurement — meat thermometers, kitchen scales, vacuum sealers, mandolines.
8. Drinks — electric kettles, juicers, soda makers, milk frothers (espresso-adjacent frothers stay in cluster 3).
9. Specialty & outdoor cooking — pizza ovens, griddles, sous vide, bread machines, dehydrators, slow cookers.
10. Major appliances — dishwashers, ranges, range hoods, refrigerators (recall- and error-code-heavy; research model fits).
11. Water & storage — water filter pitchers and under-sink filters, food storage, countertop ice makers.
12. Brand questions (added 2026-12-11, owner-approved competitor plan Phase B) — /guides/ pages answering what people ask about brands we cover (warranty, where made, parts and service, model numbers), sourced from maker pages and CPSC. One intent per page; no overlap with category recall or error-code guides.

Keyword volumes are approximate (Ahrefs Keywords Explorer not available on this account). Verify in Ahrefs/GKP before each brief. Target long-tail: "{model} review", "{a} vs {b}", "best X under $N", "{model} price history", "air fryer {dish} {model}", "{model} error code".

## Brief rules
1. One primary keyword, 3–5 secondary, in frontmatter. Title ≤60 chars; year only on /best/ pages.
2. Answer in the first 60 words.
3. Comparison table on every review/guide: manufacturer specs (labeled) and credited third-party measurements only.
4. ≥3 internal links out; linked from hub before publish.
5. Recipes (when resumed): one appliance, one named model, "Made in" link, Recipe schema, real photos of real cooking.

## Content schedule
| When | Pages | Ships |
|---|---|---|
| Sep 27–30 | 22 | Home, About, Authors, How-we-research, Disclosure, Privacy, Contact; air-fryer hub + 6 reviews + 2 vs; safety hub + 3 reviews; 2 guides |
| Oct | 12 | 4 reviews, 2 vs, 2 guides, smart-kitchen hub + 2 smart-oven reviews, first /deals/ |
| Nov | 12 | Deals hub + tool V1 by Nov 10; 6 /watch/ pages; 3 smart-kitchen reviews; 2 sub-guides (under $100, for two) |
| Dec | 5 | Gift guide, 2 induction explainers, energy-use data study (compiled from published measurements) |
| After day 90 | 4–5/wk | 2 reviews, 1–2 guide/vs, 1 deals refresh; refresh every money page at 6 months |

## Monetization order (gates, not dates)
1. Amazon Associates — day 1. Needs 3 qualifying sales in 180 days.
2. Impact / ShareASale / CJ / Awin brand programs — month 2, once 15 reviews live.
3. Price-watch tool V1 (free, 3 watches) — by Nov 10.
4. Tool Pro $3/mo or $24/yr — month 6, gate: 500 free users.
5. Raptive Rise / Mediavine Journey — gate: ~10k sessions/mo. Skip AdSense.
6. Newsletter sponsorship — gate: 2,000 subscribers.

## Price-watch tool
- V1: tracked products = products.json only. Daily capture via Amazon PA-API + 2–3 direct merchants (Worker cron). D1 `prices(product_id, merchant, price_cents, captured_at)`. `/watch/{slug}/`: 90-day line, all-time low, good-price/wait verdict vs median. Email alerts via Resend. Free tier 3 watches; separate newsletter opt-in checkbox.
- V2 (Q1 2027, only if 500+ users): Stripe Pro tier, category watches, CSV export.
- Every review embeds `<PriceWatch>`; drops auto-feed /deals/ and the newsletter.

## Newsletter — monthly, first week of the month (changed from weekly 2026-10-09; the signup forms promise "about once a month")
Pages published that month, new CPSC recalls for covered products, one sourced tip; price drops once price-watch has data. <400 words. Claude drafts from `content/newsletter/template.md` into `content/newsletter/YYYY-MM.md`; owner reviews and sends from Buttondown. Never auto-sent. Targets: 500 subs by Dec, 2,000 by Jun 2027.

## SEO foundation (before first content page)
Cloudflare DNS/HTTPS, single canonical host, sitemap, robots allowing AI crawlers, GSC + Bing verified, IndexNow, CWV budgets in CI, self-hosted fonts, no third-party scripts, JSON-LD per layout, /how-we-research/, named author with photo + sameAs, disclosure above first affiliate link, orphan-page build check. Off-site: Pinterest/YouTube/Reddit/Instagram profiles; one data study per quarter for links.

## Gates
| Gate | Criteria | Target |
|---|---|---|
| Go live | 22 pages, CWV green, GSC verified, sources verified on every live page | Oct 1 |
| Indexed | 50+ pages indexed, 10 in top 20 | end Mar 2027 |
| Traction | 3k sessions/mo, 500 tool users | ~Jun 2027 |
| Threshold | 10k sessions/mo, 2k subscribers | ~Sep 2027 |
Miss a gate → extend the phase. Never skip a gate for a date.

## International expansion (future phase, approved 2026-12-15; not started)
Goal: more countries and more ways to earn. English only until the start gate is met.
- **Start gate (Spanish test):** ≥60% of submitted pages indexed in GSC for 4 weeks running, no manual action, and a fluent Spanish reviewer found. First check: ~Jan 9, 2027. Miss → stay English only, re-check monthly.
- **Step 1, English countries (no gate):** add UK models, 230 V notes and UK recall sources to existing pages that already get UK impressions. No separate UK pages.
- **Step 2, Spanish test:** ~15 pages under `/es/`, picked from pages with impressions. Cleaning, safety and how-to guides first (least tied to US models and prices). Why Spanish: one Spanish query already shows us (freidoras de aire), and US Spanish speakers buy the products we cover.
- **Decision after 2–3 months:** continue only if ≥60% of the `/es/` pages are indexed and they get clicks. Miss → stop adding languages.
- **Step 3, next languages, one at a time, same test:** German (products sold there, 230 V), then Portuguese for Brazil. Others by GSC country data.

Rules for every language:
- Each language has its own URLs, with `hreflang` both ways plus `x-default`, self-canonicals, translated slugs, titles and schema.
- Never redirect or swap language by IP or browser setting. Show a dismissible "read this in your language" bar only where a translated page exists, plus a language menu in the header.
- No bulk machine translation. A fluent human checks every page before `draft: false`; safety and recall pages also re-check the local authority (e.g. EU Safety Gate), not just CPSC.
- Adapt, don't just translate: products sold in that market, local voltage, units, currency and recalls. All CLAUDE.md sourcing rules apply.
- Each country needs its own affiliate program sign-up; apply only once that market sends steady clicks.
- Before step 2: add `/es/` to the URL rules in CLAUDE.md and the keywords to the cluster list above.

## KPIs (working targets; revise at month 3)
| KPI | M3 | M6 | M9 | M12 |
|---|---|---|---|---|
| Pages indexed | 50 | 110 | 170 | 230 |
| Keywords top 20 | 30 | 150 | 400 | 800 |
| Organic sessions/mo | 800 | 3,000 | 10,000 | 25,000 |
| Affiliate clicks/mo | 300 | 1,500 | 5,000 | 12,000 |
| Newsletter subs | 500 | 1,000 | 2,000 | 4,000 |
| Tool users free/Pro | 200/0 | 500/0 | 1,200/60 | 2,500/150 |

## Weekly cadence (~15 h human)
Mon GSC review + pick pages · Tue research + verify sources · Wed publish 2 · Thu newsletter + deals · Fri vs/guide + 5 outreach touches · Sat price refresh review · Monthly: refresh 5 oldest money pages, KPI table, decision memo.

## Risks
Sandbox 4–6 months (budget zero revenue to March) · reviews-system update (favors first-hand testing; we don't test, so lean on long-tail problems/recalls/vs where research wins) · Associates 180-day rule (Black Friday timing, alt networks by month 2) · AI Overviews summarize research pages (differentiate with price history + recall tracking) · scraping ToS (PA-API only) · burnout (cut to 3 pages/wk before cutting source verification).

## Open decisions
- Second cluster: kitchen safety (recommended) vs smart ovens.
- Buttondown vs Beehiiv.
- /watch/ pages noindex until 30 days of data (recommended) or index from day 1.
- Named author identity.
