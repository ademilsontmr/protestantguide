import type { ArticleMeta } from "@/data/articleTypes";
import { NAV_PILLARS, getPillar, type Pillar, type PillarId } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export const BIBLE_GUIDES_PATH = "/bible-guides";

/** Categories inside Bible Guides (`/bible-guides/protestantism/`). The Bible itself has chapters, not guides. */
export const GUIDE_CATEGORIES: Pillar[] = NAV_PILLARS.filter((p) => p.id !== "bible");

export function guideCategoryPath(id: PillarId): string {
  return `${BIBLE_GUIDES_PATH}/${id}`;
}

/** The crumbs above an article's title: Bible Guides, then its category when it has one of its own. */
export function guideTrail(pillar: Pillar): { name: string; path: string }[] {
  const root = { name: "Bible Guides", path: linkTo(BIBLE_GUIDES_PATH) };
  const isCategory = GUIDE_CATEGORIES.some((c) => c.id === pillar.id);
  return isCategory ? [root, { name: pillar.navLabel, path: linkTo(guideCategoryPath(pillar.id)) }] : [root];
}

/** Where an article's category label links to. */
export function guideCategoryLink(article: Pick<ArticleMeta, "pillar">): { label: string; to: string } | undefined {
  const pillar = getPillar(article.pillar);
  const last = pillar && guideTrail(pillar).at(-1);
  return last && { label: last.name, to: last.path };
}
