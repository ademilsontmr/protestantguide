import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LeadForm, CustomerData } from "@/components/quiz/LeadForm";
import { CheckoutStripe } from "@/components/checkout/CheckoutStripe";
import { CheckoutOfferPanel } from "@/components/checkout/CheckoutOfferPanel";
import { questions, calculateNormalizedScore } from "@/data/quizQuestions";
import { QUIZ_TEST_TYPE } from "@/lib/stripeConfig";
import { useQuizSession } from "@/hooks/useQuizSession";
import { createQuizSession, patchQuizSession, readQuizSession, saveQuizAnswers } from "@/lib/quizStorage";
import { Loader2 } from "lucide-react";
import { QuizFlowFooter } from "@/components/quiz/QuizFlowFooter";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

type CheckoutStep = "form" | "payment";

interface LocationState {
  testType?: string;
  score?: number;
  answers?: number[];
  maxScore?: number;
}

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, loading, updateUserData, refreshSession } = useQuizSession();

  const [step, setStep] = useState<CheckoutStep>("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);

  const locationState = location.state as LocationState | null;
  const storedAnswers = readQuizSession()?.answers ?? [];
  const answers =
    locationState?.answers?.length ? locationState.answers : session?.answers?.length ? session.answers : storedAnswers;

  const answerCount = Math.max(
    locationState?.answers?.length ?? 0,
    session?.answers?.length ?? 0,
    storedAnswers.length
  );
  const quizComplete = answerCount >= questions.length;

  const totalPoints = answers.reduce((sum, n) => sum + (n || 0), 0);
  const normalizedScore = quizComplete ? calculateNormalizedScore(totalPoints) : undefined;

  useEffect(() => {
    const incoming = locationState?.answers;
    if (incoming?.length) {
      try {
        saveQuizAnswers(incoming);
        patchQuizSession({ test_type: locationState?.testType ?? QUIZ_TEST_TYPE });
      } catch {
        if (!readQuizSession()) createQuizSession();
        patchQuizSession({
          answers: incoming,
          test_type: locationState?.testType ?? QUIZ_TEST_TYPE,
        });
      }
      refreshSession();
    }
  }, [locationState, refreshSession]);

  useEffect(() => {
    if (loading) return;
    if (session?.paid && quizComplete) {
      navigate("/quiz-results", { replace: true });
      return;
    }
    if (!quizComplete) {
      navigate("/quiz", { replace: true });
    }
  }, [quizComplete, loading, navigate, session?.paid]);

  const handleLeadSubmit = async (data: CustomerData) => {
    setIsSubmitting(true);
    setCustomerData(data);

    const success = await updateUserData(data.name, data.phone, data.email);

    if (success) {
      setStep("payment");
    }

    setIsSubmitting(false);
  };

  if (loading || !quizComplete) {
    return (
      <>
        <PageSEO
          title="Checkout | Protestant Guide"
          description="Complete your Protestant faith quiz purchase on Protestant Guide."
          path="/checkout"
          noindex
          keywords={getStaticPageKeywords("/checkout")}
        />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-accent-ink mx-auto mb-4" />
            <p className="text-text-muted">Loading…</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageSEO
        title="Checkout | Protestant Guide"
        description="Complete your Protestant faith quiz purchase on Protestant Guide."
        path="/checkout"
        noindex
        keywords={getStaticPageKeywords("/checkout")}
      />
      <div className="min-h-screen bg-background">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative min-h-screen flex flex-col">
          <header className="text-center py-6 px-4 border-b border-border/40 bg-surface/50">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink">Faith assessment complete</p>
            <h1 className="font-display text-xl md:text-2xl text-primary mt-1">
              Unlock your full Protestant faith profile
            </h1>
          </header>

          <main className="flex-1 py-8 md:py-12">
            {step === "form" && (
              <div className="w-full max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 md:gap-12 items-start">
                <CheckoutOfferPanel normalizedScore={normalizedScore} />
                <LeadForm
                  onSubmit={handleLeadSubmit}
                  isSubmitting={isSubmitting}
                  normalizedScore={normalizedScore}
                />
              </div>
            )}

            {step === "payment" && customerData && (
              <CheckoutStripe customerData={customerData} normalizedScore={normalizedScore} />
            )}
          </main>

          <QuizFlowFooter />
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;
