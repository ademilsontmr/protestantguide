import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { faqPageJsonLd } from "@/lib/structuredData";
import { PageSEO } from "@/components/seo/PageSEO";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { ArticleBody } from "@/components/content/ArticleBody";
import { ShareBox, ShareButtons } from "@/components/content/ShareButtons";
import { absoluteUrl } from "@/lib/site";
import { DAILY_VERSE_GUIDE_BLOCKS } from "@/data/dailyVerseGuide";
import { DAILY_VERSE_PAGE_DESCRIPTION, DAILY_VERSE_PAGE_TITLE } from "@/data/bibleVersePageFaqs";
import { DAILY_VERSE_PAGE_FAQS } from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { getDailyVerse } from "@/data/scriptureVerses";
import { Button } from "@/components/ui/button";
import { ReadScriptureChapterLink } from "@/components/scripture/ReadScriptureChapterLink";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";

/** Calendar date as YYYY-MM-DD in the visitor's (or the build machine's) local time. */
function isoDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * The prerendered page shows the verse of its build date. On a direct visit the browser first renders
 * that same date (read from the HTML) so hydration matches, then switches to today if the day changed.
 */
function useVerseDate(): Date {
  const [date, setDate] = useState<Date>(() => {
    const built = typeof document === "undefined" ? null : document.querySelector("[data-verse-date]");
    const iso = built?.getAttribute("data-verse-date");
    const m = iso ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso) : null;
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date();
  });
  useEffect(() => {
    const now = new Date();
    if (isoDay(now) !== isoDay(date)) setDate(now);
  }, [date]);
  return date;
}

export default function DailyVersePage() {
  const date = useVerseDate();
  const verse = getDailyVerse(date);
  const chapterLink = parseScriptureReference(verse.reference);
  const shareUrl = absoluteUrl("/daily-verse");
  const shareText = `“${verse.text}” — ${verse.reference} (${verse.translation})`;
  const today = date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <PageSEO
        title={DAILY_VERSE_PAGE_TITLE}
        description={DAILY_VERSE_PAGE_DESCRIPTION}
        path="/daily-verse"
        keywords={getStaticPageKeywords("/daily-verse")}
        jsonLd={faqPageJsonLd(DAILY_VERSE_PAGE_FAQS)}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-12 md:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Daily Bible Verse</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text">Bible verse of the day</h1>
          <p className="mt-2 text-sm text-text-muted">
            <time dateTime={isoDay(date)} data-verse-date={isoDay(date)}>
              {today}
            </time>
          </p>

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

          <ShareButtons
            url={shareUrl}
            title="Bible Verse of the Day"
            text={shareText}
            label="Share today's verse"
            className="mt-4 justify-center"
          />

          <VerseLinkRow />

          <section className="mt-14 text-left" aria-label="How to read and pray with the daily Bible verse">
            <ArticleBody blocks={DAILY_VERSE_GUIDE_BLOCKS} />
          </section>

          <div className="mt-14 text-left">
            <ArticleFaqSection items={DAILY_VERSE_PAGE_FAQS} />
          </div>

          <ShareBox
            url={shareUrl}
            title="Bible Verse of the Day"
            text={shareText}
            label="Share today's verse"
            prompt="Share today's verse with someone who needs it."
          />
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
