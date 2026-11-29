import { Link } from "react-router-dom";
import { BookOpen, ChevronRight, Compass, Search } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Pick a pillar",
    description: "Start with the Holy Bible, prayer, devotionals, study, Protestantism, or Christian living.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Read Scripture-first guides",
    description: "Every article uses Protestant theology and English keywords people actually search.",
  },
  {
    number: "03",
    icon: Search,
    title: "Go deeper daily",
    description: "Follow internal links, reading plans, and optional faith quiz for personal reflection.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-y border-border/60 bg-secondary/25 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Simple path
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
            How Protestant Guide works
          </h2>
          <p className="mt-3 text-text-muted">
            Built for discovery in Google and Bing—and for growing in Christ through the Bible.
          </p>
        </div>

        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-border bg-surface px-6 pb-8 pt-10 text-center shadow-sm"
              >
                <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-button-text">
                  {step.number}
                </div>
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{step.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            to="/bible/"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-button-text shadow-soft transition hover:bg-button-hover"
          >
            Start with Scripture
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
