import { Link } from "react-router-dom";
import { BookOpen, ChevronRight, Cross, Quote } from "lucide-react";
import { SITE_ROUTES } from "@/lib/siteNav";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-12 pt-10 sm:pb-16 sm:pt-14 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex sm:mb-8 items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-text-muted shadow-sm">
          <BookOpen className="h-4 w-4 text-primary" />
          Protestant Bible resources in English
        </div>

        <div className="mb-6 flex items-center sm:mb-8 justify-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-soft md:h-[4.5rem] md:w-[4.5rem]">
            <Cross className="h-8 w-8 text-gold" strokeWidth={2.5} />
          </div>
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold shadow-soft md:h-[4.5rem] md:w-[4.5rem]">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
        </div>

        <h1 className="font-display text-4xl font-bold leading-tight text-primary md:text-5xl lg:text-[3.25rem]">
          Know the Bible. Pray with confidence. Live the Protestant faith.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
          Protestant Guide is built on six pillars—Holy Bible, prayers, devotionals, Bible study,
          Protestantism, and Christian living—so you can grow in Scripture with clear, searchable
          guides.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:mt-9 sm:gap-4">
          <Link
            to={SITE_ROUTES.bible}
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 text-lg sm:h-12 sm:w-auto sm:min-w-[16rem] sm:rounded-full sm:text-base font-semibold text-button-text shadow-soft transition hover:bg-button-hover"
          >
            Explore the Holy Bible
            <ChevronRight className="h-5 w-5" />
          </Link>

          <Link
            to={SITE_ROUTES.dailyVerse}
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-accent bg-surface/80 px-8 text-lg font-semibold text-primary sm:hidden"
          >
            <Quote className="h-5 w-5 text-accent-ink" aria-hidden="true" />
            Verse of the Day
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-base font-medium text-primary sm:pt-0 sm:text-sm">
            <Link to={SITE_ROUTES.dailyVerse} className="hidden hover:underline sm:inline">
              Daily Bible verse
            </Link>
            <Link to="/bible-study/what-is-sola-scriptura/" className="hover:underline">
              What is Sola Scriptura?
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
