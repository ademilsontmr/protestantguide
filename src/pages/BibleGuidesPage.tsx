import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO } from "@/components/seo/PageSEO";
import { ArticleBreadcrumbs } from "@/components/content/ArticleEeat";
import { GuidesPagination } from "@/components/guides/GuidesPagination";
import { SiteSearchBox, SiteSearchResults } from "@/components/search/SiteSearch";
import { getArticleMetasSorted } from "@/data/articleCatalog";
import { articlePath, type ArticleMeta } from "@/data/articleTypes";
import {
  BIBLE_GUIDES_PATH,
  GUIDE_CATEGORIES,
  guideCategoryLink,
  guideCategoryPath,
  guideTrail,
} from "@/lib/guideCategories";
import { NAV_PILLARS, getPillar, type PillarId } from "@/lib/pillars";
import { absoluteUrl, linkTo } from "@/lib/site";
import { cn } from "@/lib/utils";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import {
  GUIDES_PAGE_SIZE,
  guidesPageUrl,
  getGuidesTotalPages,
  parseGuidesPageParam,
} from "@/lib/guidesPagination";
import { formatArticleDate, getArticleUpdated } from "@/lib/articleEeat";

/**
 * `/bible-guides/`: every guide on the site, newest first, paginated.
 * Its search box covers the whole site.
 * `/bible-guides/<category>/`: the same list for one category. These repeat what the section pages (`/prayers/`)
 * already list, so they stay out of search results and the sitemap.
 */
