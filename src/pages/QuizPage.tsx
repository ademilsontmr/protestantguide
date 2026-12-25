import { useState, useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QuizHeader } from "@/components/quiz/QuizHeader";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { QuizJourneyScreen } from "@/components/quiz/QuizJourneyScreen";
import { questions } from "@/data/quizQuestions";
import {
  milestoneIdForQuestionIndex,
  quizJourneyMilestones,
  type QuizJourneyId,
} from "@/data/quizJourneyMilestones";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuizSession } from "@/hooks/useQuizSession";
import { readQuizSession, saveQuizAnswers } from "@/lib/quizStorage";
import { QuizFlowFooter } from "@/components/quiz/QuizFlowFooter";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { QUIZ_TEST_TYPE } from "@/lib/stripeConfig";

const TOTAL = questions.length;

function checkoutState(answers: number[]) {
  return {
    testType: QUIZ_TEST_TYPE,
    answers,
    score: answers.reduce((a, b) => a + (b || 0), 0),
    maxScore: answers.length * 3,
  };
}

type QuizLocationState = { startFresh?: boolean };

const QuizPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const startFresh = (location.state as QuizLocationState | null)?.startFresh === true;
  const { createSession, clearSession } = useQuizSession();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [activeJourney, setActiveJourney] = useState<QuizJourneyId | null>(null);
  const [showCompletedChoice, setShowCompletedChoice] = useState(false);
  const initRef = useRef(false);

  const beginFreshQuiz = useCallback(() => {
    clearSession();
    setAnswers([]);
    setCurrentQuestion(0);
    setActiveJourney(null);
    setShowCompletedChoice(false);
    void createSession();
  }, [clearSession, createSession]);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;

    const stored = readQuizSession();
    const finished = (stored?.answers.length ?? 0) >= TOTAL;

    // Menu links ask for a fresh start. A finished quiz is still kept, because it may be paid for:
    // the results page and the choice below are where the person can decide to erase it.
    if (stored?.paid && finished) {
      navigate("/quiz-results", { replace: true });
      return;
    }

    if (stored && finished) {
      setAnswers(stored.answers);
      setShowCompletedChoice(true);
      return;
    }

    if (startFresh) {
      beginFreshQuiz();
      return;
    }

    if (!stored) {
      void createSession();
      return;
    }

    if (stored.answers.length > 0) {
      setAnswers(stored.answers);
      setCurrentQuestion(Math.min(stored.answers.length, TOTAL - 1));
    }
  }, [beginFreshQuiz, createSession, navigate, startFresh]);

  const goToCheckout = useCallback(
    (finalAnswers: number[]) => {
      try {
        saveQuizAnswers(finalAnswers);
      } catch (err) {
        console.error("Error saving answers:", err);
      }
      navigate("/checkout", { state: checkoutState(finalAnswers) });
    },
    [navigate]
  );

  const handleJourneyContinue = useCallback(() => {
    setActiveJourney(null);
    setCurrentQuestion((prev) => prev + 1);
  }, []);

  const handleSelectAnswer = useCallback(
    (points: number) => {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = points;
      setAnswers(newAnswers);

      setTimeout(() => {
        const milestoneId = milestoneIdForQuestionIndex(currentQuestion);

        if (currentQuestion < TOTAL - 1) {
          try {
            saveQuizAnswers(newAnswers);
          } catch (err) {
            console.error("Error saving answers:", err);
          }

          if (milestoneId) {
            setActiveJourney(milestoneId);
          } else {
            setCurrentQuestion((prev) => prev + 1);
          }
        } else {
          goToCheckout(newAnswers);
        }
      }, 300);
    },
    [answers, currentQuestion, goToCheckout]
  );

  const showJourney = activeJourney !== null;
  const question = !showJourney ? questions[currentQuestion] : undefined;

  return (
    <>
      <PageSEO
        title="Christian Faith Quiz: Scripture & Practice | Protestant Guide"
        description="Optional Protestant faith assessment—reflect on Bible reading, prayer, church life, and Christian growth. Free on Protestant Guide."
        path="/quiz"
        ogType="website"
        keywords={getStaticPageKeywords("/quiz")}
      />
      <div className="min-h-screen bg-background">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative min-h-screen flex flex-col">
          <div className="absolute top-4 left-4 z-10">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="text-text-muted hover:text-text"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back home
            </Button>
          </div>

          <QuizHeader />

          <main className="flex-1 flex flex-col justify-center py-8">
            {showCompletedChoice ? (
              <div className="w-full max-w-md mx-auto px-4 animate-slide-up">
                <div className="bg-surface rounded-2xl shadow-soft border border-border/50 p-8 text-center">
                  <h2 className="font-display text-2xl text-primary mb-3">You already finished this quiz</h2>
                  <p className="text-text-muted text-sm mb-6">
                    Continue to checkout for your full results, or start a new assessment.
                  </p>
                  <div className="flex flex-col gap-3">
                    <Button
                      className="w-full h-12 bg-gradient-accent text-accent-foreground font-semibold shadow-glow"
                      onClick={() =>
                        navigate("/checkout", { state: checkoutState(answers) })
                      }
                    >
                      Go to checkout
                    </Button>
                    <Button variant="outline" className="w-full h-12" onClick={beginFreshQuiz}>
                      Retake quiz
                    </Button>
                  </div>
                </div>
              </div>
            ) : showJourney && activeJourney ? (
              <QuizJourneyScreen
                milestone={quizJourneyMilestones[activeJourney]}
                questionsCompleted={activeJourney === 1 ? 10 : 20}
                totalQuestions={TOTAL}
                onContinue={handleJourneyContinue}
              />
            ) : question ? (
              <>
                <ProgressBar current={currentQuestion + 1} total={TOTAL} />
                <QuestionCard
                  key={currentQuestion}
                  question={question}
                  selectedAnswer={answers[currentQuestion] ?? null}
                  onSelectAnswer={handleSelectAnswer}
                />
              </>
            ) : null}
          </main>

          <QuizFlowFooter />
        </div>
      </div>
    </>
  );
};

export default QuizPage;
