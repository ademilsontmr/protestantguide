import { useEffect, useReducer } from "react";
import type { BibleBookIntro } from "./types";
import { BOOK_INTRO_LOADERS } from "./loaders";

export type { BibleBookIntro } from "./types";

/**
 * Book introductions are split one chunk per book so a page loads only its own book.
 * Build-time code registers them all at once (registerBookIntros(ALL_BOOK_INTROS) from ./all);
 * the browser loads them with loadBookIntro, which main.tsx awaits before the first render.
 */
const cache = new Map<string, BibleBookIntro>();

export function registerBookIntros(intros: BibleBookIntro[]): void {
  for (const i of intros) cache.set(i.slug, i);
}

/** The intro if it is already loaded (always true at build time and on a direct visit). */
export function getBibleBookIntro(slug: string): BibleBookIntro | undefined {
  return cache.get(slug);
}

const pending = new Map<string, Promise<BibleBookIntro | undefined>>();

export function loadBookIntro(slug: string): Promise<BibleBookIntro | undefined> {
  const hit = cache.get(slug);
  if (hit) return Promise.resolve(hit);
  const load = BOOK_INTRO_LOADERS[slug];
  if (!load) return Promise.resolve(undefined);
  let p = pending.get(slug);
  if (!p) {
    p = load().then(
      (m) => {
        cache.set(slug, m.default);
        return m.default;
      },
      (e) => {
        pending.delete(slug); // a failed download can be tried again
        throw e;
      }
    );
    pending.set(slug, p);
  }
  return p;
}

/** Returns the intro, loading it on client-side navigation and re-rendering once it arrives. */
export function useBookIntro(slug: string): BibleBookIntro | undefined {
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const intro = cache.get(slug);
  useEffect(() => {
    if (!intro) loadBookIntro(slug).then(rerender, () => undefined);
  }, [slug, intro]);
  return intro;
}

/** Outline section that contains this chapter. */
export function getOutlineSection(intro: BibleBookIntro, chapter: number) {
  return intro.outline.find((s) => chapter >= s.from && chapter <= s.to);
}
