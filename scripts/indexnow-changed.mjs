// Tells IndexNow (Bing and others) which pages are new or updated, whoever published them.
// Compares the live sitemap with the one of the last accepted notice, kept in the file given. Usage: node scripts/indexnow-changed.mjs state.json [--dry-run]
// A page counts as updated when its <lastmod> changes. The first run sends only the pages of the last seven days.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const SITE = "https://protestantguide.com";
const KEY = "90817dc16a5f4e91f106f0bb2c41f02e";
const file = process.argv[2], dry = process.argv.includes("--dry-run");

const get = async (path) => {
  const r = await fetch(`${SITE}${path}`, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.text();
};
const now = Object.fromEntries([...(await get("/sitemap.xml")).matchAll(/<url>.*?<\/url>/gs)]
  .map(([u]) => [u.match(/<loc>\s*([^<\s]+)/)?.[1], u.match(/<lastmod>\s*([^<\s]+)/)?.[1] ?? ""])
  .filter(([u]) => u?.startsWith(`${SITE}/`)));
const total = Object.keys(now).length;
if (!total) throw new Error("The live sitemap has no pages");

const old = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;
const week = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
const urls = Object.keys(now).filter((u) => (old ? !(u in old) || old[u] !== now[u] : now[u] >= week));
console.log(`${total} pages, ${urls.length} new or updated`);
urls.slice(0, 20).forEach((u) => console.log(`  ${u}`));
if (dry) process.exit(0);

if (urls.length) {
  if ((await get(`/${KEY}.txt`)).trim() !== KEY) throw new Error("The key file is not live");
  for (let i = 0; i < urls.length; i += 10000) {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: "protestantguide.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
    });
    console.log(`IndexNow: HTTP ${r.status}`);
    // Refused: the state stays as it was, and the next run sends the same pages again.
    if (r.status !== 200 && r.status !== 202) throw new Error(await r.text());
  }
}
writeFileSync(file, JSON.stringify(now) + "\n");
