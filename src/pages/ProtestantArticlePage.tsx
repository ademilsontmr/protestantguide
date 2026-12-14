import { Link, useLocation, useParams } from "react-router-dom";
import { Calendar, Clock } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO } from "@/components/seo/PageSEO";
import { articleWithPersonJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/structuredData";
import { PILLARS } from "@/lib/pillars";
import { getArticleMeta } from "@/data/articleCatalog";
import { useArticleBody } from "@/lib/articleBody";
import { getRelatedArticles } from "@/lib/articleRelated";
import { getCrossPillarSuggestion } from "@/lib/articleCrossPillar";
import { articlePath } from "@/data/articleTypes";
import { ArticleBody } from "@/components/content/ArticleBody";
import { ShareBox, ShareButtons } from "@/components/content/ShareButtons";
import {
  ArticleBreadcrumbs,
  ArticleEditorialBox,
  ArticleFaqSection,
  ArticleSourcesSection,
  ArticleUpdateBanner,
} from "@/components/content/ArticleEeat";
import {
  articleBreadcrumbs,
  getArticleFaq,
  getArticleSources,
  getArticleUpdateNote,
  getArticleUpdated,
  formatArticleDate,
  withCatholicContext,
} from "@/lib/articleEeat";
import NotFound from "@/pages/NotFound";
import { absoluteUrl, pageTitle } from "@/lib/site";
import { PROTESTANT_DENOMINATIONS_HUB_SLUG } from "@/lib/protestantDenominationsNav";
import { protestantDenominationsHubItemListJsonLd } from "@/lib/denominationsHubJsonLd";
import { ProtestantDenominationsHub } from "@/components/protestantism/ProtestantDenominationsHub";

export default function ProtestantArticlePage() {
  const { slug: slugParam, book: bookParam } = useParams<{ slug?: string; book?: string }>();
  /** Bible pillar articles use `/bible/:book`; other pillars use `/:pillar/:slug`. */
  const slug = slugParam ?? bookParam;
  const { pathname } = useLocation();

  const pillarMeta = PILLARS.find((p) => pathname.startsWith(`${p.path}/`));
  const pillar = pillarMeta?.id;
  const article = pillar && slug ? getArticleMeta(pillar, slug) : undefined;
  const body = useArticleBody(article?.pillar, article?.slug);
  if (!article || !pillarMeta || !pillar || !slug) return <NotFound />;

  const full = body.data;
  const path = articlePath(article);
  const related = getRelatedArticles(article, 3);
  const crossPillar = getCrossPillarSuggestion(article);
  const updated = getArticleUpdated(article);
  const updateNote = getArticleUpdateNote(article);
  const faq = full ? getArticleFaq(full) : [];
  const sources = full ? getArticleSources(full) : [];
  const breadcrumbs = articleBreadcrumbs(pillarMeta, article.title);
  const readMinutes = article.readMinutes;

  const isDenominationsHub = pillar === "protestantism" && slug === PROTESTANT_DENOMINATIONS_HUB_SLUG;

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: pillarMeta.navLabel, path: pillarMeta.path },
      { name: article.title, path },
    ]),
    ...articleWithPersonJsonLd({
      slug: article.slug,
      headline: article.title,
      description: article.description,
      path,
      datePublished: article.published,
      dateModified: updated,
    }),
    ...(faq.length ? [faqPageJsonLd(faq)] : []),
    ...(isDenominationsHub
      ? [
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: article.title,
            description: article.description,
            url: absoluteUrl(path),
            inLanguage: "en-US",
          },
          protestantDenominationsHubItemListJsonLd(),
        ]
      : []),
  ];

  return (
    <>
      <PageSEO
        title={pageTitle(article.title)}
        description={article.description}
        keywords={article.keywords}
        path={path}
        ogType="article"
        jsonLd={jsonLd}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
        <article className="mx-auto max-w-3xl px-4 py-10">
          <ArticleBreadcrumbs items={breadcrumbs} />

          <header className="mb-6">
            <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-text-muted">
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-ink">
                {pillarMeta.navLabel}
              </span>
              <span className="flex items-center gap-1" title={`Published ${article.published}`}>
                <Calendar className="h-4 w-4" />
                Updated {formatArticleDate(updated)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {readMinutes} min read
              </span>
              <ShareButtons url={absoluteUrl(path)} title={article.title} className="-ml-1.5 sm:ml-auto" />
            </div>
            <h1 className="font-display text-3xl font-bold text-text md:text-4xl mb-4">{article.title}</h1>
            <p className="text-xl leading-relaxed text-text-muted">{article.description}</p>
          </header>

          <div className="min-w-0">
              <ArticleEditorialBox published={article.published} updated={updated} />
              <ArticleUpdateBanner updated={updated} note={updateNote} />
              {isDenominationsHub && <ProtestantDenominationsHub />}
              {full ? (
                <>
                  <ArticleBody blocks={withCatholicContext(full.blocks, full)} />
                  <ArticleFaqSection items={faq} />
                  <ArticleSourcesSection sources={sources} />
                  <ShareBox url={absoluteUrl(path)} title={article.title} />
                </>
              ) : body.isError ? (
                <p className="my-10 text-text-muted">
                  This article could not be loaded.{" "}
                  <a href={path} className="text-primary underline">
                    Reload the page
                  </a>
                  .
                </p>
              ) : (
                <div className="my-10 space-y-4" aria-busy="true" aria-label="Loading article">
                  {Array.from({ length: 8 }, (_, i) => (
                    <div key={i} className="h-4 animate-pulse rounded bg-muted" style={{ width: `${90 - (i % 3) * 12}%` }} />
                  ))}
                </div>
              )}

              {(related.length > 0 || crossPillar) && (
                <aside className="mt-14 border-t border-border pt-10 space-y-10">
                  {related.length > 0 && (
                    <section aria-labelledby="related-articles-heading">
                      <h2 id="related-articles-heading" className="font-display text-2xl font-bold text-primary mb-6">
                        Related articles
                      </h2>
                      <ul className="space-y-4">
                        {related.map((r) => (
                          <li key={r.slug}>
                            <Link
                              to={articlePath(r)}
                              className="block rounded-xl border border-border bg-surface/80 p-5 transition hover:border-primary/40"
                            >
                              <h3 className="font-display text-lg font-semibold text-primary">{r.title}</h3>
                              <p className="mt-2 text-sm leading-relaxed text-text-muted">{r.description}</p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {crossPillar && (
                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
                        Continue across Protestant Guide
                      </p>
                      <p className="text-sm text-text-muted mb-3">
                        From{" "}
                        <Link to={crossPillar.pillarPath} className="text-primary hover:underline">
                          {crossPillar.pillarLabel}
                        </Link>
                      </p>
                      <Link
                        to={articlePath(crossPillar.article)}
                        className="font-display text-lg font-semibold text-accent-ink hover:underline"
                      >
                        {crossPillar.article.title}
                      </Link>
                      <p className="mt-2 text-sm text-text-muted leading-relaxed">
                        {crossPillar.article.description}
                      </p>
                    </div>
                  )}
                </aside>
              )}
            </div>
        </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
