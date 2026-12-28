import type { PillarId } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type ProtestantArticle = {
  pillar: PillarId;
  slug: string;
  title: string;
  description: string;
  keywords: string;
  published: string;
  /** Last editorial review (E-E-A-T). Falls back to site default when omitted. */
  updated?: string;
  /** Short changelog shown in the update banner. */
  updateNote?: string;
  readMinutes: number;
  blocks: ContentBlock[];
  sources?: { label: string; url: string }[];
  faq?: { q: string; a: string }[];
  /** Daily articles (docs/daily.md): the section of the pillar page that lists it, an id of pillarTopics.ts. */
  topic?: string;
  /** Daily articles: slugs of the same pillar to read next. Older articles use lib/articleRelated.ts. */
  related?: string[];
};

/** Light article record shipped to every page (no body, FAQ, or sources). `readMinutes` is computed from the body. */
export type ArticleMeta = Pick<
  ProtestantArticle,
  "pillar" | "slug" | "title" | "description" | "keywords" | "published" | "updated" | "updateNote" | "readMinutes" | "topic" | "related"
>;

export function articlePath(article: Pick<ProtestantArticle, "pillar" | "slug">): string {
  return linkTo(`/${article.pillar}/${article.slug}`);
}
