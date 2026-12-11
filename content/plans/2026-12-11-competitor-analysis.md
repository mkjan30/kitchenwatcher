# Competitor analysis and plan (2026-12-11)

Sites studied: canesmenu.com, markskitchenfresno.us, qdobanutritioncalculator.com, melobites.com.

**Data limit:** no traffic or ranking data for these sites. Ahrefs is installed but not signed in, so "what's working" is judged from structure, plus our own Search Console data (28 days to Dec 7).

## 1. What each site is

| | canesmenu.com | markskitchenfresno.us | qdobanutritioncalculator.com | melobites.com |
|---|---|---|---|---|
| Type | Unofficial fast-food menu and FAQ site for one brand | Site written as if it were a Fresno restaurant's own site | Restaurant nutrition calculators, 7 brands | Recipe blog |
| Pages | 90 | 28 | 21 | ~1,170 |
| Platform | WordPress, Yoast | Custom | Next.js (interactive app) | WordPress |
| Money | AdSense, affiliate | AdSense | Raptive ads on blog | AdSense |
| Schema | BlogPosting only | BlogPosting, FAQPage, LocalBusiness, Breadcrumb | WebApplication, FAQPage | BlogPosting. **No Recipe schema** |
| Sample page | 1,178 words, 14 generic H2s, no table, no FAQ | Short answer, comparison table, FAQ, 5-min read, dated | Calculator first, then 870 words, table, FAQ | 2,235 words, 17 images, FAQ, no recipe card |
| Author | An email address | "The Mark's Kitchen crew" | None | A name (Madeline Blake) |
| Ownership | Says it is "not affiliated with Canes Menu or Yum! Brands" (Cane's isn't owned by Yum: copy-paste disclaimer) | First-person restaurant voice ("we source from valley growers") on an ad-funded .us domain. Can't tell if it's the real restaurant | Says independent, data "based on publicly available nutrition information published by Qdoba" | Clickbait titles ("Ultimate", "Easiest" appear in 300+ URLs) |

## 2. What's working and why

1. **Qdoba calculators: a tool answers the query better than an article.** Someone searching "Five Guys nutrition calculator" wants to build an order and see a number. The page puts the tool first (`Build your order`), then text that targets the variants ("calorie calculator", "macro calculator", "calorie counter"). One template is repeated across 7 brands. Tools also earn links and repeat visits, and they don't go stale the way prices do.
2. **Canes: one entity, many small questions.** "Is Raising Cane's open on Christmas", "does Cane's take Apple Pay", "is the chicken fresh or frozen". Each is a real long-tail question with weak competition. The pages are thin, but the topic map is the lesson. Our own Search Console data agrees: "stand mixer not turning on" alone gave us 320 impressions in 28 days.
3. **Mark's Kitchen: the cleanest page format of the four.** H1 question, "The Short Answer" H2 first, side-by-side table, "Which one should you order?", FAQ with FAQPage schema, visible "Updated" date and read time. Kitchen Watcher already does most of this. The visible short-answer box is the one piece we don't have.
4. **Melobites: volume plus emotional titles.** 1,170 posts built around "chicken", "easy", "minute", "dinner". Volume can work in recipes because the search demand is enormous. But it has no Recipe schema, so it can't get recipe rich results (carousel, ratings, cook time) — a large missed opportunity.

## 3. What not to copy

