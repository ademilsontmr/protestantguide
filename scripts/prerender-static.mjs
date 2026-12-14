/**
 * Post-build static HTML for crawlers: articles, pillar hubs, Bible chapters,
 * plus React-rendered pages (home, static pages, Bible books) via dist-ssr/entry-server.mjs.
 * Writes dist/<route>/index.html with meta + visible body inside #root.
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { registerBookIntros } from "../src/data/bibleBookIntros/index.ts";
import { ALL_BOOK_INTROS } from "../src/data/bibleBookIntros/all.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";
import { PILLARS } from "../src/lib/pillars.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { bibleChapterPath } from "../src/lib/bibleReferenceLink.ts";
import { applyHeadToTemplate, applyHelmetHeadToTemplate } from "../src/prerender/head.ts";
import { siteFooterHtml, siteHeaderHtml } from "../src/prerender/siteChrome.ts";
import {

  prerenderBibleVerseDiscoveryPages,
} from "../src/prerender/pages.ts";

const root = process.cwd();
const distDir = path.join(root, "dist");
const indexPath = path.join(distDir, "index.html");
/**
 * Clean SPA shell. As 404.html, Cloudflare Pages serves it with a real 404 status for unmatched paths
 * (and stops falling back to dist/index.html, which becomes the prerendered home page).
 */
registerBookIntros(ALL_BOOK_INTROS);

const shellPath = path.join(distDir, "404.html");
/** Client-only routes that must return 200 (Stripe return/cancel URLs land here directly). */
const CLIENT_ONLY_ROUTES = ["/checkout/", "/payment-success/", "/quiz-results/"];
const templatePath = fs.existsSync(shellPath) ? shellPath : indexPath;
const ssrEntryPath = path.join(root, "dist-ssr", "entry-server.mjs");
const cacheDir = path.join(root, "scripts/.cache/bible-chapters");
const localBiblePath = path.join(root, "data/web-bible-chapters.json.gz");
const localBiblePlainPath = path.join(root, "data/web-bible-chapters.json");

const CONCURRENCY = 8;
const FETCH_RETRIES = 5;
const RETRY_BASE_MS = 600;

