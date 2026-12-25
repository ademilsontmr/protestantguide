/**
 * Picks the reading guides shown under the chapter navigation of every Bible chapter page.
 * Order: guides whose title names the chapter, guides that cite it, guides that cite the same book
 * (nearest chapters first), then general study helps. The label on each card says which one it is.
 */
import { listBibleBooks } from "../../src/lib/bibleBooks.ts";
import { SCRIPTURE_REFERENCE_REGEX, resolveBookSlug } from "../../src/lib/bibleReferenceLink.ts";
import { BIBLE_CHAPTER_GUIDES } from "../../src/data/bibleChapterGuides.ts";
import { articlePath } from "../../src/data/articleTypes.ts";
import { computeReadMinutes } from "../../src/lib/readMinutes.ts";

const PER_CHAPTER = 4;
/** Same-book links are looser, so they never fill the whole block. */
const MAX_SAME_BOOK = 2;
export const READING_TIERS = { about: 0, cites: 1, book: 2, study: 3 };

/** Shown when too few guides cite the chapter or its book. */
const STUDY_HELPS = [
  "bible-study/how-to-study-a-bible-passage",
  "bible-study/chapter-by-chapter-bible-study-method",
  "bible-study/how-to-study-bible-by-book",
  "bible-study/major-bible-characters-study-guide",
  "bible-guides/66-books-of-the-bible",
];

const books = listBibleBooks();
const chaptersOf = new Map(books.map((b) => [b.slug, b.chapters]));

/** Map of "book/chapter" → number of citations in a text. */
function citations(text) {
  const found = new Map();
  SCRIPTURE_REFERENCE_REGEX.lastIndex = 0;
  for (const [, name, number] of text.matchAll(SCRIPTURE_REFERENCE_REGEX)) {
    if (!/^[A-Z1-3]/.test(name)) continue; // "acts 2 people" is not a reference
    const slug = resolveBookSlug(name);
    const total = chaptersOf.get(slug);
    // "Jude 3" is a verse: one-chapter books are cited without a chapter number.
    const chapter = total === 1 ? 1 : Number(number);
    if (!total || chapter < 1 || chapter > total) continue;
    const key = `${slug}/${chapter}`;
    found.set(key, (found.get(key) ?? 0) + 1);
  }
  return found;
}

const plainText = (article) =>
  [...article.blocks.flatMap((b) => b.items ?? [b.text]), ...(article.faq ?? []).flatMap((f) => [f.q, f.a])]
    .join("\n")
    .replace(/\]\([^)]*\)/g, "]");

export function buildChapterReading(articles) {
  const keyOf = (a) => `${a.pillar}/${a.slug}`;
  // Reading plans list hundreds of chapters without discussing them.
  const indexed = articles
    .filter((a) => !/reading-plan/.test(a.slug))
    .map((a) => ({ a, title: citations(a.title), body: citations(plainText(a)) }));
  const byKey = new Map(articles.map((a) => [keyOf(a), a]));
  const helps = STUDY_HELPS.map((k) => {
    const a = byKey.get(k);
    if (!a) throw new Error(`chapter-reading: unknown study help ${k}`);
    return a;
  });

  const guides = [];
  const guideIndex = new Map();
  const indexOf = (a) => {
    if (!guideIndex.has(a)) {
      guideIndex.set(a, guides.length);
      guides.push({ path: articlePath(a), title: a.title, minutes: computeReadMinutes(a.blocks) });
    }
    return guideIndex.get(a);
  };

  const chapters = {};
  for (const book of books) {
    const inBook = indexed
      .map((entry) => ({
        ...entry,
        spots: [...entry.body].filter(([k]) => k.startsWith(`${book.slug}/`)).map(([k, n]) => [Number(k.split("/")[1]), n]),
      }))
      .filter((e) => e.spots.length);
    for (let n = 1; n <= book.chapters; n++) {
      const key = `${book.slug}/${n}`;
      const already = new Set((BIBLE_CHAPTER_GUIDES[key]?.related ?? []).map((r) => r.path.replace(/^\/|\/$/g, "")));
      const picked = [];
      const add = (tier, list, max = PER_CHAPTER) => {
        const limit = Math.min(PER_CHAPTER, picked.length + max);
        for (const a of list) {
          if (picked.length >= limit) return;
          if (already.has(keyOf(a))) continue;
          already.add(keyOf(a));
          picked.push([indexOf(a), tier]);
        }
      };
      const ranked = (list, score) =>
        list
          .map((e) => [e.a, score(e)])
          .filter(([, s]) => s > 0)
          .sort((x, y) => y[1] - x[1] || x[0].slug.localeCompare(y[0].slug))
          .map(([a]) => a);
      add(READING_TIERS.about, indexed.filter((e) => e.title.has(key)).map((e) => e.a));
      add(READING_TIERS.cites, ranked(indexed, (e) => e.body.get(key) ?? 0));
      add(
        READING_TIERS.book,
        ranked(inBook, (e) => e.spots.reduce((sum, [c, count]) => sum + count / (1 + Math.abs(c - n)), 0)),
        MAX_SAME_BOOK
      );
      add(READING_TIERS.study, helps);
      chapters[key] = picked;
    }
  }
  return { guides, chapters };
}
