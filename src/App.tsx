import { Suspense, useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, useLocation, useNavigate } from "react-router-dom";
import { canonicalPathname } from "@/lib/site";
import { HelmetProvider } from "react-helmet-async";
import { SiteHead } from "./components/SiteHead";
import { appRoutes } from "./routes";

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

declare global {
  interface Window {
    /** Defined inline in index.html, which also holds the list of pages that carry ads. */
    siteAds?: { needsReload: (path: string) => boolean; load: () => void };
  }
}

/**
 * Ads belong on reading pages only. Once loaded, the AdSense script cannot be removed, so moving from an
 * article to the quiz, checkout or a legal page reloads it clean, before that page starts any work.
 */
function AdFreePages({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reload = typeof window !== "undefined" && window.siteAds?.needsReload(pathname) === true;

  useEffect(() => {
    if (reload) window.location.reload();
    else window.siteAds?.load();
  }, [pathname, reload]);

  return reload ? <div className="min-h-screen bg-background" /> : children;
}

type RouterWrapper = (children: ReactNode) => ReactNode;

/**
 * Everything inside HelmetProvider, shared by the browser (BrowserRouter) and the build-time SSR
 * (StaticRouter), so React-prerendered pages hydrate against exactly the same tree.
 */
export function AppTree({ router, queryClient }: { router: RouterWrapper; queryClient: QueryClient }) {
  return (
    <>
      <SiteHead />
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          {router(
            <AdFreePages>
              <CanonicalTrailingSlash />
              <ScrollToTop />
              <Suspense fallback={<div className="min-h-screen bg-background" />}>
                <Routes>{appRoutes}</Routes>
              </Suspense>
            </AdFreePages>
          )}
        </TooltipProvider>
      </QueryClientProvider>
    </>
  );
}

const App = () => (
  <HelmetProvider>
    <AppTree queryClient={queryClient} router={(children) => <BrowserRouter>{children}</BrowserRouter>} />
  </HelmetProvider>
);

export default App;
