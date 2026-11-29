export const SITE_NAME = "Protestant Guide";
export const SITE_DOMAIN = "protestantguide.com";
export const SITE_URL = "https://protestantguide.com";
export const SITE_EMAIL = "smartxdigitalx@gmail.com";

/** Last change to the vendored WEB chapter text (sitemap lastmod and chapter schema dates). */
export const BIBLE_TEXT_DATE = "2026-11-16";

/** Longest `<title>` that still shows in full in most search results. */
export const MAX_TITLE_LENGTH = 65;

/** Append the brand only when the full title stays within MAX_TITLE_LENGTH. */
export function pageTitle(title: string): string {
  const branded = `${title} | ${SITE_NAME}`;
  return branded.length <= MAX_TITLE_LENGTH ? branded : title;
}

/** True for asset paths like `/favicon.svg` (no trailing slash in canonical URLs). */
function pathLooksLikeFile(pathname: string): boolean {
  return /\.[a-zA-Z0-9]+$/.test(pathname);
}

/**
 * Absolute URL for canonical, Open Graph, and JSON-LD.
 * HTML routes use a trailing slash to match hosting (308 → `/path/`).
 */
export function absoluteUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  const full = path.startsWith("/") ? path : `/${path}`;
  const q = full.indexOf("?");
  const pathname = q >= 0 ? full.slice(0, q) : full;
  const search = q >= 0 ? full.slice(q) : "";
  const pathnameOut =
    pathLooksLikeFile(pathname) || pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${SITE_URL}${pathnameOut}${search}`;
}

/** Router pathname and sitemap loc path — trailing slash on HTML routes. */
export function canonicalPathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  if (pathLooksLikeFile(pathname) || pathname.endsWith("/")) return pathname;
  return `${pathname}/`;
}

/** Sitemap & audits: compare router paths to `<loc>` path segments. */
export function sitemapPath(path = "/") {
  if (!path || path === "/") return "/";
  const full = path.startsWith("/") ? path : `/${path}`;
  const pathname = full.split("?")[0]!;
  return canonicalPathname(pathname);
}

/** React Router `to` — same shape as canonical path (slash before query in URLs). */
export function linkTo(path: string): string {
  if (!path || path === "/") return "/";
  const full = path.startsWith("/") ? path : `/${path}`;
  const q = full.indexOf("?");
  const pathname = q >= 0 ? full.slice(0, q) : full;
  const search = q >= 0 ? full.slice(q) : "";
  return `${canonicalPathname(pathname)}${search}`;
}
