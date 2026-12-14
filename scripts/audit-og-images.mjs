/**
 * Every prerendered page must declare exactly one og:image and one twitter:image, pointing at a file
 * that exists in dist/. Pages covered by src/lib/ogImage.ts must use their own card, not the default.
 * Run after generate-og-images.mjs: npx tsx scripts/audit-og-images.mjs
 */
import fs from "fs";
import path from "path";
import { SITE_URL } from "../src/lib/site.ts";
import { hasOgImage } from "../src/lib/ogImage.ts";

const distDir = path.join(process.cwd(), "dist");
const SKIP = new Set(["404.html"]);

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "og" && entry.name !== "assets") yield* htmlFiles(full);
    } else if (entry.name === "index.html") yield full;
  }
}

const metaValues = (html, attr, key) =>
  [...html.matchAll(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*>`, "g"))].map(
    (m) => m[0].match(/content="([^"]*)"/)?.[1] ?? ""
  );

const errors = [];
let own = 0;
let pages = 0;
for (const file of htmlFiles(distDir)) {
  if (SKIP.has(path.basename(file))) continue;
  pages++;
  const route = `/${path.relative(distDir, path.dirname(file)).split(path.sep).join("/")}`.replace(/\/$/, "") || "/";
  const html = fs.readFileSync(file, "utf8");
  for (const [attr, key] of [["property", "og:image"], ["name", "twitter:image"]]) {
    const values = metaValues(html, attr, key);
    if (values.length !== 1) {
      errors.push(`${route}: ${values.length} ${key} tags`);
      continue;
    }
    const url = values[0];
    if (!url.startsWith(`${SITE_URL}/`)) {
      errors.push(`${route}: ${key} is not on ${SITE_URL}: ${url}`);
      continue;
    }
    const local = path.join(distDir, url.slice(SITE_URL.length));
    if (!fs.existsSync(local)) errors.push(`${route}: ${key} file missing: ${url}`);
    if (key === "og:image") {
      const isOwn = url.includes("/og/");
      if (hasOgImage(route) && !isOwn) errors.push(`${route}: should use its own card, got ${url}`);
      if (isOwn) own++;
    }
  }
}

if (errors.length) {
  console.error(`OG image audit FAILED (${errors.length}):`);
  for (const e of errors.slice(0, 40)) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`OG image audit PASSED: ${pages} pages, ${own} with their own card, ${pages - own} on the default image.`);
