import { loadBookIntro } from "@/data/bibleBookIntros";
import { createRoutesFromChildren, matchRoutes, Navigate, Route } from "react-router-dom";
import type { ReactElement } from "react";
import Index from "./pages/Index";
import type { QueryClient } from "@tanstack/react-query";
import { articleBodyQuery } from "@/lib/articleBody";
import { bibleChapterQuery } from "@/lib/bibleApi";
import { getBibleBook } from "@/lib/bibleBooks";
import { GUIDE_CATEGORIES, guideCategoryPath } from "@/lib/guideCategories";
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
    {GUIDE_CATEGORIES.map((c) => (
      <Route key={`${c.id}-guides`} path={guideCategoryPath(c.id)} element={<BibleGuidesPage category={c.id} />} />
    ))}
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

/** The Scripture or article text a page fetches; a failure is left for the page itself to report. */
function preloadPageText(pathname: string, queryClient: QueryClient): Promise<unknown> | undefined {
  const [section, slug, chapter] = pathname.split("/").filter(Boolean);
  if (!slug) return undefined;
  if (section === "bible") {
    const book = getBibleBook(slug);
    const n = Number(chapter);
    if (!book || !Number.isInteger(n) || n < 1 || n > book.chapters) return undefined;
    return queryClient.prefetchQuery(bibleChapterQuery(book, n));
  }
  if (GUIDE_CATEGORIES.some((c) => guideCategoryPath(c.id) === `/${section}/${slug}`)) return undefined;
  const pillar = PILLARS.find((p) => p.path === `/${section}`);
  return pillar && queryClient.prefetchQuery(articleBodyQuery(pillar.id, slug));
}

const TEXT_WAIT_MS = 5000;

/** Everything needed to draw the page at `pathname` in one step. Rejects only if its code cannot load. */
export async function preloadPage(pathname: string, queryClient: QueryClient): Promise<void> {
  const text = preloadPageText(pathname, queryClient);
  await preloadRoute(pathname);
  if (text) await Promise.race([text, new Promise((done) => setTimeout(done, TEXT_WAIT_MS))]);
}
