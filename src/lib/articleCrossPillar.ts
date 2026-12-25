import type { ArticleMeta } from "@/data/articleTypes";
import { getArticleMeta } from "@/data/articleCatalog";
import { getPillar, type PillarId } from "@/lib/pillars";

type CrossRef = { pillar: PillarId; slug: string };

const EXPLICIT: Partial<Record<string, CrossRef>> = {
  // Bible ↔ prayers & plans
  "bible-guides/66-books-of-the-bible": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "bible-guides/how-to-read-the-bible-for-beginners": { pillar: "devotionals", slug: "one-year-bible-reading-plan" },
  "bible-guides/bible-verses-about-anxiety-and-worry": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible-guides/bible-verses-for-healing": { pillar: "prayers", slug: "prayer-for-healing-and-strength" },
  "bible-guides/bible-verses-about-hope": { pillar: "devotionals", slug: "weekly-biblical-messages-for-life" },
  "bible-guides/bible-verses-about-love": { pillar: "christian-living", slug: "bible-verses-about-marriage-and-love" },
  "bible-guides/bible-verses-about-strength": { pillar: "prayers", slug: "prayers-to-strengthen-faith" },
  "bible-guides/bible-verses-about-gods-promises": { pillar: "protestantism", slug: "what-is-the-gospel" },
  "bible-guides/psalm-91-meaning": { pillar: "prayers", slug: "prayer-for-protection-and-safety" },
  "bible-guides/psalm-121-meaning": { pillar: "prayers", slug: "prayer-for-protection-and-safety" },
  "bible-guides/what-is-the-bible": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "bible-guides/is-the-bible-reliable": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "bible-study/does-god-exist": { pillar: "christian-living", slug: "why-does-god-allow-suffering" },
  "bible-study/is-jesus-god": { pillar: "protestantism", slug: "why-did-god-become-man" },
  "christian-living/why-does-god-allow-suffering": { pillar: "bible-guides", slug: "bible-verses-about-hope" },
  "protestantism/why-did-god-become-man": { pillar: "bible-study", slug: "is-jesus-god" },
  "bible-guides/christmas-bible-verses": { pillar: "devotionals", slug: "advent-bible-reading-plan" },
  "bible-guides/where-is-the-christmas-story-in-the-bible": { pillar: "prayers", slug: "christmas-prayers" },
  "bible-guides/prophecies-of-jesus-birth": { pillar: "bible-study", slug: "is-jesus-god" },
  "bible-guides/unequally-yoked-meaning": { pillar: "christian-living", slug: "christian-marriage-biblical-principles" },
  "bible-guides/turn-the-other-cheek-meaning": { pillar: "christian-living", slug: "bible-verses-about-forgiveness" },
  "bible-guides/1-thessalonians-5-18-meaning": { pillar: "prayers", slug: "prayer-of-gratitude-and-thanksgiving" },
  "devotionals/daniel-fast-21-days": { pillar: "christian-living", slug: "what-does-the-bible-say-about-fasting" },
  "christian-living/what-does-the-bible-say-about-fasting": { pillar: "devotionals", slug: "daniel-fast-21-days" },
  "prayers/new-year-prayer": { pillar: "bible-guides", slug: "bible-verses-for-new-year" },
  "devotionals/advent-bible-reading-plan": { pillar: "bible-guides", slug: "christmas-bible-verses" },
  "devotionals/bible-reading-plan-2027": { pillar: "bible-guides", slug: "bible-verses-for-new-year" },
  "devotionals/chronological-bible-reading-plan-2027": { pillar: "bible-guides", slug: "66-books-of-the-bible" },
  "devotionals/new-testament-reading-plan-2027": { pillar: "bible-guides", slug: "how-to-read-the-bible-for-beginners" },
  "bible-guides/john-3-16-meaning": { pillar: "protestantism", slug: "what-is-the-gospel" },
  "bible-guides/jeremiah-29-11-meaning": { pillar: "christian-living", slug: "growing-faith-in-hard-seasons" },
  "bible-guides/isaiah-41-10-meaning": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible-guides/philippians-4-6-7-meaning": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible-guides/john-10-10-meaning": { pillar: "bible-study", slug: "psalm-23-meaning" },
  // Prayers ↔ Bible & living
  "prayers/prayer-for-anxiety-and-peace": { pillar: "bible-guides", slug: "bible-verses-about-anxiety-and-worry" },
  "prayers/prayer-for-peace-and-sleep": { pillar: "bible-guides", slug: "bible-verses-about-anxiety-and-worry" },
  "prayers/prayer-for-healing-and-strength": { pillar: "bible-guides", slug: "bible-verses-for-healing" },
  "prayers/prayer-for-protection-and-safety": { pillar: "bible-study", slug: "armor-of-god-ephesians-6" },
  "prayers/prayer-for-family-unity": { pillar: "christian-living", slug: "christian-family-life-biblical-guide" },
  "prayers/prayers-to-strengthen-faith": { pillar: "christian-living", slug: "growing-faith-in-hard-seasons" },
  "prayers/prayer-of-gratitude-and-thanksgiving": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "prayers/lords-prayer-meaning": { pillar: "bible-study", slug: "book-of-john-study-guide" },
  "prayers/morning-prayer-to-start-the-day": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "prayers/prayer-for-finances": { pillar: "christian-living", slug: "everyday-discipleship-christian-life" },
  // Devotionals ↔ Bible
  "devotionals/one-year-bible-reading-plan": { pillar: "bible-guides", slug: "how-to-read-the-bible-for-beginners" },
  "devotionals/90-day-new-testament-devotional": { pillar: "bible-study", slug: "book-of-john-study-guide" },
  "devotionals/daily-bible-verse-habit": { pillar: "prayers", slug: "morning-prayer-to-start-the-day" },
  "protestantism/who-founded-protestantism": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "devotionals/random-vs-daily-bible-verse": { pillar: "bible-study", slug: "how-to-study-a-bible-passage" },
  "devotionals/evening-devotional-reflection": { pillar: "prayers", slug: "prayer-for-peace-and-sleep" },
  "devotionals/daily-reflection-messages-scripture": { pillar: "bible-guides", slug: "bible-verses-about-hope" },
  "devotionals/weekly-biblical-messages-for-life": { pillar: "bible-study", slug: "fruit-of-the-spirit-study" },
  // Bible study ↔ Bible & Protestantism
  "bible-study/what-is-sola-scriptura": { pillar: "protestantism", slug: "five-solas-explained" },
  "bible-study/how-to-study-bible-by-book": { pillar: "devotionals", slug: "one-year-bible-reading-plan" },
  "bible-study/book-of-john-study-guide": { pillar: "bible-guides", slug: "how-to-read-the-bible-for-beginners" },
  "bible-study/psalm-23-meaning": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible-study/philippians-4-13-meaning": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible-study/armor-of-god-ephesians-6": { pillar: "prayers", slug: "prayer-for-protection-and-safety" },
  "bible-study/fruit-of-the-spirit-study": { pillar: "christian-living", slug: "everyday-discipleship-christian-life" },
  "bible-study/chapter-by-chapter-bible-study-method": { pillar: "bible-guides", slug: "66-books-of-the-bible" },
  "bible-study/how-to-study-a-bible-passage": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "bible-study/topical-bible-study-themes": { pillar: "bible-guides", slug: "bible-verses-about-hope" },
  "bible-study/major-bible-characters-study-guide": { pillar: "bible-guides", slug: "66-books-of-the-bible" },
  // Protestantism ↔ study & gospel life
  "protestantism/what-is-the-gospel": { pillar: "bible-guides", slug: "how-to-read-the-bible-for-beginners" },
  "protestantism/five-solas-explained": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "protestantism/calvinism-vs-arminianism": { pillar: "bible-study", slug: "how-to-study-a-bible-passage" },
  "protestantism/what-is-protestantism": { pillar: "bible-guides", slug: "66-books-of-the-bible" },
  "protestantism/protestant-vs-catholic-key-differences": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "protestantism/protestant-reformation-history-guide": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "protestantism/counter-reformation-council-of-trent": {
    pillar: "protestantism",
    slug: "protestant-vs-catholic-key-differences",
  },
  "protestantism/martin-luther-reformation-timeline": { pillar: "protestantism", slug: "who-founded-protestantism" },
  "protestantism/key-reformation-leaders-beyond-luther": { pillar: "bible-study", slug: "major-bible-characters-study-guide" },
  "protestantism/core-protestant-doctrines": { pillar: "devotionals", slug: "weekly-biblical-messages-for-life" },
  "protestantism/main-protestant-denominations-explained": { pillar: "christian-living", slug: "everyday-discipleship-christian-life" },
  "protestantism/baptist-methodist-lutheran-differences": { pillar: "christian-living", slug: "christian-marriage-biblical-principles" },
  // Christian living ↔ prayers & Bible
  "christian-living/faith-and-mental-health": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "christian-living/growing-faith-in-hard-seasons": { pillar: "prayers", slug: "prayers-to-strengthen-faith" },
  "christian-living/christian-marriage-biblical-principles": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/christian-family-life-biblical-guide": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/teaching-kids-the-bible-at-home": { pillar: "bible-guides", slug: "how-to-read-the-bible-for-beginners" },
  "christian-living/everyday-discipleship-christian-life": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "christian-living/biblical-wisdom-for-relationships": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/bible-verses-about-marriage-and-love": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/bible-verses-about-forgiveness": { pillar: "bible-guides", slug: "bible-verses-about-gods-promises" },
  "christian-living/bible-verses-for-grief": { pillar: "prayers", slug: "prayer-for-healing-and-strength" },
};

