import { Link } from "react-router-dom";
import type { BibleBookMeta } from "@/data/bibleIndex";
import type { BibleBookIntro } from "@/data/bibleBookIntros";
import { bibleBookPath, bibleChapterPath } from "@/lib/bibleReferenceLink";
import { chapterGuidesForBook, getChapterContext, rangeLabel } from "@/lib/bibleBookContext";

const h2 = "font-display text-2xl font-bold text-primary mb-4";
const p = "mb-4 text-base leading-relaxed text-text";
const link = "font-medium text-accent-ink underline underline-offset-2";

/** Overview and quick facts, shown above the chapter grid on a book page. */
export function BookIntroOverview({ intro }: { intro: BibleBookIntro }) {
  const facts = [
    { label: "Author", value: intro.facts.author },
    { label: "Date", value: intro.facts.date },
    { label: "Type", value: intro.facts.genre },
    { label: "First readers", value: intro.facts.audience },
  ];
  return (
    <section aria-labelledby="overview" className="mb-10">
      <h2 id="overview" className={h2}>
        Overview
      </h2>
      {intro.overview.map((para, i) => (
        <p key={i} className={p}>
          {para}
        </p>
      ))}
      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {facts.map((f) => (
          <div key={f.label} className="rounded-xl border border-border bg-surface/60 px-4 py-3">
            <dt className="text-xs font-semibold uppercase tracking-wide text-text-muted">{f.label}</dt>
            <dd className="mt-1 text-sm text-text">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Outline, themes, key passages, Christ in the book, and reading tip, below the chapter grid. */
export function BookIntroDetails({ book, intro }: { book: BibleBookMeta; intro: BibleBookIntro }) {
  const guides = chapterGuidesForBook(book);
  return (
    <div className="mt-12 space-y-10">
      <section aria-labelledby="outline">
        <h2 id="outline" className={h2}>
          Outline of {book.name}
        </h2>
        <ol className="space-y-4">
          {intro.outline.map((s) => (
            <li key={s.from} className="rounded-xl border border-border bg-surface/60 p-4">
              <p className="text-sm font-semibold text-text-muted">
                <Link to={bibleChapterPath(book.slug, s.from)} className={link}>
                  {rangeLabel(book, s.from, s.to)}
                </Link>
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-text">{s.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="themes">
        <h2 id="themes" className={h2}>
          Main themes
        </h2>
        {intro.themes.map((t) => (
          <div key={t.title} className="mb-5">
            <h3 className="font-display text-lg font-semibold text-text">{t.title}</h3>
            <p className="mt-1 text-base leading-relaxed text-text">{t.text}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="key-passages">
        <h2 id="key-passages" className={h2}>
          Key passages
        </h2>
        <ul className="space-y-3">
          {intro.keyVerses.map((k) => (
            <li key={k.ref} className="text-base leading-relaxed text-text">
              <Link to={bibleChapterPath(book.slug, k.chapter)} className={link}>
                {k.ref}
              </Link>{" "}
              — {k.note}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="christ">
        <h2 id="christ" className={h2}>
          Christ in {book.name}
        </h2>
        <p className={p}>{intro.christ}</p>
      </section>

      <section aria-labelledby="reading-tip" className="rounded-2xl border border-border bg-surface/60 p-6">
        <h2 id="reading-tip" className="font-display text-xl font-bold text-primary mb-3">
          How to read {book.name}
        </h2>
        <p className="text-base leading-relaxed text-text">{intro.readingTip}</p>
        {guides.length > 0 && (
          <>
            <p className="mt-4 text-sm font-semibold text-text">Chapter guides in {book.name}:</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {guides.map((g) => (
                <li key={g.chapter}>
                  <Link to={bibleChapterPath(book.slug, g.chapter)} className={link}>
                    {g.heading}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}

/** "About this book" block on a chapter page: book summary and where the chapter sits. */
export function ChapterBookContext({ book, chapter }: { book: BibleBookMeta; chapter: number }) {
  const ctx = getChapterContext(book, chapter);
  if (!ctx) return null;
  return (
    <section
      aria-labelledby="chapter-context"
      className="mt-10 rounded-2xl border border-border bg-surface/60 p-6"
    >
      <h2 id="chapter-context" className="font-display text-xl font-bold text-primary mb-3">
        Where {book.chapters === 1 ? book.name : `${book.name} ${chapter}`} fits
      </h2>
      <p className="text-base leading-relaxed text-text">{ctx.intro.summary}</p>
      <p className="mt-3 text-base leading-relaxed text-text">
        <strong>
          {ctx.section.title} ({ctx.sectionLabel}):
        </strong>{" "}
        {ctx.section.text}
      </p>
      {ctx.keyVerses.map((k) => (
        <p key={k.ref} className="mt-3 text-base leading-relaxed text-text">
          <strong>Key passage, {k.ref}:</strong> {k.note}
        </p>
      ))}
      <p className="mt-4">
        <Link to={bibleBookPath(book.slug)} className={link}>
          Book of {book.name}: overview, outline and all chapters
        </Link>
      </p>
    </section>
  );
}
