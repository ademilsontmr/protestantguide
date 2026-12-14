import type { ContentBlock, ProtestantArticle } from "@/data/articleTypes";
import { DAILY_VERSE_GUIDE_BLOCKS } from "@/data/dailyVerseGuide";
import { articlePath } from "@/data/articleTypes";
import { PROTESTANT_ARTICLES, getArticlesByPillar, getArticle } from "@/data/protestantArticles";
import type { Pillar } from "@/lib/pillars";
import { PILLARS } from "@/lib/pillars";
import { PILLAR_TOPICS } from "@/data/pillarTopics";
import { getArticleFaq, withCatholicContext, getArticleUpdated } from "@/lib/articleEeat";
import { articleJsonLd, articleWithPersonJsonLd, faqPageJsonLd } from "@/lib/structuredData";
import { PROTESTANT_DENOMINATIONS_HUB_SLUG } from "@/lib/protestantDenominationsNav";
import { protestantDenominationsHubItemListJsonLd } from "@/lib/denominationsHubJsonLd";
import type { BibleChapterResponse } from "@/lib/bibleApi";
import type { BibleBookMeta } from "@/data/bibleIndex";
import { testamentLabel } from "@/lib/bibleBooks";
import { BIBLE_TEXT_DATE, absoluteUrl, linkTo, pageTitle, SITE_NAME } from "@/lib/site";
import { bibleChapterPath } from "@/lib/bibleReferenceLink";
import { blocksToHtml } from "./blocksToHtml";
import type { PrerenderHead } from "./head";
import { richTextToHtml } from "./richText";
import { escapeHtml } from "./escape";
import { computeReadMinutes } from "@/lib/readMinutes";
import {
  DAILY_VERSE_PAGE_DESCRIPTION,
  DAILY_VERSE_PAGE_TITLE,
  BIBLE_VERSES_HUB_FAQS,
  DAILY_VERSE_PAGE_FAQS,
  RANDOM_VERSE_PAGE_FAQS,
} from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { getArticlePhraseLinks } from "@/lib/articleInternalLinks";
import { getRelatedArticles } from "@/lib/articleRelated";
import { getCrossPillarSuggestion } from "@/lib/articleCrossPillar";
import { getPillar } from "@/lib/pillars";
import { listBibleBooks } from "@/lib/bibleBooks";
import { bibleBookPath } from "@/lib/bibleReferenceLink";
import { BIBLE_VERSES_NAV_GROUPS } from "@/lib/bibleVersesNav";
import { getBibleChapterGuide, type BibleChapterGuide } from "@/data/bibleChapterGuides";
import type { PhraseLinkContext } from "./richText";
import { BOOK_INTROS_UPDATED, chapterPageDescription, getChapterContext } from "@/lib/bibleBookContext";
import { breadcrumbJsonLd, breadcrumbsHtml } from "./siteChrome";

const PHRASE_LINKS = getArticlePhraseLinks();

function phraseContext(selfPath: string): PhraseLinkContext {
  return { phrases: PHRASE_LINKS, selfPath, linked: new Set([selfPath]) };
}

function faqToHtml(faq: { question: string; answer: string }[], ctx?: PhraseLinkContext): string {
  if (!faq.length) return "";
  const items = faq
    .map(
      (f) =>
        `<div><dt><strong>${escapeHtml(f.question)}</strong></dt><dd>${richTextToHtml(f.answer, ctx)}</dd></div>`
    )
    .join("\n");
  return `<section id="article-faq"><h2>Frequently asked questions</h2><dl>${items}</dl></section>`;
}

