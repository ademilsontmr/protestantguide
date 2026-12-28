import type { ProtestantArticle } from "./articleTypes";
import { bibleArticles } from "./articles/bible";
import { prayersArticles } from "./articles/prayers";
import { devotionalsArticles } from "./articles/devotionals";
import { bibleStudyArticles } from "./articles/bibleStudy";
import { protestantismArticles } from "./articles/protestantism";
import { christianLivingArticles } from "./articles/christianLiving";
import { seoUsaArticles } from "./articles/seoUsaArticles";
import { seoUsaRemaining15 } from "./articles/seoUsaRemaining15";
import { CHRISTIAN_LIVING_SUPPLEMENT } from "./articles/christianLivingSupplement";
import { CHRISTIAN_LIVING_LONGFORM } from "./articles/christianLivingLongform";
import { CHRISTIAN_LIVING_CLOSING } from "./articles/christianLivingClosing";
import { CHRISTIAN_LIVING_CLOSING_EXTRA } from "./articles/christianLivingClosingExtra";
import { PROTESTANTISM_TRENDS_SUPPLEMENT } from "./articles/protestantismTrendsSupplement";
import { PROTESTANTISM_TRENDS_FAQ } from "./articles/protestantismTrendsFaq";
import { ARTICLE_DEPTH_SUPPLEMENT } from "./articles/depth/index";
import { dailyBibleVerseClusterArticles } from "./articles/dailyBibleVerseCluster";
import { whoFoundedProtestantismArticles } from "./articles/whoFoundedProtestantism";
import { biographyArticles } from "./articles/biographies";
import { protestantGrowthArticles } from "./articles/protestantGrowth";
import { protestantDenominationFamilyArticles } from "./articles/protestantDenominationFamilies";
import { calvinismVsArminianismArticle } from "./articles/calvinismVsArminianism";
import { apologeticsQuestionArticles } from "./articles/apologeticsQuestions";
import { christmasSeasonArticles } from "./articles/christmasSeason";
import { newYearVerseArticles } from "./articles/newYearVerses";
import { christmasSeasonArticles2 } from "./articles/christmasSeason2";
import { famousVerseArticles2 } from "./articles/famousVerseGuides2";
import { keyPassageArticles } from "./articles/keyPassages";
import { topicalVerseArticles2 } from "./articles/topicalVerses2";
import { topicalVerseArticles3 } from "./articles/topicalVerses3";
import { whatTheBibleSaysArticles } from "./articles/whatTheBibleSays";
import { prayerGuideArticles2 } from "./articles/prayerGuides2";
import { coreDoctrineArticles } from "./articles/coreDoctrineQuestions";
import { greatChapterArticles } from "./articles/greatChapters";
import { famousVerseArticles3 } from "./articles/famousVerseGuides3";
import { occasionVerseArticles } from "./articles/occasionVerses";
import { gospelPassageArticles } from "./articles/gospelPassages";
import { topicalVerseArticles4 } from "./articles/topicalVerses4";
import { januarySeasonArticles } from "./articles/januarySeason";
import { incarnationArticles } from "./articles/incarnation";
import { trendingVerseGuideArticles } from "./articles/trendingVerseGuides";
import dailyArticles from "./articles/daily.json";
import { assertNoDuplicateBodies } from "../lib/assertUniqueArticleBodies";
import { assertUniqueArticleKeywords } from "../lib/assertUniqueArticleKeywords";

function attachChristianLivingLongform(articles: ProtestantArticle[]): ProtestantArticle[] {
  return articles.map((article) => {
    if (article.pillar !== "christian-living") return article;
    const extra = [
      ...(CHRISTIAN_LIVING_SUPPLEMENT[article.slug] ?? []),
      ...(CHRISTIAN_LIVING_LONGFORM[article.slug] ?? []),
      ...(CHRISTIAN_LIVING_CLOSING[article.slug] ?? []),
      ...(CHRISTIAN_LIVING_CLOSING_EXTRA[article.slug] ?? []),
    ];
    if (!extra.length) return article;
    return { ...article, blocks: [...article.blocks, ...extra] };
  });
}