- **Thin, padded Q&A** (canes: 14 generic H2s that repeat the answer). Google's helpful-content signals target exactly this.
- **Off-topic posts** ("best restaurants NYC", "7 foods with more vitamin D than eggs" on a Cane's site). They dilute topical authority.
- **Doorway location pages** (canes: /texas/, /kuwait/, /bahrain/ with no unique data).
- **Writing as a business you aren't**, or inventing first-hand detail (Mark's Kitchen's voice). Banned for us by CLAUDE.md.
- **Brand names in the domain or presented as official.** Trademark risk, and it erodes trust.
- **Recipes without cooking them.** Paused for us by CLAUDE.md, and an AI recipe farm is the riskiest content type in Google's spam policies.
- **Clickbait superlatives with no number behind them.** Our voice rules forbid these.

## 4. Gap: what they do that we don't (adapted to our niche)

| Their move | Our version | Fits our rules? |
|---|---|---|
| Interactive calculators | Kitchen calculators built on data already on our pages (manuals, EIA rates, SCA ratios) | Yes. Needs a small client-side script, which CLAUDE.md allows when a component truly needs it |
| Entity question clusters | Brand question pages: warranty, where it's made, dishwasher-safe parts, recalls, how long it lasts | Yes, sourced from makers and CPSC |
| Short-answer box | A visible "Short answer" block at the top of guides and vs pages | Yes |
| Seasonal and holiday angle | Gift guides and the /deals/ pages we already planned but never built | Yes. /deals/ is in our URL rules and schema |
| Recipes at volume | Cooking-time and conversion charts taken from manufacturer manuals (data pages, not recipes) | Yes. Recipes stay paused |
| Nutrition calculators | Skip, apart from sourced "air fryer vs deep fryer" type comparisons | Off-niche |

## 5. Plan (proposed order; owner decisions in section 6)

### Phase A: calculators (highest value, 2–3 weeks)
Our own guides already hold the data, so each tool is mostly a front end on sourced numbers:
1. **Appliance electricity cost calculator.** Watts × hours × your rate (EIA default). Covers air fryers, induction, microwaves, rice cookers, coffee makers and toasters. Links our cost guides.
2. **Rice cooker water ratio calculator.** Rice type × cups, using the 180 ml rice-cooker cup and the makers' charts (Zojirushi, Hamilton Beach).
3. **Oven to air fryer conversion.** Only as the makers state it in their manuals, with each maker's rule shown.
4. **Coffee to water ratio calculator.** SCA ratio, cups or grams.
5. **Pressure cooker time lookup.** From Instant's published chart.
Each one: tool first, short sourced method, table, FAQ, WebApplication schema. They would live at /tools/{slug}/ (a new URL section, which needs a CLAUDE.md URL-rule update).

### Phase B: brand question clusters (ongoing, 5–8 pages per brand)
Start with brands where we already have rankings and data: Ninja, Instant, KitchenAid, Zojirushi, Breville, Cuisinart. Typical pages: "[brand] warranty: what's covered", "where are [brand] [product] made", "is [brand] [part] dishwasher safe", "[brand] recall check", "how long do [brand] [product] last". Each cites the maker's page and CPSC. Optional /brands/{slug}/ hub (another URL-rule change).

### Phase C: format upgrades on existing pages (1 week, site-wide)
- A visible "Short answer" box on guides and vs pages (one component, fed from frontmatter).
- A visible read time.
- Keep up the Search Console title test from Dec 9: retitle pages that get impressions but no clicks every month.

### Phase D: seasonal (now, then yearly)
- /deals/ pages from our price data (planned in CLAUDE.md, never built), once prices come from the price-watch script, not by hand.
- One "best kitchen gifts" page per budget, drawn only from our existing rankings. Two weeks before Christmas may be too late for this year.

### Phase E: cooking charts (instead of recipes)
"Air fryer cooking times chart", "Instant Pot cooking times", "rice cooker cooking times by rice type". Data from manufacturer manuals, credited row by row. No first-hand cooking claims.

## 6. Decisions for the owner
1. Recipes: stay paused (charts instead), or will someone cook and photograph?
2. Calculators: OK to add small client-side scripts and a new /tools/ section?
3. Brand pages: under /guides/, or a new /brands/ hub?
4. Display ads: every competitor runs AdSense or Raptive. PLAN.md says no ads until the ad-network gate is met. Keep that?
5. Gift guide: build one now for this Christmas, or plan it for 2027?

## 7. Owner decisions (2026-12-11)
1. **Recipes:** stay paused. Build cooking-time charts from manufacturer manuals instead (Phase E).
2. **Calculators:** yes, all five at once (Phase A), in a new /tools/{slug}/ section with small client-side scripts. CLAUDE.md URL rules need /tools/ added before building.
3. **Ads:** keep the PLAN.md ad-network gate. No AdSense now.
4. **Gift guide:** plan it for October 2027, not this season.
Brand question pages (Phase B) go under /guides/ for now; a /brands/ hub comes later if the clusters work.
