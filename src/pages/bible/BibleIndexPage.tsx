import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO } from "@/components/seo/PageSEO";
import { Button } from "@/components/ui/button";
import { listBibleBooks, totalBibleChapters } from "@/lib/bibleBooks";
import { BIBLE_TRANSLATION_LABEL } from "@/data/bibleIndex";
import { getArticleMetasByPillar as getArticlesByPillar } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { bibleIndexPageKeywords } from "@/lib/sitePageKeywords";
import { bibleBookPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";
import { absoluteUrl, linkTo } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/structuredData";

export default function BibleIndexPage() {
  const books = listBibleBooks();
  const oldTestament = books.filter((b) => b.testament === "old");
  const newTestament = books.filter((b) => b.testament === "new");
  const guides = getArticlesByPillar("bible-guides");

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Holy Bible Online: 66 Books",
    url: absoluteUrl(SITE_ROUTES.bible),
    inLanguage: "en-US",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: books.length,
      itemListElement: books.map((book, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: book.name,
        url: absoluteUrl(bibleBookPath(book.slug)),
      })),
    },
  };

  return (
    <>
      <PageSEO
        title="Holy Bible Online — 66 Books (WEB) | Protestant Guide"
        description={`Read the complete Protestant Bible online: ${books.length} books, chapter-by-chapter navigation, and ${BIBLE_TRANSLATION_LABEL} text for daily Scripture reading.`}
        path={SITE_ROUTES.bible}
        keywords={bibleIndexPageKeywords()}
        jsonLd={[
          collectionJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Holy Bible", path: SITE_ROUTES.bible },
          ]),
        ]}
      />
      <SiteShell mainClassName="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
        <div className="mb-12 rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-accent/5 to-background p-8 text-center shadow-soft">
          <ScriptureEyebrow />
          <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">Holy Bible Collection</h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-text-muted md:text-lg">
            All {books.length} books of the Protestant canon with {totalBibleChapters()}+ chapters in the{" "}
            <strong className="font-medium text-text">World English Bible ({BIBLE_TRANSLATION_LABEL})</strong>
            —organized by testament for reading, lookup, and daily devotion.
          </p>
          <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-3xl font-bold text-primary">{books.length}</p>
              <p className="text-sm text-text-muted">Books</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-3xl font-bold text-accent-ink">{totalBibleChapters()}+</p>
              <p className="text-sm text-text-muted">Chapters</p>
            </div>
          </div>
        </div>

        <BookGrid title={`Old Testament (${oldTestament.length} books)`} books={oldTestament} />
        <BookGrid title={`New Testament (${newTestament.length} books)`} books={newTestament} className="mt-12" />

        {guides.length > 0 && (
          <section className="mt-14 rounded-2xl border border-border bg-surface p-8">
            <h2 className="font-display text-2xl font-bold text-primary">Bible guides</h2>
            <p className="mt-2 text-sm text-text-muted">
              Articles to help you read and apply Scripture.{" "}
              <Link to={linkTo("/bible-guides")} className="font-medium text-accent-ink hover:underline">
                Browse all Bible guides
              </Link>
            </p>
            <ul className="mt-6 space-y-3">
              {guides.map((article) => (
                <li key={article.slug}>
                  <Link to={articlePath(article)} className="font-medium text-primary hover:underline">
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 text-center">
          <h2 className="font-display text-2xl font-bold text-primary">Start reading today</h2>
          <p className="mt-2 text-text-muted">Choose a book or begin at the beginning of Scripture.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/bible/genesis/">Start with Genesis</Link>
          </Button>
        </div>
      </SiteShell>
    </>
  );
}

function ScriptureEyebrow() {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent-ink">
      <BookOpen className="h-4 w-4" aria-hidden />
      Scripture
    </p>
  );
}

function BookGrid({
  title,
  books,
  className,
}: {
  title: string;
  books: ReturnType<typeof listBibleBooks>;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="mb-6 text-center font-display text-2xl font-bold text-primary md:text-3xl">{title}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-4">
        {books.map((book) => (
          <Link
            key={book.slug}
            to={bibleBookPath(book.slug)}
            className="rounded-xl border border-border bg-surface p-4 text-center shadow-sm transition hover:border-primary/30 hover:shadow-md"
          >
            <h3 className="font-semibold text-text">{book.name}</h3>
            <p className="mt-1 text-sm text-text-muted">
              {book.chapters} chapter{book.chapters === 1 ? "" : "s"}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
