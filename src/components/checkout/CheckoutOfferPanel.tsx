import { CheckCircle2, Shield, Sparkles } from "lucide-react";
import { STRIPE_FAITH_QUIZ } from "@/lib/stripeConfig";

const INCLUDED = [
  "A caring portrait of 5 areas of your walk with God",
  "Personal strengths & gentle growth opportunities",
  "Scripture-backed next steps tailored to your answers",
  "A 40-page PDF guide written around your answers, with 7-day and 30-day plans",
  "Lifetime access on this device — revisit anytime",
] as const;

interface CheckoutOfferPanelProps {
  normalizedScore?: number;
}

export function CheckoutOfferPanel({ normalizedScore }: CheckoutOfferPanelProps) {
  return (
    <div className="space-y-6 md:sticky md:top-8">
      <div className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-sm font-medium text-primary">
        <Sparkles className="h-4 w-4 text-accent-ink" />
        You finished all 30 questions
      </div>

      <div>
        <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">
          Your personalized Protestant faith profile is waiting
        </h2>
        <p className="text-text-muted text-lg leading-relaxed mt-3">
          You&apos;ve done the hard part — reflecting honestly on Scripture, prayer, church, and witness. One
          secure step unlocks the full picture God is inviting you into next.
        </p>
      </div>

      {typeof normalizedScore === "number" && (
        <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-surface to-secondary/40 p-6 shadow-soft">
          <p className="text-sm font-medium text-text-muted">Preliminary faith walk score</p>
          <p className="font-display text-4xl font-bold text-primary mt-1">{normalizedScore}</p>
          <p className="text-sm text-text-muted mt-1">out of 100 — full category analysis locked below</p>
          <div
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background/95 to-transparent backdrop-blur-[2px] flex items-end justify-center pb-2"
            aria-hidden
          >
            <span className="text-xs font-semibold text-primary">Unlock to reveal your faith profile</span>
          </div>
        </div>
      )}

      <ul className="space-y-3">
        {INCLUDED.map((item) => (
          <li key={item} className="flex gap-3 text-sm md:text-base text-text">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-ink mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl border border-border/60 bg-surface p-5 shadow-soft">
        <p className="text-sm text-text-muted line-through">Comparable ministry assessments $49+</p>
        <p className="font-display text-2xl text-primary mt-1">
          Today: <span className="text-accent-ink">US$ {STRIPE_FAITH_QUIZ.amountUsd.toFixed(2)}</span>
          <span className="text-base font-normal text-text-muted"> · one time</span>
        </p>
        <p className="text-sm text-text-muted mt-2">Less than two coffees — invested in your walk with Christ.</p>
      </div>

      <blockquote className="rounded-xl border-l-4 border-accent bg-background/80 px-4 py-3 text-sm text-text italic">
        “Seeing my pillars laid out helped me finally commit to daily Scripture. Worth every penny.”
        <footer className="mt-2 not-italic text-text-muted text-xs">— Rachel M., small group leader</footer>
      </blockquote>

      <div className="flex flex-wrap gap-4 text-xs text-text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Shield className="h-4 w-4 text-primary" />
          Stripe · 256-bit encryption
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          Instant access after payment
        </span>
      </div>
    </div>
  );
}
