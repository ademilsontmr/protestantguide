/**
 * SSR entry for build-time prerender of React-only pages (home, static pages, Bible book indexes).
 * Bundled by vite.ssr.config.ts so CJS-only deps (react-helmet-async) load under Node.
 */
import { registerBookIntros } from "@/data/bibleBookIntros";
import { ALL_BOOK_INTROS } from "@/data/bibleBookIntros/all";
import type { ReactElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "@/pages/Index";
import AboutPage from "@/pages/AboutPage";
import TermsOfUse from "@/pages/TermsOfUse";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Contact from "@/pages/Contact";
import DonatePage from "@/pages/DonatePage";
import BibleGuidesPage from "@/pages/BibleGuidesPage";
import BibleIndexPage from "@/pages/bible/BibleIndexPage";
import EditorialTeamPage from "@/pages/EditorialTeamPage";
import QuizPage from "@/pages/QuizPage";
import DenominationQuizPage from "@/pages/DenominationQuizPage";
import BibleBookPage from "@/pages/bible/BibleBookPage";
import { listBibleBooks } from "@/lib/bibleBooks";
import { bibleBookPath } from "@/lib/bibleReferenceLink";
import { linkTo } from "@/lib/site";
import { SITE_ROUTES } from "@/lib/siteNav";
import { GUIDE_CATEGORIES, guideCategoryPath } from "@/lib/guideCategories";
import { PILLARS } from "@/lib/pillars";
import { AppTree } from "@/App";
import { preloadRoute } from "@/routes";
import type { ProtestantArticle } from "@/data/articleTypes";
import type { BibleChapterResponse, BibleVerse } from "@/lib/bibleApi";
import { BIBLE_TRANSLATION_LABEL } from "@/data/bibleIndex";

registerBookIntros(ALL_BOOK_INTROS);

export type SsrPage = {
  path: string;
  bodyHtml: string;
  /** Helmet-generated head tags (title, meta, link, JSON-LD) with data-rh attributes. */
  headHtml: string;
};

function staticRoutes(): [string, ReactElement][] {
  return [
    ["/", <Index />],
    [SITE_ROUTES.about, <AboutPage />],
    [SITE_ROUTES.editorialTeam, <EditorialTeamPage />],
    [SITE_ROUTES.terms, <TermsOfUse />],
    [SITE_ROUTES.privacy, <PrivacyPolicy />],
    [SITE_ROUTES.contact, <Contact />],
    [SITE_ROUTES.donate, <DonatePage />],
    [SITE_ROUTES.quiz, <QuizPage />],
    [SITE_ROUTES.bibleGuides, <BibleGuidesPage />],
    ...GUIDE_CATEGORIES.map((c): [string, ReactElement] => [
      linkTo(guideCategoryPath(c.id)),
      <BibleGuidesPage category={c.id} />,
    ]),
    [SITE_ROUTES.bible, <BibleIndexPage />],
    [SITE_ROUTES.denominationQuiz, <DenominationQuizPage />],
  ];
}

function bookRoutes(): [string, ReactElement][] {
  return listBibleBooks().map((book) => [
    bibleBookPath(book.slug),
    <Routes>
      <Route path="/bible/:book" element={<BibleBookPage />} />
    </Routes>,
  ]);
}

function renderOne(path: string, element: ReactElement): SsrPage {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const bodyHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={new QueryClient()}>
        <TooltipProvider>
          <StaticRouter location={path}>{element}</StaticRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
  const h = helmetContext.helmet;
  const headHtml = h
    ? [h.title.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].join("\n")
    : "";
  return { path, bodyHtml, headHtml };
}

export function renderSsrPages(): { pages: SsrPage[]; failures: { path: string; error: string }[] } {
  const pages: SsrPage[] = [];
  const failures: { path: string; error: string }[] = [];
  for (const [path, element] of [...staticRoutes(), ...bookRoutes()]) {
    try {
      pages.push(renderOne(path, element));
    } catch (e) {
      failures.push({ path, error: e instanceof Error ? e.message : String(e) });
    }
  }
  return { pages, failures };
}

/** Pillar hubs, /daily-verse and /bible-verses rendered by the real client app (AppTree), so the browser hydrates them instead of
 * replacing the prerendered HTML (no second paint, no LCP reset). */
export function hydratableRoutes(): string[] {
  return [
    ...PILLARS.filter((p) => p.id !== "bible" && p.id !== "bible-guides").map((p) => p.path),
    "/daily-verse",
    "/bible-verses",
  ];
}

/**
 * Render one route with the client's own AppTree. `article` primes the article-body query with the
 * same data the page embeds as #article-data, so server and browser render the full body at once.
 */
type HydratableData = {
  article?: ProtestantArticle;
  /** Verses of a Bible chapter; the browser reads them back from the rendered HTML (readPrerenderedChapter). */
  chapter?: { bookSlug: string; chapter: number; verses: BibleVerse[] };
};

export async function renderHydratablePage(path: string, { article, chapter }: HydratableData = {}): Promise<SsrPage> {
  // Same as the browser before hydrateRoot: load the route chunk so nothing suspends.
  await preloadRoute(path);
  const queryClient = new QueryClient();
  if (article) queryClient.setQueryData(["article-body", article.pillar, article.slug], article);
  if (chapter) {
    const data: BibleChapterResponse = { reference: "", verses: chapter.verses, translation: BIBLE_TRANSLATION_LABEL };
    queryClient.setQueryData(["bible-chapter", chapter.bookSlug, chapter.chapter], data);
  }
  const helmetContext: { helmet?: HelmetServerState } = {};
  const bodyHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <AppTree
        queryClient={queryClient}
        router={(children) => <StaticRouter location={path}>{children}</StaticRouter>}
      />
    </HelmetProvider>
  );
  if (bodyHtml.includes("<!--$!-->")) throw new Error("a component suspended during SSR");
  if (article && bodyHtml.includes('aria-label="Loading article"')) throw new Error("article body missing in SSR");
  if (chapter && !bodyHtml.includes("data-chapter-path=")) throw new Error("chapter text missing in SSR");
  const h = helmetContext.helmet;
  const headHtml = h
    ? [h.title.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].join("\n")
    : "";
  return { path, bodyHtml, headHtml };
}

export async function renderHydratablePages(): Promise<{ pages: SsrPage[]; failures: { path: string; error: string }[] }> {
  const pages: SsrPage[] = [];
  const failures: { path: string; error: string }[] = [];
  for (const path of hydratableRoutes()) {
    try {
      pages.push(await renderHydratablePage(path));
    } catch (e) {
      failures.push({ path, error: e instanceof Error ? e.message : String(e) });
    }
  }
  return { pages, failures };
}
