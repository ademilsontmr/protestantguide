import type { BookReflections } from "../bibleReflections/types";

/**
 * Original introductions for the 66 Bible book pages (/bible/<book>/), also used for the
 * "About this book" context block on every chapter page. Prose is plain text, no Markdown.
 * Any Scripture quoted must be from the World English Bible (WEB).
 */
export type BibleBookIntro = {
  slug: string;
  /** Per-chapter reflections (src/data/bibleReflections), loaded together with the book. */
  reflections?: BookReflections;
  /** One or two sentences, 110–158 characters: meta description and chapter-page summary. */
  summary: string;
  /** Two or three paragraphs, 180–320 words in total. */
  overview: string[];
  /** Quick facts. Present traditional Protestant views and note real scholarly debate fairly. */
  facts: {
    author: string;
    date: string;
    /** E.g. "Law (Torah)", "History", "Wisdom and poetry", "Major prophet", "Gospel", "Pauline letter". */
    genre: string;
    audience: string;
  };
  /** Three or four main themes. */
  themes: { title: string; text: string }[];
  /**
   * Outline in contiguous chapter ranges covering 1..chapters exactly, in order, no gaps or overlaps.
   * 3–8 sections for most books; one-chapter books use a single section from 1 to 1.
   */
  outline: { from: number; to: number; title: string; text: string }[];
  /** Three or four key passages; chapter must exist in the book. */
  keyVerses: { ref: string; chapter: number; note: string }[];
  /** How Christ / the gospel is seen in this book, from a Protestant reading. 50–110 words. */
  christ: string;
  /** Practical advice for a first-time reader. 40–90 words. */
  readingTip: string;
};
