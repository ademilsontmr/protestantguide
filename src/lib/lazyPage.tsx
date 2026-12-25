import { lazy, useState, type ComponentType } from "react";

type PageModule<P> = { default: ComponentType<P> };

export type PreloadablePage<P = object> = ComponentType<P> & {
  /** Start (or reuse) the chunk download; resolves once the page can render without suspending. */
  preload: () => Promise<unknown>;
};

/**
 * Like React.lazy for route pages, but the chunk can be loaded before the first render.
 * A page whose chunk is already loaded renders directly instead of suspending, so the prerendered
 * HTML is not replaced by the Suspense fallback (a blank screen) while the route chunk downloads.
 */
export function lazyPage<P extends object = object>(load: () => Promise<PageModule<P>>): PreloadablePage<P> {
  let Loaded: ComponentType<P> | null = null;
  let pending: Promise<PageModule<P>> | null = null;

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

  const Lazy = lazy(preload) as unknown as ComponentType<P>;

  function Page(props: P) {
    // Fix the choice per mounted instance so a later re-render never swaps component types (remount).
    const [Ready] = useState(() => Loaded);
    return Ready ? <Ready {...props} /> : <Lazy {...props} />;
  }

  return Object.assign(Page, { preload });
}
