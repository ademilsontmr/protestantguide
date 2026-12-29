/**
 * Copies the text of the 365 daily verses (src/data/scriptureVerses.ts) from data/web-bible-chapters.json.gz.
 * The references stay: to change a verse of the day, change its reference there and run npm run generate:scripture-pool.
 */
import fs from "node:fs";
import zlib from "node:zlib";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";

const FILE = "src/data/scriptureVerses.ts";
const bible = JSON.parse(zlib.gunzipSync(fs.readFileSync("data/web-bible-chapters.json.gz")));
const slugs = new Map(listBibleBooks().map((b) => [b.name, b.slug]));
let changed = 0;
const next = fs.readFileSync(FILE, "utf8").replace(/reference: "(.+) (\d+):(\d+)",\n(\s+)text: "(?:[^"\\]|\\.)*"/g, (all, book, chapter, verse, indent) => {
  const text = bible[`${slugs.get(book) ?? slugs.get(book.replace(/^Psalm$/, "Psalms"))}/${chapter}`]?.verses.find((v) => v.verse === Number(verse))?.text;
  if (!text) throw new Error(`There is no ${book} ${chapter}:${verse}`);
  const now = `reference: "${book} ${chapter}:${verse}",\n${indent}text: ${JSON.stringify(text.replace(/\s+/g, " "))}`;
  if (now !== all) changed++;
  return now;
});
fs.writeFileSync(FILE, next);
console.log(`${FILE}: ${changed} verses updated`);