function attachArticleDepth(articles: ProtestantArticle[]): ProtestantArticle[] {
  return articles.map((article) => {
    const extra = ARTICLE_DEPTH_SUPPLEMENT[article.slug];
    if (!extra?.length) return article;
    return {
      ...article,
      blocks: [...article.blocks, ...extra],
      updated: article.updated ?? "2026-11-10",
      updateNote: article.updateNote ?? "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    };
  });
}

function attachProtestantismTrends(articles: ProtestantArticle[]): ProtestantArticle[] {
  return articles.map((article) => {
    if (article.pillar !== "protestantism") return article;
    const extraBlocks = PROTESTANTISM_TRENDS_SUPPLEMENT[article.slug] ?? [];
    const extraFaq = PROTESTANTISM_TRENDS_FAQ[article.slug] ?? [];
    if (!extraBlocks.length && !extraFaq.length) return article;
    return {
      ...article,
      blocks: extraBlocks.length ? [...article.blocks, ...extraBlocks] : article.blocks,
      faq: extraFaq.length ? [...(article.faq ?? []), ...extraFaq] : article.faq,
      updated: article.updated ?? article.published,
    };
  });
}

const BASE_ARTICLES: ProtestantArticle[] = [
  ...bibleArticles,
  ...prayersArticles,
  ...devotionalsArticles,
  ...dailyBibleVerseClusterArticles,
  ...bibleStudyArticles,
  ...protestantismArticles,
  ...whoFoundedProtestantismArticles,
  ...biographyArticles,
  ...protestantGrowthArticles,
  calvinismVsArminianismArticle,
  ...protestantDenominationFamilyArticles,
  ...christianLivingArticles,
  ...seoUsaArticles,
  ...seoUsaRemaining15,
  ...apologeticsQuestionArticles,
  ...christmasSeasonArticles,
  ...newYearVerseArticles,
  ...christmasSeasonArticles2,
  ...famousVerseArticles2,
  ...keyPassageArticles,
  ...topicalVerseArticles2,
  ...topicalVerseArticles3,
  ...whatTheBibleSaysArticles,
  ...prayerGuideArticles2,
  ...coreDoctrineArticles,
  ...greatChapterArticles,
  ...famousVerseArticles3,
  ...occasionVerseArticles,
  ...gospelPassageArticles,
  ...topicalVerseArticles4,
  ...januarySeasonArticles,
  ...trendingVerseGuideArticles,
  ...incarnationArticles,
];

/** The daily routine (docs/daily.md): new articles, and whole texts that take the place of an older article. */
const DAILY = new Map(
  (dailyArticles as unknown as ProtestantArticle[]).map((a) => [`${a.pillar}/${a.slug}`, a])
);

const WRITTEN = attachArticleDepth(attachProtestantismTrends(attachChristianLivingLongform(BASE_ARTICLES)));
const written = new Set(WRITTEN.map((a) => `${a.pillar}/${a.slug}`));

export const PROTESTANT_ARTICLES: ProtestantArticle[] = [
  ...WRITTEN.map((a) => DAILY.get(`${a.pillar}/${a.slug}`) ?? a),
  ...[...DAILY.values()].filter((a) => !written.has(`${a.pillar}/${a.slug}`)),
];

assertNoDuplicateBodies(PROTESTANT_ARTICLES);
assertUniqueArticleKeywords(PROTESTANT_ARTICLES);

export function getArticle(pillar: string, slug: string): ProtestantArticle | undefined {
  return PROTESTANT_ARTICLES.find((a) => a.pillar === pillar && a.slug === slug);
}

export function getArticlesByPillar(pillar: string): ProtestantArticle[] {
  return PROTESTANT_ARTICLES.filter((a) => a.pillar === pillar);
}

export function getAllArticlePaths(): string[] {
  return PROTESTANT_ARTICLES.map((a) => `/${a.pillar}/${a.slug}`);
}

/** Newest first: editorial date (updated ?? published), then tie-breakers. */
export function getArticlesSorted(): ProtestantArticle[] {
  return PROTESTANT_ARTICLES.map((article, catalogIndex) => ({ article, catalogIndex }))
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
