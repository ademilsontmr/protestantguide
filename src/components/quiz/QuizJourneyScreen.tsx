import { Button } from "@/components/ui/button";
import { CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import type { QuizJourneyMilestone } from "@/data/quizJourneyMilestones";
import { ProgressBar } from "@/components/quiz/ProgressBar";

interface QuizJourneyScreenProps {
  milestone: QuizJourneyMilestone;
  questionsCompleted: number;
  totalQuestions: number;
  onContinue: () => void;
}

export function QuizJourneyScreen({
  milestone,
  questionsCompleted,
  totalQuestions,
  onContinue,
}: QuizJourneyScreenProps) {
  return (
    <div className="w-full max-w-lg mx-auto px-4 animate-slide-up">
      <ProgressBar current={questionsCompleted} total={totalQuestions} />

      <div className="bg-surface rounded-2xl shadow-soft border border-border/50 overflow-hidden">
        <div className="bg-gradient-to-br from-accent/20 via-accent/5 to-transparent px-6 py-5 text-center border-b border-border/40">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {milestone.badge}
          </span>
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-accent mt-4 mb-3 shadow-glow">
            <Sparkles className="w-7 h-7 text-accent-foreground" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-primary leading-snug">{milestone.title}</h2>
          <p className="mt-2 text-sm font-medium text-accent-ink">{milestone.progressLabel}</p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <p className="text-text-muted text-base leading-relaxed text-center">{milestone.subtitle}</p>

          <ul className="space-y-3">
            {milestone.bullets.map((line) => (
              <li key={line} className="flex gap-3 text-sm text-text">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-accent-ink mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center gap-2 rounded-xl bg-secondary/50 py-3 px-4 text-sm text-text-muted">
            <TrendingUp className="w-4 h-4 text-primary shrink-0" />
            <span>Stay with it — your personalized results are worth the next few minutes.</span>
          </div>

          <Button
            type="button"
            onClick={onContinue}
            className="w-full h-12 bg-gradient-accent hover:opacity-90 text-accent-foreground font-semibold text-lg shadow-glow transition-all duration-300"
          >
            {milestone.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
