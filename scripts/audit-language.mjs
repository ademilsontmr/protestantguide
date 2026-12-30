/**
 * How many published texts sound like a machine? Changes nothing.
 *
 *   npx tsx scripts/audit-language.mjs              the summary, and the worst of each group
 *   npx tsx scripts/audit-language.mjs list         every text, the worst first: level | score | mold % | habits | address
 *   npx tsx scripts/audit-language.mjs show <slug>  every habit found in one text
 *
 * "Mold" is the share of sentences that, without names and numbers, are the same in 4 texts or more: text filled in from a
 * form. The score orders the revision. It is an estimate: a person has to read the page before it is rewritten.
 */
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { findHabits, plainText, sentences } from "./natural-language.mjs";

const pages = PROTESTANT_ARTICLES.map((a) => ({ slug: `${a.pillar}/${a.slug}`, group: a.pillar, paragraphs: [...a.blocks.flatMap((b) => (b.type === "p" ? [b.text] : b.items ?? [])), ...(a.faq ?? []).map((f) => f.a)].map(plainText) })).filter((p) => p.paragraphs.length > 3);

const shape = (s) => s.replace(/(?<![\p{L}])\p{Lu}[\p{L}'’.]*(?:(?: (?:of|the|and|de|da|do|dos|das|e))* \p{Lu}[\p{L}'’]*)*/gu, "N").replace(/\d+/g, "0");
const long = (p) => p.paragraphs.flatMap(sentences).filter((s) => s.split(" ").length >= 6);
const inTexts = new Map();
for (const p of pages) for (const s of new Set(long(p).map(shape))) inTexts.set(s, (inTexts.get(s) ?? 0) + 1);
for (const p of pages) {
  const all = long(p);
  p.mold = all.filter((s) => inTexts.get(shape(s)) >= 4).length / Math.max(1, all.length);
  p.habits = findHabits(p.paragraphs);
  p.words = p.paragraphs.join(" ").split(" ").length;
  p.rate = (p.habits.length / p.words) * 1000;
  p.score = Math.round(p.mold * 100 + p.rate * 10);
  p.level = p.mold >= 0.3 || p.rate >= 8 ? "heavy" : p.mold >= 0.15 || p.rate >= 3 ? "some" : "fine";
}
pages.sort((a, b) => b.score - a.score);
const [command, slug] = process.argv.slice(2);
const line = (p) => `${p.score} | mold ${Math.round(p.mold * 100)}% | ${p.habits.length} habits in ${p.words} words | ${p.slug}`;
if (command === "show") {
  const p = pages.find((x) => x.slug === slug);
  if (!p) throw new Error(`No text ${slug}`);
  console.log(line(p));
  for (const h of p.habits) console.log(`  ${h.kind}: ${h.text}`);
} else if (command === "list") console.log(pages.map((p) => `${p.level} | ${line(p)}`).join("\n"));
else {
  for (const name of new Set(pages.map((p) => p.group))) {
    const g = pages.filter((p) => p.group === name), n = (level) => g.filter((p) => p.level === level).length;
    console.log(`\n${name}: ${g.length}. Heavy: ${n("heavy")}. Some: ${n("some")}. Fine: ${n("fine")}.\n${g.slice(0, 4).map((p) => `  ${line(p)}`).join("\n")}`);
  }
  const kinds = {};
  for (const p of pages) for (const h of p.habits) kinds[h.kind] = (kinds[h.kind] ?? 0) + 1;
  console.log(`\nHabits in ${pages.length} texts:`, kinds);
}
