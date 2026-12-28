/**
 * Client-side article index: metadata only. Full article bodies live in
 * public/article-data/<pillar>/<slug>.json (see scripts/emit-article-catalog.mjs and useArticleBody).
 * Build-time code that needs bodies imports PROTESTANT_ARTICLES from ./protestantArticles instead.
 */
import type { ArticleMeta } from "./articleTypes";
import type { PillarTopic } from "./pillarTopics";
import { ARTICLE_CATALOG, PILLAR_HUB_FAQ } from "./generated/articleCatalog.generated";

export { ARTICLE_CATALOG, PILLAR_HUB_FAQ };

export function getArticleMeta(pillar: string, slug: string): ArticleMeta | undefined {
  return ARTICLE_CATALOG.find((a) => a.pillar === pillar && a.slug === slug);
}

export function getArticleMetasByPillar(pillar: string): ArticleMeta[] {
  return ARTICLE_CATALOG.filter((a) => a.pillar === pillar);
}

/** The articles of one section of a pillar page: the fixed list of pillarTopics.ts, then the daily articles that name it. */
export function getTopicSlugs(pillar: string, topic: PillarTopic): string[] {
  const daily = ARTICLE_CATALOG.filter((a) => a.pillar === pillar && a.topic === topic.id).map((a) => a.slug);
  return [...new Set([...topic.articleSlugs, ...daily])];
}

/** Newest first: editorial date (updated ?? published), then tie-breakers. */
export function getArticleMetasSorted(): ArticleMeta[] {
  return ARTICLE_CATALOG.map((article, catalogIndex) => ({ article, catalogIndex }))
    .sort((a, b) => {
      const dateA = a.article.updated ?? a.article.published;
      const dateB = b.article.updated ?? b.article.published;
      const byEditorial = dateB.localeCompare(dateA);
      if (byEditorial !== 0) return byEditorial;
      const byPublished = b.article.published.localeCompare(a.article.published);
      if (byPublished !== 0) return byPublished;
      return b.catalogIndex - a.catalogIndex;
    })
    .map(({ article }) => article);
}
