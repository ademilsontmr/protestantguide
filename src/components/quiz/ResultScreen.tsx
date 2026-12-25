import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check, Copy, Download, Loader2, RotateCcw, Share2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  AREAS,
  areaReading,
  areaWord,
  BLESSING,
  buildPortrait,
  INVITATION_PRAYER,
  INVITATION_VERSE,
  WELCOME_TRUTHS,
} from "@/data/faithGuide/portrait";
import type { Verse } from "@/data/faithGuide/types";
import type { ResultLevel } from "@/data/quizQuestions";
import { SITE_URL } from "@/lib/site";

interface ResultScreenProps {
  score: number;
  level: ResultLevel;
  userName: string;
  answers: number[];
  sessionId: string;
  onRestart: () => void;
}

const GUIDE_CONTENTS = [
  "A personal letter and the portrait of your walk",
  "The Trinity, Jesus, the cross and the resurrection",
  "The five solas of the Reformation, explained simply",
  "The Holy Spirit, assurance, the church, baptism and the Lord’s Supper",
  "How to read the Bible, pray, and come back after a fall",
  "Your 7-day plan, a 30-day reading plan, prayers and promises",
];

/** "1 Corinthians 10:12-13" -> "/bible/1-corinthians/10/" */
function passagePath(passage: string): string {
  const [, book, chapter] = /^(.+) (\d+)(?::.+)?$/.exec(passage) ?? [];
  const slug = book.toLowerCase().replace(/ /g, "-");
  return `/bible/${slug === "psalm" ? "psalms" : slug}/${chapter}/`;
}

function readProgress(key: string): number[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Sunrise({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none">
      {[78, 106, 134, 162, 190].map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} className="stroke-accent" strokeWidth="1.2" opacity={0.6 - i * 0.11} />
      ))}
      <circle cx="200" cy="200" r="50" className="fill-accent" />
    </svg>
  );
}

function GuideCover({ name }: { name: string }) {
  return (
    <div
      className="relative mx-auto aspect-[8.5/11] w-56 overflow-hidden rounded-md bg-[#092a54] text-center text-white shadow-2xl ring-1 ring-white/15 sm:w-64"
      aria-hidden="true"
    >
      <p className="pt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-accent">Protestant Guide</p>
      <p className="mt-3 font-display text-4xl font-semibold">Beloved</p>
      <Sunrise className="absolute left-1/2 top-[34%] w-52 -translate-x-1/2" />
      <div className="absolute -bottom-10 -left-16 h-36 w-72 rounded-[50%] bg-[#0d4d92]" />
      <div className="absolute -bottom-14 -right-20 h-36 w-72 rounded-[50%] bg-[#0a3a70]" />
      <div className="absolute inset-x-4 bottom-5">
        <p className="text-[10px] text-white/80">Written for</p>
        <p className="truncate font-display text-lg font-semibold">{name}</p>
      </div>
    </div>
  );
}

