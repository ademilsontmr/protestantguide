import { articlePath } from "@/data/articleTypes";
import { PROTESTANT_ARTICLES } from "@/data/protestantArticles";
import { PILLARS } from "@/lib/pillars";
import { faqPageJsonLd } from "@/lib/structuredData";
import type { PrerenderHead } from "./head";
import { richTextToHtml } from "./richText";
import { escapeHtml } from "./escape";
import { RANDOM_VERSE_PAGE_FAQS } from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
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

/** /random-bible-verse: the verse is drawn in the browser, so only the page around it is prerendered. */
export function prerenderBibleVerseDiscoveryPages(): { head: PrerenderHead; bodyHtml: string }[] {
  const path = "/random-bible-verse";
  return [
    {
      head: {
        title: "Random Bible Verse | Protestant Guide",
        description: "Discover a random Scripture verse from the Protestant Bible for prayer, meditation, or memorization.",
        keywords: getStaticPageKeywords(path),
        path,
        jsonLd: [faqPageJsonLd(RANDOM_VERSE_PAGE_FAQS)],
      },
      bodyHtml: `<main class="prerender-main" data-prerender-route="${escapeHtml(path)}">
<article>
<header>
<h1>Random Bible verse</h1>
<p class="lead">Draw another passage from the Protestant canon when you want a fresh text for prayer or memorization.</p>
</header>
${faqToHtml(RANDOM_VERSE_PAGE_FAQS)}
</article>
</main>`,
    },
  ];
}

/** Routes included in static prerender (revenue / index priority). */
export function listPrerenderArticlePaths(): string[] {
  return PROTESTANT_ARTICLES.map(articlePath);
}

export function listPrerenderHubPaths(): string[] {
  return PILLARS.filter((p) => p.id !== "bible").map((p) => p.path).concat(["/bible"]);
}
