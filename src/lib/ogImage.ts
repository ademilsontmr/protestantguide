/**
 * Per-page Open Graph images, generated at build time by scripts/generate-og-images.mjs into dist/og/.
 * One rule maps a route to its image so React (PageSEO), the static prerender and JSON-LD agree;
 * pages outside the rule (checkout, quiz results, payment success, 404) keep the site-wide /og-image.png.
 * scripts/audit-og-images.mjs fails the build if a page points at an image that was not generated.
 */
import { PILLARS } from "@/lib/pillars";
import { isBibleBookSlug } from "@/lib/bibleBooks";
import { absoluteUrl } from "@/lib/site";

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE_PATH = "/og-image.png";

/** React-rendered pages that get their own card (texts live in scripts/lib/og-specs.mjs). */
export const OG_STATIC_PATHS = [
  "/",
  "/daily-verse",
  "/random-bible-verse",
  "/bible-verses",
  "/which-protestant-denomination-am-i",
  "/quiz",
  "/about",
  "/editorial-team",
  "/contact",
  "/donate",
  "/privacy",
  "/terms",
] as const;

const PILLAR_IDS = new Set<string>(PILLARS.map((p) => p.id));

function routeSegments(path: string): string[] {
  return path.split(/[?#]/)[0].split("/").filter(Boolean);
}

/** True for routes that have a generated card: static tools, pillar hubs, articles, Bible books and chapters. */
export function hasOgImage(path: string): boolean {
  const seg = routeSegments(path);
  const route = `/${seg.join("/")}`;
  if ((OG_STATIC_PATHS as readonly string[]).includes(route)) return true;
  if (seg[0] === "bible") {
    if (seg.length === 1) return true;
    if (!isBibleBookSlug(seg[1])) return false;
    return seg.length === 2 || (seg.length === 3 && /^\d+$/.test(seg[2]));
  }
  if (!PILLAR_IDS.has(seg[0])) return false;
  return seg.length === 1 || seg.length === 2;
}

/** Site-relative file for a route: "/" → /og/home.jpg, "/bible/john/3/" → /og/bible/john/3.jpg. */
export function ogImageFile(path: string): string {
  let seg = routeSegments(path);
  // A Bible Guides category (/bible-guides/prayers/) shares the card of its section page (/prayers/).
  if (seg[0] === "bible-guides" && PILLAR_IDS.has(seg[1])) seg = [seg[1]];
  return `/og/${seg.length ? seg.join("/") : "home"}.jpg`;
}

/** Absolute share image URL for a page (its own card when it has one, else the site default). */
export function ogImageUrl(path: string): string {
  return absoluteUrl(hasOgImage(path) ? ogImageFile(path) : DEFAULT_OG_IMAGE_PATH);
}
