/**
 * Renders sample Open Graph cards for review, without touching dist/.
 * Run: npx tsx scripts/og-preview.mjs [outDir]   (default: scripts/.cache/og-preview)
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { PILLARS } from "../src/lib/pillars.ts";
import { getBibleBook } from "../src/lib/bibleBooks.ts";
import { renderOgImage } from "./lib/og-image.mjs";
import { STATIC_CARDS, articleCard, bibleBookCard, bibleChapterCard, pillarHubCard } from "./lib/og-specs.mjs";

const root = process.cwd();
const outDir = path.resolve(process.argv[2] ?? path.join(root, "scripts/.cache/og-preview"));
fs.mkdirSync(outDir, { recursive: true });

const bible = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, "data/web-bible-chapters.json.gz"))).toString("utf8"));
const article = (pillar, slug) => PROTESTANT_ARTICLES.find((a) => a.pillar === pillar && a.slug === slug);
const longest = [...PROTESTANT_ARTICLES].sort((a, b) => b.title.length - a.title.length)[0];
const chapter = (slug, n) => bibleChapterCard(getBibleBook(slug), n, bible[`${slug}/${n}`]);

const samples = [
  ["01-home", STATIC_CARDS["/"]],
  ["02-article-protestantism", articleCard(article("protestantism", "baptist-vs-protestant"))],
  ["03-article-longest-title", articleCard(longest)],
  ["04-bible-guide", articleCard(article("bible-guides", "1-corinthians-13-meaning"))],
  ["05-chapter-with-guide-psalm-23", chapter("psalms", 23)],
  ["06-chapter-john-3", chapter("john", 3)],
  ["07-book-romans", bibleBookCard(getBibleBook("romans"))],
  ["08-hub-protestantism", pillarHubCard(PILLARS.find((p) => p.id === "protestantism"))],
  ["09-daily-verse", STATIC_CARDS["/daily-verse"]],
];

for (const [name, card] of samples) {
  const t0 = Date.now();
  const jpg = await renderOgImage(card);
  const file = path.join(outDir, `${name}.jpg`);
  fs.writeFileSync(file, jpg);
  console.log(`${name}.jpg  ${(jpg.length / 1024).toFixed(0)} KB  ${Date.now() - t0} ms  | ${card.title}`);
}
console.log(`\nWrote ${samples.length} samples to ${path.relative(root, outDir) || outDir}`);
