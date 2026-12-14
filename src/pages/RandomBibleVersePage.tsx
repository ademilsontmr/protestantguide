import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { faqPageJsonLd } from "@/lib/structuredData";
import { PageSEO } from "@/components/seo/PageSEO";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { RANDOM_VERSE_PAGE_FAQS } from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { getRandomVerse } from "@/data/scriptureVerses";
import { Button } from "@/components/ui/button";
import { ReadScriptureChapterLink } from "@/components/scripture/ReadScriptureChapterLink";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";

export default function RandomBibleVersePage() {
  const [verse, setVerse] = useState(() => getRandomVerse());
  const chapterLink = parseScriptureReference(verse.reference);

  const pickNew = useCallback(() => {
    setVerse(getRandomVerse());
  }, []);

  return (
    <>
      <PageSEO
        title="Random Bible Verse | Protestant Guide"
        description="Discover a random Scripture verse from the Protestant Bible for prayer, meditation, or memorization."
        path="/random-bible-verse"
        keywords={getStaticPageKeywords("/random-bible-verse")}
        jsonLd={faqPageJsonLd(RANDOM_VERSE_PAGE_FAQS)}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-12 md:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Scripture</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text">Random Bible verse</h1>
          <p className="mt-2 text-sm text-text-muted">Tap below for another passage from God&apos;s Word.</p>

          <blockquote className="mt-10 rounded-2xl border border-border bg-surface p-8 shadow-soft">
            <p className="font-display text-xl leading-relaxed text-text md:text-2xl">&ldquo;{verse.text}&rdquo;</p>
            <footer className="mt-6 text-base font-semibold text-accent-ink">
              {chapterLink ? (
                <Link to={chapterLink.chapterPath} className="hover:underline">
                  {verse.reference}
                </Link>
              ) : (
                verse.reference
              )}{" "}
              ({verse.translation})
            </footer>
            <div className="mt-4 flex justify-center">
              <ReadScriptureChapterLink reference={verse.reference} variant="button" />
            </div>
          </blockquote>

          <Button type="button" onClick={pickNew} className="mt-8 rounded-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            New random verse
          </Button>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild variant="outline" className="rounded-full">
              <Link to={SITE_ROUTES.dailyVerse}>Today&apos;s daily verse</Link>
            </Button>
            <Button asChild className="rounded-full">
              <Link to={SITE_ROUTES.bible}>Holy Bible</Link>
            </Button>
          </div>

          <p className="mt-10 text-sm text-text-muted">
            <Link to="/devotionals/random-vs-daily-bible-verse/" className="text-accent-ink hover:underline">
              Random vs daily Bible verse
            </Link>
            {" · "}
            <Link to="/bible-verses/" className="text-accent-ink hover:underline">
              Bible Verses hub
            </Link>
          </p>

          <div className="mt-14 text-left">
            <ArticleFaqSection items={RANDOM_VERSE_PAGE_FAQS} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
