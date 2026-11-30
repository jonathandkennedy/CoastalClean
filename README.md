# coastal-cleanouts.com

Website for **Coastal Cleanouts**, gutter cleaning (winter priority) and solar panel cleaning in Thousand Oaks and the Conejo Valley. Phone: **805-719-1110** · Email: **letstalk@coastal-cleanouts.com**.

Static site built with [Astro](https://astro.build). 46 pages, no server needed.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs dist/
```

## What's here

| Path | What it is |
|---|---|
| `src/config/site.ts` | **Name, phone, Instagram, the offer and price ranges.** `showPrices` is `false`: every page leads with the free on-site proposal and the same-day / next-day guarantee. Set it to `true` to bring back the estimator, price tables, price FAQs and `/gutter-cleaning-cost-thousand-oaks`. |
| `src/data/areas.json` | Research on 17 cities and neighborhoods (ZIPs, oaks, terrain, housing, fire history, rainfall, sources). Researched 2026-11-30. |
| `src/data/areas.ts` | Page layer for each area: label, local price range, the hero sentence. |
| `src/pages/[slug].astro` | Generates `/gutter-cleaning-<area>` and `/solar-panel-cleaning-<area>` (34 pages). |
| `src/pages/` | Home, free-proposal page, cost guide (hidden while prices are off), 4 guides, service areas, book, about, privacy, 404, `robots.txt`, `llms.txt`. |
| `src/assets/photos/` | Photographs (AI-generated illustrations; replace with real job photos as you get them, same filenames). |
| `docs/SEO-PLAN.md` | Keyword data and the launch checklist. |

## Booking form (Formspree)

Every booking and proposal form posts to Formspree form **`xrpqwrzj`** (https://formspree.io/f/xrpqwrzj), set in `src/config/site.ts`. In the Formspree dashboard, send notifications to letstalk@coastal-cleanouts.com. The free plan allows 50 submissions a month.

To use a different form, set `PUBLIC_FORMSPREE_ID=<id>` in your host's environment variables. If the ID is ever removed, the forms fall back to opening a pre-written text message to 805-719-1110.

## Tracking calls

Set `PUBLIC_GA_ID=G-XXXXXXX` to load Google Analytics 4. Every tap on the phone number sends a `phone_call_click` event, text taps send `sms_click`, and booking forms send `generate_lead`. Mark `phone_call_click` and `generate_lead` as key events in GA4.

## Deploying

Works on Netlify, Cloudflare Pages or Vercel (configs included). Build command `npm run build`, output folder `dist`. URLs have no trailing slash and no `.html`, matching the canonical tags.

## After each deploy: indexing

```bash
npm run build && npm run indexnow
```

Submits every URL in the sitemap to IndexNow (Bing, Yandex, Seznam, Naver). The key file is `public/9a0c0df3e0aed719b7c1108a6b6a2d50.txt`. For Google, submit `https://coastal-cleanouts.com/sitemap-index.xml` in Search Console.
