import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { linkTo } from "@/lib/site";
import { ArticleRichText } from "@/components/content/ArticleRichText";
import {
  EDITORIAL_SUMMARY,
  EDITORIAL_TEAM_NAME,
  formatArticleDate,
  type ArticleFaqItem,
  type ArticleSource,
} from "@/lib/articleEeat";

type BreadcrumbItem = { label: string; to: string | null };

export function ArticleBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden />
            )}
            {item.to ? (
              <Link to={linkTo(item.to)} className="hover:text-primary">
                {item.label}
              </Link>
            ) : (
              <span className="text-text line-clamp-1" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ArticleEditorialBox({
  published,
  updated,
}: {
  published: string;
  updated: string;
}) {
  return (
    <section
      className="mb-6 rounded-xl border border-border/70 bg-surface/80 p-4 md:px-5 shadow-sm"
      aria-labelledby="editorial-byline"
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-button-text"
          aria-hidden
        >
          PG
        </div>
        <p id="editorial-byline" className="min-w-0 font-display text-base font-semibold leading-snug text-primary">
          <Link to="/editorial-team/" className="hover:underline">
            {EDITORIAL_TEAM_NAME}
          </Link>
        </p>
      </div>
      <p className="mt-3 whitespace-nowrap text-xs text-text-muted sm:text-sm">
        <span className="font-medium text-text">Published</span> {formatArticleDate(published, "short")}
        {updated !== published && (
          <>
            <span className="mx-1.5 text-border">·</span>
            <span className="font-medium text-text">Updated</span> {formatArticleDate(updated, "short")}
          </>
        )}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">
        {EDITORIAL_SUMMARY}{" "}
        <Link to="/editorial-team/" className="whitespace-nowrap font-medium text-accent-ink hover:underline">
          About our editorial team
        </Link>
      </p>
    </section>
  );
}

export function ArticleUpdateBanner({ note }: { note: string }) {
  return (
    <div className="mb-8 rounded-lg border border-accent/25 bg-accent/10 px-4 py-3 text-sm leading-relaxed text-text">
      <strong className="text-primary">What changed:</strong> {note}
    </div>
  );
}

export function ArticleTableOfContents({
  items,
  className = "",
}: {
  items: { id: string; label: string }[];
  className?: string;
}) {
  if (!items.length) return null;

  return (
    <nav aria-label="On this page" className={className}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">On this page</p>
      <ul className="space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-text-muted transition hover:text-primary">
              {item.label}
            </a>
          </li>
        ))}
        <li>
          <a href="#article-faq" className="text-text-muted transition hover:text-primary">
            FAQ
          </a>
        </li>
        <li>
          <a href="#article-sources" className="text-text-muted transition hover:text-primary">
            Sources
          </a>
        </li>
      </ul>
    </nav>
  );
}

export function ArticleFaqSection({ items }: { items: ArticleFaqItem[] }) {
  return (
    <section id="article-faq" className="mt-14 border-t border-border pt-10" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-display text-2xl font-bold text-primary mb-6">
        Frequently asked questions
      </h2>
      <dl className="space-y-6">
        {items.map((item) => (
          <div key={item.question}>
            <dt className="font-semibold text-text mb-2">{item.question}</dt>
            <dd className="text-text-muted text-sm leading-relaxed">
              <ArticleRichText text={item.answer} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ArticleSourcesSection({ sources }: { sources: ArticleSource[] }) {
  return (
    <section
      id="article-sources"
      className="mt-12 border-t border-border pt-10"
      aria-labelledby="sources-heading"
    >
      <h2 id="sources-heading" className="font-display text-2xl font-bold text-primary mb-4">
        Sources
      </h2>
      <p className="text-sm text-text-muted mb-4">
        Primary references we consult for Scripture text, historical context, and Protestant doctrine.
      </p>
      <ul className="space-y-2 text-sm">
        {sources.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-ink hover:underline"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
