import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { markQuizPaid, readQuizSession } from "@/lib/quizStorage";
import { SITE_EMAIL } from "@/lib/site";
import { QuizFlowFooter } from "@/components/quiz/QuizFlowFooter";

const VERIFY_TIMEOUT_MS = 15000;

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [missingQuiz, setMissingQuiz] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [canRetry, setCanRetry] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let timer = 0;
    let cancelled = false;
    const controller = new AbortController();
    const sessionId = new URLSearchParams(window.location.search).get("session_id");

    async function unlock() {
      const session = readQuizSession();
      if (!session?.answers?.length) {
        setMissingQuiz(true);
        setReady(true);
        return;
      }

      if (!sessionId) {
        setPaymentError("Stripe did not return a payment session. Complete checkout again on this device.");
        setReady(true);
        return;
      }

      setCanRetry(true);
      const timeout = window.setTimeout(() => controller.abort(), VERIFY_TIMEOUT_MS);
      try {
        const res = await fetch(`/api/verify-checkout?session_id=${encodeURIComponent(sessionId)}`, {
          signal: controller.signal,
        });
        const data = (await res.json()) as { paid?: boolean; error?: string };
        if (cancelled) return;
        if (!res.ok || !data.paid) {
          setPaymentError(data.error || "Payment is not confirmed yet.");
          setReady(true);
          return;
        }

        markQuizPaid();
        setReady(true);
        timer = window.setTimeout(() => navigate("/quiz-results", { replace: true }), 1200);
      } catch (err) {
        if (cancelled) return;
        console.error("Could not verify payment:", err);
        setPaymentError(
          "We could not reach the payment service. If you already paid, do not pay again: check your connection and try again."
        );
        setReady(true);
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void unlock();
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [navigate, attempt]);

  const retry = () => {
    setPaymentError(null);
    setReady(false);
    setAttempt((n) => n + 1);
  };

  return (
    <>
      <PageSEO
        title="Payment Confirmation | Protestant Guide"
        description="Your payment was received. Access your full Protestant faith quiz results."
        path="/payment-success"
        noindex
        keywords={getStaticPageKeywords("/payment-success")}
      />
      <div className="flex min-h-screen flex-col bg-background">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative flex flex-1 items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            {!ready && (
              <>
                <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
                <h1 className="text-2xl font-semibold leading-none tracking-tight">Confirming payment…</h1>
              </>
            )}

            {ready && !missingQuiz && !paymentError && (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h1 className="text-2xl font-semibold leading-none tracking-tight">Payment confirmed!</h1>
              </>
            )}

            {ready && !missingQuiz && paymentError && (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mx-auto mb-4">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <h1 className="text-2xl font-semibold leading-none tracking-tight">Payment not confirmed</h1>
              </>
            )}

            {ready && missingQuiz && (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mx-auto mb-4">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <h1 className="text-2xl font-semibold leading-none tracking-tight">Quiz data not found</h1>
              </>
            )}
          </CardHeader>

          <CardContent className="text-center space-y-4">
            {!ready && (
              <p className="text-muted-foreground">Unlocking your full results on this device…</p>
            )}

            {ready && !missingQuiz && !paymentError && (
              <>
                <p className="text-muted-foreground">Redirecting to your full results…</p>
                <Button onClick={() => navigate("/quiz-results", { replace: true })} className="w-full">
                  View full results
                </Button>
              </>
            )}

            {ready && !missingQuiz && paymentError && (
              <>
                <p className="text-muted-foreground">{paymentError}</p>
                {canRetry && (
                  <>
                    <Button onClick={retry} className="w-full">
                      Try again
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Were you charged and still see this message? Contact {SITE_EMAIL}.
                    </p>
                  </>
                )}
                <Button
                  onClick={() => navigate("/checkout")}
                  variant={canRetry ? "outline" : "default"}
                  className="w-full"
                >
                  Return to checkout
                </Button>
              </>
            )}

            {ready && missingQuiz && (
              <>
                <p className="text-muted-foreground">
                  Complete the quiz on the same browser where you paid, or take the quiz again and
                  contact {SITE_EMAIL} if you were charged.
                </p>
                <Button onClick={() => navigate("/quiz")} className="w-full">
                  Take the quiz
                </Button>
              </>
            )}
          </CardContent>
        </Card>
        </div>
        <QuizFlowFooter />
      </div>
    </>
  );
};

export default PaymentSuccessPage;
