/**
 * Compares the Bible of the site with its publisher, eBible.org: every verse of data/web-bible-chapters.json.gz, one chapter
 * of each book as the site serves it, and the quotations of the articles. Run: npm run check:bible [-- status.json]
 * With a file, the result goes there for the control panel. Ends with an error when something differs (docs/daily.md).
 */
import fs from "node:fs";
import zlib from "node:zlib";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { differences, download, officialBible } from "./lib/official-web-bible.mjs";

const SITE = "https://protestantguide.com";
const message = (e) => String(e?.message ?? e).slice(0, 200);

/** One chapter of each book, another one every week, so that all of them come round. */
export const sample = (books, t) => books.map((b) => `${b.slug}/${(Math.floor(t / 6048e5) % b.chapters) + 1}`);

export async function compare({ ours, books, translation = "WEB", quotes, t = Date.now(), fetcher = fetch, wait }) {
  const status = { t: new Date(t).toISOString(), verses: Object.values(ours).reduce((n, c) => n + c.verses.length, 0), changed: 0, examples: [], live: 0, liveBad: [], quotes: [], errors: [] };
  const attempt = async (f) => { try { await f(); } catch (e) { status.errors.push(message(e)); } };
  await Promise.all([
    attempt(async () => {
      const found = differences(ours, officialBible(await download(fetcher, wait), books, translation));
      status.changed = found.length;
      status.examples = found.slice(0, 12);
    }),
    attempt(async () => {
      const failed = [];
      await Promise.all(sample(books, t).map(async (key) => {
        try {
          const r = await fetcher(`${SITE}/bible-data/web/${key}.json`, { signal: AbortSignal.timeout(30_000) });
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          if (JSON.stringify((await r.json()).verses) !== JSON.stringify(ours[key].verses)) status.liveBad.push(key);
          status.live++;
        } catch (e) { failed.push(`${key}: ${message(e)}`); }
      }));
      if (failed.length) throw new Error(`${failed.length} chapters did not open on the site (${failed[0]})`);
    }),
    attempt(async () => { status.quotes = await quotes(); }),
  ]);
  return status;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { listBibleBooks } = await import("../src/lib/bibleBooks.ts");
  const status = await compare({
    ours: JSON.parse(zlib.gunzipSync(fs.readFileSync("data/web-bible-chapters.json.gz"))),
    books: listBibleBooks(),
    quotes: () => execFileSync("npx", ["tsx", "scripts/daily.mjs", "audit-quotes"], { encoding: "utf8" }).split("\n").filter(Boolean).slice(0, 20),
  });
  if (process.argv[2]) fs.writeFileSync(process.argv[2], `${JSON.stringify(status)}\n`);
  console.log(JSON.stringify(status, null, 2));
  const bad = status.changed || status.liveBad.length || status.quotes.length || status.errors.length;
  console.log(bad ? "Something differs from the official text" : `All ${status.verses} verses are equal to the official text`);
  process.exitCode = bad ? 1 : 0;
}
