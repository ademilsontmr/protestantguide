import type { ContentBlock, ProtestantArticle } from "../../articleTypes";
import { DENOMINATION_LEADS } from "./denominationLeads";

export const DENOM_HUB_PATH = "/protestantism/main-protestant-denominations-explained";

export type FamilySpec = {
  slug: string;
  title: string;
  description: string;
  keywords: string;
  readMinutes: number;
  faq: { q: string; a: string }[];
  /** Optional override; default from denominationLeads.ts */
  lead?: string;
  blocks: ContentBlock[];
  sources?: { label: string; url: string }[];
};

export function toFamilyArticle(spec: FamilySpec): ProtestantArticle {
  const lead = spec.lead ?? DENOMINATION_LEADS[spec.slug];
  if (!lead) {
    throw new Error(`Missing lead for denomination guide: ${spec.slug}`);
  }
  return {
    pillar: "protestantism",
    slug: spec.slug,
    title: spec.title,
    description: spec.description,
    keywords: spec.keywords,
    published: "2026-11-10",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: spec.readMinutes,
    faq: spec.faq,
    sources: spec.sources,
    blocks: [{ type: "p", text: lead }, ...spec.blocks],
  };
}
