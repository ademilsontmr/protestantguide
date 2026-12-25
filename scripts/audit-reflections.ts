/**
 * Checks every chapter reflection: the focus verse exists, length is in range, no text repeats anywhere,
 * no stock devotional phrases, and each one names something from its own chapter.
 * Run: npx tsx scripts/audit-reflections.ts [--book slug]   (--book: that book only, chapters may be missing,
 * and each focus verse is printed beside its title)
 * Without --book, every book that has a file must cover all its chapters and be wired to its introduction.
 */
import fs from "fs";
import zlib from "zlib";
import path from "path";
import { pathToFileURL } from "url";
import { ALL_BOOK_INTROS } from "../src/data/bibleBookIntros/all";
import { BIBLE_BOOKS, BIBLE_BOOK_ORDER } from "../src/data/bibleIndex";
import type { BookReflections } from "../src/data/bibleReflections/types";

const bible: Record<string, { verses: { verse: number; text: string }[] }> = JSON.parse(
  zlib.gunzipSync(fs.readFileSync("data/web-bible-chapters.json.gz")).toString("utf8")
);
const listBook = process.argv.includes("--book") ? process.argv[process.argv.indexOf("--book") + 1] : "";
const dir = path.resolve("src/data/bibleReflections");
const STOCK = /in today's (fast-paced )?world|this chapter (reminds|teaches|invites|challenges) us|timeless|as we (read|reflect)|let us (remember|strive)|rich tapestry|delve|\*\*|\]\(/i;
const wordsOf = (s: string) => s.toLowerCase().match(/[a-z’']+/g) ?? [];
const plain = (s: string) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").toLowerCase();
const errors: string[] = [];
const seen = new Map<string, string>();
let count = 0;
let total = 0;

for (const slug of BIBLE_BOOK_ORDER) {
  const file = path.join(dir, `${slug}.ts`);
  if ((listBook && slug !== listBook) || !fs.existsSync(file)) continue;
  const reflections: BookReflections = (await import(pathToFileURL(file).href)).default;
  const missing = Array.from({ length: BIBLE_BOOKS[slug].chapters }, (_, i) => i + 1).filter((n) => !reflections.chapters[n]);
  if (listBook && missing.length) console.log(`Not written yet: ${missing.join(", ")}`);
  if (!listBook) {
    if (missing.length) errors.push(`${slug}: missing chapters ${missing.join(", ")}`);
    if (ALL_BOOK_INTROS.find((i) => i.slug === slug)?.reflections !== reflections) errors.push(`${slug}: not wired to bibleBookIntros/books/${slug}.ts`);
  }
  const book = plain(Object.entries(bible).filter(([k]) => k.startsWith(`${slug}/`)).flatMap(([, c]) => c.verses.map((v) => v.text)).join(" "));
  for (const [num, r] of Object.entries(reflections.chapters)) {
    const id = `${slug}/${num}`;
    count++;
    const verses = bible[id]?.verses;
    if (!verses || Number(num) > BIBLE_BOOKS[slug].chapters) {
      errors.push(`${id}: no such chapter`);
      continue;
    }
    const focus = verses.find((v) => v.verse === r.verse);
    if (!focus) errors.push(`${id}: no verse ${r.verse}`);
    if (listBook) console.log(`${num}:${r.verse} [${r.title}] ${focus?.text.replace(/\s+/g, " ")}`);
    const body = r.text.join(" ");
    const n = wordsOf(body).length;
    total += n;
    if (n < 90 || n > 200) errors.push(`${id}: ${n} words (expected 90–200)`);
    if (!r.ask.endsWith("?")) errors.push(`${id}: "ask" is not a question`);
    if (STOCK.test(`${r.title} ${body} ${r.ask}`)) errors.push(`${id}: stock phrase or Markdown`);
    const quotes = [...body.matchAll(/“([^”]+)”/g)].map((m) => m[1].replace(/[.,?!]+$/, ""));
    for (const q of quotes) if (!book.includes(plain(q))) errors.push(`${id}: quotation not in the WEB text: “${q}”`);

    const w = wordsOf(body);
    for (let i = 0; i + 8 <= w.length; i++) {
      const gram = w.slice(i, i + 8).join(" ");
      const other = seen.get(gram);
      if (other && other !== id) errors.push(`${id}: repeats “${gram}” from ${other}`);
      seen.set(gram, id);
    }
    for (const s of [r.title, r.ask]) {
      if (seen.has(s) && seen.get(s) !== id) errors.push(`${id}: "${s}" also used in ${seen.get(s)}`);
      seen.set(s, id);
    }
    // At least four names or uncommon words must come from this chapter's own text.
    const own = new Set(wordsOf(verses.map((v) => v.text).join(" ")).filter((x) => x.length > 4));
    const shared = new Set(w.filter((x) => own.has(x)));
    if (shared.size < 4) errors.push(`${id}: only ${shared.size} words in common with its chapter`);
  }
}
if (errors.length) {
  console.error(`Reflection audit FAILED (${errors.length}):\n  ${errors.slice(0, 40).join("\n  ")}`);
  process.exit(1);
}
console.log(`Reflection audit PASSED: ${count} chapters, ${count ? Math.round(total / count) : 0} words on average.`);
