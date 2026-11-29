import { escapeHtml } from "./escape";
import { linkTo } from "@/lib/site";
import type { PhraseLink } from "@/lib/articleInternalLinks";

/**
 * Static counterpart of the in-app phrase auto-linker (ArticleRichText). Links each target once per page
 * and never to the page itself, so crawlers that skip JavaScript still see the internal link graph.
 */
export type PhraseLinkContext = {
  phrases: PhraseLink[];
  selfPath: string;
  /** Paths already linked on this page (shared across blocks). */
  linked: Set<string>;
};

function phraseLinkPlain(text: string, ctx?: PhraseLinkContext): string {
  if (!ctx) return escapeHtml(text);
  const lower = text.toLowerCase();
  const out: string[] = [];
  let cursor = 0;
  while (cursor < text.length) {
    let best: { index: number; phrase: string; path: string } | null = null;
    for (const { phrase, path } of ctx.phrases) {
      if (path === ctx.selfPath || ctx.linked.has(path)) continue;
      const idx = lower.indexOf(phrase.toLowerCase(), cursor);
      if (idx === -1) continue;
      if (!best || idx < best.index || (idx === best.index && phrase.length > best.phrase.length)) {
        best = { index: idx, phrase, path };
      }
    }
    if (!best) break;
    out.push(escapeHtml(text.slice(cursor, best.index)));
    const label = text.slice(best.index, best.index + best.phrase.length);
    out.push(`<a href="${escapeHtml(best.path)}">${escapeHtml(label)}</a>`);
    ctx.linked.add(best.path);
    cursor = best.index + best.phrase.length;
  }
  out.push(escapeHtml(text.slice(cursor)));
  return out.join("");
}

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const MARKDOWN_BOLD = /\*\*([^*]+)\*\*/g;

function plainWithBoldToHtml(text: string, ctx?: PhraseLinkContext): string {
  let last = 0;
  const parts: string[] = [];
  const re = new RegExp(MARKDOWN_BOLD.source, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    parts.push(phraseLinkPlain(text.slice(last, m.index), ctx));
    parts.push(`<strong>${escapeHtml(m[1])}</strong>`);
    last = m.index + m[0].length;
  }
  parts.push(phraseLinkPlain(text.slice(last), ctx));
  return parts.join("");
}

function isSafePath(href: string): boolean {
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  return href.startsWith("https://protestantguide.com/");
}

function normalizeHref(href: string): string {
  if (href.startsWith("https://protestantguide.com")) {
    href = href.replace("https://protestantguide.com", "");
  }
  if (href.startsWith("/") && !href.startsWith("//")) {
    return linkTo(href);
  }
  return href;
}

/** Markdown links → HTML anchors for static prerender (matches in-app internal URLs). */
export function richTextToHtml(text: string, ctx?: PhraseLinkContext): string {
  let last = 0;
  const parts: string[] = [];
  const re = new RegExp(MARKDOWN_LINK.source, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    parts.push(plainWithBoldToHtml(text.slice(last, m.index), ctx));
    const label = m[1];
    const href = m[2];
    if (isSafePath(href)) {
      const path = normalizeHref(href);
      ctx?.linked.add(path);
      parts.push(`<a href="${escapeHtml(path)}">${escapeHtml(label)}</a>`);
    } else {
      parts.push(`<a href="${escapeHtml(href)}" rel="noopener noreferrer">${escapeHtml(label)}</a>`);
    }
    last = m.index + m[0].length;
  }
  parts.push(plainWithBoldToHtml(text.slice(last), ctx));
  return parts.join("");
}
