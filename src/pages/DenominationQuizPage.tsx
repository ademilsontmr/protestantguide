import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO } from "@/components/seo/PageSEO";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/structuredData";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { absoluteUrl } from "@/lib/site";
import { SITE_ROUTES } from "@/lib/siteNav";
import {
  DENOMINATION_QUIZ,
  DENOMINATION_QUIZ_FAQS,
  DENOMINATION_TRADITIONS,
  scoreDenominationQuiz,
} from "@/data/denominationQuiz";

export const DENOMINATION_QUIZ_PATH = "/which-protestant-denomination-am-i";

const TITLE = "Which Protestant Denomination Am I? Free Quiz";
const DESCRIPTION =
  "Take our free 12-question quiz to find which Protestant denomination fits your beliefs: Lutheran, Reformed, Anglican, Baptist, Methodist, Pentecostal, and more.";

export default function DenominationQuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const total = DENOMINATION_QUIZ.length;
  const done = step >= total;
  const ranking = useMemo(() => (done ? scoreDenominationQuiz(answers) : []), [done, answers]);
  const max = ranking[0]?.score || 1;

  const choose = (qid: string, idx: number) => {
    setAnswers((a) => ({ ...a, [qid]: idx }));
    setStep((s) => s + 1);
    if (typeof window !== "undefined") document.getElementById("quiz-card")?.scrollIntoView({ block: "nearest" });
  };
  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  const q = DENOMINATION_QUIZ[Math.min(step, total - 1)];
  const top = ranking[0] ? DENOMINATION_TRADITIONS[ranking[0].id] : null;

  return (
    <>
      <PageSEO
        title={`${TITLE} | Protestant Guide`.length <= 65 ? `${TITLE} | Protestant Guide` : TITLE}
        description={DESCRIPTION}
        path={DENOMINATION_QUIZ_PATH}
        keywords={getStaticPageKeywords(DENOMINATION_QUIZ_PATH)}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Quiz",
            name: "Which Protestant Denomination Am I?",
            description: DESCRIPTION,
            url: absoluteUrl(DENOMINATION_QUIZ_PATH),
            inLanguage: "en-US",
            educationalLevel: "beginner",
            about: { "@type": "Thing", name: "Protestant denominations" },
            isAccessibleForFree: true,
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Protestantism", path: "/protestantism" },
            { name: "Which Protestant denomination am I?", path: DENOMINATION_QUIZ_PATH },
          ]),
          faqPageJsonLd(DENOMINATION_QUIZ_FAQS),
        ]}
      />

      <SiteShell mainClassName="mx-auto w-full max-w-3xl flex-1 px-4 py-0">
        <nav className="flex items-center gap-2 py-4 text-sm text-text-muted" aria-label="Breadcrumb">
          <Link to={SITE_ROUTES.home} className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link to={SITE_ROUTES.protestantism} className="hover:text-primary">
            Protestantism
          </Link>
          <span>/</span>
          <span className="text-text">Denomination quiz</span>
        </nav>

        <header className="pb-8 pt-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Free · 12 questions · 3 minutes</p>
          <h1 className="font-display mt-3 text-3xl font-bold text-primary md:text-5xl">
            Which Protestant Denomination Am I?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
            Answer twelve questions about worship, baptism, Communion, salvation, and church life. We’ll match you with
            the Protestant tradition closest to what you believe — and show you where to read next.
          </p>
        </header>

        <section
          id="quiz-card"
          aria-live="polite"
          className="rounded-2xl border border-border/60 bg-surface p-6 shadow-soft md:p-10"
        >
          {!done ? (
            <div>
              <div className="mb-6 flex items-center justify-between text-sm text-text-muted">
                <span>
                  Question {step + 1} of {total}
                </span>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1 hover:text-primary"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                )}
              </div>
              <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gold transition-all"
                  style={{ width: `${(step / total) * 100}%` }}
                />
              </div>
              <h2 className="font-display text-2xl font-semibold text-primary">{q.question}</h2>
              <ul className="mt-6 space-y-3">
                {q.options.map((opt, idx) => (
                  <li key={opt.label}>
                    <button
                      type="button"
                      onClick={() => choose(q.id, idx)}
                      className={`w-full rounded-xl border px-5 py-4 text-left text-base transition hover:border-primary hover:bg-primary/5 ${
                        answers[q.id] === idx ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      {opt.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            top && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Your closest match</p>
                <h2 className="font-display mt-2 text-3xl font-bold text-primary">{top.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-text-muted">{top.summary}</p>
                <ul className="mt-5 space-y-2">
                  {top.marks.map((m) => (
                    <li key={m} className="flex gap-2 text-text">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                      {m}
                    </li>
                  ))}
                </ul>
                <Link
                  to={top.guide.to}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-button-text transition hover:opacity-90"
                >
                  Read: {top.guide.label} <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {top.more.map((l) => (
                    <Link key={l.to} to={l.to} className="text-primary underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  ))}
                </div>

                <h3 className="font-display mt-10 text-xl font-semibold text-primary">How you compare</h3>
                <ul className="mt-4 space-y-3">
                  {ranking.slice(0, 5).map((r) => {
                    const t = DENOMINATION_TRADITIONS[r.id];
                    return (
                      <li key={r.id}>
                        <div className="flex justify-between text-sm">
                          <Link to={t.guide.to} className="font-medium text-text hover:text-primary">
                            {t.name}
                          </Link>
                          <span className="text-text-muted">{Math.round((r.score / max) * 100)}%</span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                          <div className="h-full rounded-full bg-primary/80" style={{ width: `${(r.score / max) * 100}%` }} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  onClick={restart}
                  className="mt-8 inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary"
                >
                  <RotateCcw className="h-4 w-4" /> Take the quiz again
                </button>
              </div>
            )
          )}
        </section>

        <section className="prose-content mt-14 space-y-4 text-text" aria-labelledby="traditions-heading">
          <h2 id="traditions-heading" className="font-display text-2xl font-bold text-primary">
            The eight Protestant traditions in this quiz
          </h2>
          <p className="leading-relaxed text-text-muted">
            Protestant churches share the Reformation conviction that Scripture is the final authority and that sinners
            are saved by grace through faith in Christ. They differ on baptism, the Lord’s Supper, church government,
            worship, and the work of the Holy Spirit. These are the families the quiz compares:
          </p>
          <ul className="grid gap-4 md:grid-cols-2">
            {Object.values(DENOMINATION_TRADITIONS).map((t) => (
              <li key={t.id} className="rounded-xl border border-border/60 p-5">
                <h3 className="font-display text-lg font-semibold text-primary">
                  <Link to={t.guide.to} className="hover:underline">
                    {t.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{t.summary}</p>
              </li>
            ))}
          </ul>
          <p className="leading-relaxed text-text-muted">
            Want the bigger picture first? Read{" "}
            <Link to="/protestantism/main-protestant-denominations-explained/" className="text-primary underline">
              the main Protestant denominations explained
            </Link>
            ,{" "}
            <Link to="/protestantism/how-many-protestant-denominations/" className="text-primary underline">
              how many Protestant denominations there are
            </Link>
            , or{" "}
            <Link to="/protestantism/protestant-vs-catholic-key-differences/" className="text-primary underline">
              Protestant vs Catholic differences
            </Link>
            .
          </p>
        </section>

        <section className="mt-14 mb-16" aria-labelledby="quiz-faq-heading">
          <h2 id="quiz-faq-heading" className="font-display text-2xl font-bold text-primary">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-6">
            {DENOMINATION_QUIZ_FAQS.map((f) => (
              <div key={f.question}>
                <h3 className="font-semibold text-text">{f.question}</h3>
                <p className="mt-2 leading-relaxed text-text-muted">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </SiteShell>
    </>
  );
}
