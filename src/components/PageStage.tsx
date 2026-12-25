import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigationType, type Location } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { canonicalPathname } from "@/lib/site";
import { preloadPage } from "@/routes";

declare global {
  interface Window {
    /** Defined inline in index.html, which also holds the list of pages that carry ads. */
    siteAds?: { needsReload: (path: string) => boolean; load: () => void };
  }
}

const samePage = (a: Location, b: Location) =>
  canonicalPathname(a.pathname) === canonicalPathname(b.pathname) && a.search === b.search;

// useLayoutEffect warns during the build-time render, where neither hook runs.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const scrollKey = (l: Location) => `scroll:${l.key}:${canonicalPathname(l.pathname)}`;

function saveScroll(l: Location) {
  try {
    sessionStorage.setItem(scrollKey(l), String(Math.round(window.scrollY)));
  } catch {
    /* storage blocked: going back starts at the top */
  }
}

function savedScroll(l: Location): number {
  try {
    return Number(sessionStorage.getItem(scrollKey(l))) || 0;
  } catch {
    return 0;
  }
}

/**
 * Keeps the current page on screen until the next one can be drawn whole (its code and its text), then
 * swaps them in one step: no blank screen, no second layout, and the scroll moves only with the swap.
 * `children` receives the location to draw, which trails the address bar while the next page loads.
 */
export function PageStage({ children }: { children: (location: Location) => ReactNode }) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const queryClient = useQueryClient();
  const [shown, setShown] = useState({ location, back: false });
  const [slow, setSlow] = useState(false);
  const drawn = useRef(location);
  const leavingForAdFreePage = useRef(false);

  useEffect(() => {
    const next = { location, back: navigationType === "POP" };
    if (samePage(location, drawn.current)) {
      setShown(next);
      return;
    }
    saveScroll(drawn.current);
    // Ads belong on reading pages only, and the AdSense script cannot be removed once loaded. Reload
    // before the quiz, checkout or a legal page starts any work; the current page stays until then.
    if (window.siteAds?.needsReload(location.pathname)) {
      leavingForAdFreePage.current = true;
      window.location.reload();
      return;
    }
    let current = true;
    const slowTimer = window.setTimeout(() => current && setSlow(true), 250);
    preloadPage(location.pathname, queryClient).then(
      () => {
        window.clearTimeout(slowTimer);
        if (current) setShown(next);
      },
      // The page's code is gone (a new version was published) or the network failed: load it from the server.
      () => current && window.location.reload()
    );
    return () => {
      current = false;
      window.clearTimeout(slowTimer);
      setSlow(false);
    };
  }, [location, navigationType, queryClient]);

  useBrowserLayoutEffect(() => {
    const previous = drawn.current;
    const { location: now, back } = shown;
    if (now === previous) return;
    if (samePage(now, previous)) {
      drawn.current = now;
      if (now.hash && !back) document.getElementById(now.hash.slice(1))?.scrollIntoView();
      return;
    }
    drawn.current = now;
    setSlow(false);
    const target = now.hash && !back ? document.getElementById(now.hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, back ? savedScroll(now) : 0);
    window.siteAds?.load();
  }, [shown]);

  // The browser would restore the scroll as soon as "back" is pressed, while the old page is still drawn.
  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      const at = drawn.current;
      timer = window.setTimeout(() => at === drawn.current && saveScroll(at), 100);
    };
    const onPageHide = () => {
      if (!leavingForAdFreePage.current) history.scrollRestoration = "auto";
    };
    const onPageShow = () => {
      history.scrollRestoration = "manual";
    };
    onPageShow();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  // Start loading when the reader points at a link, so most pages are ready by the time of the click.
  useEffect(() => {
    let timer = 0;
    const onPoint = (e: PointerEvent) => {
      window.clearTimeout(timer);
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.origin !== window.location.origin || link.target === "_blank") return;
      const wait = e.type === "pointerdown" ? 0 : 80;
      timer = window.setTimeout(() => preloadPage(link.pathname, queryClient).catch(() => undefined), wait);
    };
    document.addEventListener("pointerover", onPoint, { passive: true });
    document.addEventListener("pointerdown", onPoint, { passive: true });
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerover", onPoint);
      document.removeEventListener("pointerdown", onPoint);
    };
  }, [queryClient]);

  return (
    <>
      {slow && (
        <div role="status" className="fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-accent/20">
          <span className="sr-only">Loading page</span>
          <div className="h-full w-1/3 animate-page-progress bg-accent" />
        </div>
      )}
      {children(shown.location)}
    </>
  );
}
