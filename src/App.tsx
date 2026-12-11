import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { canonicalPathname } from "@/lib/site";
import { HelmetProvider } from "react-helmet-async";
import { SiteHead } from "./components/SiteHead";
import Index from "./pages/Index";
import { PILLARS } from "@/lib/pillars";

const QuizPage = lazy(() => import("./pages/QuizPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const ResultadoPage = lazy(() => import("./pages/ResultadoPage"));
const PaymentSuccessPage = lazy(() => import("./pages/PaymentSuccessPage"));
const PillarHubPage = lazy(() => import("./pages/PillarHubPage"));
const ProtestantArticlePage = lazy(() => import("./pages/ProtestantArticlePage"));
const LegacyBlogRedirect = lazy(() =>
  import("./pages/LegacyBlogRedirect").then((m) => ({ default: m.LegacyBlogRedirect }))
);
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Contact = lazy(() => import("./pages/Contact"));
const DonatePage = lazy(() => import("./pages/DonatePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const DailyVersePage = lazy(() => import("./pages/DailyVersePage"));
const RandomBibleVersePage = lazy(() => import("./pages/RandomBibleVersePage"));
const DenominationQuizPage = lazy(() => import("./pages/DenominationQuizPage"));
const BibleVersesHubPage = lazy(() => import("./pages/BibleVersesHubPage"));
const BibleIndexPage = lazy(() => import("./pages/bible/BibleIndexPage"));
const BibleChapterPage = lazy(() => import("./pages/bible/BibleChapterPage"));
const BibleBookRoute = lazy(() => import("./pages/bible/BibleBookRoute"));
const EditorialTeamPage = lazy(() => import("./pages/EditorialTeamPage"));
const BibleGuidesPage = lazy(() => import("./pages/BibleGuidesPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}

/** Keep address bar URL aligned with canonical / og:url (trailing slash on routes). */
function CanonicalTrailingSlash() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = canonicalPathname(pathname);
    if (target !== pathname) {
      navigate({ pathname: target, search, hash }, { replace: true });
    }
  }, [pathname, search, hash, navigate]);

  return null;
}

const App = () => (
  <HelmetProvider>
    <SiteHead />
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <CanonicalTrailingSlash />
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment-success" element={<PaymentSuccessPage />} />
            <Route path="/quiz-results" element={<ResultadoPage />} />
            <Route path="/resultado" element={<Navigate to="/quiz-results/" replace />} />

            <Route path="/bible" element={<BibleIndexPage />} />
            <Route path="/bible/:book/:chapter" element={<BibleChapterPage />} />
            <Route path="/bible/:book" element={<BibleBookRoute />} />

            <Route path="/bible-guides" element={<BibleGuidesPage />} />
            {PILLARS.filter((p) => p.id !== "bible" && p.id !== "bible-guides").map((pillar) => (
              <Route key={pillar.id} path={pillar.path} element={<PillarHubPage />} />
            ))}
            {PILLARS.filter((p) => p.id !== "bible").map((pillar) => (
              <Route
                key={`${pillar.id}-article`}
                path={`${pillar.path}/:slug`}
                element={<ProtestantArticlePage />}
              />
            ))}

            <Route path="/blog" element={<Navigate to="/bible-guides/" replace />} />
            <Route path="/blog/:slug" element={<LegacyBlogRedirect />} />

            <Route path="/terms" element={<TermsOfUse />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/editorial-team" element={<EditorialTeamPage />} />
            <Route path="/daily-verse" element={<DailyVersePage />} />
            <Route path="/random-bible-verse" element={<RandomBibleVersePage />} />
            <Route path="/which-protestant-denomination-am-i" element={<DenominationQuizPage />} />
            <Route path="/bible-verses" element={<BibleVersesHubPage />} />
            <Route path="/termos" element={<Navigate to="/terms/" replace />} />
            <Route path="/privacidade" element={<Navigate to="/privacy/" replace />} />
            <Route path="/contato" element={<Navigate to="/contact/" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