export function prerenderArticle(article: ProtestantArticle): { head: PrerenderHead; bodyHtml: string } {
  const path = articlePath(article);
  const faq = getArticleFaq(article);
  const blocks = withCatholicContext(article.blocks, article);
  const updated = getArticleUpdated(article);
  const isDenominationsHub =
    article.pillar === "protestantism" && article.slug === PROTESTANT_DENOMINATIONS_HUB_SLUG;
  const pillar = getPillar(article.pillar);
  const crumbs = [
    { name: "Home", path: "/" },
    ...(pillar ? [{ name: pillar.navLabel, path: pillar.path }] : []),
    { name: article.title, path },
  ];
  const ctx = phraseContext(path);
  const related = getRelatedArticles(article, 4);
  const cross = getCrossPillarSuggestion(article);
  const relatedHtml = related.length
    ? `<section aria-labelledby="related-heading"><h2 id="related-heading">Related articles</h2><ul>${related
        .map(
          (r) =>
            `<li><a href="${articlePath(r)}">${escapeHtml(r.title)}</a><p>${escapeHtml(r.description)}</p></li>`
        )
        .join("")}</ul></section>`
    : "";
  const crossHtml = cross
    ? `<aside><p>Continue in <a href="${escapeHtml(cross.pillarPath.endsWith("/") ? cross.pillarPath : `${cross.pillarPath}/`)}">${escapeHtml(cross.pillarLabel)}</a>: <a href="${articlePath(cross.article)}">${escapeHtml(cross.article.title)}</a></p></aside>`
    : "";

  const jsonLd: Record<string, unknown>[] = [
    breadcrumbJsonLd(crumbs),
    ...articleWithPersonJsonLd({
      slug: article.slug,
      headline: article.title,
      description: article.description,
      path,
      datePublished: article.published,
      dateModified: updated,
    }),
    faqPageJsonLd(faq),
  ];
  if (isDenominationsHub) {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: article.title,
        description: article.description,
        url: absoluteUrl(path),
        inLanguage: "en-US",
      },
      protestantDenominationsHubItemListJsonLd()
    );
  }

  const bodyHtml = `<main class="prerender-main" data-prerender-route="${escapeHtml(path)}">
${breadcrumbsHtml(crumbs)}
<article>
<header>
<h1>${escapeHtml(article.title)}</h1>
<p class="lead">${escapeHtml(article.description)}</p>
<p><small>${computeReadMinutes(blocks)} min read · ${SITE_NAME} · Updated <time datetime="${updated}">${updated}</time></small></p>
</header>
${blocksToHtml(blocks, ctx)}
${faqToHtml(faq, ctx)}
</article>
${relatedHtml}
${crossHtml}
</main>`;

  return {
    head: {
      title: pageTitle(article.title),
      description: article.description,
      keywords: article.keywords,
      path,
      ogType: "article",
      jsonLd,
    },
    bodyHtml,
  };
}

export function prerenderPillarHub(pillar: Pillar): { head: PrerenderHead; bodyHtml: string } {
  const articles = getArticlesByPillar(pillar.id);
  const topics = PILLAR_TOPICS[pillar.id] ?? [];
  const hubFaq = articles.length ? getArticleFaq(articles[0]).slice(0, 4) : [];

  const topicSections = topics
    .map((topic) => {
      const topicArticles = topic.articleSlugs
        .map((slug) => getArticle(pillar.id, slug))
        .filter((a): a is ProtestantArticle => Boolean(a));
      if (!topicArticles.length) return "";
      const cards = topicArticles
        .map(
          (a) =>
            `<li><a href="${articlePath(a)}"><strong>${escapeHtml(a.title)}</strong></a><p>${escapeHtml(a.description)}</p></li>`
        )
        .join("\n");
      return `<section><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(topic.description)}</p><ul>${cards}</ul></section>`;
    })
    .join("\n");

  const otherPillars = PILLARS.filter((p) => p.id !== pillar.id)
    .map((p) => `<li><a href="${linkTo(p.path)}">${escapeHtml(p.navLabel)}</a></li>`)
    .join("");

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

  const bodyHtml = `<main class="prerender-main" data-prerender-route="${escapeHtml(pillar.path)}">
${breadcrumbsHtml([{ name: "Home", path: "/" }, { name: pillar.navLabel, path: pillar.path }])}
<article>
<header>
<h1>${escapeHtml(pillar.h1)}</h1>
<p class="lead">${escapeHtml(pillar.intro)}</p>
<p>${escapeHtml(pillar.seoDescription)}</p>
${pillar.id === "protestantism" ? `<p><a href="${linkTo("/which-protestant-denomination-am-i")}">Free quiz: Which Protestant denomination am I?</a></p>` : ""}
</header>
${topicSections}
${faqToHtml(hubFaq)}
<nav aria-label="Other pillars"><h2>Explore all pillars</h2><ul>${otherPillars}</ul></nav>
</article>
</main>`;

  return {
    head: {
      title: pillar.seoTitle,
      description: pillar.seoDescription,
      keywords: pillar.keywords,
      path: pillar.path,
      jsonLd: [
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
        breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: pillar.navLabel, path: pillar.path }]),
      ],
    },
    bodyHtml,
  };
}

function chapterGuideIntroHtml(guide: BibleChapterGuide): string {
  const facts = guide.facts
    .map((f) => `<div><dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value)}</dd></div>`)
    .join("");
  return `<section aria-label="About ${escapeHtml(guide.heading)}"><p>${richTextToHtml(guide.intro)}</p><dl>${facts}</dl></section>`;
}

