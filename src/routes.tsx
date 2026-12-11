import { loadBookIntro } from "@/data/bibleBookIntros";
import { createRoutesFromChildren, matchRoutes, Navigate, Route } from "react-router-dom";
import type { ReactElement } from "react";
import Index from "./pages/Index";
import { PILLARS } from "@/lib/pillars";
import { lazyPage, type PreloadablePage } from "@/lib/lazyPage";

const QuizPage = lazyPage(() => import("./pages/QuizPage"));
const CheckoutPage = lazyPage(() => import("./pages/CheckoutPage"));
const ResultadoPage = lazyPage(() => import("./pages/ResultadoPage"));
const PaymentSuccessPage = lazyPage(() => import("./pages/PaymentSuccessPage"));
const PillarHubPage = lazyPage(() => import("./pages/PillarHubPage"));
const ProtestantArticlePage = lazyPage(() => import("./pages/ProtestantArticlePage"));
const LegacyBlogRedirect = lazyPage(() =>
  import("./pages/LegacyBlogRedirect").then((m) => ({ default: m.LegacyBlogRedirect }))
);
const TermsOfUse = lazyPage(() => import("./pages/TermsOfUse"));
const PrivacyPolicy = lazyPage(() => import("./pages/PrivacyPolicy"));
const Contact = lazyPage(() => import("./pages/Contact"));
const DonatePage = lazyPage(() => import("./pages/DonatePage"));
const AboutPage = lazyPage(() => import("./pages/AboutPage"));
const DailyVersePage = lazyPage(() => import("./pages/DailyVersePage"));
const RandomBibleVersePage = lazyPage(() => import("./pages/RandomBibleVersePage"));
const DenominationQuizPage = lazyPage(() => import("./pages/DenominationQuizPage"));
const BibleVersesHubPage = lazyPage(() => import("./pages/BibleVersesHubPage"));
const BibleIndexPage = lazyPage(() => import("./pages/bible/BibleIndexPage"));
const BibleChapterPage = lazyPage(() => import("./pages/bible/BibleChapterPage"));
const BibleBookRoute = lazyPage(() => import("./pages/bible/BibleBookRoute"));
const EditorialTeamPage = lazyPage(() => import("./pages/EditorialTeamPage"));
const BibleGuidesPage = lazyPage(() => import("./pages/BibleGuidesPage"));
const NotFound = lazyPage(() => import("./pages/NotFound"));

export const appRoutes = (
  <>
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
  </>
);

const routeObjects = createRoutesFromChildren(appRoutes);

/** Download the code for the page at `pathname` so the first render does not suspend. */
export function preloadRoute(pathname: string): Promise<unknown> {
  const matches = matchRoutes(routeObjects, pathname) ?? [];
  const bibleBook = /^\/bible\/([a-z0-9-]+)(?:\/|$)/.exec(pathname)?.[1];
  return Promise.all([
    ...matches.map((m) => {
      const type = (m.route.element as ReactElement | undefined)?.type as Partial<PreloadablePage> | undefined;
      return type?.preload?.();
    }),
    bibleBook ? loadBookIntro(bibleBook) : undefined,
  ]);
}
