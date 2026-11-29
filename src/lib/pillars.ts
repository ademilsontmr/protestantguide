export type PillarId =
  | "bible"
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
};

export const PILLARS: Pillar[] = [
  {
    id: "bible",
    path: "/bible",
    navLabel: "Holy Bible",
    badge: "Core pillar",
    seoTitle: "Holy Bible Online: 66 Books, Verses & Study Tools | Protestant Guide",
    seoDescription:
      "Read and search the Protestant Bible (66 books). Verse explanations, chapter guides, and tools to help you know Scripture—from Genesis to Revelation.",
    h1: "The Holy Bible",
    intro:
      "Protestant Guide centers on Sola Scriptura: the 66 books of the Protestant canon, organized for reading, search, and daily discovery. Read chapter-by-chapter online, explore study guides, and build habits that keep you in God's Word.",
    keywords:
      "Holy Bible online, 66 books of the Bible, Bible verses, Scripture reading, Protestant Bible",
  },
  {
    id: "prayers",
    path: "/prayers",
    navLabel: "Christian Prayers",
    seoTitle: "Christian Prayers for Healing, Peace & Strength | Protestant Guide",
    seoDescription:
      "Biblical prayers for anxiety, family, healing, gratitude, and spiritual strength. Learn the Lord's Prayer and prayer models rooted in Scripture.",
    h1: "Christian Prayers",
    intro:
      "Prayers grounded in the Bible—for healing, protection, family, anxiety, gratitude, and faith that needs strengthening. Use our Scripture-shaped guides for morning, night, and crisis.",
    keywords: "Christian prayers, prayer for anxiety, Lord's prayer, morning prayer Bible",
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
      "Protestant Christianity explained: Reformation timeline, Five Solas, gospel clarity, denominations (Baptist, Lutheran, Methodist), and Protestant vs Catholic differences.",
    h1: "Protestantism",
    intro:
      "Eleven in-depth guides on the Reformation, Counter-Reformation, Luther's timeline, denominations, Five Solas, gospel clarity, and Protestant vs Catholic questions tuned to U.S. search trends.",
    keywords:
      "Protestantism hub Reformation guides, Five Solas Martin Luther, evangelical denominations USA",
  },
  {
    id: "christian-living",
    path: "/christian-living",
    navLabel: "Christian Living",
    seoTitle: "Christian Living: Faith, Family & Everyday Life | Protestant Guide",
    seoDescription:
      "Practical biblical teaching on marriage, parenting, work, mental health, and discipleship in everyday Protestant Christian life.",
    h1: "Christian Living",
    intro:
      "Ten in-depth guides: family worship, marriage covenant, grief and forgiveness Scriptures, mental health, kids' discipleship, and everyday work as worship—for U.S. believers between Sundays.",
    keywords: "Christian living, biblical marriage, faith and anxiety, Christian parenting",
  },
];

export function getPillar(id: PillarId): Pillar | undefined {
  return PILLARS.find((p) => p.id === id);
}

/** React Router paths from Cloudflare often end with `/`; pillar.path does not. */
export function getPillarByPath(pathname: string): Pillar | undefined {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PILLARS.find((p) => p.path === normalized);
}