function chapterGuideDetailsHtml(guide: BibleChapterGuide): string {
  const sections = guide.sections
    .map(
      (sec) =>
        `<section><h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs.map((para) => `<p>${richTextToHtml(para)}</p>`).join("")}</section>`
    )
    .join("\n");
  const keyVerses = `<section><h2>Key verses in ${escapeHtml(guide.heading)}</h2><ul>${guide.keyVerses
    .map((v) => `<li><strong>${escapeHtml(v.ref)}</strong> — ${escapeHtml(v.note)}</li>`)
    .join("")}</ul></section>`;
  const faq = faqToHtml(guide.faq.map((f) => ({ question: f.q, answer: f.a })));
  const related = guide.related.length
    ? `<section><h2>Go deeper</h2><ul>${guide.related
        .map((r) => `<li><a href="${escapeHtml(linkTo(r.path))}">${escapeHtml(r.label)}</a></li>`)
        .join("")}</ul></section>`
    : "";
  return [sections, keyVerses, faq, related].join("\n");
}

function chapterContextHtml(book: BibleBookMeta, chapter: number): string {
  const ctx = getChapterContext(book, chapter);
  if (!ctx) return "";
  const label = book.chapters === 1 ? book.name : `${book.name} ${chapter}`;
  const keys = ctx.keyVerses
    .map((k) => `<p><strong>Key passage, ${escapeHtml(k.ref)}:</strong> ${escapeHtml(k.note)}</p>`)
    .join("");
  return `<section aria-labelledby="chapter-context"><h2 id="chapter-context">Where ${escapeHtml(label)} fits</h2><p>${escapeHtml(ctx.intro.summary)}</p><p><strong>${escapeHtml(ctx.section.title)} (${escapeHtml(ctx.sectionLabel)}):</strong> ${escapeHtml(ctx.section.text)}</p>${keys}<p><a href="${escapeHtml(bibleBookPath(book.slug))}">Book of ${escapeHtml(book.name)}: overview, outline and all chapters</a></p></section>`;
}

export function prerenderBibleChapter(
  book: BibleBookMeta,
  chapter: number,
  data: BibleChapterResponse
): { head: PrerenderHead; bodyHtml: string } {
  const path = bibleChapterPath(book.slug, chapter);
  const guide = getBibleChapterGuide(book.slug, chapter);
  const description = chapterPageDescription(book, chapter);
  const h1 = guide ? `${guide.heading} (World English Bible)` : `${book.name} — Chapter ${chapter}`;
  const modified = [BOOK_INTROS_UPDATED, guide?.updated ?? BIBLE_TEXT_DATE].sort().at(-1)!;
  const books = listBibleBooks();
  const bookIndex = books.findIndex((b) => b.slug === book.slug);
  const prev =
    chapter > 1
      ? { label: `${book.name} ${chapter - 1}`, path: bibleChapterPath(book.slug, chapter - 1) }
      : bookIndex > 0
        ? {
            label: `${books[bookIndex - 1].name} ${books[bookIndex - 1].chapters}`,
            path: bibleChapterPath(books[bookIndex - 1].slug, books[bookIndex - 1].chapters),
          }
        : null;
  const next =
    chapter < book.chapters
      ? { label: `${book.name} ${chapter + 1}`, path: bibleChapterPath(book.slug, chapter + 1) }
      : bookIndex < books.length - 1
        ? { label: `${books[bookIndex + 1].name} 1`, path: bibleChapterPath(books[bookIndex + 1].slug, 1) }
        : null;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Holy Bible", path: "/bible" },
    { name: book.name, path: bibleBookPath(book.slug) },
    { name: `Chapter ${chapter}`, path },
  ];
  const chapterNav = `<nav aria-label="Chapter navigation"><ul>${
    prev ? `<li><a href="${escapeHtml(prev.path)}" rel="prev">Previous: ${escapeHtml(prev.label)}</a></li>` : ""
  }<li><a href="${escapeHtml(bibleBookPath(book.slug))}">All ${escapeHtml(book.name)} chapters</a></li>${
    next ? `<li><a href="${escapeHtml(next.path)}" rel="next">Next: ${escapeHtml(next.label)}</a></li>` : ""
  }</ul></nav>`;
  const verses = data.verses
    .map((v) => `<p><sup>${v.verse}</sup> ${escapeHtml(v.text).replace(/\n/g, "<br>")}</p>`)
    .join("\n");

  const bodyHtml = `<main class="prerender-main" data-prerender-route="${path}">
${breadcrumbsHtml(crumbs)}
<article>
<header>
<h1>${escapeHtml(h1)}</h1>
<p>${escapeHtml(testamentLabel(book.testament))} · ${data.verses.length} verses · ${escapeHtml(data.translation)}</p>
</header>
${guide ? chapterGuideIntroHtml(guide) : ""}
<div class="scripture-text">
<h2 class="sr-only">Scripture text (WEB)</h2>
${verses}
</div>
${guide ? chapterGuideDetailsHtml(guide) : ""}
${chapterContextHtml(book, chapter)}
${chapterNav}
</article>
</main>`;

  return {
    head: {
      title: guide ? guide.title : `${book.name} ${chapter} — WEB | Protestant Guide`,
      description,
      path,
      jsonLd: [
        articleJsonLd({
          headline: guide ? guide.heading : `${book.name} ${chapter} (World English Bible)`,
          description,
          path,
          datePublished: BIBLE_TEXT_DATE,
          dateModified: modified,
        }),
        breadcrumbJsonLd(crumbs),
        ...(guide ? [faqPageJsonLd(guide.faq.map((f) => ({ question: f.q, answer: f.a })))] : []),
      ],
    },
    bodyHtml,
  };
}

