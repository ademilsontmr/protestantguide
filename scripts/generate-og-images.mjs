/**
 * Writes one 1200×630 Open Graph card per page to dist/og/ (paths from src/lib/ogImage.ts).
 * Cards are cached in scripts/.cache/og/ by a hash of their text and of the renderer, so a rebuild
 * only renders cards whose page text or template changed. Rendering runs on a small worker pool.
 * Run after `vite build` (postbuild). Preview a few cards without building: npx tsx scripts/og-preview.mjs
 */
import crypto from "crypto";
import fs from "fs";
import os from "os";
import path from "path";
import zlib from "zlib";
import { Worker } from "worker_threads";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { PILLARS } from "../src/lib/pillars.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { bibleBookPath, bibleChapterPath } from "../src/lib/bibleReferenceLink.ts";
import { OG_STATIC_PATHS, hasOgImage, ogImageFile } from "../src/lib/ogImage.ts";
import { STATIC_CARDS, articleCard, bibleBookCard, bibleChapterCard, pillarHubCard } from "./lib/og-specs.mjs";

const root = process.cwd();
const distDir = path.join(root, "dist");
const cacheDir = path.join(root, "scripts/.cache/og");
const biblePath = path.join(root, "data/web-bible-chapters.json.gz");

if (!fs.existsSync(distDir)) {
  console.error("dist/ not found — run vite build first.");
  process.exit(1);
}

/** Any change to the renderer (layout, fonts, colors) invalidates every cached card. */
const templateHash = crypto
  .createHash("sha1")
  .update(fs.readFileSync(path.join(root, "scripts/lib/og-image.mjs")))
  .update(fs.readFileSync(path.join(root, "package-lock.json")).toString().match(/"node_modules\/satori":\s*\{[^}]*"version":\s*"([^"]+)"/)?.[1] ?? "")
  .digest("hex")
  .slice(0, 12);

const bible = JSON.parse(zlib.gunzipSync(fs.readFileSync(biblePath)).toString("utf8"));

/** @type {{ route: string, card: object }[]} */
const pages = [];
for (const route of OG_STATIC_PATHS) {
  const card = STATIC_CARDS[route];
  if (!card) throw new Error(`No card text for ${route} in scripts/lib/og-specs.mjs STATIC_CARDS`);
  pages.push({ route, card });
}
for (const pillar of PILLARS) pages.push({ route: pillar.path, card: pillarHubCard(pillar) });
for (const article of PROTESTANT_ARTICLES) pages.push({ route: articlePath(article), card: articleCard(article) });
for (const book of listBibleBooks()) {
  pages.push({ route: bibleBookPath(book.slug), card: bibleBookCard(book) });
  for (let n = 1; n <= book.chapters; n++) {
    const data = bible[`${book.slug}/${n}`];
    if (!data) throw new Error(`Missing WEB text for ${book.slug}/${n} in ${path.relative(root, biblePath)}`);
    pages.push({ route: bibleChapterPath(book.slug, n), card: bibleChapterCard(book, n, data) });
  }
}

fs.mkdirSync(cacheDir, { recursive: true });
const seen = new Set();
const jobs = [];
let cached = 0;
for (const { route, card } of pages) {
  if (!hasOgImage(route)) throw new Error(`hasOgImage("${route}") is false: update src/lib/ogImage.ts`);
  const file = ogImageFile(route);
  if (seen.has(file)) throw new Error(`Two pages map to ${file}`);
  seen.add(file);

  const hash = crypto.createHash("sha1").update(templateHash).update(JSON.stringify(card)).digest("hex");
  const cacheFile = path.join(cacheDir, `${hash}.jpg`);
  const outFile = path.join(distDir, file);
  if (fs.existsSync(cacheFile)) {
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.copyFileSync(cacheFile, outFile);
    cached++;
  } else {
    jobs.push({ id: jobs.length, card, cacheFile, outFile, route });
  }
}

const started = Date.now();
if (jobs.length) {
  const size = Math.max(1, Math.min(jobs.length, (os.availableParallelism?.() ?? os.cpus().length) - 1, 6));
  console.log(`Rendering ${jobs.length} OG images on ${size} workers (${cached} from cache)…`);
  let next = 0;
  let done = 0;
  await new Promise((resolve, reject) => {
    const workers = Array.from({ length: size }, () => new Worker(new URL("./lib/og-worker.mjs", import.meta.url)));
    const feed = (w) => {
      if (next < jobs.length) {
        const { id, card, cacheFile, outFile } = jobs[next++];
        w.postMessage({ id, card, cacheFile, outFile });
      }
    };
    for (const w of workers) {
      w.on("message", (msg) => {
        if (!msg.ok) {
          workers.forEach((x) => x.terminate());
          reject(new Error(`OG image for ${jobs[msg.id].route} failed:\n${msg.error}`));
          return;
        }
        done++;
        if (done % 200 === 0) console.log(`  …${done}/${jobs.length}`);
        if (done === jobs.length) {
          workers.forEach((x) => x.terminate());
          resolve();
        } else feed(w);
      });
      w.on("error", reject);
      feed(w);
    }
  });
}

// Drop cached cards no page uses any more (renamed pages, old templates).
const used = new Set([...jobs.map((j) => path.basename(j.cacheFile))]);
for (const { card } of pages) {
  used.add(`${crypto.createHash("sha1").update(templateHash).update(JSON.stringify(card)).digest("hex")}.jpg`);
}
let pruned = 0;
for (const f of fs.readdirSync(cacheDir)) {
  if (!used.has(f)) {
    fs.unlinkSync(path.join(cacheDir, f));
    pruned++;
  }
}
if (pruned) console.log(`Pruned ${pruned} stale cached OG images.`);

console.log(
  `OG images: ${pages.length} pages (${jobs.length} rendered, ${cached} cached) in ${((Date.now() - started) / 1000).toFixed(1)} s`
);
