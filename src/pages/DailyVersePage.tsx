import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO, faqPageJsonLd } from "@/components/seo/PageSEO";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { DAILY_VERSE_PAGE_FAQS } from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { getDailyVerse } from "@/data/scriptureVerses";
import { Button } from "@/components/ui/button";
import { ReadScriptureChapterLink } from "@/components/scripture/ReadScriptureChapterLink";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";

export default function DailyVersePage() {
  const verse = getDailyVerse();
  const chapterLink = parseScriptureReference(verse.reference);
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <PageSEO
        title="Daily Bible Verse | Protestant Guide"
        description="Today's daily Bible verse for prayer and meditation—Protestant Scripture (WEB) with guides on habits, meditation, and the Bible Verses hub."
        path="/daily-verse"
        keywords={getStaticPageKeywords("/daily-verse")}
        jsonLd={faqPageJsonLd(DAILY_VERSE_PAGE_FAQS)}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-12 md:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Daily Verse</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text">Today&apos;s Bible verse</h1>
          <p className="mt-2 text-sm text-text-muted">{today}</p>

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

          <VerseLinkRow />

          <section className="mt-14 text-left" aria-labelledby="daily-verse-guides">
            <h2 id="daily-verse-guides" className="font-display text-lg font-semibold text-text">
              Go deeper with daily Bible verse guides
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              <li>
                <Link to="/devotionals/daily-bible-verse-guide/" className="text-accent-ink hover:underline">
                  Daily Bible Verse: complete guide
                </Link>
                {" — meaning, rhythm, and topical verses."}
              </li>
              <li>
                <Link to="/devotionals/bible-verse-of-the-day/" className="text-accent-ink hover:underline">
                  Bible Verse of the Day: prayer &amp; meditation
                </Link>
                {" — four-step Lectio-style workflow."}
              </li>
              <li>
                <Link to="/devotionals/random-vs-daily-bible-verse/" className="text-accent-ink hover:underline">
                  Random vs daily verse
                </Link>
                {" — when to use each tool."}
              </li>
              <li>
                <Link to="/bible-verses/" className="text-accent-ink hover:underline">
                  Bible Verses hub
                </Link>
                {" — topics, Psalms, and more discovery."}
              </li>
            </ul>
          </section>

          <div className="mt-14 text-left">
            <ArticleFaqSection items={DAILY_VERSE_PAGE_FAQS} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

function VerseLinkRow() {
  return (
    <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/random-bible-verse/">
          <RefreshCw className="mr-2 h-4 w-4" />
          Random verse
        </Link>
      </Button>
      <Button asChild className="rounded-full">
        <Link to="/bible/">Read more in Holy Bible</Link>
      </Button>
    </div>
  );
}
