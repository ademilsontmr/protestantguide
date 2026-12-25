import type { BibleBookMeta } from "@/data/bibleIndex";
import { getBibleBookIntro, getOutlineSection, type BibleBookIntro } from "@/data/bibleBookIntros";
import { getBibleChapterGuide } from "@/data/bibleChapterGuides";

/** Date the book introductions were last reviewed (book page dateModified). */
export const BOOK_INTROS_UPDATED = "2026-12-11";

export function bookPageTitle(book: BibleBookMeta): string {
  return `Book of ${book.name}: Summary, Outline & Chapters`;
}

export function bookPageDescription(book: BibleBookMeta): string {
  return (
    getBibleBookIntro(book.slug)?.summary ??
    `Read the book of ${book.name} online. ${book.chapters} chapters in the Protestant Bible (WEB).`
  );
}

export function rangeLabel(book: BibleBookMeta, from: number, to: number): string {
  if (book.chapters === 1) return book.name;
  return from === to ? `${book.name} ${from}` : `${book.name} ${from}–${to}`;
}

export type ChapterContext = {
  intro: BibleBookIntro;
  section: BibleBookIntro["outline"][number];
  sectionLabel: string;
  keyVerses: BibleBookIntro["keyVerses"];
};

/** The book summary, outline section and key passages that frame one chapter. */
export function getChapterContext(book: BibleBookMeta, chapter: number): ChapterContext | undefined {
  const intro = getBibleBookIntro(book.slug);
  if (!intro) return undefined;
  const section = getOutlineSection(intro, chapter);
  if (!section) return undefined;
  return {
    intro,
    section,
    sectionLabel: rangeLabel(book, section.from, section.to),
    keyVerses: intro.keyVerses.filter((k) => k.chapter === chapter),
  };
}

export function getChapterReflection(bookSlug: string, chapter: number) {
  return getBibleBookIntro(bookSlug)?.reflections?.chapters[chapter];
}

/** Date of the last real edit to what a chapter page adds around the Scripture text. */
export function chapterPageUpdated(bookSlug: string, chapter: number): string {
  const reflectionDate = getChapterReflection(bookSlug, chapter) && getBibleBookIntro(bookSlug)?.reflections?.updated;
  return [BOOK_INTROS_UPDATED, getBibleChapterGuide(bookSlug, chapter)?.updated ?? "", reflectionDate ?? ""].sort().at(-1)!;
}

/** Meta description for chapter pages without a hand-written guide. */
export function chapterPageDescription(book: BibleBookMeta, chapter: number): string {
  const fallback = `Read ${book.name} chapter ${chapter} online in the World English Bible (Protestant canon).`;
  const guide = getBibleChapterGuide(book.slug, chapter);
  if (guide) return guide.description;
  const reflection = getChapterReflection(book.slug, chapter);
  if (reflection) {
    return `Read ${book.name} ${chapter} in the World English Bible, with context and a short reflection: “${reflection.title}.”`.replace("?.”", "?”");
  }
  const ctx = getChapterContext(book, chapter);
  if (!ctx) return fallback;
  const text = `Read ${book.name} ${chapter} in the World English Bible, with context: part of “${ctx.section.title}” (${ctx.sectionLabel}).`;
  return text.length <= 158 ? text : fallback;
}

/** Chapter guides already written for this book, in chapter order. */
export function chapterGuidesForBook(book: BibleBookMeta): { chapter: number; heading: string }[] {
  const out: { chapter: number; heading: string }[] = [];
  for (let c = 1; c <= book.chapters; c++) {
    const g = getBibleChapterGuide(book.slug, c);
    if (g) out.push({ chapter: c, heading: g.heading });
  }
  return out;
}
