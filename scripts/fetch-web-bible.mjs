/**
 * Builds data/web-bible-chapters.json.gz, the single source of WEB Scripture text for the prerendered chapter HTML and the
 * /bible-data/ JSON the chapter page reads in the browser, from the publisher's own files (scripts/lib/official-web-bible.mjs).
 * Run: npm run fetch:web-bible, then npm run -s daily audit-quotes, to see the articles that quote a verse that changed.
 */
import fs from "node:fs";
import zlib from "node:zlib";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";
import { differences, download, officialBible } from "./lib/official-web-bible.mjs";
import { validateWebBible } from "./lib/validate-web-bible.mjs";

const out = "data/web-bible-chapters.json.gz";
const bible = officialBible(await download(), listBibleBooks(), BIBLE_TRANSLATION_LABEL);
const { chapters, verses } = validateWebBible(bible);
const changed = fs.existsSync(out) ? differences(JSON.parse(zlib.gunzipSync(fs.readFileSync(out))), bible) : [];
fs.writeFileSync(out, zlib.gzipSync(JSON.stringify(bible), { level: 9 }));
console.log(`Wrote ${out}: ${chapters} chapters, ${verses} verses, ${changed.length} changed`);
for (const d of changed.slice(0, 20)) console.log(`${d.ref}\n  before: ${d.ours}\n  now:    ${d.official}`);
