import { Link } from "react-router-dom";
import type { BibleChapterGuide } from "@/data/bibleChapterGuides";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { linkTo } from "@/lib/site";

/** Orientation shown above the Scripture text. */
export function ChapterGuideIntro({ guide }: { guide: BibleChapterGuide }) {
  return (
    <section aria-label={`About ${guide.heading}`} className="mb-8 rounded-2xl border border-border bg-surface/60 p-6">
      <p className="text-base leading-relaxed text-text">
        {guide.intro}
      </p>
      <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {guide.facts.map((f) => (
          <div key={f.label} className="rounded-xl bg-background px-4 py-3">
            <dt className="text-xs font-semibold uppercase tracking-wide text-text-muted">{f.label}</dt>
            <dd className="mt-1 text-sm text-text">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Study notes, key verses, FAQ, and related guides shown below the Scripture text. */
export function ChapterGuideDetails({ guide }: { guide: BibleChapterGuide }) {
  return (
    <div className="mt-12 space-y-10">
      {guide.sections.map((s) => (
        <section key={s.heading}>
          <h2 className="font-display text-2xl font-bold text-primary mb-4">{s.heading}</h2>
          {s.paragraphs.map((p, i) => (
            <p key={i} className="mb-4 text-base leading-relaxed text-text">
              {p}
            </p>
          ))}
        </section>
      ))}

      <section>
        <h2 className="font-display text-2xl font-bold text-primary mb-4">Key verses in {guide.heading}</h2>
        <ul className="space-y-3">
          {guide.keyVerses.map((v) => (
            <li key={v.ref} className="text-base leading-relaxed text-text">
              <strong>{v.ref}</strong> — {v.note}
            </li>
          ))}
        </ul>
      </section>

      <ArticleFaqSection items={guide.faq.map((f) => ({ question: f.q, answer: f.a }))} />

      {guide.related.length > 0 && (
        <section className="rounded-2xl border border-border bg-surface/60 p-6">
          <h2 className="font-display text-xl font-bold text-primary mb-3">Go deeper</h2>
          <ul className="space-y-2">
            {guide.related.map((r) => (
              <li key={r.path}>
                <Link to={linkTo(r.path)} className="font-medium text-accent-ink underline underline-offset-2">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