const PILLAR_DEFAULT: Record<PillarId, CrossRef> = {
  bible: { pillar: "bible-study", slug: "how-to-study-bible-by-book" },
  "bible-guides": { pillar: "bible-study", slug: "how-to-study-bible-by-book" },
  prayers: { pillar: "bible-guides", slug: "bible-verses-about-gods-promises" },
  devotionals: { pillar: "bible-guides", slug: "how-to-read-the-bible-for-beginners" },
  "bible-study": { pillar: "bible-guides", slug: "66-books-of-the-bible" },
  protestantism: { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "christian-living": { pillar: "prayers", slug: "lords-prayer-meaning" },
};

export type CrossPillarSuggestion = {
  article: ArticleMeta;
  pillarLabel: string;
  pillarPath: string;
};

export function getCrossPillarSuggestion(article: Pick<ArticleMeta, "pillar" | "slug">): CrossPillarSuggestion | undefined {
  const key = `${article.pillar}/${article.slug}`;
  let ref: CrossRef | undefined = EXPLICIT[key];
  if (!ref || ref.pillar === article.pillar) {
    ref = PILLAR_DEFAULT[article.pillar as PillarId];
  }
  if (!ref || ref.pillar === article.pillar) return undefined;
  if (ref.slug === article.slug) return undefined;

  const cross = getArticleMeta(ref.pillar, ref.slug);
  if (!cross) return undefined;
  const pillarMeta = getPillar(ref.pillar);
  return {
    article: cross,
    pillarLabel: pillarMeta?.navLabel ?? ref.pillar,
    pillarPath: pillarMeta?.path ?? `/${ref.pillar}`,
  };
}
