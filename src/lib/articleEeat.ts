import type { ProtestantArticle } from "@/data/articleTypes";
import { guideTrail } from "@/lib/guideCategories";
import type { Pillar } from "@/lib/pillars";

export type ArticleSource = { label: string; url: string };
export type ArticleFaqItem = { question: string; answer: string };

export const EDITORIAL_TEAM_NAME = "Protestant Guide Editorial Team";

export const EDITORIAL_MISSION =
  "The Protestant Guide editorial team researches Protestant Bible teaching, prayer, devotion, and church life. Guides are reviewed for Scripture alignment, plain-language clarity, and usefulness for everyday discipleship before publication.";

/** Default content review stamp when an article has no custom `updated` field. */
export const DEFAULT_CONTENT_REVIEWED = "2026-11-09";

export const DEFAULT_UPDATE_NOTE =
  "Reviewed for clarity, Scripture references, and alignment with historic Protestant doctrine.";

export const DEFAULT_SOURCES: ArticleSource[] = [
  {
    label: "ESV Bible (Crossway)",
    url: "https://www.esv.org/",
  },
  {
    label: "Bible Gateway — multiple translations",
    url: "https://www.biblegateway.com/",
  },
  {
    label: "Christian Classics Ethereal Library",
    url: "https://ccel.org/",
  },
];

const PILLAR_FAQ: Record<string, ArticleFaqItem[]> = {
  "bible-guides": [
    {
      question: "Which Bible translation does Protestant Guide recommend?",
      answer:
        "We quote Scripture in widely used Protestant translations (ESV, CSB, NIV). For deep study, compare a formal translation with a clear modern one.",
    },
    {
      question: "Does this guide replace a pastor or study group?",
      answer:
        "No. Articles support personal reading; local church teaching and accountability remain essential.",
    },
  ],
  prayers: [
    {
      question: "Are these prayers tied to a single denomination?",
      answer:
        "Prayers focus on biblical patterns (praise, confession, thanks, petition) shared across Protestant traditions.",
    },
    {
      question: "Can I pray these words verbatim?",
      answer:
        "Yes—use them as written or adapt them in your own words. God hears honest prayer in Christ's name.",
    },
  ],
  devotionals: [
    {
      question: "How long should a daily devotional take?",
      answer:
        "Many readers spend 10–15 minutes with Scripture and a short reflection. Consistency matters more than length.",
    },
    {
      question: "What if I miss a day?",
      answer:
        "Resume the next day without guilt. Devotion is relationship, not a performance streak.",
    },
  ],
  "bible-study": [
    {
      question: "Do I need seminary training to study the Bible?",
      answer:
        "No. Context, prayer, and a good translation go far. Study guides and church teachers help as you grow.",
    },
    {
      question: "How do Protestants interpret difficult passages?",
      answer:
        "Scripture interprets Scripture: clearer passages shed light on harder ones, within the gospel story of Christ.",
    },
  ],
  protestantism: [
    {
      question: "Is Protestant Guide neutral on Catholic teaching?",
      answer:
        "We explain Protestant convictions clearly—including differences on authority and salvation—without hostility toward individuals.",
    },
    {
      question: "Where can I read primary Reformation sources?",
      answer:
        "Many Reformers are in public domain via CCEL and similar archives; we link trusted reference sites in Sources.",
    },
  ],
  "christian-living": [
    {
      question: "Are practical guides legalistic?",
      answer:
        "Habit articles aim at gratitude and love, not earning God's favor. Sanctification flows from grace already received in Christ.",
    },
    {
      question: "When should I seek pastoral counsel?",
      answer:
        "For sin patterns, marriage crisis, abuse, or mental health concerns, speak with a qualified pastor or licensed counselor.",
    },
  ],
};

const GLOBAL_FAQ: ArticleFaqItem[] = [
  {
    question: "Who writes Protestant Guide articles?",
    answer:
      "Guides are researched and edited by the Protestant Guide editorial team, with review for theological accuracy and readability.",
  },
  {
    question: "How often are articles updated?",
    answer:
      "We revise guides when doctrine wording, citations, or usability need improvement. The Updated date at the top reflects the latest review.",
  },
];

export function getArticleUpdated(article: Pick<ProtestantArticle, "updated" | "published">): string {
  if (article.updated) return article.updated;
  // Never report a review date older than the publish date.
  return article.published > DEFAULT_CONTENT_REVIEWED ? article.published : DEFAULT_CONTENT_REVIEWED;
}

export function getArticleUpdateNote(article: Pick<ProtestantArticle, "updateNote">): string {
  return article.updateNote ?? DEFAULT_UPDATE_NOTE;
}

export function getArticleSources(article: ProtestantArticle): ArticleSource[] {
  return article.sources?.length ? article.sources : DEFAULT_SOURCES;
}

export const CATHOLIC_CONTEXT_PARAGRAPH =
  "Protestant Guide explains this from a Protestant point of view. Catholic Christians answer the same questions in their own teaching: [Guide Catholic](https://guidecatholic.com/) walks through Catholic faith and practice, and [Catholic Bible Online](https://catholicbibleonline.com/) lets you read the Catholic Bible, including the books Protestant churches do not treat as doctrine.";

/** Roman Catholic topics. The creed phrase "holy catholic" means universal, not Rome. */
export function articleMentionsCatholicism(article: ProtestantArticle): boolean {
  const chunks: string[] = [article.title, article.description, article.keywords];
  for (const block of article.blocks) {
    if (block.type === "ul") chunks.push(...block.items);
    else chunks.push(block.text);
  }
  for (const item of article.faq ?? []) {
    chunks.push(item.q, item.a);
  }
  const text = chunks.join(" ").toLowerCase().replace(/holy catholic/g, "");
  return /\b(catholicism|catholics|catholic|counter-reformation|council of trent)\b/.test(text);
}

export function withCatholicContext(blocks: ProtestantArticle["blocks"], article: ProtestantArticle) {
  if (!articleMentionsCatholicism(article)) return blocks;
  if (blocks.some((block) => block.type !== "ul" && block.text.includes("guidecatholic.com"))) return blocks;
  return [...blocks, { type: "p" as const, text: CATHOLIC_CONTEXT_PARAGRAPH }];
}

export function getArticleFaq(article: ProtestantArticle): ArticleFaqItem[] {
  const pillarFaqs = PILLAR_FAQ[article.pillar] ?? [];
  const custom = article.faq?.map((f) => ({ question: f.q, answer: f.a })) ?? [];
  if (custom.length) return custom;
  return [...pillarFaqs, ...GLOBAL_FAQ];
}

export function getTocFromArticle(article: ProtestantArticle): { id: string; label: string }[] {
  return article.blocks
    .filter((b): b is { type: "h2"; text: string } => b.type === "h2")
    .map((b) => ({ id: slugifyHeading(b.text), label: b.text }));
}

export function formatArticleDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  const date = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(iso);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function articleBreadcrumbs(pillar: Pillar, articleTitle: string) {
  return [
    { label: "Home", to: "/" },
    ...guideTrail(pillar).map((c) => ({ label: c.name, to: c.path })),
    { label: articleTitle, to: null as string | null },
  ];
}