function cdnBookId(slug) {
  return slug.replace(/-/g, "");
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function parseChapterPayload(json, book, chapter) {
  const verses = (json.data ?? json.verses ?? []).map((v) => ({
    verse: Number(v.verse),
    text: String(v.text).trim(),
  }));
  if (!verses.length) throw new Error(`Empty chapter ${book.name} ${chapter}`);
  return {
    reference: json.reference || `${book.name} ${chapter}`,
    verses,
    translation: BIBLE_TRANSLATION_LABEL,
  };
}

function loadLocalWebBible() {
  try {
    if (fs.existsSync(localBiblePath)) {
      return JSON.parse(zlib.gunzipSync(fs.readFileSync(localBiblePath)).toString("utf8"));
    }
    if (fs.existsSync(localBiblePlainPath)) {
      return JSON.parse(fs.readFileSync(localBiblePlainPath, "utf8"));
    }
  } catch (e) {
    console.error(`Could not read local WEB Bible:`, e.message);
  }
  return {};
}

const localWebBible = loadLocalWebBible();
const localChapterCount = Object.keys(localWebBible).length;
if (localChapterCount) {
  console.log(`Loaded ${localChapterCount} WEB chapters from ${path.relative(root, localBiblePath)}`);
}

async function fetchChapterFromNetwork(book, chapter) {
  const id = cdnBookId(book.slug);
  const urls = [
    `https://raw.githubusercontent.com/wldeh/bible-api/main/bibles/en-web/books/${id}/chapters/${chapter}.json`,
    `https://bible-api.com/${encodeURIComponent(`${book.name} ${chapter}`)}?translation=web`,
  ];
  let lastErr;
  for (const url of urls) {
    for (let attempt = 0; attempt < FETCH_RETRIES; attempt++) {
      try {
        if (attempt > 0) await sleep(RETRY_BASE_MS * 2 ** (attempt - 1));
        const res = await fetch(url, {
          headers: { "User-Agent": "ProtestantGuidePrerender/1.0 (WEB public domain)" },
        });
        if (res.status === 403 || res.status === 429) {
          lastErr = new Error(`HTTP ${res.status} ${book.name} ${chapter}`);
          await sleep(1500 * (attempt + 1));
          continue;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status} ${book.name} ${chapter}`);
        return parseChapterPayload(await res.json(), book, chapter);
      } catch (e) {
        lastErr = e;
      }
    }
  }
  throw lastErr;
}

if (!fs.existsSync(templatePath)) {
  console.error("Run vite build first — dist/index.html missing.");
  process.exit(1);
}

const template = fs.readFileSync(templatePath, "utf8");
if (!template.includes('<div id="root"></div>')) {
  console.error(`Template ${templatePath} is not a clean SPA shell — run vite build first.`);
  process.exit(1);
}
fs.writeFileSync(shellPath, template, "utf8");

function routeToFile(routePath) {
  if (routePath === "/") return indexPath;
  const clean = routePath.replace(/^\//, "").replace(/\/$/, "");
  return path.join(distDir, clean, "index.html");
}

for (const route of CLIENT_ONLY_ROUTES) {
  const out = routeToFile(route);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // Private pages (checkout, payment return, quiz results): never indexable, even before hydration.
  const noindexShell = template.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    '<meta name="robots" content="noindex, nofollow" />'
  );
  fs.writeFileSync(out, noindexShell, "utf8");
}

function writeHtml(routePath, headApplied, bodyHtml) {
  const html = headApplied.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  const out = routeToFile(routePath);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, "utf8");
}

function writePrerendered(routePath, head, bodyHtml, afterRoot = "") {
  let headApplied = applyHeadToTemplate(template, head);
  if (afterRoot) headApplied = headApplied.replace('<div id="root"></div>', `<div id="root"></div>${afterRoot}`);
  writeHtml(routePath, headApplied, `${siteHeaderHtml()}\n${bodyHtml}\n${siteFooterHtml()}`);
}

/** Inline article JSON (outside #root) so the client renders the body without a second request. */
function articleDataScript(article) {
  const json = JSON.stringify(article).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `<script type="application/json" id="article-data">${json}</script>`;
}

async function loadChapterCached(book, chapter) {
  const key = `${book.slug}/${chapter}`;
  if (localWebBible[key]?.verses?.length) {
    return localWebBible[key];
  }
  const cacheFile = path.join(cacheDir, `${book.slug}-${chapter}.json`);
  if (fs.existsSync(cacheFile)) {
    return JSON.parse(fs.readFileSync(cacheFile, "utf8"));
  }
  const data = await fetchChapterFromNetwork(book, chapter);
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.writeFileSync(cacheFile, JSON.stringify(data), "utf8");
  return data;
}

async function mapPool(items, fn, limit) {
  const results = [];
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

let written = 0;


for (const page of prerenderBibleVerseDiscoveryPages()) {
  writePrerendered(page.head.path, page.head, page.bodyHtml);
  written++;
}


if (!fs.existsSync(ssrEntryPath)) {
  console.error(`Missing ${ssrEntryPath} — run: vite build --config vite.ssr.config.ts`);
  process.exit(1);
}
const { renderSsrPages, renderHydratablePages, renderHydratablePage } = await import(ssrEntryPath);
const ssr = renderSsrPages();
if (ssr.failures.length) {
  for (const f of ssr.failures) console.error(`SSR failed ${f.path}: ${f.error}`);
  process.exit(1);
}
for (const page of ssr.pages) {
  writeHtml(page.path, applyHelmetHeadToTemplate(template, page.headHtml), page.bodyHtml);
  written++;
}
console.log(`SSR prerendered ${ssr.pages.length} React pages (home, static pages, Bible books).`);

// Pillar hubs: rendered with the client's own AppTree and marked data-hydrate, so main.tsx hydrates
// them in place (same DOM) instead of replacing the HTML on load.
const hydratable = await renderHydratablePages();
if (hydratable.failures.length) {
  for (const f of hydratable.failures) console.error(`SSR (hydrate) failed ${f.path}: ${f.error}`);
  process.exit(1);
}
function writeHydratable(page, afterRoot = "") {
  const html = applyHelmetHeadToTemplate(template, page.headHtml).replace(
    '<div id="root"></div>',
    `<div id="root" data-hydrate>${page.bodyHtml}</div>${afterRoot}`
  );
  const out = routeToFile(page.path);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, "utf8");
  written++;
}
for (const page of hydratable.pages) writeHydratable(page);
console.log(`SSR prerendered ${hydratable.pages.length} hydratable pages (pillar hubs, /daily-verse, /bible-verses).`);

// Articles: same hydration path; the full article JSON stays inline (#article-data) so the browser's
// first render matches the server's.
let articleFailures = 0;
for (const article of PROTESTANT_ARTICLES) {
  try {
    const page = await renderHydratablePage(articlePath(article), { article });
    writeHydratable(page, articleDataScript(article));
  } catch (e) {
    articleFailures++;
    console.error(`SSR (hydrate) failed ${articlePath(article)}: ${e instanceof Error ? e.message : e}`);
  }
}
if (articleFailures) process.exit(1);
console.log(`SSR prerendered ${PROTESTANT_ARTICLES.length} hydratable articles.`);

const chapterJobs = [];
for (const book of listBibleBooks()) {
  for (let c = 1; c <= book.chapters; c++) {
    chapterJobs.push({ book, chapter: c });
  }
}

console.log(`Prerendering ${written} editorial/hub pages…`);
console.log(
  `Rendering ${chapterJobs.length} Bible chapters (local: ${localChapterCount}, cache: ${cacheDir})…`
);

/** Bible chapters: rendered by the client app and hydrated, like articles and hubs. */
async function renderChapter(book, chapter) {
  const data = await loadChapterCached(book, chapter);
  const page = await renderHydratablePage(bibleChapterPath(book.slug, chapter), {
    chapter: { bookSlug: book.slug, chapter, verses: data.verses },
  });
  writeHydratable(page);
}

let chaptersDone = 0;
const chapterFailures = [];
await mapPool(
  chapterJobs,
  async ({ book, chapter }) => {
    try {
      await renderChapter(book, chapter);
      chaptersDone++;
      if (chaptersDone % 100 === 0) {
        console.log(`  …${chaptersDone}/${chapterJobs.length} chapters`);
      }
    } catch (e) {
      chapterFailures.push(`${book.slug}/${chapter}`);
      console.error(`Failed ${book.slug}/${chapter}:`, e.message);
    }
  },
  CONCURRENCY
);

console.log(`Prerender complete: ${written} HTML files (articles + hubs + ${chaptersDone} chapters).`);

if (chapterFailures.length) {
  console.log(`Retrying ${chapterFailures.length} failed chapters (concurrency 1)…`);
  for (const key of chapterFailures) {
    const [slug, ch] = key.split("/");
    const book = listBibleBooks().find((b) => b.slug === slug);
    if (!book) continue;
    const chapter = Number(ch);
    try {
      await renderChapter(book, chapter);
      chaptersDone++;
    } catch (e) {
      console.error(`Still failed ${key}:`, e.message);
    }
  }
}

const minChapterCoverage = 0.98;
if (chaptersDone / chapterJobs.length < minChapterCoverage) {
  console.error(
    `Prerender FAILED: only ${chaptersDone}/${chapterJobs.length} Bible chapters (${Math.round((chaptersDone / chapterJobs.length) * 100)}%).`
  );
  process.exit(1);
}
