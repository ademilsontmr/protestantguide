import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Check, Loader2 } from "lucide-react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { GuideCover, Sunrise } from "@/components/quiz/GuideCover";
import { QuizFlowFooter } from "@/components/quiz/QuizFlowFooter";
import { PageSEO } from "@/components/seo/PageSEO";
import { Button } from "@/components/ui/button";
import { AREAS, buildPortrait, LETTER_OPENING } from "@/data/faithGuide/portrait";
import { calculateNormalizedScore, getResultLevel, questions } from "@/data/quizQuestions";
import { useQuizSession } from "@/hooks/useQuizSession";
import { createQuizSession, patchQuizSession, readQuizSession, saveQuizAnswers } from "@/lib/quizStorage";
import { SITE_EMAIL } from "@/lib/site";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { QUIZ_TEST_TYPE, STRIPE_FAITH_QUIZ } from "@/lib/stripeConfig";

interface LocationState {
  testType?: string;
  answers?: number[];
}

const RECEIVE = [
  {
    title: "A personal letter",
    text: "Written for the season your answers describe, whether you feel strong, tired or far away.",
  },
  {
    title: "A portrait of your walk",
    text: "Worship, prayer, the Bible, daily life and witness: what is growing, and what needs gentle care.",
  },
  {
    title: "Your next seven days",
    text: "One small step a day with a short Bible reading, starting where you need it most.",
  },
  {
    title: "A 40-page guide to keep",
    text: "The great truths of the Protestant faith with Scripture beside them, plus prayers, promises and a 30-day reading plan.",
  },
];

/** Each answer is a real page of the guide: keep the titles in step with data/faithGuide/chapters.ts. */
const QUESTIONS = [
  { question: "How can God accept someone like me?", page: "Faith alone" },
  { question: "What do I do after I have failed again?", page: "When you fall" },
  { question: "How do I pray when I do not know what to say?", page: "How to pray: the prayer Jesus taught" },
  { question: "Where do I start with the Bible?", page: "How to read the Bible" },
  { question: "Has God left me when I feel low or full of doubt?", page: "When your heart is heavy" },
  { question: "How do I explain what I believe?", page: "The gospel on one page" },
];

const PRICE = `US$\u00a0${STRIPE_FAITH_QUIZ.amountUsd.toFixed(2)}`;

