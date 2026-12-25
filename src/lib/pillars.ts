export type PillarId =
  | "bible"
  | "bible-guides"
  | "prayers"
  | "devotionals"
  | "bible-study"
  | "protestantism"
  | "christian-living";

export type Pillar = {
  id: PillarId;
  path: `/${string}`;
  navLabel: string;
  badge?: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  keywords: string;
  /** Has a hub and articles but no slot in the main menu or the homepage pillar grid. */
  hideFromNav?: boolean;
};

export const PILLARS: Pillar[] = [
  {
    id: "bible",
    path: "/bible",
    navLabel: "Holy Bible",
    badge: "Core pillar",
    seoTitle: "Holy Bible Online: 66 Books & Study Tools | Protestant Guide",
    seoDescription:
      "Read and search the Protestant Bible (66 books). Verse explanations, chapter guides, and tools to help you know Scripture—from Genesis to Revelation.",
    h1: "The Holy Bible",
    intro:
      "Protestant Guide centers on Sola Scriptura: the 66 books of the Protestant canon, organized for reading, search, and daily discovery. Read chapter-by-chapter online, explore study guides, and build habits that keep you in God's Word.",
    keywords:
      "Holy Bible online, 66 books of the Bible, Bible verses, Scripture reading, Protestant Bible",
  },
  {
    id: "bible-guides",
    path: "/bible-guides",
    navLabel: "Bible Guides",
    hideFromNav: true,
    seoTitle: "Bible Guides: Verse Meanings & Verses by Topic | Protestant Guide",
    seoDescription:
      "Verse-by-verse meanings of famous Bible passages, Bible verses by topic and occasion, and beginner guides to reading the 66 books of Scripture.",
    h1: "Bible Guides",
    intro:
      "Explanations of the Bible's best-known verses, curated Scripture lists for every season of life, and practical guides for reading the 66 books of the Protestant canon with confidence.",
    keywords: "Bible verse meaning, Bible verses by topic, famous Bible verses explained, how to read the Bible",
  },
  {
    id: "prayers",
    path: "/prayers",
    navLabel: "Christian Prayers",
    seoTitle: "Protestant Prayers for Healing, Peace & Faith | Protestant Guide",
    seoDescription:
      "Biblical prayers for anxiety, family, healing, gratitude, and spiritual strength. Learn the Lord's Prayer and prayer models rooted in Scripture.",
    h1: "Christian Prayers",
    intro:
      "Prayers grounded in the Bible—for healing, protection, family, anxiety, gratitude, and faith that needs strengthening. Use our Scripture-shaped guides for morning, night, and crisis.",
    keywords: "Protestant prayers, Christian prayers, prayer for anxiety, Lord's prayer, morning prayer Bible",
  },
  {
    id: "devotionals",
    path: "/devotionals",
    navLabel: "Daily Devotionals",
    seoTitle: "Daily Devotionals & Bible Reading Plans | Protestant Guide",
    seoDescription:
      "Daily Bible devotionals, verse-of-the-day reflections, and yearly reading plans to build consistent time in God's Word.",
    h1: "Daily Devotionals",
    intro:
      "Daily reflections, one-year and 90-day reading plans, and biblical messages for weekdays—short, Scripture-first devotionals for a sustainable rhythm with God.",
    keywords: "daily devotional, Bible verse of the day, one year Bible reading plan",
  },
  {
    id: "bible-study",
    path: "/bible-study",
    navLabel: "Bible Study",
    seoTitle: "Bible Study Guides by Book, Theme & Character | Protestant Guide",
    seoDescription:
      "Protestant Bible study resources: book summaries, chapter context, key characters, topical studies, and application questions.",
    h1: "Bible Study",
    intro:
      "Study the Bible by book, chapter, character, passage, and theme—context, outlines, cross-references, and gospel-centered application for groups and solo readers.",
    keywords: "Bible study guide, how to study the Bible, book of John study, topical Bible study",
  },
  {
    id: "protestantism",
    path: "/protestantism",
    navLabel: "Protestantism",
    seoTitle: "Protestant Faith, Reformation & Denominations | Protestant Guide",
    seoDescription:
      "Protestant Christianity explained: the Reformation, the Five Solas, the gospel, major denominations, and how Protestants differ from Catholics.",
    h1: "Protestantism",
    intro:
      "In-depth guides to the Reformation, the Five Solas, Protestant confessions and creeds, every major denomination, side-by-side comparisons, common questions, and biographies of reformers, preachers, and missionaries.",
    keywords:
      "Protestantism hub Reformation guides, Five Solas Martin Luther, evangelical denominations USA",
  },
  {
    id: "christian-living",
    path: "/christian-living",
    navLabel: "Christian Living",
    seoTitle: "Christian Living: Faith, Family & Life | Protestant Guide",
    seoDescription:
      "Practical biblical teaching on marriage, parenting, work, mental health, and discipleship in everyday Protestant Christian life.",
    h1: "Christian Living",
    intro:
      "In-depth guides: family worship, the marriage covenant, grief and forgiveness Scriptures, mental health, kids' discipleship, and everyday work as worship—for U.S. believers between Sundays.",
    keywords: "Christian living, biblical marriage, faith and anxiety, Christian parenting",
  },
];

/** Pillars shown in the main menu, footer and homepage grid. */
export const NAV_PILLARS: Pillar[] = PILLARS.filter((p) => !p.hideFromNav);

export function getPillar(id: PillarId): Pillar | undefined {
  return PILLARS.find((p) => p.id === id);
}

/** React Router paths from Cloudflare often end with `/`; pillar.path does not. */
export function getPillarByPath(pathname: string): Pillar | undefined {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PILLARS.find((p) => p.path === normalized);
}
