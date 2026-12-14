/**
 * Verify post-build prerender: #root has visible text, canonical, title.
 */
import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { PILLARS } from "../src/lib/pillars.ts";

const root = process.cwd();
const dist = path.join(root, "dist");

function htmlPath(routePath) {
  if (routePath === "/") return path.join(dist, "index.html");
  return path.join(dist, routePath.replace(/^\//, ""), "index.html");
}

function checkFile(routePath, minTextLen) {
  const fp = htmlPath(routePath);
  if (!fs.existsSync(fp)) {
    return { routePath, ok: false, issue: "missing_file" };
  }
  const html = fs.readFileSync(fp, "utf8");
  // Hydrated pages open the root as <div id="root" data-hydrate>.
  const open = /<div id="root"(?: data-hydrate)?>/.exec(html);
  const bodyEnd = html.lastIndexOf("</body>");
  const rootChunk =
    open && bodyEnd > open.index ? html.slice(open.index + open[0].length, bodyEnd) : "";
  const text = rootChunk.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < minTextLen) {
    return { routePath, ok: false, issue: `thin_root:${text.length}` };
  }
  if (!html.includes('rel="canonical"')) {
    return { routePath, ok: false, issue: "no_canonical" };
  }
  if (!html.includes("data-prerender-route") && !html.includes("static prerender (ssr)")) {
    return { routePath, ok: false, issue: "no_prerender_marker" };
  }
  for (const tag of ['name="robots"', 'property="og:url"', 'property="og:title"', 'rel="canonical"']) {
    const count = html.split(tag).length - 1;
    if (count !== 1) return { routePath, ok: false, issue: `duplicate_or_missing:${tag}:${count}` };
  }
  return { routePath, ok: true, textLen: text.length };
}

/** 404.html and client-only routes must be the empty SPA shell, never the prerendered home. */
function checkShells() {
  const files = ["404.html", "checkout/index.html", "payment-success/index.html", "quiz-results/index.html"];
  return files.map((rel) => {
    const fp = path.join(dist, rel);
    if (!fs.existsSync(fp)) return { routePath: rel, ok: false, issue: "missing_file" };
    const html = fs.readFileSync(fp, "utf8");
    if (!html.includes('<div id="root"></div>')) return { routePath: rel, ok: false, issue: "shell_not_empty" };
    return { routePath: rel, ok: true };
  });
}

const samples = [
  ...PROTESTANT_ARTICLES.slice(0, 3).map(articlePath),
  articlePath(PROTESTANT_ARTICLES.find((a) => a.slug === "seventh-day-adventist-tradition")),
  articlePath(PROTESTANT_ARTICLES.find((a) => a.slug === "main-protestant-denominations-explained")),
  ...PILLARS.map((p) => p.path),
  "/daily-verse",
  "/random-bible-verse",
  "/bible-verses",
  "/",
  "/about",
  "/editorial-team",
  "/terms",
  "/privacy",
  "/contact",
  "/donate",
  "/bible/genesis",
  "/bible/revelation",
  "/bible/genesis/1",
  "/bible/john/3",
  "/bible/revelation/22",
];

const missing = [];
for (const route of samples) {
  if (!route) continue;
  const min = route.startsWith("/bible/") && route.split("/").length > 3 ? 80 : 200;
  const r = checkFile(route, min);
  if (!r.ok) missing.push(r);
}
for (const shell of checkShells()) {
  if (!shell.ok) missing.push(shell);
}

const report = {
  ok: missing.length === 0,
  sampled: samples.filter(Boolean).length,
  failures: missing,
};

console.log(JSON.stringify(report, null, 2));
if (!report.ok) {
  console.error("Prerender audit FAILED — run npm run build (postbuild prerender).");
  process.exit(1);
}
console.log("Prerender audit PASSED.");
