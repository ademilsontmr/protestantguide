export type AreaKey = "worship" | "prayer" | "doctrine" | "habits" | "witness";
export type AreaScores = Record<AreaKey, number>;

/** A World English Bible quotation. `at` ("romans/5:8" or "romans/8:38-39") is checked by scripts/audit-guide-scripture.ts. */
export type Verse = { ref: string; at: string; text: string };

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "pairs"; items: { term: string; text: string }[] }
  | { type: "verse"; verse: Verse }
  /** Historic confession or catechism, quoted word for word. */
  | { type: "confession"; text: string; source: string }
  | { type: "today"; text: string }
  | { type: "prayer"; text: string };

export type GuideChapter = { title: string; lead: string; blocks: GuideBlock[] };
export type GuidePart = { label: string; title: string; intro: string; verse: Verse; chapters: GuideChapter[] };
