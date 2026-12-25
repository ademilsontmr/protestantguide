/**
 * An original devotional reflection for one Bible chapter, shown below the Scripture text.
 * Rule for writers: it must only make sense for this chapter. Name its people and events, start from the
 * focus verse, and never fill a gap with a paragraph that would fit elsewhere: leave the chapter out instead.
 * Prose is plain text. Do not quote other translations; the page prints the focus verse from the WEB text.
 * Checked by scripts/audit-reflections.ts.
 */
export type ChapterReflection = {
  title: string;
  /** Focus verse, printed above the reflection. */
  verse: number;
  text: string[];
  /** One concrete question to take away. */
  ask: string;
};

export type BookReflections = {
  /** ISO date these reflections were last edited (sitemap lastmod and dateModified of the chapters below). */
  updated: string;
  chapters: Record<number, ChapterReflection>;
};
