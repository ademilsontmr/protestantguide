/** Prints the WEB text of Bible chapters: npx tsx scripts/print-chapter.ts exodus 1-5 */
import fs from "fs";
import zlib from "zlib";
const [slug, range = "1"] = process.argv.slice(2);
const [from, to = from] = range.split("-").map(Number);
const bible = JSON.parse(zlib.gunzipSync(fs.readFileSync("data/web-bible-chapters.json.gz")).toString("utf8"));
for (let n = from; n <= to; n++) {
  const c = bible[`${slug}/${n}`];
  if (!c) throw new Error(`No ${slug}/${n}`);
  console.log(`## ${slug} ${n}\n${c.verses.map((v: { verse: number; text: string }) => `${v.verse} ${v.text.replace(/\s+/g, " ").trim()}`).join(" ")}`);
}
