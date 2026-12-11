/**
 * Validates src/data/bibleBookIntros: every book present, outline covers all chapters,
 * key verse chapters exist, lengths in range. Run: npx tsx scripts/audit-book-intros.ts
 */
import { BIBLE_BOOKS, BIBLE_BOOK_ORDER } from "../src/data/bibleIndex";
import { ALL_BOOK_INTROS } from "../src/data/bibleBookIntros/all";

const BIBLE_BOOK_INTROS = Object.fromEntries(ALL_BOOK_INTROS.map((i) => [i.slug, i]));

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const errors: string[] = [];
const warnings: string[] = [];
let total = 0;

for (const slug of BIBLE_BOOK_ORDER) {
  const book = BIBLE_BOOKS[slug];
  const intro = BIBLE_BOOK_INTROS[slug];
  if (!intro) {
    errors.push(`${slug}: missing intro`);
    continue;
  }
  const e = (m: string) => errors.push(`${slug}: ${m}`);
  const w = (m: string) => warnings.push(`${slug}: ${m}`);
  if (intro.slug !== slug) e(`slug mismatch "${intro.slug}"`);
  if (intro.summary.length < 100 || intro.summary.length > 158) e(`summary ${intro.summary.length} chars`);
  const ow = intro.overview.reduce((n, p) => n + words(p), 0);
  if (ow < 150 || ow > 360) w(`overview ${ow} words`);
  if (intro.themes.length < 3 || intro.themes.length > 4) e(`themes ${intro.themes.length}`);
  if (intro.keyVerses.length < 3 || intro.keyVerses.length > 4) e(`keyVerses ${intro.keyVerses.length}`);
  for (const k of intro.keyVerses) if (k.chapter < 1 || k.chapter > book.chapters) e(`key verse ${k.ref} chapter ${k.chapter}`);
  let next = 1;
  for (const s of intro.outline) {
    if (s.from !== next || s.to < s.from) e(`outline gap/overlap at "${s.title}" (${s.from}-${s.to}, expected from ${next})`);
    next = s.to + 1;
  }
  if (next !== book.chapters + 1) e(`outline ends at ${next - 1}, book has ${book.chapters}`);
  const cw = words(intro.christ);
  if (cw < 40 || cw > 130) w(`christ ${cw} words`);
  const all = [
    intro.summary, ...intro.overview, ...Object.values(intro.facts),
    ...intro.themes.flatMap((t) => [t.title, t.text]),
    ...intro.outline.flatMap((o) => [o.title, o.text]),
    ...intro.keyVerses.flatMap((k) => [k.ref, k.note]), intro.christ, intro.readingTip,
  ];
  if (all.some((s) => /\*\*|\]\(|\bNIV\b|\bESV\b|\bKJV\b/.test(s))) w("Markdown or other translation named");
  const tw = words(all.join(" "));
  total += tw;
  if (tw < 380) w(`only ${tw} words in total`);
}
for (const slug of Object.keys(BIBLE_BOOK_INTROS)) if (!BIBLE_BOOKS[slug]) errors.push(`${slug}: not a book`);

console.log(`Book intros: ${Object.keys(BIBLE_BOOK_INTROS).length}/66, ${total} words.`);
for (const m of warnings) console.log(`  warn  ${m}`);
for (const m of errors) console.log(`  ERROR ${m}`);
if (errors.length) {
  console.log("Book intro audit FAILED.");
  process.exit(1);
}
console.log("Book intro audit PASSED.");
