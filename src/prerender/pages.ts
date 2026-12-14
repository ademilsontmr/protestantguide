import type { ContentBlock } from "@/data/articleTypes";
import { DAILY_VERSE_GUIDE_BLOCKS } from "@/data/dailyVerseGuide";
import { articlePath } from "@/data/articleTypes";
import { PROTESTANT_ARTICLES } from "@/data/protestantArticles";
import { PILLARS } from "@/lib/pillars";
import { faqPageJsonLd } from "@/lib/structuredData";
import { absoluteUrl, pageTitle } from "@/lib/site";
import { blocksToHtml } from "./blocksToHtml";
import type { PrerenderHead } from "./head";
import { richTextToHtml } from "./richText";
import { escapeHtml } from "./escape";
import {
  DAILY_VERSE_PAGE_DESCRIPTION,
  DAILY_VERSE_PAGE_TITLE,
  BIBLE_VERSES_HUB_FAQS,
  DAILY_VERSE_PAGE_FAQS,
  RANDOM_VERSE_PAGE_FAQS,
} from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { BIBLE_VERSES_NAV_GROUPS } from "@/lib/bibleVersesNav";
import type { PhraseLinkContext } from "./richText";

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