export function prerenderBibleVerseDiscoveryPages(): { head: PrerenderHead; bodyHtml: string }[] {
  const pages: {
    path: string;
    title: string;
    description: string;
    h1: string;
    lead: string;
    faqs: { question: string; answer: string }[];
    extraJsonLd?: Record<string, unknown>;
    /** Long-form guide under the tool (the live verse itself is client-rendered). */
    guideBlocks?: ContentBlock[];
  }[] = [
    {
      path: "/daily-verse",
      title: DAILY_VERSE_PAGE_TITLE,
      description: DAILY_VERSE_PAGE_DESCRIPTION,
      h1: "Bible verse of the day",
      lead: "One Protestant passage for this calendar date, quoted in the World English Bible, with the chapter a click away.",
      faqs: DAILY_VERSE_PAGE_FAQS,
      guideBlocks: DAILY_VERSE_GUIDE_BLOCKS,
    },
    {
      path: "/random-bible-verse",
      title: "Random Bible Verse | Protestant Guide",
      description: "Discover a random Scripture verse from the Protestant Bible for prayer, meditation, or memorization.",
      h1: "Random Bible verse",
      lead: "Draw another passage from the Protestant canon when you want a fresh text for prayer or memorization.",
      faqs: RANDOM_VERSE_PAGE_FAQS,
    },
    {
      path: "/bible-verses",
      title: pageTitle("Bible Verses: Verse of the Day, Random Verse & Topics"),
      description:
        "Verse of the day, random Bible verse generator, and curated Protestant guides—hope, strength, anxiety, healing, promises, and Psalms.",
      h1: "Bible Verses",
      lead: "Start with today's passage or a surprise verse, then open topical guides and Psalm studies rooted in the Protestant Bible.",
      faqs: BIBLE_VERSES_HUB_FAQS,
      extraJsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Bible Verses",
        description:
          "Verse of the day, random Scripture, and topical Bible verse guides for hope, strength, anxiety, healing, and more.",
        url: absoluteUrl("/bible-verses"),
        inLanguage: "en-US",
      },
    },
  ];

  return pages.map((page) => ({
    head: {
      title: page.title,
      description: page.description,
      keywords: getStaticPageKeywords(page.path),
      path: page.path,
      jsonLd: [...(page.extraJsonLd ? [page.extraJsonLd] : []), faqPageJsonLd(page.faqs)],
    },
    bodyHtml: `<main class="prerender-main" data-prerender-route="${escapeHtml(page.path)}">
<article>
<header>
<h1>${escapeHtml(page.h1)}</h1>
<p class="lead">${escapeHtml(page.lead)}</p>
</header>
${page.path === "/bible-verses" ? verseHubLinksHtml() : ""}
${page.guideBlocks ? blocksToHtml(page.guideBlocks) : ""}
${faqToHtml(page.faqs)}
</article>
</main>`,
  }));
}

function verseHubLinksHtml(): string {
  return BIBLE_VERSES_NAV_GROUPS.map(
    (g) =>
      `<section><h2>${escapeHtml(g.title)}</h2><ul>${g.links
        .map((l) => `<li><a href="${escapeHtml(l.to)}">${escapeHtml(l.label)}</a></li>`)
        .join("")}</ul></section>`
  ).join("\n");
}

/** Routes included in static prerender (revenue / index priority). */
export function listPrerenderArticlePaths(): string[] {
  return PROTESTANT_ARTICLES.map(articlePath);
}

export function listPrerenderHubPaths(): string[] {
  return PILLARS.filter((p) => p.id !== "bible").map((p) => p.path).concat(["/bible"]);
}