const SAMPLE_PAGES = [
  { file: "loved", alt: "Guide page titled Loved before you did anything, with 1 John 4:10" },
  { file: "faith-alone", alt: "Guide page titled Faith alone, with Romans 4:5 and the Westminster Shorter Catechism" },
  { file: "seven-days", alt: "Guide page titled Your next seven days, with one step and one reading for each day" },
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const locationState = useLocation().state as LocationState | null;
  const { session, loading, saveName, refreshSession } = useQuizSession();
  const [name, setName] = useState(() => readQuizSession()?.user_name ?? "");

  const incoming = locationState?.answers;
  const answers = useMemo(
    () => (incoming?.length ? incoming : session?.answers?.length ? session.answers : (readQuizSession()?.answers ?? [])),
    [incoming, session?.answers]
  );
  const quizComplete = answers.length >= questions.length;

  useEffect(() => {
    if (!incoming?.length) return;
    const testType = locationState?.testType ?? QUIZ_TEST_TYPE;
    try {
      saveQuizAnswers(incoming);
      patchQuizSession({ test_type: testType });
    } catch {
      if (!readQuizSession()) createQuizSession();
      patchQuizSession({ answers: incoming, test_type: testType });
    }
    refreshSession();
  }, [incoming, locationState?.testType, refreshSession]);

  useEffect(() => {
    if (loading) return;
    if (!quizComplete) navigate("/quiz", { replace: true });
    else if (session?.paid) navigate("/quiz-results", { replace: true });
  }, [quizComplete, loading, navigate, session?.paid]);

  // On phones a payment bar appears once the form has scrolled out of view.
  const formRef = useRef<HTMLDivElement>(null);
  const [formVisible, setFormVisible] = useState(true);
  const ready = !loading && quizComplete;
  useEffect(() => {
    if (!ready || !formRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting));
    observer.observe(formRef.current);
    return () => observer.disconnect();
  }, [ready]);

  const portrait = useMemo(() => {
    if (!quizComplete) return null;
    const score = calculateNormalizedScore(answers.reduce((sum, n) => sum + (n || 0), 0));
    return buildPortrait("", answers, score, getResultLevel(score));
  }, [answers, quizComplete]);

  const seo = (
    <PageSEO
      title="Checkout | Protestant Guide"
      description="Complete your Protestant faith quiz purchase on Protestant Guide."
      path="/checkout"
      noindex
      keywords={getStaticPageKeywords("/checkout")}
    />
  );

  if (loading || !portrait) {
    return (
      <>
        {seo}
        <div className="flex min-h-screen items-center justify-center bg-background">
          <div className="text-center">
            <Loader2 className="mx-auto mb-4 h-8 w-8 animate-spin text-accent-ink" />
            <p className="text-text-muted">Loading…</p>
          </div>
        </div>
      </>
    );
  }

  const firstDay = AREAS[portrait.tender].week[0];
  const firstName = name.trim().split(/\s+/)[0] || "Friend";

  return (
    <>
      {seo}
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <main>
          <section className="relative overflow-hidden bg-[#092a54] text-white">
            <Sunrise className="pointer-events-none absolute -bottom-60 left-1/2 w-[30rem] -translate-x-1/2 md:left-1/4" />
            <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 py-12 md:grid-cols-[1fr_25rem] md:gap-14 md:py-20">
              <div>
                <h1 className="text-balance font-display text-4xl leading-tight md:text-5xl md:leading-[1.12]">
                  Your letter is ready to open.
                </h1>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-white/85">
                  Thank you for your honesty. Your 30 answers describe {portrait.season.heading}, and here is one thing we
                  already thank God for:
                </p>
                <p className="mt-5 border-l-2 border-accent pl-5 text-pretty font-display text-xl italic leading-relaxed md:text-2xl">
                  {portrait.graces[0]}
                </p>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-white/85">
                  We also found the area that asks for the most care. Your seven-day plan starts there, one small step at a
                  time.
                </p>
              </div>
              <div ref={formRef}>
                <CheckoutForm
                  name={name}
                  onNameChange={setName}
                  onSave={saveName}
                  sessionId={session?.id}
                />
                <p className="mt-4 text-center text-sm text-white/70">Operated by SmartX Digital</p>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-5xl px-5 py-14 md:py-20">
            <h2 className="font-display text-3xl text-primary md:text-4xl">Read the first lines now</h2>
            <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-text-muted">
              This is the real beginning of your letter and the real first day of your plan.
            </p>
            <div className="mt-8 grid items-start gap-6 md:grid-cols-[1.5fr_1fr] md:gap-8">
              <article className="rounded-2xl border border-border/60 bg-surface-elevated p-6 shadow-soft md:p-9">
                <h3 className="break-words font-display text-2xl text-primary">Dear {firstName},</h3>
                <div className="mt-4 space-y-4 text-pretty text-lg leading-relaxed text-text">
                  <p>{LETTER_OPENING}</p>
                  <p>{portrait.season.letter[0]}</p>
                </div>
                <p className="mt-5 border-t border-border/70 pt-5 text-pretty text-text-muted">
                  Your letter continues, and names the place where we suggest you begin.
                </p>
              </article>
              <div className="rounded-2xl bg-secondary/60 p-6 md:p-9">
                <p className="font-semibold text-accent-ink">Day 1 of 7</p>
                <h3 className="mt-1 text-xl font-semibold text-primary">{firstDay.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-text">{firstDay.action}</p>
                <p className="mt-3 text-text-muted">Read {firstDay.passage}</p>
              </div>
            </div>
            <Button asChild className="mt-8 hidden h-14 bg-accent px-7 text-base font-semibold text-accent-foreground hover:bg-accent/90 md:inline-flex">
              <a href="#unlock">Open the rest of my letter</a>
            </Button>
          </section>

          <section className="bg-secondary/40">
            <div className="mx-auto max-w-5xl px-5 py-14 md:py-20">
              <h2 className="max-w-2xl text-balance font-display text-3xl text-primary md:text-4xl">
                For the questions you may be carrying
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-text-muted">
                Each one has its own page in your guide, answered from Scripture.
              </p>
              <dl className="mt-8 grid gap-x-12 md:grid-cols-2">
                {QUESTIONS.map((item) => (
                  <div key={item.page} className="border-t border-border py-5">
                    <dt className="text-pretty text-lg font-semibold text-primary">{item.question}</dt>
                    <dd className="mt-1 text-text-muted">Page: {item.page}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-14 md:grid-cols-[1fr_auto] md:gap-20 md:py-20">
            <div>
              <h2 className="font-display text-3xl text-primary md:text-4xl">What you will receive</h2>
              <ul className="mt-8 space-y-6">
                {RECEIVE.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                      <p className="mt-1 text-pretty leading-relaxed text-text">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <GuideCover name={name.trim() || "Your name"} />
          </section>

          <section className="bg-secondary/40">
            <div className="mx-auto max-w-5xl px-5 py-14 md:py-20">
              <h2 className="font-display text-3xl text-primary md:text-4xl">Look inside the guide</h2>
              <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-text-muted">
                Three real pages from a sample copy. Every Bible quotation is taken from the World English Bible, and the
                catechisms are quoted word for word.
              </p>
              <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0">
                {SAMPLE_PAGES.map((page) => (
                  <li key={page.file} className="w-[78%] shrink-0 snap-center md:w-auto">
                    <a href={`/images/guide/guide-${page.file}.webp`} target="_blank" rel="noopener" className="block">
                      <img
                        src={`/images/guide/guide-${page.file}.webp`}
                        alt={page.alt}
                        width={960}
                        height={1242}
                        loading="lazy"
                        className="h-auto w-full rounded-md bg-white shadow-soft ring-1 ring-border/60"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mx-auto max-w-3xl px-5 py-14 md:py-20">
            <h2 className="font-display text-3xl text-primary">Good to know</h2>
            <dl className="mt-6 divide-y divide-border/70">
              {[
                {
                  q: "When do I receive it?",
                  a: "Right after payment. Stripe brings you back here, your results open, and you can download the PDF.",
                },
                {
                  q: "Where is it kept?",
                  a: "Your results stay in this browser, on this device. Download the PDF to keep a copy anywhere.",
                },
                {
                  q: "Is it really about me?",
                  a: "Yes. The letter, portrait, next steps and seven-day plan are chosen automatically from your answers. The teaching pages are the same for everyone.",
                },
              ].map((item) => (
                <div key={item.q} className="py-5">
                  <dt className="text-lg font-semibold text-primary">{item.q}</dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-text">{item.a}</dd>
                </div>
              ))}
              <div className="py-5">
                <dt className="text-lg font-semibold text-primary">What if something goes wrong?</dt>
                <dd className="mt-1 text-pretty leading-relaxed text-text">
                  Write to{" "}
                  <a href={`mailto:${SITE_EMAIL}`} className="break-words font-semibold text-accent-ink underline underline-offset-2">
                    {SITE_EMAIL}
                  </a>{" "}
                  with your receipt and we will help you.
                </dd>
              </div>
            </dl>
          </section>

          <section className="bg-[#092a54] text-white">
            <div className="mx-auto max-w-3xl px-5 py-14 text-center md:py-20">
              <h2 className="text-balance font-display text-3xl leading-tight md:text-4xl">
                You already did the honest part. Take the next step.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-white/85">
                Your letter, your portrait, seven days to begin and a guide you can return to for years. {PRICE}, paid once.
              </p>
              <Button asChild className="mt-8 h-14 w-full bg-accent px-8 text-base font-semibold text-accent-foreground hover:bg-accent/90 sm:w-auto">
                <a href="#unlock">Get my results and guide</a>
              </Button>
              <p className="mx-auto mt-8 max-w-xl text-pretty leading-relaxed text-white/80">
                God’s love is not for sale, and you do not need this guide to come to him. If money is tight,{" "}
                <Link to="/bible-guides/john-3-16-meaning/" className="font-semibold text-white underline underline-offset-4">
                  read the good news of John 3:16
                </Link>{" "}
                here for free.
              </p>
            </div>
          </section>
        </main>
        <QuizFlowFooter />
        {!formVisible && (
          <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t border-border bg-surface-elevated px-5 py-3 shadow-2xl md:hidden">
            <p className="shrink-0 text-sm leading-tight text-text-muted">
              <span className="block text-lg font-bold text-primary">{PRICE}</span>
              paid once
            </p>
            <Button asChild className="h-12 flex-1 bg-accent text-base font-semibold text-accent-foreground hover:bg-accent/90">
              <a href="#unlock">Get my results</a>
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default CheckoutPage;
