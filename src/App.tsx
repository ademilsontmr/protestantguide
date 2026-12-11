import { Suspense, useEffect } from "react";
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
          <Routes>{appRoutes}</Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
