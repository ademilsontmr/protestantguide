import { Suspense, useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, useLocation, useNavigate } from "react-router-dom";
import { canonicalPathname } from "@/lib/site";
import { HelmetProvider } from "react-helmet-async";
import { SiteHead } from "./components/SiteHead";
import { MobileTabBar } from "./components/MobileTabBar";
import { PageStage } from "./components/PageStage";
import { appRoutes } from "./routes";

const queryClient = new QueryClient();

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
            <>
              <CanonicalTrailingSlash />
              <PageStage>
                {(location) => (
                  <Suspense fallback={<div className="min-h-screen bg-background" />}>
                    <Routes location={location}>{appRoutes}</Routes>
                  </Suspense>
                )}
              </PageStage>
              <MobileTabBar />
            </>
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
