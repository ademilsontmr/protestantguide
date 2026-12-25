/** Shown after completing question index 9 (Q10) and 19 (Q20). */
export const QUIZ_MILESTONE_AFTER_INDEX = [9, 19] as const;

export type QuizJourneyId = 1 | 2;

export interface QuizJourneyMilestone {
  id: QuizJourneyId;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  cta: string;
  progressLabel: string;
}

export const quizJourneyMilestones: Record<QuizJourneyId, QuizJourneyMilestone> = {
  1: {
    id: 1,
    badge: "Milestone · 10 of 30",
    title: "Congratulations — you're doing really well so far!",
    subtitle:
      "You've been thoughtful and honest. That kind of reflection is exactly what helps believers grow in Scripture, prayer, and everyday obedience.",
    bullets: [
      "Your answers are shaping a personalized faith profile",
      "There are no wrong answers here, only honest ones",
      "Only 20 questions left to unlock your full breakdown",
    ],
    cta: "Continue my assessment",
    progressLabel: "33% complete",
  },
  2: {
    id: 2,
    badge: "Milestone · 20 of 30",
    title: "Well done — you're more than halfway there!",
    subtitle:
      "Finishing strong matters. The last stretch covers church life, witness, and spiritual habits — the areas that often reveal where God wants to deepen your walk next.",
    bullets: [
      "Take the time you need; your answers are saved on this device",
      "They will shape your personal letter, plan and PDF guide",
      "Just 10 questions stand between you and your results",
    ],
    cta: "Finish the last 10 questions",
    progressLabel: "67% complete",
  },
};

export function milestoneIdForQuestionIndex(completedIndex: number): QuizJourneyId | null {
  if (completedIndex === 9) return 1;
  if (completedIndex === 19) return 2;
  return null;
}
