import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ResultScreen } from "@/components/quiz/ResultScreen";
import { calculateNormalizedScore, getResultLevel } from "@/data/quizQuestions";
import { useQuizSession } from "@/hooks/useQuizSession";
import { Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuizFlowFooter } from "@/components/quiz/QuizFlowFooter";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

const ResultadoPage = () => {
  const navigate = useNavigate();
  const { session, loading, clearSession, refreshSession } = useQuizSession();

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const resultadoMeta = (
    <>
      <PageSEO
        title="Quiz Results | Protestant Guide"
        description="View your full Protestant faith quiz results on Protestant Guide."
        path="/quiz-results"
        noindex
        keywords={getStaticPageKeywords("/quiz-results")}
      />
      <h1 className="sr-only">Protestant faith quiz results | Protestant Guide</h1>
    </>
  );

  const handleRestart = () => {
    clearSession();
    navigate("/quiz");
  };

  if (loading) {
    return (
      <>
        {resultadoMeta}
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-text-muted">Loading your results…</p>
          </div>
        </div>
      </>
    );
  }

  if (!session?.answers?.length) {
    return (
      <>
        {resultadoMeta}
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl shadow-soft p-8 md:p-12 border border-border/50 max-w-md text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-background-muted mb-6">
              <Lock className="w-10 h-10 text-text-muted" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-primary mb-4">No quiz in progress</h2>
            <p className="text-text-muted mb-6">Take the faith quiz on this device to see your results here.</p>
            <Button onClick={() => navigate("/quiz")} className="w-full">
              Take the quiz
            </Button>
          </div>
        </div>
      </>
    );
  }

  if (!session.paid) {
    return (
      <>
        {resultadoMeta}
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl shadow-soft p-8 md:p-12 border border-border/50 max-w-md text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-background-muted mb-6">
              <Lock className="w-10 h-10 text-text-muted" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-primary mb-4">Results locked</h2>
            <p className="text-text-muted mb-6">Complete checkout to unlock your full results on this device.</p>
            <Button
              onClick={() => navigate("/checkout")}
              className="w-full h-12 bg-gradient-accent hover:opacity-90 text-accent-foreground font-semibold mb-4"
            >
              Go to checkout
            </Button>
            <Button onClick={handleRestart} variant="ghost" className="text-text-muted">
              Retake quiz
            </Button>
          </div>
        </div>
      </>
    );
  }

  const answers = session.answers;
  const userName = session.user_name || "Friend";
  const totalPoints = answers.reduce((sum, points) => sum + (points || 0), 0);
  const normalizedScore = calculateNormalizedScore(totalPoints);
  const resultLevel = getResultLevel(normalizedScore);

  return (
    <>
      {resultadoMeta}
      <div className="min-h-screen bg-background">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative min-h-screen flex flex-col">
          <main className="flex-1 flex flex-col justify-center py-8">
            <ResultScreen
              score={normalizedScore}
              level={resultLevel}
              userName={userName}
              answers={answers}
              onRestart={handleRestart}
            />
          </main>

          <QuizFlowFooter />
        </div>
      </div>
    </>
  );
};

export default ResultadoPage;
