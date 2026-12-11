import type { ContentBlock, ProtestantArticle } from "@/data/articleTypes";

/** Scripture lists repeat canonical text; uniqueness applies to editorial prose. */
const PILLARS_SKIP_LIST_UNIQUENESS = new Set(["bible-guides"]);

function norm(t: string): string {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}

function textsFromArticle(article: ProtestantArticle): { text: string; minLen: number }[] {
  const skipLists = PILLARS_SKIP_LIST_UNIQUENESS.has(article.pillar);
  const out: { text: string; minLen: number }[] = [];
  for (const b of article.blocks) {
    if (b.type === "p") out.push({ text: b.text, minLen: 40 });
    else if (b.type === "ul" && !skipLists) {
      for (const item of b.items) out.push({ text: item, minLen: 18 });
    }
  }
  return out;
}

export type DuplicateBodyHit = {
  textPreview: string;
  first: string;
  second: string;
};

export function findDuplicateBodyTexts(articles: ProtestantArticle[]): DuplicateBodyHit[] {
  const seen = new Map<string, string>();
  const dupes: DuplicateBodyHit[] = [];

  for (const a of articles) {
    const keyBase = `${a.pillar}/${a.slug}`;
    for (const { text, minLen } of textsFromArticle(a)) {
      const n = norm(text);
      if (n.length < minLen) continue;
      const prior = seen.get(n);
      if (prior && prior !== keyBase) {
        dupes.push({
          textPreview: text.slice(0, 80),
          first: prior,
          second: keyBase,
        });
      } else {
        seen.set(n, keyBase);
      }
    }
  }
  return dupes;
}

/**
 * Throws if editorial articles share identical prose (and non-bible list lines).
 * Bible pillar: paragraph text must still be unique; verse list items may repeat.
 */
export function assertNoDuplicateBodies(articles: ProtestantArticle[]): void {
  const dupes = findDuplicateBodyTexts(articles);
  if (!dupes.length) return;
  const d = dupes[0];
  throw new Error(
    `Duplicate body text: ${d.second} shares content with ${d.first} → "${d.textPreview}…"`
  );
}