function Section({ title, lead, children, id }: { title: string; lead?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-6 px-5 py-12 md:py-16">
      <h2 className="text-balance font-display text-3xl text-primary md:text-4xl">{title}</h2>
      {lead && <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-text-muted">{lead}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Scripture({ verse, className = "" }: { verse: Verse; className?: string }) {
  return (
    <figure className={className}>
      <blockquote className="text-pretty font-display text-lg italic leading-relaxed text-primary">{verse.text}</blockquote>
      <figcaption className="mt-2 text-sm font-semibold text-accent-ink">{verse.ref}</figcaption>
    </figure>
  );
}

export function ResultScreen({ score, level, userName, answers, sessionId, onRestart }: ResultScreenProps) {
  const portrait = useMemo(() => buildPortrait(userName, answers, score, level), [userName, answers, score, level]);
  const { firstName, season } = portrait;
  const tender = AREAS[portrait.tender];
  const planKey = `faith_plan_${sessionId}`;
  const [done, setDone] = useState<number[]>(() => readProgress(planKey));
  const [preparing, setPreparing] = useState(false);

  const toggleDay = (day: number) => {
    const next = done.includes(day) ? done.filter((d) => d !== day) : [...done, day];
    setDone(next);
    try {
      localStorage.setItem(planKey, JSON.stringify(next));
    } catch {
      /* storage is full or blocked: the plan still works for this visit */
    }
  };

  const downloadGuide = async () => {
    setPreparing(true);
    try {
      const { downloadFaithGuide } = await import("@/utils/faithGuidePdf");
      await downloadFaithGuide(portrait, userName);
      toast.success("Your guide is ready. Look in your downloads.");
    } catch (error) {
      console.error(error);
      toast.error("We could not prepare your guide. Check your connection and try again.");
    } finally {
      setPreparing(false);
    }
  };

  const copy = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(message);
    } catch {
      toast.error("Your browser did not allow copying.");
    }
  };

  const share = async () => {
    const url = `${SITE_URL}/quiz/`;
    const text = "This faith quiz helped me take an honest look at my walk with God. You might like it too.";
    if (!navigator.share) return copy(`${text} ${url}`, "Invitation copied.");
    try {
      await navigator.share({ title: "Protestant Guide faith quiz", text, url });
    } catch {
      /* the person closed the share sheet */
    }
  };

  const downloadButton = (
    <Button
      onClick={downloadGuide}
      disabled={preparing}
      className="h-14 bg-accent px-7 text-base font-semibold text-accent-foreground hover:bg-accent/90"
    >
      {preparing ? <Loader2 className="animate-spin" /> : <Download />}
      {preparing ? "Preparing your guide…" : "Download my guide (PDF)"}
    </Button>
  );

  return (
    <>
      <header className="relative overflow-hidden bg-[#092a54] text-white">
        <Sunrise className="pointer-events-none absolute -bottom-52 left-1/2 w-[30rem] -translate-x-1/2 opacity-70 md:-right-20 md:bottom-auto md:left-auto md:top-1/2 md:w-[38rem] md:-translate-y-1/2 md:translate-x-0 md:opacity-100" />
        <div className="relative mx-auto max-w-5xl px-5 pb-64 pt-16 animate-slide-up md:py-28">
          <h1 className="max-w-xl text-balance break-words font-display text-4xl leading-tight md:text-6xl md:leading-[1.1]">
            {firstName}, you are deeply loved.
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-white/85 md:text-xl">
            Before we talk about your answers, hear this: God’s love for you does not rise or fall with them. Your answers
            describe {season.heading}, and there is something good for you here.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {downloadButton}
            <Button asChild variant="ghost" className="h-14 px-6 text-base text-white hover:bg-white/10 hover:text-white">
              <a href="#letter">Read my letter</a>
            </Button>
          </div>
        </div>
      </header>

      <Section title="Three things that were true before you answered">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {WELCOME_TRUTHS.map((truth) => (
            <div key={truth.title} className="border-t-2 border-accent pt-5">
              <h3 className="font-display text-2xl text-primary">{truth.title}</h3>
              <p className="mt-2 leading-relaxed text-text">{truth.text}</p>
              <Scripture verse={truth.verse} className="mt-4" />
            </div>
          ))}
        </div>
      </Section>

      <div id="letter" className="scroll-mt-6 px-5">
        <article className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-surface-elevated p-7 shadow-soft md:p-12">
          <h2 className="font-display text-3xl text-primary">Dear {firstName},</h2>
          <div className="mt-6 space-y-5 text-pretty text-lg leading-relaxed text-text">
            <p>Thank you for your honesty. Answering thirty questions about your soul takes courage.</p>
            {season.letter.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{portrait.summary}</p>
            <p>Take your time with this page. It will be here on this device when you come back.</p>
          </div>
        </article>
      </div>

      <Section
        title="A portrait of your walk"
        lead="Five areas of life with God, as your answers describe them today. This is a picture of habits. It is not a measure of your worth, or of how God sees you in Christ."
      >
        <ul className="divide-y divide-border/70">
          {portrait.ranked.map((key) => {
            const percent = portrait.scores[key];
            return (
              <li key={key} className="grid gap-x-10 gap-y-3 py-6 first:pt-0 md:grid-cols-[17rem_1fr]">
                <div>
                  <h3 className="font-display text-xl text-primary">{AREAS[key].label}</h3>
                  <p className="mt-1 text-sm text-text-muted">{AREAS[key].about}</p>
                </div>
                <div>
                  <div className="flex items-center gap-4">
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(4, percent)}%` }} />
                    </div>
                    <span className="w-28 text-right text-sm font-semibold text-accent-ink">{areaWord(percent)}</span>
                  </div>
                  <p className="mt-3 text-pretty leading-relaxed text-text">{areaReading(key, percent)}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-text-muted">
          Taken together, your answers come to {score} out of 100, which we call “{season.title}.” Seasons change, and God is
          faithful in all of them.
        </p>
      </Section>

      <div className="bg-secondary/40">
        <div className="mx-auto grid max-w-5xl gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
          <section>
            <h2 className="font-display text-3xl text-primary">What we thank God for in you</h2>
            <ul className="mt-6 space-y-5">
              {portrait.graces.map((grace) => (
                <li key={grace} className="flex gap-4 text-lg leading-relaxed text-text">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
                  {grace}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-3xl text-primary">Three gentle next steps</h2>
            <ul className="mt-6 space-y-5">
              {portrait.steps.map((step) => (
                <li key={step} className="flex gap-4 text-lg leading-relaxed text-text">
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
                  {step}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-text-muted">Choose one. The others can wait.</p>
          </section>
        </div>
      </div>

      <section className="bg-[#092a54] text-white">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-16 md:grid-cols-[auto_1fr] md:gap-16 md:py-24">
          <GuideCover name={userName} />
          <div>
            <h2 className="text-balance font-display text-3xl md:text-4xl">A 40-page guide with your name on it</h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-white/85">
              Beloved opens the great truths Protestants have confessed for five centuries, one page at a time, with the
              Scriptures beside them.
            </p>
            <ul className="mt-6 space-y-3">
              {GUIDE_CONTENTS.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-white/90">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">{downloadButton}</div>
          </div>
        </div>
      </section>

      <Section
        title="Your next seven days"
        lead={`One small step a day, chosen for ${tender.phrase}. Start any day you like. If you miss one, simply take the next.`}
      >
        <p className="mb-3 text-sm font-semibold text-accent-ink" aria-live="polite">
          {done.length === 0
            ? "Ready when you are"
            : done.length === 7
              ? "All seven days complete. Well done, and thanks be to God."
              : `${done.length} of 7 days complete`}
        </p>
        <ol className="divide-y divide-border/70 rounded-2xl border border-border/60 bg-surface-elevated">
          {tender.week.map((day, i) => {
            const checked = done.includes(i);
            return (
              <li key={day.title} className="flex gap-4 p-5 md:gap-6 md:px-7">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  aria-label={`Day ${i + 1}: ${day.title}`}
                  onClick={() => toggleDay(i)}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-display text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    checked ? "border-accent bg-accent text-accent-foreground" : "border-accent/60 text-accent-ink hover:bg-accent/15"
                  }`}
                >
                  {checked ? <Check className="h-5 w-5" /> : i + 1}
                </button>
                <div>
                  <h3 className="text-lg font-semibold text-primary">{day.title}</h3>
                  <p className="mt-1 text-pretty leading-relaxed text-text">{day.action}</p>
                  <Link
                    to={passagePath(day.passage)}
                    className="mt-1 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-accent-ink underline-offset-4 hover:underline"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Read {day.passage}
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <div className="mx-auto max-w-3xl px-5 pb-4 text-center">
        <h2 className="font-display text-3xl text-primary">A prayer for this week</h2>
        <p className="mt-6 text-pretty font-display text-xl italic leading-relaxed text-text md:text-2xl md:leading-relaxed">
          {tender.prayer}
        </p>
        <Button variant="outline" className="mt-6 h-11" onClick={() => copy(tender.prayer, "Prayer copied.")}>
          <Copy /> Copy this prayer
        </Button>
      </div>

      <div className="mx-auto grid max-w-5xl gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
        <section>
          <h2 className="font-display text-2xl text-primary md:text-3xl">A companion for the road</h2>
          <p className="mt-4 font-semibold text-text">
            {tender.companion.name} <span className="font-normal text-text-muted">({tender.companion.years})</span>
          </p>
          <p className="mt-2 text-pretty leading-relaxed text-text">{tender.companion.story}</p>
          <Link
            to={tender.companion.path}
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-accent-ink underline-offset-4 hover:underline"
          >
            Read this story <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
        <section>
          <h2 className="font-display text-2xl text-primary md:text-3xl">Keep reading</h2>
          <ul className="mt-3 divide-y divide-border/70">
            {tender.reading.map((article) => (
              <li key={article.path}>
                <Link
                  to={article.path}
                  className="flex min-h-14 items-center justify-between gap-4 py-3 text-lg text-primary underline-offset-4 hover:underline"
                >
                  {article.title}
                  <ArrowRight className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-secondary/40 px-5 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-balance font-display text-3xl text-primary">If you are not sure where you stand with God</h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-text">
            You can come to Jesus now, exactly as you are. No quiz decides this, and no special words are required. If it helps,
            you can begin with a prayer like this one:
          </p>
          <p className="mt-5 border-l-2 border-accent pl-5 text-pretty text-lg italic leading-relaxed text-text">
            {INVITATION_PRAYER}
          </p>
          <Scripture verse={INVITATION_VERSE} className="mt-6" />
          <p className="mt-6 text-pretty leading-relaxed text-text-muted">
            Then tell a Christian you trust, and look for a church where the Bible is taught and people are cared for. If you are
            in crisis or thinking of harming yourself, please reach someone now: in the United States, call or text 988 at any
            hour. Elsewhere, call your local emergency number.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 text-center md:py-24">
        <h2 className="font-display text-xl text-text-muted">A blessing for you, {firstName}</h2>
        <blockquote className="mx-auto mt-5 max-w-2xl text-balance font-display text-2xl italic leading-relaxed text-primary md:text-3xl md:leading-relaxed">
          {BLESSING.text}
        </blockquote>
        <p className="mt-4 font-semibold text-accent-ink">{BLESSING.ref}</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button variant="outline" className="h-12 px-6" onClick={share}>
            <Share2 /> Invite a friend to the quiz
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" className="h-12 px-6 text-text-muted">
                <RotateCcw /> Retake quiz
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Erase these results?</AlertDialogTitle>
                <AlertDialogDescription>
                  Retaking the quiz removes this page and your paid access from this device. New results need a new purchase.
                  Download your guide first if you want to keep it.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep my results</AlertDialogCancel>
                <AlertDialogAction onClick={onRestart}>Erase and retake</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <p className="mx-auto mt-10 max-w-xl text-sm text-text-muted">
          Scripture quotations are from the World English Bible (public domain), which uses the name Yahweh where many English
          Bibles print “the LORD.”
        </p>
      </section>
    </>
  );
}
