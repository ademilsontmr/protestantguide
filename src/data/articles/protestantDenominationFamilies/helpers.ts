import type { ContentBlock, ProtestantArticle } from "../../articleTypes";

export type FamilySpec = {
  slug: string;
  title: string;
  description: string;
  keywords: string;
  readMinutes: number;
  faq: { q: string; a: string }[];
  blocks: ContentBlock[];
  sources: { label: string; url: string }[];
  /** Set only when this page's text really changes; `published` never moves. */
  updated?: string;
  updateNote?: string;
};

export const h2 = (text: string): ContentBlock => ({ type: "h2", text });
export const p = (text: string): ContentBlock => ({ type: "p", text });
export const ul = (...items: string[]): ContentBlock => ({ type: "ul", items });

export function toFamilyArticle({ updated, updateNote, ...spec }: FamilySpec): ProtestantArticle {
  return {
    pillar: "protestantism",
    ...spec,
    published: "2026-11-10",
    updated: updated ?? "2026-12-25",
    updateNote: updateNote ?? "Rewritten in full with clearer history, beliefs, comparisons with related churches, and checked sources.",
  };
}
