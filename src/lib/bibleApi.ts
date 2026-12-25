import { queryOptions } from "@tanstack/react-query";
import { bibleChapterPath } from "@/lib/bibleReferenceLink";
import { BIBLE_TRANSLATION_LABEL } from "@/data/bibleIndex";
import type { BibleBookMeta } from "@/data/bibleIndex";

export type BibleVerse = {
  verse: number;
  /** Poetry lines are separated by "\n". */
  text: string;
};

export type BibleChapterResponse = {
  reference: string;
  verses: BibleVerse[];
  translation: string;
};

/**
 * The chapter text already in the prerendered HTML (the server-rendered BibleChapterPage), read back
 * before hydration so a direct visit renders the same verses at once instead of fetching the JSON.
 */
export function readPrerenderedChapter(path: string): BibleChapterResponse | undefined {
  if (typeof document === "undefined") return undefined;
  const paras = document.querySelectorAll(`.scripture-text[data-chapter-path="${CSS.escape(path)}"] > p`);
  if (!paras.length) return undefined;
  const verses: BibleVerse[] = [];
  for (const p of paras) {
    const sup = p.querySelector("sup");
    const verse = Number(sup?.textContent);
    if (!sup || !Number.isFinite(verse)) return undefined;
    const clone = p.cloneNode(true) as HTMLElement;
    clone.querySelector("sup")?.remove();
    verses.push({ verse, text: clone.textContent ?? "" });
  }
  return { reference: "", verses, translation: BIBLE_TRANSLATION_LABEL };
}

/** Same WEB text the prerendered chapter HTML was built from (emitted at build time). */
async function fetchFromSite(book: BibleBookMeta, chapter: number): Promise<BibleChapterResponse> {
  const res = await fetch(`/bible-data/web/${book.slug}/${chapter}.json`);
  if (!res.ok || !res.headers.get("content-type")?.includes("json")) {
    throw new Error(`No local chapter ${book.slug}/${chapter}`);
  }
  return (await res.json()) as BibleChapterResponse;
}

async function fetchFromBibleApi(book: BibleBookMeta, chapter: number): Promise<BibleChapterResponse> {
  const ref = encodeURIComponent(`${book.name} ${chapter}`);
  const res = await fetch(`https://bible-api.com/${ref}?translation=web`);
  if (!res.ok) {
    throw new Error(`Could not load ${book.name} ${chapter}.`);
  }
  const data = (await res.json()) as {
    reference: string;
    verses: { verse: number; text: string }[];
  };
  return {
    reference: data.reference,
    verses: data.verses.map((v) => ({ verse: v.verse, text: v.text.trim() })),
    translation: BIBLE_TRANSLATION_LABEL,
  };
}

/**
 * Loads a chapter of the public-domain World English Bible from this site, falling back to
 * bible-api.com (dev server, or a deploy without the generated /bible-data/ files).
 */
export async function fetchBibleChapter(book: BibleBookMeta, chapter: number): Promise<BibleChapterResponse> {
  try {
    return await fetchFromSite(book, chapter);
  } catch {
    return fetchFromBibleApi(book, chapter);
  }
}

export const bibleChapterQuery = (book: BibleBookMeta, chapter: number) =>
  queryOptions({
    queryKey: ["bible-chapter", book.slug, chapter],
    queryFn: () => fetchBibleChapter(book, chapter),
    initialData: () => readPrerenderedChapter(bibleChapterPath(book.slug, chapter)),
    staleTime: 1000 * 60 * 60 * 24,
  });