export default function BibleGuidesPage({ category }: { category?: PillarId }) {
  const [searchParams] = useSearchParams();
  const { key, pathname, search } = useLocation();

  // The search is kept in the address (?q=…), so going back from a result shows it again. It is read after
  // load, since the prerendered HTML is the page without a search, and written without the router, which
  // would treat each word typed as another page and scroll to the top.
  const [query, setQuery] = useState("");
  const searching = !category && query.trim().length > 1;
  useEffect(() => setQuery(new URLSearchParams(window.location.search).get("q") ?? ""), [key]);
  const onSearch = (text: string) => {
    setQuery(text);
    const params = new URLSearchParams(text ? { q: text } : search);
    if (!text) params.delete("q");
    window.history.replaceState(window.history.state, "", `${pathname}${params.size ? `?${params}` : ""}`);
  };

  const all = getArticleMetasSorted();
  const sorted = category ? all.filter((a) => a.pillar === category) : all;
  const basePath = category ? guideCategoryPath(category) : BIBLE_GUIDES_PATH;
  const totalPages = getGuidesTotalPages(sorted.length);
  const currentPage = parseGuidesPageParam(searchParams.get("page"), totalPages);
  const pageArticles = sorted.slice((currentPage - 1) * GUIDES_PAGE_SIZE, currentPage * GUIDES_PAGE_SIZE);
  const pillar = getPillar(category ?? "bible-guides")!;
  const heading = category ? pillar.navLabel : "All Bible guides";
  const topicLabels = NAV_PILLARS.map((p) => p.navLabel);
  const topicList = `${topicLabels.slice(0, -1).join(", ")}, and ${topicLabels[topicLabels.length - 1]}`;

  const seoName = category ? `Bible Guides: ${pillar.navLabel}` : "Bible Guides";
  const seoTitle =
    currentPage > 1
      ? `${seoName}, Page ${currentPage} of ${totalPages} | Protestant Guide`
      : category
        ? `${seoName} | Protestant Guide`
        : "Bible Guides: All Protestant Bible Guides | Protestant Guide";
  const seoDescription = category
    ? `Browse all ${sorted.length} ${pillar.navLabel} guides on Protestant Guide, newest first.`
    : `Browse all ${sorted.length} Protestant Bible guides: verse meanings, prayers, devotionals, Bible study, Reformation history, and Christian living.`;

  const pathForSeo = currentPage > 1 ? `${basePath}?page=${currentPage}` : basePath;
  const crumbs = [
    { name: "Home", path: "/" },
    ...guideTrail(pillar),
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: heading,
    description: category ? seoDescription : `Every Protestant Guide article on ${topicList}, newest first.`,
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
        description={seoDescription}
        keywords={category ? undefined : pillar.keywords}
        noindex={category ? "follow" : false}
        path={pathForSeo}
        jsonLd={[collectionJsonLd, breadcrumbJsonLd(crumbs)]}
      />
      {currentPage > 1 && (
        <Helmet>
          <link rel="prev" href={absoluteUrl(guidesPageUrl(currentPage - 1, basePath))} />
        </Helmet>
      )}
      {currentPage < totalPages && (
        <Helmet>
          <link rel="next" href={absoluteUrl(guidesPageUrl(currentPage + 1, basePath))} />
        </Helmet>
      )}

      <SiteShell mainClassName="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
        <ArticleBreadcrumbs items={crumbs.map((c, i) => ({ label: c.name, to: i < crumbs.length - 1 ? c.path : null }))} />

        <header className={cn("max-w-3xl", searching ? "mb-6" : "mb-10")}>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Bible Guides</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-primary md:text-4xl">{heading}</h1>
          {!category && (
            <div className="mt-5">
              <SiteSearchBox query={query} onChange={onSearch} />
            </div>
          )}
          <p className="mt-4 text-base leading-relaxed text-text-muted md:text-lg">
            {category ? (
              <>
                {sorted.length} guides in this category. To see them grouped by subject, open{" "}
                <Link to={linkTo(pillar.path)} className="font-medium text-primary underline underline-offset-2">
                  the {pillar.navLabel} page
                </Link>
                .
              </>
            ) : (
              `${sorted.length} articles across ${topicList}.`
            )}
          </p>
          {!searching && (
            <p className="mt-4 text-sm text-text-muted" aria-live="polite">
              Newest guides first · page {currentPage} of {totalPages} · showing {pageArticles.length} of{" "}
              {sorted.length}
            </p>
          )}
        </header>

        {searching ? <SiteSearchResults query={query} /> : <>
        <nav aria-label="Guide categories" className="-mx-4 mb-8 sm:mx-0">
          {/* On phones, one row that slides sideways */}
          <ul className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex gap-2 overflow-x-auto px-4 sm:flex-wrap sm:overflow-visible sm:px-0">
            {[
              { label: "All guides", path: BIBLE_GUIDES_PATH, count: all.length, active: !category },
              ...GUIDE_CATEGORIES.map((c) => ({
                label: c.navLabel,
                path: guideCategoryPath(c.id),
                count: all.filter((a) => a.pillar === c.id).length,
                active: c.id === category,
              })),
            ].map((item) => (
              <li key={item.path} className="shrink-0">
                <Link
                  to={linkTo(item.path)}
                  aria-current={item.active ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium",
                    item.active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface text-foreground/80 hover:border-primary hover:text-primary"
                  )}
                >
                  {item.label}
                  <span className={cn("text-xs tabular-nums", !item.active && "text-text-muted")}>{item.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="guides-page-heading">
          <h2 id="guides-page-heading" className="sr-only">
            {currentPage > 1 ? `${heading}, page ${currentPage}` : "Latest guides"}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageArticles.map((article) => (
              <GuideCard key={`${article.pillar}-${article.slug}`} article={article} />
            ))}
          </div>
          <GuidesPagination currentPage={currentPage} totalPages={totalPages} basePath={basePath} />
        </section>
        </>}
      </SiteShell>
    </>
  );
}

function GuideCard({ article }: { article: ArticleMeta }) {
  const category = guideCategoryLink(article);
  const lastUpdated = getArticleUpdated(article);
  const showUpdated = lastUpdated !== article.published;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-soft">
      {category && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent-ink">
          <Link to={category.to} className="hover:underline">
            {category.label}
          </Link>
        </p>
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
