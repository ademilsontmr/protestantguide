import { queryOptions, useQuery } from "@tanstack/react-query";
import type { ProtestantArticle } from "@/data/articleTypes";

/** Element id of the inline JSON that prerendered article pages embed (see scripts/prerender-static.mjs). */
export const ARTICLE_DATA_ELEMENT_ID = "article-data";

export function articleDataUrl(pillar: string, slug: string): string {
  return `/article-data/${pillar}/${slug}.json`;
}

/** Full article embedded in the prerendered HTML, when it matches the requested page. */
function readEmbeddedArticle(pillar: string, slug: string): ProtestantArticle | undefined {
  if (typeof document === "undefined") return undefined;
  const el = document.getElementById(ARTICLE_DATA_ELEMENT_ID);
  if (!el?.textContent) return undefined;
  try {
    const data = JSON.parse(el.textContent) as ProtestantArticle;
    return data.pillar === pillar && data.slug === slug ? data : undefined;
  } catch {
    return undefined;
  }
}

export const articleBodyQuery = (pillar: string, slug: string) =>
  queryOptions({
    queryKey: ["article-body", pillar, slug],
    staleTime: Infinity,
    gcTime: 30 * 60 * 1000,
    initialData: () => readEmbeddedArticle(pillar, slug),
    queryFn: async (): Promise<ProtestantArticle> => {
      const res = await fetch(articleDataUrl(pillar, slug));
      if (!res.ok) throw new Error(`Article data ${res.status}`);
      return res.json();
    },
  });

/**
 * Loads one article's body. On a direct visit the prerendered page already carries it inline, so the
 * first render is synchronous; on client-side navigation it is fetched from /article-data/.
 */
export function useArticleBody(pillar: string | undefined, slug: string | undefined) {
  return useQuery({ ...articleBodyQuery(pillar ?? "", slug ?? ""), enabled: Boolean(pillar && slug), retry: 1 });
}
