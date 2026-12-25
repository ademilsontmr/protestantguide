import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { BIBLE_TEXT_DATE } from "../src/lib/site.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { ALL_BOOK_INTROS } from "../src/data/bibleBookIntros/all.ts";
import { registerBookIntros } from "../src/data/bibleBookIntros/index.ts";
import { BOOK_INTROS_UPDATED, chapterPageUpdated } from "../src/lib/bibleBookContext.ts";

registerBookIntros(ALL_BOOK_INTROS);

const root = path.resolve(process.cwd());

const exclude = new Set(["/checkout", "/payment-success", "/quiz-results", "/resultado", "/404"]);

const staticRoutes = [
  "/",
  "/quiz",
  "/bible",
  "/bible-guides",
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

const bibleBookRoutes = [];
const bibleChapterRoutes = [];
for (const book of listBibleBooks()) {
  bibleBookRoutes.push(`/bible/${book.slug}`);
  for (let chapter = 1; chapter <= book.chapters; chapter++) {
    bibleChapterRoutes.push(`/bible/${book.slug}/${chapter}`);
  }
}

const articleLastmodByRoute = new Map();
const articleRoutes = PROTESTANT_ARTICLES.map((article) => {
  const route = articlePath(article);
  articleLastmodByRoute.set(route, article.updated ?? article.published);
  return route;
});

const routes = [...staticRoutes, ...bibleBookRoutes, ...bibleChapterRoutes, ...articleRoutes].filter(
  (r) => !exclude.has(r)
);

/**
 * lastmod must reflect real content changes, not the build date: search engines stop trusting a sitemap
 * whose dates all move on every deploy. Bump these constants when that content actually changes.
 */
const BIBLE_TEXT_LASTMOD = BIBLE_TEXT_DATE; // vendored WEB chapter text
const STATIC_PAGES_LASTMOD = "2026-11-29"; // about, terms, contact, donate, quiz
const PRIVACY_LASTMOD = "2026-12-05"; // privacy policy (AdSense and cookie disclosures)
const VERSES_HUB_LASTMOD = "2026-12-14"; // Bible verses hub: static page, does not list new articles
const VERSE_TOOLS_LASTMOD = "2026-11-29"; // daily verse and random verse tools

const maxDate = (dates) => dates.reduce((a, b) => (b > a ? b : a), "2026-01-01");
const articleDate = (a) => a.updated ?? a.published;
const newestArticle = maxDate(PROTESTANT_ARTICLES.map(articleDate));
const newestByPillar = new Map();
for (const a of PROTESTANT_ARTICLES) {
  newestByPillar.set(a.pillar, maxDate([newestByPillar.get(a.pillar) ?? "2026-01-01", articleDate(a)]));
}
const bibleChapterPattern = /^\/bible\/[^/]+\/\d+$/;

const pathLooksLikeFile = (pathname) => /\.[a-zA-Z0-9]+$/.test(pathname);

/** Match Cloudflare canonical URLs (trailing slash on routes). */
const sitemapLocPath = (routePath) => {
  if (routePath === "/") return "/";
  if (pathLooksLikeFile(routePath) || routePath.endsWith("/")) return routePath;
  return `${routePath}/`;
};

const priority = (routePath) => {
  if (routePath === "/") return "1.0";
  if (routePath === "/bible") return "0.95";
  if (bibleChapterPattern.test(routePath)) return "0.75";
  if (["/bible-guides", "/prayers", "/devotionals", "/bible-study", "/protestantism", "/christian-living"].includes(routePath))
    return "0.9";
  if (routePath === "/quiz") return "0.6";
  if (
    [
      "/terms",
      "/privacy",
      "/contact",
      "/donate",
      "/about",
      "/editorial-team",
      "/daily-verse",
      "/random-bible-verse",
      "/bible-verses",
    ].includes(
      routePath
    )
  )
    return "0.5";
  return "0.8";
};

const changefreq = (routePath) => {
  if (routePath === "/") return "weekly";
  if (routePath.startsWith("/bible/") || routePath.startsWith("/prayers/")) return "monthly";
  return "monthly";
};

const lastmodForRoute = (routePath) => {
  const article = articleLastmodByRoute.get(routePath);
  if (article) return article;
  if (routePath === "/") return newestArticle;
  if (routePath === "/bible-verses") return VERSES_HUB_LASTMOD;
  if (routePath === "/bible") return maxDate([BIBLE_TEXT_LASTMOD, newestByPillar.get("bible-guides") ?? BIBLE_TEXT_LASTMOD]);
  if (routePath.startsWith("/bible/")) {
    const [, , slug, chapter] = routePath.split("/");
    return maxDate([BIBLE_TEXT_LASTMOD, chapter ? chapterPageUpdated(slug, Number(chapter)) : BOOK_INTROS_UPDATED]);
  }
  const pillar = routePath.slice(1);
  if (newestByPillar.has(pillar)) return newestByPillar.get(pillar);
  if (["/daily-verse", "/random-bible-verse"].includes(routePath)) return VERSE_TOOLS_LASTMOD;
  if (routePath === "/privacy") return PRIVACY_LASTMOD;
  return STATIC_PAGES_LASTMOD;
};

const urls = [...new Set(routes)]
  .sort((a, b) => a.localeCompare(b))
  .map(
    (routePath) => `  <url>
    <loc>https://protestantguide.com${sitemapLocPath(routePath)}</loc>
    <lastmod>${lastmodForRoute(routePath)}</lastmod>
    <changefreq>${changefreq(routePath)}</changefreq>
    <priority>${priority(routePath)}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const outPath = path.join(root, "public/sitemap.xml");
fs.writeFileSync(outPath, xml);
console.log(`Wrote ${new Set(routes).size} URLs to public/sitemap.xml`);
