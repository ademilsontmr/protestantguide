import { Link } from "react-router-dom";
import { Calendar, RefreshCw, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO, faqPageJsonLd } from "@/components/seo/PageSEO";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { BIBLE_VERSES_HUB_FAQS } from "@/data/bibleVersePageFaqs";
import { Button } from "@/components/ui/button";
import {
  BIBLE_VERSES_HUB_PATH,
  BIBLE_VERSES_TOPIC_LINKS,
  BIBLE_VERSES_PSALM_LINKS,
} from "@/lib/bibleVersesNav";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { SITE_ROUTES } from "@/lib/siteNav";
import { absoluteUrl } from "@/lib/site";

export default function BibleVersesHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Bible Verses",
    description:
      "Verse of the day, random Scripture, and topical Bible verse guides for hope, strength, anxiety, healing, and more.",
    url: absoluteUrl(BIBLE_VERSES_HUB_PATH),
    inLanguage: "en-US",
  };

  return (
  <>
    <PageSEO
      title="Bible Verses: Verse of the Day, Random Verse & Topics | Protestant Guide"
      description="Verse of the day, random Bible verse generator, and curated Protestant guides—hope, strength, anxiety, healing, promises, and Psalms."
      path={BIBLE_VERSES_HUB_PATH}
      keywords={getStaticPageKeywords(BIBLE_VERSES_HUB_PATH)}
      jsonLd={[jsonLd, faqPageJsonLd(BIBLE_VERSES_HUB_FAQS)]}
    />
    <SiteShell mainClassName="mx-auto w-full max-w-5xl px-4 py-10 md:py-14">
      <header className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Scripture discovery</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-primary md:text-4xl">Bible Verses</h1>
        <p className="mx-auto mt-3 max-w-2xl text-text-muted leading-relaxed">
          Like a daily verse site—start with today&apos;s passage or a surprise random verse, then explore topical guides
          rooted in the Protestant Bible (WEB).
        </p>
      </header>

      <section className="mb-12 grid gap-4 sm:grid-cols-2">
        <VerseToolCard
          to={SITE_ROUTES.dailyVerse}
          icon={Calendar}
          title="Verse of the Day"
          text="Fresh Scripture each day for prayer, journaling, and sharing."
          cta="Open today's verse"
        />
        <VerseToolCard
          to={SITE_ROUTES.randomVerse}
          icon={RefreshCw}
          title="Random Bible Verse"
          text="Let God surprise you—ideal for meditation or memorization starters."
          cta="Get random verse"
        />
      </section>

      <section className="mb-12">
        <h2 className="font-display mb-4 text-xl font-semibold text-text">Bible verses by topic</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {BIBLE_VERSES_TOPIC_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground shadow-soft transition hover:border-accent/40 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display mb-4 text-xl font-semibold text-text">Daily Bible verse guides</h2>
        <p className="mb-4 max-w-2xl text-sm text-text-muted leading-relaxed">
          Long-form articles for searchers and new believers—pair today&apos;s verse with prayer, habits, and the random
          verse tool.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            { to: "/devotionals/daily-bible-verse-guide/", label: "Daily Bible Verse: complete guide" },
            { to: "/devotionals/bible-verse-of-the-day/", label: "Bible Verse of the Day: pray & meditate" },
            { to: "/devotionals/random-vs-daily-bible-verse/", label: "Random vs daily verse" },
            { to: "/devotionals/daily-bible-verse-habit/", label: "Build a daily verse habit" },
          ].map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="block rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground shadow-soft transition hover:border-accent/40 hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="font-display mb-4 text-xl font-semibold text-text">Psalm guides</h2>
        <ul className="space-y-2">
          {BIBLE_VERSES_PSALM_LINKS.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-accent-ink hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-8 text-center">
        <Sparkles className="mx-auto h-8 w-8 text-accent-ink" aria-hidden />
        <h2 className="font-display mt-3 text-xl font-bold text-primary">Read chapter by chapter</h2>
        <p className="mt-2 text-sm text-text-muted">
          Topical verses point to Christ; read full books online in the Holy Bible (66 books, WEB).
        </p>
        <Button asChild className="mt-5 rounded-full">
          <Link to={SITE_ROUTES.bible}>Open Holy Bible</Link>
        </Button>
      </section>

      <ArticleFaqSection items={BIBLE_VERSES_HUB_FAQS} />
    </SiteShell>
  </>
  );
}

function VerseToolCard({
  to,
  icon: Icon,
  title,
  text,
  cta,
}: {
  to: string;
  icon: typeof Calendar;
  title: string;
  text: string;
  cta: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft">
      <Icon className="h-8 w-8 text-primary" aria-hidden />
      <h2 className="font-display mt-4 text-lg font-semibold text-text">{title}</h2>
      <p className="mt-2 flex-1 text-sm text-text-muted leading-relaxed">{text}</p>
      <Button asChild variant="outline" className="mt-5 w-full rounded-full">
        <Link to={to}>{cta}</Link>
      </Button>
    </div>
  );
}
