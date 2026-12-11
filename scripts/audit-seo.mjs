/**
 * SEO & indexability audit: sitemap coverage, headings in articles, meta keywords registry.
 * Run: npm run audit:seo
 */
import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { collectAllPageKeywordEntries } from "../src/lib/sitePageKeywords.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";

const root = process.cwd();
const xml = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
const robots = fs.readFileSync(path.join(root, "public/robots.txt"), "utf8");

const locs = new Set([...xml.matchAll(/<loc>https:\/\/protestantguide\.com([^<]+)<\/loc>/g)].map((m) => m[1]));

const sitemapPath = (p) => {
  if (p === "/") return "/";
  if (p.endsWith("/") || /\.[a-zA-Z0-9]+$/.test(p)) return p;
  return `${p}/`;
};

const articlePaths = PROTESTANT_ARTICLES.map(articlePath);
const missingArticles = articlePaths.filter((p) => !locs.has(sitemapPath(p)));

const staticExpect = [
  "/",
  "/bible",
  "/quiz",
  "/prayers",
  "/devotionals",
  "/bible-study",
  "/protestantism",
  "/christian-living",
  "/terms",
  "/privacy",
  "/contact",
  "/donate",
  "/about",
  "/editorial-team",
  "/daily-verse",
  "/random-bible-verse",
  "/bible-verses",
  "/which-protestant-denomination-am-i",
];
const missingStatic = staticExpect.filter((p) => !locs.has(sitemapPath(p)));

const noindexShouldOmit = ["/checkout", "/payment-success", "/quiz-results", "/404"];
const wronglyIndexed = noindexShouldOmit.filter((p) => locs.has(p));

let books = 0;
let chapters = 0;
for (const book of listBibleBooks()) {
  const bookPath = `/bible/${book.slug}`;
  books++;
  if (!locs.has(sitemapPath(bookPath))) {
    console.error("Missing bible book in sitemap:", bookPath);
  }
  for (let c = 1; c <= book.chapters; c++) {
    chapters++;
    const chPath = `/bible/${book.slug}/${c}`;
    if (!locs.has(sitemapPath(chPath))) {
      console.error("Missing chapter:", chPath);
    }
  }
}

const headingIssues = [];
for (const a of PROTESTANT_ARTICLES) {
  const h2 = a.blocks.filter((b) => b.type === "h2").length;
  const h3 = a.blocks.filter((b) => b.type === "h3").length;
  const path = articlePath(a);
  if (!a.title?.trim()) headingIssues.push({ path, issue: "missing title (h1 source)" });
  if (h2 < 2) headingIssues.push({ path, issue: `only ${h2} h2` });
  if (!a.description?.trim()) headingIssues.push({ path, issue: "missing meta description source" });
  if (!a.keywords?.trim()) headingIssues.push({ path, issue: "missing keywords" });
}

const keywordEntries = collectAllPageKeywordEntries();
const indexableKeywordPages = keywordEntries.filter((e) => !noindexShouldOmit.includes(e.path));
const keywordNotInSitemap = indexableKeywordPages
  .filter((e) => e.path !== "/404" && !locs.has(sitemapPath(e.path)))
  .map((e) => e.path);

const report = {
  ok:
    missingArticles.length === 0 &&
    missingStatic.length === 0 &&
    wronglyIndexed.length === 0 &&
    headingIssues.length === 0 &&
    keywordNotInSitemap.length === 0 &&
    robots.includes("Sitemap: https://protestantguide.com/sitemap.xml"),
  sitemapUrlCount: locs.size,
  articlesInSitemap: articlePaths.length - missingArticles.length,
  articlesTotal: articlePaths.length,
  bibleBooksChecked: books,
  bibleChaptersChecked: chapters,
  missingArticles,
  missingStatic,
  wronglyIndexed,
  headingIssues: headingIssues.slice(0, 10),
  keywordPagesNotInSitemap: keywordNotInSitemap.slice(0, 10),
};

console.log(JSON.stringify(report, null, 2));

if (!report.ok) {
  console.error("SEO audit FAILED.");
  process.exit(1);
}

console.log(
  "SEO audit PASSED: sitemap, robots, article h2/title/description, and indexable keyword registry aligned."
);
