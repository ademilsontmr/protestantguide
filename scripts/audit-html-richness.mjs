/**
 * HTML richness & on-page SEO depth (articles, titles, descriptions, structure).
 * Run: npm run audit:html
 */
import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { countWordsInBlocks, computeReadMinutes } from "../src/lib/readMinutes.ts";
import { getArticleFaq, getArticleSources } from "../src/lib/articleEeat.ts";
import { PILLARS } from "../src/lib/pillars.ts";
import { pageTitle } from "../src/lib/site.ts";
import { collectAllPageKeywordEntries } from "../src/lib/sitePageKeywords.ts";

const root = process.cwd();

function stats(nums) {
  if (!nums.length) return { min: 0, max: 0, median: 0, avg: 0 };
  const s = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  const median = s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  return {
    min: s[0],
    max: s[s.length - 1],
    median: Math.round(median),
    avg: Math.round(s.reduce((a, b) => a + b, 0) / s.length),
  };
}

const issues = [];
const warnings = [];

const articleMetrics = PROTESTANT_ARTICLES.map((a) => {
  const h2 = a.blocks.filter((b) => b.type === "h2").length;
  const h3 = a.blocks.filter((b) => b.type === "h3").length;
  const paragraphs = a.blocks.filter((b) => b.type === "p").length;
  const lists = a.blocks.filter((b) => b.type === "ul").length;
  const listItems = a.blocks
    .filter((b) => b.type === "ul")
    .reduce((n, b) => n + b.items.length, 0);
  const words = countWordsInBlocks(a.blocks);
  const readMin = computeReadMinutes(a.blocks);
  const faq = getArticleFaq(a);
  const sources = getArticleSources(a);
  const p = articlePath(a);
  const titleLen = a.title.length;
  const descLen = a.description.length;
  const titleWithBrand = pageTitle(a.title).length;

  if (h2 < 3) warnings.push({ path: p, code: "few_h2", detail: `${h2} h2 (recommend ≥3)` });
  if (paragraphs < 4) warnings.push({ path: p, code: "few_paragraphs", detail: `${paragraphs} paragraphs` });
  if (words < 600) issues.push({ path: p, code: "thin", detail: `${words} words` });
  if (descLen < 120) warnings.push({ path: p, code: "short_description", detail: `${descLen} chars` });
  if (descLen > 165) warnings.push({ path: p, code: "long_description", detail: `${descLen} chars` });
  if (titleWithBrand > 65) warnings.push({ path: p, code: "long_title", detail: `${titleWithBrand} chars` });
  if (!a.faq?.length) warnings.push({ path: p, code: "no_custom_faq", detail: "pillar/default FAQ only" });

  return { path: p, pillar: a.pillar, h2, h3, paragraphs, lists, listItems, words, readMin, faqCount: faq.length, sourceCount: sources.length, titleLen, descLen };
});

const byPillar = {};
for (const m of articleMetrics) {
  byPillar[m.pillar] ??= [];
  byPillar[m.pillar].push(m);
}

const titleMap = new Map();
const descMap = new Map();
for (const a of PROTESTANT_ARTICLES) {
  const p = articlePath(a);
  const t = a.title.toLowerCase();
  const d = a.description.toLowerCase();
  if (titleMap.has(t)) issues.push({ path: p, code: "duplicate_title", detail: titleMap.get(t) });
  else titleMap.set(t, p);
  if (descMap.has(d)) warnings.push({ path: p, code: "duplicate_description", detail: descMap.get(d) });
  else descMap.set(d, p);
}

const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const shellChecks = {
  htmlLangEn: /<html lang="en"/.test(indexHtml),
  viewport: indexHtml.includes("viewport"),
  themeColor: indexHtml.includes("theme-color"),
  hasRoot: indexHtml.includes('id="root"'),
  staticOgImage: indexHtml.includes("og:image"),
};

if (!shellChecks.htmlLangEn) issues.push({ path: "index.html", code: "lang", detail: "missing lang=en" });

const pageFiles = fs
  .readdirSync(path.join(root, "src/pages"), { recursive: true })
  .filter((f) => String(f).endsWith(".tsx"));
const pageSeoCoverage = { total: 0, withPageSEO: 0, without: [] };
for (const rel of pageFiles) {
  const file = path.join(root, "src/pages", rel);
  const src = fs.readFileSync(file, "utf8");
  if (src.includes("NotFound") || rel.includes("Legacy")) continue;
  pageSeoCoverage.total++;
  if (src.includes("PageSEO")) pageSeoCoverage.withPageSEO++;
  else pageSeoCoverage.without.push(String(rel));
}

const keywordEntries = collectAllPageKeywordEntries();
const dupKw = new Map();
for (const e of keywordEntries) {
  const k = e.keywords.trim();
  if (dupKw.has(k)) warnings.push({ path: e.path, code: "duplicate_keywords", detail: dupKw.get(k) });
  else dupKw.set(k, e.path);
}

const pillarHubs = PILLARS.map((p) => ({
  path: p.path,
  hasSeoTitle: Boolean(p.seoTitle),
  hasDescription: Boolean(p.seoDescription),
  hasH1: Boolean(p.h1),
  keywordsLen: p.keywords?.length ?? 0,
}));

const report = {
  ok: issues.length === 0,
  issueCount: issues.length,
  warningCount: warnings.length,
  articles: {
    count: PROTESTANT_ARTICLES.length,
    words: stats(articleMetrics.map((m) => m.words)),
    h2: stats(articleMetrics.map((m) => m.h2)),
    h3: stats(articleMetrics.map((m) => m.h3)),
    readMinutes: stats(articleMetrics.map((m) => m.readMin)),
    listItems: stats(articleMetrics.map((m) => m.listItems)),
    withCustomFaq: PROTESTANT_ARTICLES.filter((a) => a.faq?.length).length,
    avgFaqPerArticle: Math.round(articleMetrics.reduce((s, m) => s + m.faqCount, 0) / articleMetrics.length),
  },
  byPillar: Object.fromEntries(
    Object.entries(byPillar).map(([pillar, rows]) => [
      pillar,
      {
        count: rows.length,
        avgWords: Math.round(rows.reduce((s, r) => s + r.words, 0) / rows.length),
        avgH2: Math.round(rows.reduce((s, r) => s + r.h2, 0) / rows.length),
      },
    ])
  ),
  editorialEeat: {
    allHaveSourcesViaDefault: true,
    articlePageFeatures: [
      "h1 title",
      "breadcrumbs",
      "editorial box",
      "TOC from h2",
      "FAQ section",
      "sources",
      "Article + FAQPage JSON-LD",
    ],
  },
  pillarHubs,
  pageSeoCoverage,
  keywordRegistryPages: keywordEntries.length,
  indexShell: shellChecks,
  issues: issues.slice(0, 25),
  warnings: warnings.slice(0, 40),
  notes: [
    "1189 Bible chapter URLs are Scripture text (rich per chapter, not long-form articles).",
    "Home H1 lives in HeroSection; quiz uses sr-only H1 on QuizHeader.",
    "Legacy blog Novena (PT) is not in sitemap; intentional for Protestant EN focus.",
  ],
};

console.log(JSON.stringify(report, null, 2));

if (issues.length) {
  console.error(`HTML richness audit: ${issues.length} issue(s), ${warnings.length} warning(s).`);
  process.exit(1);
}

console.log(`HTML richness audit PASSED with ${warnings.length} non-blocking warning(s).`);
