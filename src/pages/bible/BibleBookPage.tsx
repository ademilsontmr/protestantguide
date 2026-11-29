import { Link, useParams } from "react-router-dom";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO, breadcrumbJsonLd } from "@/components/seo/PageSEO";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { Button } from "@/components/ui/button";
import { getBibleBook, testamentLabel } from "@/lib/bibleBooks";
import { bibleBookPageKeywords } from "@/lib/sitePageKeywords";
import { bibleBookPath, bibleChapterPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";
import NotFound from "@/pages/NotFound";

export default function BibleBookPage() {
  const { book: bookSlug } = useParams<{ book: string }>();
  const book = bookSlug ? getBibleBook(bookSlug) : undefined;
  if (!book) return <NotFound />;

  const testament = testamentLabel(book.testament);

  return (
    <>
      <PageSEO
        title={`${book.name} — All Chapters | Protestant Guide`}
        description={`Read the book of ${book.name} online. ${book.chapters} chapters in the Protestant Bible (WEB).`}
        path={bibleBookPath(book.slug)}
        keywords={bibleBookPageKeywords(book)}
        jsonLd={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Holy Bible", path: SITE_ROUTES.bible },
          { name: book.name, path: bibleBookPath(book.slug) },
        ])}
      />
      <SiteShell mainClassName="mx-auto w-full max-w-4xl px-4 py-10 md:py-14">
        <BibleBreadcrumbs
          items={[{ label: "Home", to: "/" }, { label: "Bible", to: SITE_ROUTES.bible }, { label: book.name }]}
        />

        <header className="mb-10 text-center">
          <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">{book.name}</h1>
          <p className="mt-2 text-text-muted">
            {testament} · {book.chapters} chapter{book.chapters === 1 ? "" : "s"}
          </p>
        </header>

        <h2 className="mb-6 text-center font-display text-xl font-semibold text-text" id="chapters">
          Chapters
        </h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {Array.from({ length: book.chapters }, (_, i) => i + 1).map((chapter) => (
            <Link
              key={chapter}
              to={bibleChapterPath(book.slug, chapter)}
              className="rounded-lg border border-border bg-surface px-3 py-3 text-center text-sm font-semibold text-text transition hover:border-primary/40 hover:bg-primary/5"
            >
              {chapter}
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" className="rounded-full">
            <Link to={SITE_ROUTES.bible}>← Bible index</Link>
          </Button>
          <Button asChild className="rounded-full">
            <Link to={bibleChapterPath(book.slug, 1)}>Read chapter 1 →</Link>
          </Button>
        </div>
      </SiteShell>
    </>
  );
}
