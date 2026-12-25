import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO } from "@/components/seo/PageSEO";
import { ChapterGuideDetails, ChapterGuideIntro } from "@/components/bible/ChapterGuide";
import { ChapterReflection } from "@/components/bible/ChapterReflection";
import { ChapterReading } from "@/components/bible/ChapterReading";
import { getBibleChapterGuide } from "@/data/bibleChapterGuides";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { Button } from "@/components/ui/button";
import { fetchBibleChapter, readPrerenderedChapter } from "@/lib/bibleApi";
import { getBibleBook, listBibleBooks, testamentLabel } from "@/lib/bibleBooks";
import { bibleChapterPageKeywords } from "@/lib/sitePageKeywords";
import { bibleBookPath, bibleChapterPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";
import NotFound from "@/pages/NotFound";
import { ChapterBookContext } from "@/components/bible/BookIntro";
import { useBookIntro } from "@/data/bibleBookIntros";
import { chapterPageDescription, chapterPageUpdated, getChapterReflection } from "@/lib/bibleBookContext";
import { articleJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/structuredData";
import { BIBLE_TEXT_DATE, absoluteUrl } from "@/lib/site";
import { ShareBox, ShareButtons } from "@/components/content/ShareButtons";
import type { BibleBookMeta } from "@/data/bibleIndex";

export default function BibleChapterPage() {
  const { book: bookSlug, chapter: chapterParam } = useParams<{ book: string; chapter: string }>();
  const book = bookSlug ? getBibleBook(bookSlug) : undefined;
  const chapterNumber = chapterParam ? parseInt(chapterParam, 10) : NaN;
  useBookIntro(book?.slug ?? "");

  if (!book || !Number.isFinite(chapterNumber) || chapterNumber < 1 || chapterNumber > book.chapters) {
    return <NotFound />;
  }

  return <BibleChapterView book={book} chapterNumber={chapterNumber} />;
}

function BibleChapterView({ book, chapterNumber }: { book: BibleBookMeta; chapterNumber: number }) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["bible-chapter", book.slug, chapterNumber],
    queryFn: () => fetchBibleChapter(book, chapterNumber),
    initialData: () => readPrerenderedChapter(bibleChapterPath(book.slug, chapterNumber)),
    staleTime: 1000 * 60 * 60 * 24,
  });

  // Previous/next chapter, crossing into the neighbouring book at either end (Genesis 50 -> Exodus 1).
  const books = listBibleBooks();
  const bookIndex = books.findIndex((b) => b.slug === book.slug);
  const prevBook = bookIndex > 0 ? books[bookIndex - 1] : undefined;
  const nextBook = bookIndex < books.length - 1 ? books[bookIndex + 1] : undefined;
  const prev =
    chapterNumber > 1
      ? { label: `Chapter ${chapterNumber - 1}`, path: bibleChapterPath(book.slug, chapterNumber - 1) }
      : prevBook
        ? { label: `${prevBook.name} ${prevBook.chapters}`, path: bibleChapterPath(prevBook.slug, prevBook.chapters) }
        : undefined;
  const next =
    chapterNumber < book.chapters
      ? { label: `Chapter ${chapterNumber + 1}`, path: bibleChapterPath(book.slug, chapterNumber + 1) }
      : nextBook
        ? { label: `${nextBook.name} 1`, path: bibleChapterPath(nextBook.slug, 1) }
        : undefined;
  const testament = testamentLabel(book.testament);
  const guide = getBibleChapterGuide(book.slug, chapterNumber);
  const reflection = getChapterReflection(book.slug, chapterNumber);
  const shareUrl = absoluteUrl(bibleChapterPath(book.slug, chapterNumber));
  const shareTitle = guide ? guide.heading : `${book.name} ${chapterNumber} (World English Bible)`;

  return (
    <>
      <PageSEO
        title={guide ? guide.title : `${book.name} ${chapterNumber} — WEB | Protestant Guide`}
        description={chapterPageDescription(book, chapterNumber)}
        path={bibleChapterPath(book.slug, chapterNumber)}
        keywords={bibleChapterPageKeywords(book, chapterNumber)}
        jsonLd={[
          articleJsonLd({
            headline: guide ? guide.heading : `${book.name} ${chapterNumber} (World English Bible)`,
            description: chapterPageDescription(book, chapterNumber),
            path: bibleChapterPath(book.slug, chapterNumber),
            datePublished: BIBLE_TEXT_DATE,
            dateModified: chapterPageUpdated(book.slug, chapterNumber),
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Holy Bible", path: "/bible" },
            { name: book.name, path: bibleBookPath(book.slug) },
            { name: `Chapter ${chapterNumber}`, path: bibleChapterPath(book.slug, chapterNumber) },
          ]),
          ...(guide ? [faqPageJsonLd(guide.faq.map((f) => ({ question: f.q, answer: f.a })))] : []),
        ]}
      />
      <SiteShell mainClassName="mx-auto w-full max-w-3xl px-4 py-10 md:py-14">
        <BibleBreadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Bible", to: SITE_ROUTES.bible },
            { label: book.name, to: bibleBookPath(book.slug) },
            { label: `Chapter ${chapterNumber}` },
          ]}
        />

        <header className="mb-8 text-center">
          <h1 className="font-display text-2xl font-bold text-primary md:text-3xl">
            {guide ? `${guide.heading} (World English Bible)` : `${book.name} — Chapter ${chapterNumber}`}
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            {testament}
            {data ? ` · ${data.verses.length} verses · ${data.translation}` : ""}
          </p>
          <ShareButtons url={shareUrl} title={shareTitle} label="Share this chapter" className="mt-3 justify-center" />
        </header>

        {guide && <ChapterGuideIntro guide={guide} />}

        {isLoading && (
          <div className="flex flex-col items-center gap-3 py-16 text-text-muted">
            <Loader2 className="h-10 w-10 animate-spin text-primary" aria-hidden />
            <p>Loading Scripture…</p>
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-error/30 bg-error/5 p-6 text-center">
            <p className="text-sm text-text">We couldn&apos;t load this chapter. Check your connection and try again.</p>
            <Button type="button" variant="outline" className="mt-4 rounded-full" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        )}

        {data && (
          <article
            data-chapter-path={bibleChapterPath(book.slug, chapterNumber)}
            className="scripture-text rounded-2xl border border-border bg-surface p-6 md:p-8 shadow-soft"
          >
            <h2 className="sr-only">Scripture text (WEB)</h2>
            {data.verses.map((v) => (
              <p key={v.verse} className="mb-4 whitespace-pre-line text-base leading-relaxed text-text">
                <sup className="mr-1.5 font-bold text-accent-ink">{v.verse}</sup>
                {v.text}
              </p>
            ))}
          </article>
        )}

        {guide && <ChapterGuideDetails guide={guide} />}

        <ChapterBookContext book={book} chapter={chapterNumber} />

        {reflection && (
          <ChapterReflection
            reflection={reflection}
            chapterName={`${book.slug === "psalms" ? "Psalm" : book.name} ${chapterNumber}`}
            verses={data?.verses}
          />
        )}

        <ShareBox
          url={shareUrl}
          title={shareTitle}
          label="Share this chapter"
          prompt="Found this chapter helpful? Share it with someone who would appreciate it."
        />

        <nav
          aria-label="Chapter navigation"
          className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-8"
        >
          {prev ? (
            <Button asChild variant="outline" className="rounded-full">
              <Link to={prev.path} rel="prev">
                <ChevronLeft className="mr-1 h-4 w-4" />
                {prev.label}
              </Link>
            </Button>
          ) : (
            <span />
          )}
          <Button asChild variant="ghost" className="rounded-full">
            <Link to={bibleBookPath(book.slug)}>All {book.name} chapters</Link>
          </Button>
          {next ? (
            <Button asChild className="rounded-full">
              <Link to={next.path} rel="next">
                {next.label}
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          ) : (
            <span />
          )}
        </nav>

        <ChapterReading book={book} chapter={chapterNumber} />
      </SiteShell>
    </>
  );
}
