import type { BibleBookIntro } from "./types";
import { ruthIntro } from "./example-ruth";
import { intros1 } from "./group1";
import { intros2 } from "./group2";
import { intros3 } from "./group3";
import { intros4 } from "./group4";
import { intros5 } from "./group5";
import { intros6 } from "./group6";

export type { BibleBookIntro } from "./types";

export const BIBLE_BOOK_INTROS: Record<string, BibleBookIntro> = Object.fromEntries(
  [ruthIntro, ...intros1, ...intros2, ...intros3, ...intros4, ...intros5, ...intros6].map((i) => [i.slug, i])
);

export function getBibleBookIntro(slug: string): BibleBookIntro | undefined {
  return BIBLE_BOOK_INTROS[slug];
}

/** Outline section that contains this chapter. */
export function getOutlineSection(intro: BibleBookIntro, chapter: number) {
  return intro.outline.find((s) => chapter >= s.from && chapter <= s.to);
}
