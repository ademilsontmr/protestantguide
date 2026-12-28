import { Link, useLocation } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO } from "@/components/seo/PageSEO";
import { PILLARS, getPillarByPath, type PillarId } from "@/lib/pillars";
import { getArticleMetasByPillar as getArticlesByPillar, getArticleMeta as getArticle, getTopicSlugs, PILLAR_HUB_FAQ } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { PILLAR_TOPICS } from "@/data/pillarTopics";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import NotFound from "@/pages/NotFound";
import { absoluteUrl, linkTo } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/structuredData";

const ICONS: Record<PillarId, typeof BookOpen> = {
  bible: BookOpen,
  "bible-guides": BookOpen,
  prayers: BookOpen,
  devotionals: BookOpen,
  "bible-study": BookOpen,
  protestantism: BookOpen,
  "christian-living": BookOpen,
};

export default function PillarHubPage() {
  const { pathname } = useLocation();
  const pillar = getPillarByPath(pathname);
  if (!pillar) return <NotFound />;

  const articles = getArticlesByPillar(pillar.id);
  const topics = PILLAR_TOPICS[pillar.id] ?? [];
  const Icon = ICONS[pillar.id];
  const hubFaq = PILLAR_HUB_FAQ[pillar.id] ?? [];

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${pillar.h1} guides`,
    numberOfItems: articles.length,
    itemListElement: articles.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.title,
      url: absoluteUrl(articlePath(article)),
    })),
  };

  return (
    <>
      <PageSEO
        title={pillar.seoTitle}
        description={pillar.seoDescription}
        keywords={pillar.keywords}
        path={pillar.path}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: pillar.h1,
            description: pillar.seoDescription,
            url: absoluteUrl(pillar.path),
            inLanguage: "en-US",
            keywords: pillar.keywords,
          },
          itemListJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: pillar.navLabel, path: pillar.path },
          ]),
        ]}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
        <section className="bg-gradient-to-b from-accent/10 to-background py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            {pillar.badge && (
              <span className="inline-block mb-4 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {pillar.badge}
              </span>
            )}
            <div className="mb-6 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Icon className="h-7 w-7 text-primary" />
              </div>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
              {pillar.h1}
            </h1>
            <p className="text-lg text-text-muted leading-relaxed">{pillar.intro}</p>
            <p className="mt-4 text-sm text-text-muted leading-relaxed">{pillar.seoDescription}</p>
            {pillar.id === "protestantism" && (
              <Link
                to={linkTo("/which-protestant-denomination-am-i")}
                className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-5 transition hover:border-gold"
              >
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-accent-ink">Free quiz</span>
                  <span className="mt-1 block font-display text-xl font-semibold text-primary">
                    Which Protestant denomination am I?
                  </span>
                  <span className="mt-1 block text-sm text-text-muted">
                    12 questions on worship, baptism, Communion, and salvation — find your closest tradition.
                  </span>
                </span>
                <ChevronRight className="h-6 w-6 shrink-0 text-primary" />
              </Link>
            )}
          </div>
        </section>

        {topics.map((topic) => {
          const topicArticles = getTopicSlugs(pillar.id, topic)
            .map((slug) => getArticle(pillar.id, slug))
            .filter((a): a is NonNullable<typeof a> => Boolean(a));
          if (!topicArticles.length) return null;
          return (
            <section
              key={topic.id}
              className="container mx-auto max-w-4xl border-b border-border px-4 py-12 last:border-b-0"
            >
              <header className="mb-8">
                <h2 className="font-display text-2xl font-bold text-primary">{topic.title}</h2>
                <p className="mt-2 text-text-muted leading-relaxed">{topic.description}</p>
              </header>
              <div className="grid gap-5 sm:grid-cols-2">
                {topicArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-soft"
                  >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent-ink">
                      {article.readMinutes} min read
                    </p>
                    <h3 className="font-display mb-2 text-xl font-semibold text-primary">
                      <Link to={articlePath(article)} className="hover:underline">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mb-4 line-clamp-3 text-sm text-text-muted">{article.description}</p>
                    <Link
                      to={articlePath(article)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline"
                    >
                      Read guide
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        {hubFaq.length > 0 && (
          <section className="container mx-auto max-w-3xl px-4 py-12">
            <ArticleFaqSection items={hubFaq.slice(0, 4)} />
          </section>
        )}

        <section className="border-t border-border bg-background-muted/40 py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-display text-lg font-semibold text-primary mb-4">Explore all pillars</h2>
            <ul className="flex flex-wrap gap-2">
              {PILLARS.filter((p) => p.id !== pillar.id).map((p) => (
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
          </div>
        </section>

        </main>

        <Footer />
      </div>
    </>
  );
}
