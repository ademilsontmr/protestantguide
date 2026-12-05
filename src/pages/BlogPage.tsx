import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO } from "@/components/seo/PageSEO";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { ARTICLE_CATALOG as PROTESTANT_ARTICLES, getArticleMetasSorted as getArticlesSorted } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { PILLARS, getPillar } from "@/lib/pillars";
import { absoluteUrl, linkTo } from "@/lib/site";
import { BLOG_PAGE_KEYWORDS } from "@/lib/sitePageKeywords";
import {
  BLOG_PAGE_SIZE,
  blogPageUrl,
  getBlogTotalPages,
  parseBlogPageParam,
} from "@/lib/blogPagination";
import { formatArticleDate, getArticleUpdated } from "@/lib/articleEeat";

export default function BlogPage() {
  const [searchParams] = useSearchParams();
  const sorted = getArticlesSorted();
  const totalPages = getBlogTotalPages(sorted.length);
  const currentPage = parseBlogPageParam(searchParams.get("page"), totalPages);
  const pageArticles = sorted.slice((currentPage - 1) * BLOG_PAGE_SIZE, currentPage * BLOG_PAGE_SIZE);

  const seoTitle =
    currentPage > 1
      ? `Blog — Page ${currentPage} of ${totalPages} | Protestant Guide`
      : "Blog — Protestant Bible Guides & Articles | Protestant Guide";

  const pathForSeo = currentPage > 1 ? `/blog?page=${currentPage}` : "/blog";

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Protestant Guide Guides & Articles",
    description:
      "All Protestant Bible guides: prayers, devotionals, Bible study, Reformation teaching, and Christian living.",
    url: absoluteUrl("/blog"),
    inLanguage: "en-US",
    blogPost: pageArticles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: getArticleUpdated(article),
      url: absoluteUrl(articlePath(article)),
    })),
  };

  return (
    <>
      <PageSEO
        title={seoTitle}
        description={`Browse ${PROTESTANT_ARTICLES.length} faith guides on Scripture, prayer, devotionals, Bible study, Protestantism, and Christian living.`}
        keywords={BLOG_PAGE_KEYWORDS}
        path={pathForSeo}
        jsonLd={itemListJsonLd}
      />
      {currentPage > 1 && (
        <Helmet>
          <link rel="prev" href={absoluteUrl(blogPageUrl(currentPage - 1))} />
        </Helmet>
      )}
      {currentPage < totalPages && (
        <Helmet>
          <link rel="next" href={absoluteUrl(blogPageUrl(currentPage + 1))} />
        </Helmet>
      )}

      <SiteShell mainClassName="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
        <header className="mb-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Blog</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-primary md:text-4xl">
            Guides &amp; articles
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted md:text-lg">
            {PROTESTANT_ARTICLES.length} articles across Holy Bible, Christian Prayers, Daily Devotionals, Bible
            Study, Protestantism, and Christian Living.
          </p>
          <p className="mt-2 text-sm text-text-muted" aria-live="polite">
            Newest guides first · page {currentPage} of {totalPages} · showing {pageArticles.length} of{" "}
            {sorted.length}
          </p>
        </header>

        <section aria-labelledby="blog-page-heading">
          <h2 id="blog-page-heading" className="sr-only">
            Articles page {currentPage}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageArticles.map((article) => {
              const pillar = getPillar(article.pillar);
              return (
                <ArticleCard
                  key={`${article.pillar}-${article.slug}`}
                  article={article}
                  pillarLabel={pillar?.navLabel}
                />
              );
            })}
          </div>
          <BlogPagination currentPage={currentPage} totalPages={totalPages} />
        </section>

        {currentPage === 1 && (
          <section className="mt-14 border-t border-border pt-10" aria-labelledby="browse-pillars">
            <h2 id="browse-pillars" className="font-display mb-6 text-xl font-bold text-primary">
              Browse by topic
            </h2>
            <ul className="flex flex-wrap gap-2">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    to={linkTo(pillar.path)}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground/80 hover:border-primary hover:text-primary"
                  >
                    {pillar.navLabel}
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

function ArticleCard({
  article,
  pillarLabel,
}: {
  article: (typeof PROTESTANT_ARTICLES)[number];
  pillarLabel?: string;
}) {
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
