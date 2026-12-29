# Protestant Guide

Source for [protestantguide.com](https://protestantguide.com): an English-only site with Protestant
Bible guides, prayers, devotionals, the full World English Bible, and a paid faith-walk quiz.

The app is a React single-page app, but every public page is **prerendered to static HTML at build
time**, so crawlers and first paint get the full content without JavaScript. There is no database and no app server: hosting is static files plus three small
Cloudflare Pages Functions for Stripe.

## Stack

- Vite, React 18, TypeScript, React Router 6
- Tailwind CSS with shadcn/ui components (`src/components/ui`)
- `react-helmet-async` for `<head>` tags and JSON-LD
- TanStack Query for Bible chapter fetching
- Cloudflare Pages (static hosting, `_headers`, `_redirects`, Pages Functions in `functions/`)
- The repo is also linked to [Lovable](https://lovable.dev/projects/b6a1f5aa-391f-4e76-b973-d57710d35f5c): pushes to `main` sync there

## Getting started

Requires Node.js 18+ and npm.

```sh
npm install
npm run dev        # http://localhost:8080 (runs `npm run catalog` first)
npm run build      # full production build into dist/ (see "Build pipeline")
npm run preview    # serve dist/ locally
npm run lint
```

`npm run dev` serves the client-only app; chapter text falls back to bible-api.com there because the
`/bible-data/` JSON files only exist after a build. Use `npm run build && npm run preview` to see the
prerendered site as it ships.

## Project layout

```
src/
  main.tsx, App.tsx       client entry: hydrates or re-renders the prerendered HTML (see below)
  routes.tsx              every route, lazy-loaded pages, preloadRoute() used before hydration
  pages/                  one component per route (pages/bible/ for /bible/*)
  components/             feature folders (bible, content, landing, quiz, checkout, seo, ...) and ui/ (shadcn)
  data/                   all editorial content, as TypeScript
    articles/             article bodies, one file per topic group (biographies/ for people)
    protestantArticles.ts collects every article (build time only)
    bibleBookIntros/      introductions for the 66 books
    bibleChapterGuides.ts, quizQuestions.ts, faithGuide/ (quiz results and PDF text), ...
    generated/            build output of `npm run catalog` (gitignored)
  lib/                    site config (site.ts, pillars.ts, siteNav.ts), SEO helpers
                          (structuredData.ts, sitePageKeywords.ts), quiz storage, Bible helpers
  prerender/              server entry and HTML helpers used by the prerender step
  utils/                  quiz PDF generator (faithGuidePdf.ts)
functions/api/            Cloudflare Pages Functions (Stripe)
scripts/                  build steps, audits and maintenance tools
data/                     web-bible-chapters.json.gz, the vendored WEB Bible text
public/                   static files copied to dist/ (_headers, _redirects, robots.txt, fonts, sitemap.xml)
```

## Content model

**Pillars.** The site is organized in pillars defined in `src/lib/pillars.ts`: `/bible`,
`/bible-guides`, `/prayers`, `/devotionals`, `/bible-study`, `/protestantism` and `/christian-living`.
Each pillar has a hub page and articles at `/<pillar>/<slug>/`.

**Articles** live in `src/data/articles/*.ts` as typed block lists (`h2`, `h3`, `p`, `ul`, ...), with
optional FAQ, sources and dates, and are collected in `src/data/protestantArticles.ts`. That module is
only imported at build time. `npm run catalog` (`scripts/emit-article-catalog.mjs`) writes:

- `src/data/generated/articleCatalog.generated.ts`: light metadata (title, path, description) the
  browser uses for listings and related links;
- `public/article-data/<pillar>/<slug>.json`: one body per article. Prerendered pages embed their
  article inline, so the browser never downloads all bodies.

**Bible.** `data/web-bible-chapters.json.gz` is the single source of the World English Bible text
(public domain). `npm run fetch:web-bible` rebuilds it from the publisher, eBible.org, and `npm run check:bible` compares it. At build time it is used for the
prerendered chapter HTML and emitted as `dist/bible-data/web/<book>/<chapter>.json`, which the
chapter page reads after hydration.

## Build pipeline

`npm run build` runs three stages. Any failing audit stops the build.

1. **prebuild**
   - `catalog`: article catalog and per-article JSON
   - `sitemap`: `public/sitemap.xml`
   - `audit:articles`, `audit:keywords`, `audit:seo`: unique article text, one target keyword per
     page, titles and descriptions within limits
   - `audit-book-intros.ts`: every book has a complete introduction
2. **build**: `vite build` produces the client bundle in `dist/`.
3. **postbuild**
   - `vite build --config vite.ssr.config.ts`: server bundle in `dist-ssr/entry-server.mjs`
   - `emit-bible-json.mjs`: `dist/bible-data/` (fails on missing or duplicated verses)
   - `prerender-static.mjs`: writes `dist/<route>/index.html` for every public page (about 1,500:
     articles, hubs, static pages, 66 books, 1,189 chapters) by rendering the real React pages
     with the server bundle, including `<head>` tags and JSON-LD
   - `og` and `audit-og-images.mjs`: one Open Graph image per page in `dist/og/`, cached between builds
   - `audit:headings`: every prerendered page has one `<h1>`, no skipped heading levels and no
     headings in site chrome

In the browser, `src/main.tsx` first preloads the route's code, so the static HTML stays on screen
until the page can render. Then:

- articles, pillar hubs, Bible chapters, `/daily-verse/` and `/bible-verses/` are rendered with the
  client's own component tree and marked `<div id="root" data-hydrate>`: React hydrates them in
  place, with no second paint;
- the home page, static pages (about, contact, terms, ...) and the 66 Bible book pages carry static
  HTML for crawlers, and React renders them again on top of it;
- checkout, payment success and quiz results ship an empty `#root` and render only on the client;
  they are `noindex`.

## Quiz and payments

The quiz has no backend database. Progress and answers are stored in `localStorage`
(`src/lib/quizStorage.ts`).

1. `/quiz/`: 30 questions.
2. `/checkout/`: the visitor enters a name and email. The page calls
   `POST /api/create-checkout-session` (`functions/api/create-checkout-session.js`), which creates a
   Stripe Checkout Session and returns its URL.
3. Stripe redirects to `/payment-success?session_id=...`. The page calls
   `GET /api/verify-checkout`, which asks Stripe whether that session was paid and was for the quiz, then marks the quiz
   as paid locally and sends the visitor to `/quiz-results/`.
4. `/quiz-results/` shows the full result and lets the visitor download a PDF guide generated in the
   browser (`src/utils/faithGuidePdf.ts`).

Donations use `GET /api/donate` (`functions/api/donate.js`), which opens a Stripe Checkout Session for
a pay-what-you-want price. PayPal and Stripe links on `/donate/` are configured in
`src/lib/donateConfig.ts`.

## Configuration

Copy `.env.example` to `.env` for local builds. Build-time variables (exposed to the browser):

| Variable | Use |
|---|---|
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (optional) |
| `VITE_DONATE_STRIPE_URL`, `VITE_DONATE_PAYPAL_URL` | Override the donation links (optional) |
| `VITE_STRIPE_PAYMENT_LINK_URL` | Legacy Payment Link; not used by the current checkout |

Runtime variables, set in the Cloudflare Pages project (never in `.env` committed to the repo):

| Variable | Use |
|---|---|
| `STRIPE_SECRET_KEY` | Required by all three functions |
| `STRIPE_PRICE_ID`, `STRIPE_PRODUCT_ID` | Override the quiz price and product (defaults in `functions/_shared/quizProduct.js`) |
| `STRIPE_DONATION_PRICE_ID`, `STRIPE_DONATION_PRODUCT_ID` | Override the donation price and product |

Site-wide constants (domain, name, contact email, title length) are in `src/lib/site.ts`.

## Daily articles

A scheduled Claude task delivers one new and one improved article a day; `.github/workflows/daily.yml` checks, builds and
publishes them, and the yearly articles are renewed for the next year. Rules, queue and calendar: [docs/daily.md](docs/daily.md).

## Small screens and search

The look follows guidecatholic.com: `MobileTabBar` is fixed at the bottom below the `lg` width (not on the quiz and
payment pages), and the side menu lists what the bar does not have (`MOBILE_MENU_LINKS` in `src/lib/siteNav.ts`). The
search box on `/bible-guides/` covers articles, Bible books and chapters, and runs in the browser (`src/lib/siteSearch.ts`).

## Control panel

`monitor/` is a separate Cloudflare Worker (`protestantguide-monitor`). Every hour it reads `/status.json`
(`scripts/emit-status.mjs`), opens the site and warns when the articles of the day are late. Test:
`node --test monitor/monitor.test.mjs`. Secrets, set in Cloudflare and never here: `ADMIN_PASSWORD` (12 characters or
more; the user name is `admin`) and `DEPLOY_HOOK_URL` (the button "Publicar de novo").

## Deployment

Cloudflare Pages builds `main` with `npm run build` and serves `dist/`, with the functions in
`functions/`.

- `public/_headers`: long cache for hashed assets and fonts; `noindex` on the JSON data folders
- `public/_redirects`: 301s for old Portuguese URLs (`/blog/...`, `/termos`, `/contato`, ...)
- Canonical URLs use a trailing slash (`/bible/john/3/`)

After a deploy is live, `npm run indexnow` submits every sitemap URL to IndexNow. Pass a path prefix
to submit one section (`npm run indexnow -- /bible-study/`) or full URLs to submit single pages.

## Scripts reference

| Command | What it does |
|---|---|
| `npm run catalog` | Emit the article catalog and per-article JSON |
| `npm run sitemap` | Regenerate `public/sitemap.xml` |
| `npm run og` / `og:preview` | Generate Open Graph images / preview one |
| `npm run audit:seo` | Titles, descriptions, canonical rules |
| `npm run audit:articles` | Article bodies are unique |
| `npm run audit:keywords` | One target keyword per page |
| `npm run audit:prerender` | Checks the prerendered HTML in `dist/` |
| `npm run audit:html` | On-page depth report for articles |
| `npm run audit:headings` | Heading outline of every prerendered page (`-- --outline /path/` prints one) |
| `npm run audit:full` | Build, then `audit:prerender` and `audit:html` |
| `npm run fetch:web-bible` | Rebuild `data/web-bible-chapters.json.gz` from the WEB source |
| `npm run generate:scripture-pool` | Rebuild the verse pool used by daily and random verses |
| `npm run indexnow` | Submit URLs to IndexNow |
