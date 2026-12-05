import { Button } from "@/components/ui/button";
import { BookOpen, Heart, Sparkles } from "lucide-react";

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="max-w-2xl mx-auto text-center px-4 py-8">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
        <BookOpen className="w-8 h-8 text-accent-ink" />
      </div>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-text mb-4">
        How is your{" "}
        <span className="text-gradient-accent">Protestant faith walk</span>?
      </h1>

      <p className="text-lg text-text-muted mb-10 leading-relaxed">
        Discover where you stand in Scripture, prayer, and discipleship through this honest, Scripture-minded
        assessment.
      </p>

      <h2 className="text-left text-sm font-semibold uppercase tracking-wide text-text-muted mb-4">
        What you will discover
      </h2>

      <div className="grid gap-4 text-left mb-10">
        <div className="flex gap-4 p-4 rounded-xl bg-surface border border-border/50">
          <Heart className="w-6 h-6 text-accent-ink shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text">Faith snapshot</h3>
            <p className="text-sm text-text-muted">
              See how you engage Scripture, prayer, and church community today.
            </p>
          </div>
        </div>
        <div className="flex gap-4 p-4 rounded-xl bg-surface border border-border/50">
          <Sparkles className="w-6 h-6 text-accent-ink shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text">Growth level</h3>
            <p className="text-sm text-text-muted">Find where you are on your spiritual journey.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 rounded-xl bg-surface border border-border/50">
          <BookOpen className="w-6 h-6 text-accent-ink shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text">Next steps</h3>
            <p className="text-sm text-text-muted">Get practical guidance to grow in Christ-centered living.</p>
          </div>
        </div>
      </div>

      <Button onClick={onStart} size="lg" className="w-full sm:w-auto px-10 py-6 text-base font-semibold">
        Start the quiz
      </Button>

      <p className="text-xs text-text-muted mt-6">Your answers stay private on this device and are never sold.</p>
    </div>
  );
}
