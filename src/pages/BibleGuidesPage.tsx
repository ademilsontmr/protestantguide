import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO } from "@/components/seo/PageSEO";
import { ArticleBreadcrumbs } from "@/components/content/ArticleEeat";
import { GuidesPagination } from "@/components/guides/GuidesPagination";
import { ARTICLE_CATALOG, getArticleMetasSorted } from "@/data/articleCatalog";
import { articlePath, type ArticleMeta } from "@/data/articleTypes";
import { NAV_PILLARS, getPillar } from "@/lib/pillars";
import { absoluteUrl, linkTo } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import {
  GUIDES_PAGE_SIZE,
  guidesPageUrl,
  getGuidesTotalPages,
  parseGuidesPageParam,
} from "@/lib/guidesPagination";
import { formatArticleDate, getArticleUpdated } from "@/lib/articleEeat";

export const BIBLE_GUIDES_PATH = "/bible-guides";

/** `/bible-guides/`: every guide on the site, newest first, paginated. */
export default function BibleGuidesPage() {
  const [searchParams] = useSearchParams();
  const sorted = getArticleMetasSorted();
  const totalPages = getGuidesTotalPages(sorted.length);
  const currentPage = parseGuidesPageParam(searchParams.get("page"), totalPages);
  const pageArticles = sorted.slice((currentPage - 1) * GUIDES_PAGE_SIZE, currentPage * GUIDES_PAGE_SIZE);
  const pillar = getPillar("bible-guides");
  const topicLabels = NAV_PILLARS.map((p) => p.navLabel);
  const topicList = `${topicLabels.slice(0, -1).join(", ")}, and ${topicLabels[topicLabels.length - 1]}`;

  const seoTitle =
    currentPage > 1
      ? `Bible Guides, Page ${currentPage} of ${totalPages} | Protestant Guide`
      : "Bible Guides: All Protestant Bible Guides | Protestant Guide";

  const pathForSeo = currentPage > 1 ? `${BIBLE_GUIDES_PATH}?page=${currentPage}` : BIBLE_GUIDES_PATH;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Bible Guides", path: BIBLE_GUIDES_PATH },
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "All Bible guides",
    description: `Every Protestant Guide article on ${topicList}, newest first.`,
    url: absoluteUrl(pathForSeo),
    inLanguage: "en-US",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: pageArticles.length,
      itemListElement: pageArticles.map((article, index) => ({
        "@type": "ListItem",
        position: (currentPage - 1) * GUIDES_PAGE_SIZE + index + 1,
        url: absoluteUrl(articlePath(article)),
        name: article.title,
      })),
    },
  };

  return (
    <>
      <PageSEO
        title={seoTitle}
        description={`Browse all ${ARTICLE_CATALOG.length} Protestant Bible guides: verse meanings, prayers, devotionals, Bible study, Reformation history, and Christian living.`}
        keywords={pillar?.keywords}
        path={pathForSeo}
        jsonLd={[collectionJsonLd, breadcrumbJsonLd(crumbs)]}
      />
      {currentPage > 1 && (
        <Helmet>
          <link rel="prev" href={absoluteUrl(guidesPageUrl(currentPage - 1))} />
        </Helmet>
      )}
      {currentPage < totalPages && (
        <Helmet>
          <link rel="next" href={absoluteUrl(guidesPageUrl(currentPage + 1))} />
        </Helmet>
      )}

      <SiteShell mainClassName="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
        <ArticleBreadcrumbs items={[{ label: "Home", to: "/" }, { label: "Bible Guides", to: null }]} />

        <header className="mb-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Bible Guides</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-primary md:text-4xl">All Bible guides</h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted md:text-lg">
            {ARTICLE_CATALOG.length} articles across {topicList}.
          </p>
          <p className="mt-2 text-sm text-text-muted" aria-live="polite">
            Newest guides first · page {currentPage} of {totalPages} · showing {pageArticles.length} of{" "}
            {sorted.length}
          </p>
        </header>

        <section aria-labelledby="guides-page-heading">
          <h2 id="guides-page-heading" className="sr-only">
            {currentPage > 1 ? `Bible guides, page ${currentPage}` : "Latest Bible guides"}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageArticles.map((article) => (
              <GuideCard
                key={`${article.pillar}-${article.slug}`}
                article={article}
                pillarLabel={getPillar(article.pillar)?.navLabel}
              />
            ))}
          </div>
          <GuidesPagination currentPage={currentPage} totalPages={totalPages} />
        </section>

        {currentPage === 1 && (
          <section className="mt-14 border-t border-border pt-10" aria-labelledby="browse-pillars">
            <h2 id="browse-pillars" className="font-display mb-6 text-xl font-bold text-primary">
              Browse by topic
            </h2>
            <ul className="flex flex-wrap gap-2">
              {NAV_PILLARS.map((p) => (
                <li key={p.id}>
                  <Link
                    to={linkTo(p.path)}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground/80 hover:border-primary hover:text-primary"
                  >
                    {p.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </SiteShell>
    </>
  );
}

function GuideCard({ article, pillarLabel }: { article: ArticleMeta; pillarLabel?: string }) {
  const lastUpdated = getArticleUpdated(article);
  const showUpdated = lastUpdated !== article.published;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-soft">
      {pillarLabel && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent-ink">{pillarLabel}</p>
      )}
      <h3 className="font-display text-lg font-semibold text-primary">
        <Link to={articlePath(article)} className="hover:underline">
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm text-text-muted">{article.description}</p>
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-text-muted">
        <span className="inline-flex items-center gap-1" title={showUpdated ? `Published ${article.published}` : undefined}>
          <Calendar className="h-3.5 w-3.5" />
          {showUpdated ? "Updated " : ""}
          {formatArticleDate(lastUpdated)}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {article.readMinutes} min
        </span>
      </div>
      <Link
        to={articlePath(article)}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline"
      >
        Read guide
        <ChevronRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
