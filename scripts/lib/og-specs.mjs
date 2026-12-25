/**
 * What each page's Open Graph card says: kicker (category pill), title, optional subtitle, footer meta.
 * Shared by the build (scripts/generate-og-images.mjs) and the preview (scripts/og-preview.mjs).
 */
import { PILLARS } from "../../src/lib/pillars.ts";
import { PILLAR_TOPICS } from "../../src/data/pillarTopics.ts";
import { getBibleChapterGuide } from "../../src/data/bibleChapterGuides.ts";
import { getArticleReadMinutes } from "../../src/lib/readMinutes.ts";
import { testamentLabel } from "../../src/lib/bibleBooks.ts";

const pillarById = new Map(PILLARS.map((p) => [p.id, p]));

/** Topic group the article sits in on its hub ("Most searched verses explained"), else the pillar name. */
function articleKicker(article) {
  const topic = (PILLAR_TOPICS[article.pillar] ?? []).find((t) => t.articleSlugs.includes(article.slug));
  // Topic titles can be long ("Comparisons: Protestant traditions side by side"); keep the label before the colon.
  const label = topic?.title.split(":")[0].trim();
  return label && label.length <= 34 && !label.endsWith("…") ? label : (pillarById.get(article.pillar)?.navLabel ?? "Protestant Guide");
}

export function articleCard(article) {
  return {
    kicker: articleKicker(article),
    title: article.title,
    meta: `${getArticleReadMinutes(article)} min read`, // same figure the page shows
  };
}

export function pillarHubCard(pillar) {
  return {
    kicker: pillar.id === "bible" ? "66 books · World English Bible" : "Guides & articles",
    title: pillar.h1,
    subtitle: pillar.seoDescription,
  };
}

/** Opening verse as a quotation, shortened at a word boundary. */
function openingVerse(chapterData, max = 150) {
  const first = chapterData?.verses?.[0]?.text?.replace(/\s+/g, " ").trim();
  if (!first) return undefined;
  const clipped = first.length <= max ? first : `${first.slice(0, max).replace(/\s+\S*$/, "")}…`;
  return `“${clipped.replace(/^[“"]|[”"]$/g, "")}”`;
}

export function bibleChapterCard(book, chapter, chapterData) {
  const guide = getBibleChapterGuide(book.slug, chapter);
  const verses = chapterData?.verses?.length;
  return {
    kicker: guide ? "Chapter study guide" : `Holy Bible · ${testamentLabel(book.testament)}`,
    title: guide ? guide.heading : `${book.name} ${chapter}`,
    subtitle: guide ? guide.description : openingVerse(chapterData),
    meta: guide
      ? "World English Bible"
      : verses
        ? `${verses} verses · World English Bible`
        : "World English Bible",
  };
}

export function bibleBookCard(book) {
  return {
    kicker: `Holy Bible · ${testamentLabel(book.testament)}`,
    title: book.name.startsWith("Song") ? `The ${book.name}` : `The Book of ${book.name}`,
    subtitle: `All ${book.chapters} chapters, with an introduction, outline and key verses.`,
    meta: "World English Bible",
  };
}

/** Pages rendered by React (home, tools, static pages), keyed by route path. */
export const STATIC_CARDS = {
  "/": {
    kicker: "Bible · Prayers · Devotionals",
    title: "Know the Bible. Pray with confidence.",
    subtitle: "Bible guides, daily verses, prayers and Reformation teaching, in plain English.",
  },
  "/daily-verse": {
    kicker: "Verse of the Day",
    title: "Bible Verse of the Day",
    subtitle: "A new passage every morning, with a short guide to read, pray and meditate on it.",
    meta: "World English Bible",
  },
  "/random-bible-verse": {
    kicker: "Bible verses",
    title: "Random Bible Verse",
    subtitle: "Draw a fresh passage from the Protestant canon for prayer, journaling or memorization.",
    meta: "World English Bible",
  },
  "/bible-verses": {
    kicker: "Bible verses",
    title: "Bible Verses for Every Season",
    subtitle: "Verse of the day, a random verse, and Scripture by topic: hope, strength, peace and more.",
  },
  "/which-protestant-denomination-am-i": {
    kicker: "Free quiz",
    title: "Which Protestant Denomination Am I?",
    subtitle: "Answer a few questions about worship, baptism and church life to find your closest tradition.",
  },
  "/quiz": {
    kicker: "Faith quiz",
    title: "Where Does Your Faith Stand?",
    subtitle: "A short Protestant faith assessment with a personal breakdown of Scripture, prayer and practice.",
  },
  "/about": {
    kicker: "About us",
    title: "About Protestant Guide",
    subtitle: "Free guides and tools to read Scripture, pray, study, and live as a disciple of Jesus.",
  },
  "/editorial-team": {
    kicker: "About us",
    title: "Editorial Team & Review Standards",
    subtitle: "How our guides are researched, checked against Scripture, and corrected.",
  },
  "/contact": {
    kicker: "Contact",
    title: "Contact Protestant Guide",
    subtitle: "Questions, corrections, or suggestions about our Bible guides and articles.",
  },
  "/donate": {
    kicker: "Support us",
    title: "Support Protestant Guide",
    subtitle: "Help keep Bible resources, devotionals, and study guides free for everyone.",
  },
  "/privacy": {
    kicker: "Legal",
    title: "Privacy Policy",
    subtitle: "How Protestant Guide collects, uses, and protects personal data.",
  },
  "/terms": {
    kicker: "Legal",
    title: "Terms of Use",
    subtitle: "The terms for using our Bible resources, quizzes, and editorial content.",
  },
};
