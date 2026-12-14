import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Heart, Mail, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_EMAIL, SITE_NAME, linkTo } from "@/lib/site";
import { BIBLE_VERSES_HUB_PATH } from "@/lib/bibleVersesNav";
import {
  FOOTER_COLUMNS,
  FOOTER_LEGAL_LINKS,
  FOOTER_TAGLINE,
  FOOTER_VERSE_TOPICS,
  QUIZ_CTA,
  SITE_ROUTES,
} from "@/lib/siteNav";
import { DonateCta } from "@/components/landing/DonateCta";
import { cn } from "@/lib/utils";

const linkClass = "text-button-text/75 underline-offset-4 transition-colors hover:text-button-text hover:underline";

export function Footer() {
  return (
    <>
      <DonateCta />
      <footer className="relative overflow-hidden bg-primary text-button-text">
        <div className="h-1 w-full bg-gradient-accent" aria-hidden />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-button-text/5"
          aria-hidden
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-14 md:pt-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <BrandLogo variant="onDark" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-button-text/70">{FOOTER_TAGLINE}</p>

              <figure className="mt-6 max-w-sm border-l-2 border-gold/70 pl-4">
                <blockquote className="font-display text-lg italic leading-snug text-button-text/90">
                  “Your word is a lamp to my feet, and a light for my path.”
                </blockquote>
                <figcaption className="mt-2 text-xs uppercase tracking-widest text-button-text/75">
                  Psalm 119:105 · WEB
                </figcaption>
              </figure>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to={QUIZ_CTA.to}
                  state={{ startFresh: true }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-sm transition hover:opacity-90"
                >
                  <Sparkles className="h-4 w-4" aria-hidden />
                  Take the Faith Quiz
                </Link>
                <Link
                  to={SITE_ROUTES.dailyVerse}
                  className="inline-flex items-center gap-2 rounded-full border border-button-text/25 px-4 py-2 text-sm font-semibold text-button-text transition hover:border-button-text/60"
                >
                  <BookOpen className="h-4 w-4" aria-hidden />
                  Verse of the Day
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
                {FOOTER_COLUMNS.map((column) => (
                  <nav key={column.title} aria-label={column.title}>
                    <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink">
                      {column.title}
                    </p>
                    <ul className="space-y-3 text-[0.95rem]">
                      {column.links.map((item) => (
                        <li key={item.label}>
                          <Link
                            to={item.to}
                            className={cn(linkClass, item.accent && "font-medium text-accent-ink hover:text-accent-ink")}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-button-text/10 bg-button-text/[0.04] p-5">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <p
                    id="footer-verse-topics"
                    className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink"
                  >
                    Popular verse topics
                  </p>
                  <Link
                    to={linkTo(BIBLE_VERSES_HUB_PATH)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-button-text/70 hover:text-button-text"
                  >
                    All topics
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {FOOTER_VERSE_TOPICS.map((topic) => (
                    <li key={topic.to}>
                      <Link
                        to={topic.to}
                        className="inline-block rounded-full border border-button-text/15 px-3 py-1 text-sm text-button-text/80 transition hover:border-button-text/50 hover:text-button-text"
                      >
                        {topic.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-button-text/15 pt-6 text-sm text-button-text/70 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {/* The year comes from the build on hydrated pages; a new year must not break hydration. */}
              <span suppressHydrationWarning>
                © {new Date().getFullYear()} {SITE_NAME}
              </span>
              {FOOTER_LEGAL_LINKS.map((item) => (
                <Link key={item.label} to={item.to} className="hover:text-button-text">
                  {item.label}
                </Link>
              ))}
              <a href={`mailto:${SITE_EMAIL}`} className="inline-flex items-center gap-1.5 break-all hover:text-button-text">
                <Mail className="h-3.5 w-3.5" aria-hidden />
                {SITE_EMAIL}
              </a>
            </div>
            <div className="flex flex-col gap-1 md:items-end">
              <p className="inline-flex items-center gap-1.5">
                Made with <Heart className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden /> for the glory of God
              </p>
              <p className="text-xs text-button-text/75">Scripture quotations: World English Bible (public domain)</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
