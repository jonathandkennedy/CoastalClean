# SEO and AI-visibility plan

## Keyword data (OpenSEO / DataForSEO, US, pulled 2026-11-30)

| Keyword | Monthly searches | Difficulty | CPC | Page |
|---|---|---|---|---|
| gutter cleaning near me | 49,500 | 8 | $14.16 | Home + Google Business Profile (map pack) |
| solar panel cleaning near me | 5,400 | 0 | $13.07 | Solar page + GBP |
| gutter cleaning cost | 4,400 | 10 | $13.01 | /free-estimate + cost FAQs (cost page returns when `showPrices` is on) |
| gutter cleaning prices | 2,400 | 5 | $8.70 | same |
| how much does gutter cleaning cost | 2,400 | 9 | $13.15 | same |
| solar panel cleaning cost | 480 | 0 | $7.31 | Solar pages, FAQ |
| how often should gutters be cleaned | 390 | 5 | $22.51 | Guides, FAQ |
| gutter cleaning thousand oaks | 40 | 0 | $16.27 (high competition) | /gutter-cleaning-thousand-oaks |
| gutter cleaning simi valley / camarillo | 10 each | – | $24 / $10 | area pages |

National volumes except where a city is in the query. City-name searches are small but are pure buyer intent (high CPC, high competition). Most local buyers type "near me", which Google answers from the map pack, so **Google Business Profile and reviews are the biggest lever**. The site gives the profile a fast, consistent, well-marked-up page to point at.

OpenSEO project: "Coastal Cleanouts" (coastal-cleanouts.com).

## Prices are hidden

The site currently publishes no prices. Every page leads with the free on-site proposal and the same-day / next-day guarantee. The trade-off: "gutter cleaning cost" searches (about 9,000 a month nationally) reward pages that show numbers, so the cost questions are still answered, just without figures. Flip `showPrices` in `src/config/site.ts` to publish ranges again.

## Guide content plan (OpenSEO, pulled 2026-12-01)

Written because the keyword has real volume, low difficulty (KD), and a weak first page: old 2015 articles, forums, YouTube and Facebook posts.

| Guide | Target keywords (US monthly searches, KD) |
|---|---|
| /guides/el-nino-2026-prepare-home-southern-california | el nino california 18,100 (KD 22); how to prepare for el nino 1,300 (KD 7); el nino 2026 165,000 (KD 45, long shot) |
| /guides/how-often-should-you-clean-gutters | how often should you clean your gutters 390 (KD 12, $31 CPC); when to clean gutters 390 (KD 0) |
| /guides/why-gutters-overflow-in-heavy-rain | gutters overflowing 590 (KD 0); gutter overflowing in heavy rain 260 (KD 0) |
| /guides/how-to-unclog-a-downspout | clogged downspout 390 (KD 0, $15.78 CPC); how to unclog a downspout 260 (KD 0) |
| /guides/downspout-drainage-hillside-homes | underground downspout drainage 1,000 (KD 0); downspout drainage ideas 880 (KD 0) |
| /guides/are-gutter-guards-worth-it | are gutter guards worth it 1,000 (KD 0); types of gutter guards 1,000 (KD 9); best gutter guards for pine needles 720 (KD 0); do gutter guards work 590 (KD 1) |
| /guides/do-solar-panels-need-to-be-cleaned | do solar panels need to be cleaned 720 (KD 16); how often to clean solar panels 320 (KD 14) |
| /guides/pigeons-under-solar-panels | solar panel bird proofing 1,000 (KD 0, $11.58 CPC); pigeons under solar panels 390 (KD 0, $13.40 CPC) |
| /guides/how-to-hang-christmas-lights-on-gutters | how to hang christmas lights with gutter guards 720 (KD 0); on gutters 390 (KD 0); seasonal, December |

Every page opens with a **TL;DR** box (marked `speakable` in the schema) so AI assistants and voice search can quote the answer whole.

**Next ideas:** "zone 0 california" (390, KD 14) once the state's ember-resistant zone rules are final; "how to clean gutters from the ground" (1,000, KD 1); a bird-proofing service page if you add mesh installation (CPC $11–13 shows buyers).

## Built into the site

- `LocalBusiness` + `HomeAndConstructionBusiness` schema on every page (phone, service area, price range, offers, booking action, Instagram `sameAs`), plus `Service`, `FAQPage`, `BreadcrumbList` and `Article` per page.
- Answer-first paragraph near the top of every service and guide page, with sourced local facts (NOAA, NREL, VCFD Guideline 418, City of Thousand Oaks oak ordinance).
- `robots.txt` allows Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, Claude-SearchBot, ClaudeBot, Applebot and others.
- `/llms.txt` summary for AI assistants, `sitemap-index.xml`, canonical URLs, Open Graph images.
- IndexNow key and `npm run indexnow`.

## Launch checklist

1. **Google Business Profile**: service-area business, address hidden. Primary category *Gutter cleaning service*; add the closest available solar panel cleaning category as secondary. Website `https://coastal-cleanouts.com`, phone 805-719-1110, service areas matching `/service-areas`. Weekly photo posts.
2. **Search Console**: verify the domain, submit the sitemap, request indexing for `/`, `/gutter-cleaning-thousand-oaks`, `/solar-panel-cleaning-thousand-oaks`, `/free-estimate`.
3. **Bing Webmaster Tools**: import from Search Console, then run `npm run indexnow` after each deploy.
4. **Omega Indexer**: submit the priority pages above, then citation and backlink URLs as they go live.
5. **Citations** with the exact same name, phone and email (letstalk@coastal-cleanouts.com): Yelp, Angi, Bing Places, Apple Business Connect, Facebook, Nextdoor, BBB, Thumbtack, Houzz, Conejo Valley Chamber.
6. **Reviews**: text a Google review link after every job; reply to every review.
7. **Photos**: swap in real before/after job photos (same filenames in `src/assets/photos/`) as soon as you have them.
8. **AI visibility**: in OpenSEO, track prompts such as "best gutter cleaning in Thousand Oaks" and "how much does gutter cleaning cost in Westlake Village".
