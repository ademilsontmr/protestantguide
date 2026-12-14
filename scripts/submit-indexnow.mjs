/**
 * Submit every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver...).
 * Run after the deploy is live: npm run indexnow
 * The key file public/<key>.txt must be reachable at https://protestantguide.com/<key>.txt.
 */
import fs from "fs";
import path from "path";

const HOST = "protestantguide.com";
const KEY = "90817dc16a5f4e91f106f0bb2c41f02e";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10000;

const xml = fs.readFileSync(path.join(process.cwd(), "public/sitemap.xml"), "utf8");
// Optional arguments, e.g. `npm run indexnow -- /bible/ /prayers/new-year-prayer/`: path prefixes select
// sitemap URLs; full https:// URLs are sent as given (use for redirected or removed pages, not in the sitemap).
const args = process.argv.slice(2);
const prefixes = args.filter((a) => a.startsWith("/"));
const extra = args.filter((a) => a.startsWith(`https://${HOST}/`));
const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const urls = [
  ...new Set([
    ...(args.length && !prefixes.length
      ? []
      : sitemapUrls.filter((u) => !prefixes.length || prefixes.some((p) => new URL(u).pathname.startsWith(p)))),
    ...extra,
  ]),
];
if (!urls.length) throw new Error("No <loc> entries found in public/sitemap.xml");

const keyRes = await fetch(KEY_LOCATION);
const keyBody = keyRes.ok ? (await keyRes.text()).trim() : "";
if (keyBody !== KEY) {
  throw new Error(`Key file not live at ${KEY_LOCATION} (status ${keyRes.status}). Deploy first.`);
}

for (let i = 0; i < urls.length; i += BATCH) {
  const urlList = urls.slice(i, i + BATCH);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  console.log(`IndexNow: ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }
}
