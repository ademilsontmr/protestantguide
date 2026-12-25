import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import type { BibleBookMeta } from "@/data/bibleIndex";
import { CHAPTER_READING, READING_GUIDES } from "@/data/generated/chapterReading.generated";
import { linkTo } from "@/lib/site";

/** Reading guides for this chapter, below the previous/next navigation (picked in scripts/lib/chapter-reading.mjs). */
export function ChapterReading({ book, chapter }: { book: BibleBookMeta; chapter: number }) {
  const picks = CHAPTER_READING[`${book.slug}/${chapter}`] ?? [];
  if (!picks.length) return null;

  const chapterName = `${book.slug === "psalms" ? "Psalm" : book.name} ${chapter}`;
  const tierLabels = [`About ${chapterName}`, `Refers to ${chapterName}`, `Refers to ${book.name}`, "Bible study help"];

  return (
    <section aria-labelledby="chapter-reading" className="mt-12">
      <h2 id="chapter-reading" className="font-display text-2xl font-bold text-primary">
        Guides for further reading
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {picks.map(([index, tier]) => {
          const guide = READING_GUIDES[index];
          return (
            <li key={guide.path}>
              <Link
                to={linkTo(guide.path)}
                className="group flex h-full gap-3 rounded-xl border border-border bg-surface p-4 shadow-soft transition hover:border-accent/40"
              >
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-accent-ink" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-accent-ink">{tierLabels[tier]}</span>
                  <span className="mt-1 block font-semibold leading-snug text-text group-hover:text-primary">{guide.title}</span>
                  <span className="mt-1.5 block text-xs text-text-muted">{guide.minutes} min read</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
