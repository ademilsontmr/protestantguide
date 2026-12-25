import { lazy, useState, type ComponentType } from "react";

type PageModule = { default: ComponentType };

export type PreloadablePage = ComponentType & {
  /** Start (or reuse) the chunk download; resolves once the page can render without suspending. */
  preload: () => Promise<unknown>;
};

/**
 * Like React.lazy for route pages (no props), but the chunk can be loaded before the first render.
 * A page whose chunk is already loaded renders directly instead of suspending, so the prerendered
 * HTML is not replaced by the Suspense fallback (a blank screen) while the route chunk downloads.
 */
export function lazyPage(load: () => Promise<PageModule>): PreloadablePage {
  let Loaded: ComponentType | null = null;
  let pending: Promise<PageModule> | null = null;

  const preload = () =>
    (pending ??= load().then(
      (m) => {
        Loaded = m.default;
        return m;
      },
      (e) => {
        pending = null; // a failed download can be tried again
        throw e;
      }
    ));

  const Lazy = lazy(preload);

  function Page() {
    // Fix the choice per mounted instance so a later re-render never swaps component types (remount).
    const [Ready] = useState(() => Loaded);
    return Ready ? <Ready /> : <Lazy />;
  }

  return Object.assign(Page, { preload });
}
