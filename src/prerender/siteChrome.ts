/**
 * Crawlable site chrome for string-prerendered pages (articles, hubs, chapters, verse tools).
 * The React app replaces #root on load; this markup exists so crawlers that do not run JavaScript
 * (and the first paint) see the same navigation paths a reader has.
 */
import { NAV_PILLARS } from "@/lib/pillars";
import { linkTo } from "@/lib/site";
import { escapeHtml } from "./escape";

type Crumb = { name: string; path: string };

const NAV_LINKS: Crumb[] = [
  { name: "Home", path: "/" },
  ...NAV_PILLARS.map((p) => ({ name: p.navLabel, path: p.path })),
  { name: "Verse of the Day", path: "/daily-verse" },
  { name: "Bible Guides", path: "/bible-guides" },
  { name: "Faith Quiz", path: "/quiz" },
];

const FOOTER_LINKS: Crumb[] = [
  { name: "Bible Verse of the Day", path: "/daily-verse" },
  { name: "Random Bible Verse", path: "/random-bible-verse" },
  { name: "Bible Verses", path: "/bible-verses" },
  { name: "Which Denomination Am I?", path: "/which-protestant-denomination-am-i" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Donate", path: "/donate" },
  { name: "Privacy", path: "/privacy" },
  { name: "Terms", path: "/terms" },
];

function linkList(items: Crumb[]): string {
  return items.map((l) => `<li><a href="${escapeHtml(linkTo(l.path))}">${escapeHtml(l.name)}</a></li>`).join("");
}

export function siteHeaderHtml(): string {
  return `<header class="prerender-site-header"><nav aria-label="Main"><ul>${linkList(NAV_LINKS)}</ul></nav></header>`;
}

export function siteFooterHtml(): string {
  return `<footer class="prerender-site-footer"><nav aria-label="Site"><ul>${linkList(FOOTER_LINKS)}</ul></nav><p>Protestant Guide — Protestant Bible guides, verses, and prayers. Scripture quotations: World English Bible (public domain).</p></footer>`;
}

export function breadcrumbsHtml(crumbs: Crumb[]): string {
  const items = crumbs
    .map((c, i) =>
      i === crumbs.length - 1
        ? `<li aria-current="page">${escapeHtml(c.name)}</li>`
        : `<li><a href="${escapeHtml(linkTo(c.path))}">${escapeHtml(c.name)}</a></li>`
    )
    .join("");
  return `<nav aria-label="Breadcrumb"><ol>${items}</ol></nav>`;
}

export { breadcrumbJsonLd } from "@/lib/structuredData";
