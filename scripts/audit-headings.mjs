/**
 * Heading outline audit for the prerendered site in dist/.
 *
 * Rules (per page):
 *   - exactly one <h1>, and it is the first heading on the page;
 *   - no skipped levels going down (h2 → h4 is an error; h4 → h2 is fine);
 *   - no empty headings;
 *   - no headings in site chrome: <nav>, or the site-level <header>/<footer>
 *     (a <header> inside <main>/<article>/<section> is page content and is fine).
 *
 * Run: npm run audit:headings            (summary, exits 1 on errors)
 *      npm run audit:headings -- --verbose  (every issue)
 *      npm run audit:headings -- --outline /bible/john/3/  (print one page's outline)
 */
import fs from "fs";
import path from "path";

const DIST = path.join(process.cwd(), "dist");
const args = process.argv.slice(2);
const verbose = args.includes("--verbose");
const outlineIdx = args.indexOf("--outline");
const outlinePath = outlineIdx >= 0 ? args[outlineIdx + 1] : null;

function htmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "assets" || entry.name === "article-data" || entry.name === "og") continue;
      htmlFiles(full, out);
    } else if (entry.name.endsWith(".html")) {
      out.push(full);
    }
  }
  return out;
}

function routeOf(file) {
  const rel = "/" + path.relative(DIST, file).split(path.sep).join("/");
  return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel;
}

function stripTags(s) {
  return s
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

/** Headings in document order, each tagged with the site-chrome element (header/nav/footer) it sits in, if any. */
const CONTENT = new Set(["main", "article", "section", "aside"]);

/** nav anywhere is chrome; header/footer are chrome only at site level (not inside page content). */
function chromeOf(stack) {
  if (stack.includes("nav")) return "nav";
  for (let i = stack.length - 1; i >= 0; i--) {
    const tag = stack[i];
    if (tag !== "header" && tag !== "footer") continue;
    if (!stack.slice(0, i).some((t) => CONTENT.has(t))) return tag;
  }
  return null;
}

export function extractHeadings(html) {
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<template[\s\S]*?<\/template>/gi, "");
  const re = /<(\/?)(header|nav|footer|main|article|section|aside)\b[^>]*>|<h([1-6])\b[^>]*>([\s\S]*?)<\/h\3>/gi;
  const stack = [];
  const out = [];
  let m;
  while ((m = re.exec(body))) {
    if (m[2]) {
      const tag = m[2].toLowerCase();
      if (m[1]) {
        const i = stack.lastIndexOf(tag);
        if (i >= 0) stack.splice(i);
      } else {
        stack.push(tag);
      }
      continue;
    }
    out.push({ level: Number(m[3]), text: stripTags(m[4]), within: chromeOf(stack) });
  }
  return out;
}

export function checkHeadings(headings) {
  const issues = [];
  const h1s = headings.filter((h) => h.level === 1);
  if (h1s.length === 0) issues.push({ code: "no_h1", detail: "page has no <h1>" });
  if (h1s.length > 1) issues.push({ code: "multiple_h1", detail: h1s.map((h) => h.text).join(" | ") });
  const firstContent = headings.find((h) => !h.within);
  if (h1s.length && firstContent && firstContent.level !== 1) {
    issues.push({ code: "h1_not_first", detail: `first heading is h${firstContent.level} "${firstContent.text}"` });
  }
  let prev = 0;
  for (const h of headings) {
    if (!h.text) issues.push({ code: "empty_heading", detail: `empty h${h.level}` });
    if (h.within) {
      issues.push({ code: "heading_in_chrome", detail: `h${h.level} "${h.text}" inside <${h.within}>` });
      continue;
    }
    if (prev && h.level > prev + 1) {
      issues.push({ code: "skipped_level", detail: `h${prev} → h${h.level} "${h.text}"` });
    }
    prev = h.level;
  }
  return issues;
}

/** Group routes so the summary reads by page template, not 1,500 lines. */
function templateOf(route) {
  if (route === "/") return "/";
  if (/^\/bible\/[^/]+\/\d+\/$/.test(route)) return "/bible/:book/:chapter/";
  if (/^\/bible\/[^/]+\/$/.test(route)) return "/bible/:book/";
  const parts = route.split("/").filter(Boolean);
  if (parts.length === 2 && !route.endsWith(".html")) return `/${parts[0]}/:slug/`;
  return route;
}

const files = htmlFiles(DIST);

if (outlinePath) {
  const file = path.join(DIST, outlinePath, outlinePath.endsWith(".html") ? "" : "index.html");
  for (const h of extractHeadings(fs.readFileSync(file, "utf8"))) {
    const where = h.within ? `  [${h.within}]` : "";
    console.log(`${"  ".repeat(h.level - 1)}h${h.level} ${h.text}${where}`);
  }
  process.exit(0);
}

const byCode = new Map();
const byTemplate = new Map();
let pagesWithIssues = 0;
let clientOnly = 0;
for (const file of files) {
  const route = routeOf(file);
  if (route === "/404.html") continue;
  const html = fs.readFileSync(file, "utf8");
  // Client-only routes (checkout, results…) ship an empty #root: their headings exist only after JS runs.
  if (/<div id="root">\s*<\/div>/.test(html)) {
    clientOnly++;
    continue;
  }
  const issues = checkHeadings(extractHeadings(html));
  if (!issues.length) continue;
  pagesWithIssues++;
  const tpl = templateOf(route);
  for (const issue of issues) {
    const key = issue.code;
    if (!byCode.has(key)) byCode.set(key, []);
    byCode.get(key).push({ route, ...issue });
    const tkey = `${tpl}  ${issue.code}`;
    byTemplate.set(tkey, (byTemplate.get(tkey) ?? 0) + 1);
  }
}

console.log(
  `Heading audit: ${files.length} HTML files (${clientOnly} client-only, skipped), ${pagesWithIssues} with issues.`
);
if (byTemplate.size) {
  console.log("\nBy template:");
  for (const [k, n] of [...byTemplate].sort()) console.log(`  ${String(n).padStart(5)}  ${k}`);
  console.log("\nExamples:");
  for (const [code, list] of byCode) {
    const shown = verbose ? list : list.slice(0, 3);
    for (const i of shown) console.log(`  [${code}] ${i.route}  ${i.detail}`);
    if (!verbose && list.length > 3) console.log(`  [${code}] … ${list.length - 3} more`);
  }
  process.exitCode = 1;
}
