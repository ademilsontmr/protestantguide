import type { BibleBookMeta } from "@/data/bibleIndex";
import { ARTICLE_CATALOG } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { listBibleBooks, testamentLabel } from "@/lib/bibleBooks";
import { PILLARS } from "@/lib/pillars";

export {
  HOME_PAGE_KEYWORDS,
  STATIC_PAGE_KEYWORDS,
  getStaticPageKeywords,
} from "@/lib/staticPageKeywords";

import { HOME_PAGE_KEYWORDS, STATIC_PAGE_KEYWORDS } from "@/lib/staticPageKeywords";

export function bibleIndexPageKeywords(): string {
  return "Holy Bible online WEB, 66 books Protestant reader, chapter navigation Scripture, read Bible free English";
}

export function bibleBookPageKeywords(book: BibleBookMeta): string {
  const testament = testamentLabel(book.testament);
  return `${book.name} Bible book chapters, read ${book.name} online WEB, ${book.slug} ${testament} Protestant, ${book.name} all chapters`;
}

export function bibleChapterPageKeywords(book: BibleBookMeta, chapter: number): string {
  return `${book.name} ${chapter} WEB, read ${book.name} chapter ${chapter}, ${book.slug} ch ${chapter} Protestant Bible, ${book.name} ${chapter} online`;
}

export type PageKeywordEntry = { path: string; keywords: string };

/** Every indexable route's meta keywords (for audits). */
export function collectAllPageKeywordEntries(): PageKeywordEntry[] {
  const entries: PageKeywordEntry[] = [
    { path: "/", keywords: HOME_PAGE_KEYWORDS },
    { path: "/bible", keywords: bibleIndexPageKeywords() },
  ];

  for (const pillar of PILLARS) {
    if (pillar.id === "bible") continue;
    entries.push({ path: pillar.path, keywords: pillar.keywords });
  }

  for (const book of listBibleBooks()) {
    entries.push({ path: `/bible/${book.slug}`, keywords: bibleBookPageKeywords(book) });
    for (let chapter = 1; chapter <= book.chapters; chapter++) {
      entries.push({
        path: `/bible/${book.slug}/${chapter}`,
        keywords: bibleChapterPageKeywords(book, chapter),
      });
    }
  }

  for (const article of ARTICLE_CATALOG) {
    entries.push({ path: articlePath(article), keywords: article.keywords });
  }

  for (const [path, keywords] of Object.entries(STATIC_PAGE_KEYWORDS)) {
    entries.push({ path, keywords });
  }

  return entries;
}
