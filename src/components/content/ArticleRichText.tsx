import { Fragment, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  SCRIPTURE_REFERENCE_REGEX,
  isBiblePath,
  scriptureReferenceToPath,
} from "@/lib/bibleReferenceLink";
import { getArticlePhraseLinks } from "@/lib/articleInternalLinks";
import { linkTo } from "@/lib/site";

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const MARKDOWN_BOLD = /\*\*([^*]+)\*\*/g;

const PHRASE_LINKS = getArticlePhraseLinks();

function isSafePath(href: string): boolean {
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  return href.startsWith("https://protestantguide.com/");
}

function isCatholicContextLink(href: string): boolean {
  return href.startsWith("https://guidecatholic.com") || href.startsWith("https://catholicbibleonline.com");
}

function normalizePath(href: string): string {
  if (href.startsWith("https://protestantguide.com")) {
    href = href.replace("https://protestantguide.com", "");
  }
  if (href.startsWith("/") && !href.startsWith("//")) {
    return linkTo(href);
  }
  return href;
}

function BibleTextLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="font-medium text-accent-ink underline decoration-accent/50 underline-offset-2 hover:text-accent-ink/90"
    >
      {children}
    </Link>
  );
}

function InternalTextLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className={cn(
        "font-medium text-primary underline-offset-2",
        "rounded px-1 py-0.5",
        "bg-primary/10 hover:bg-primary/15 hover:underline"
      )}
    >
      {children}
    </Link>
  );
}

function ExternalTextLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary/80"
    >
      {children}
    </a>
  );
}

function linkForPath(path: string, label: string): ReactNode {
  if (isBiblePath(path)) {
    return <BibleTextLink to={path}>{label}</BibleTextLink>;
  }
  return <InternalTextLink to={path}>{label}</InternalTextLink>;
}

/** Compare paths ignoring a trailing slash, so a page never auto-links a phrase to itself. */
function samePath(a: string, b: string): boolean {
  const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  return strip(a) === strip(b);
}

const LETTER = /\p{L}/u;

/**
 * Finds a phrase as whole words and returns where it starts and ends. A plural ending joins the link
 * ("Baptist churches"), except "the Gospels", which are the four books and not the gospel message.
 */
function findPhrase(lower: string, phrase: string, from: number): { index: number; end: number } | null {
  for (let index = lower.indexOf(phrase, from); index !== -1; index = lower.indexOf(phrase, index + 1)) {
    if (index > 0 && LETTER.test(lower[index - 1])) continue;
    const end = index + phrase.length;
    const plural = phrase.endsWith("gospel") ? "" : (/^(?:es|s)(?!\p{L})/u.exec(lower.slice(end, end + 3))?.[0] ?? "");
    if (!plural && end < lower.length && LETTER.test(lower[end])) continue;
    return { index, end: end + plural.length };
  }
  return null;
}

function applyPhraseLinks(text: string, selfPath: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  const lower = text.toLowerCase();

  while (cursor < text.length) {
    let best: { index: number; end: number; phrase: string; path: string } | null = null;

    for (const { phrase, path } of PHRASE_LINKS) {
      if (samePath(path, selfPath)) continue;
      const found = findPhrase(lower, phrase.toLowerCase(), cursor);
      if (!found) continue;
      if (best === null || found.index < best.index || (found.index === best.index && phrase.length > best.phrase.length)) {
        best = { ...found, phrase, path };
      }
    }

    if (!best) {
      nodes.push(text.slice(cursor));
      break;
    }

    if (best.index > cursor) {
      nodes.push(text.slice(cursor, best.index));
    }

    const original = text.slice(best.index, best.end);
    nodes.push(linkForPath(best.path, original));
    cursor = best.end;
  }

  return nodes;
}

function applyBold(text: string, selfPath: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  MARKDOWN_BOLD.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MARKDOWN_BOLD.exec(text)) !== null) {
    const start = match.index;
    if (start > last) {
      nodes.push(...applyScriptureLinks(text.slice(last, start), selfPath));
    }
    nodes.push(
      <strong key={`b-${start}`} className="font-semibold text-foreground">
        {match[1]}
      </strong>
    );
    last = start + match[0].length;
  }

  if (last < text.length) {
    nodes.push(...applyScriptureLinks(text.slice(last), selfPath));
  }

  return nodes.length ? nodes : applyScriptureLinks(text, selfPath);
}

function applyScriptureLinks(text: string, selfPath: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  SCRIPTURE_REFERENCE_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = SCRIPTURE_REFERENCE_REGEX.exec(text)) !== null) {
    const [full, bookPart, chapter] = match;
    const start = match.index;
    if (start > last) {
      nodes.push(...applyPhraseLinks(text.slice(last, start), selfPath));
    }
    const path = scriptureReferenceToPath(bookPart, chapter);
    if (path) {
      nodes.push(<BibleTextLink to={path}>{full}</BibleTextLink>);
    } else {
      nodes.push(full);
    }
    last = start + full.length;
  }

  if (last < text.length) {
    nodes.push(...applyPhraseLinks(text.slice(last), selfPath));
  }

  return nodes.length ? nodes : applyPhraseLinks(text, selfPath);
}

function parseRichText(text: string, selfPath: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  MARKDOWN_LINK.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MARKDOWN_LINK.exec(text)) !== null) {
    const [full, label, href] = match;
    const start = match.index;
    if (start > last) {
      out.push(...applyBold(text.slice(last, start), selfPath));
    }
    if (isSafePath(href)) {
      const path = normalizePath(href);
      out.push(linkForPath(path, label));
    } else if (isCatholicContextLink(href)) {
      out.push(<ExternalTextLink href={href}>{label}</ExternalTextLink>);
    } else {
      out.push(full);
    }
    last = start + full.length;
  }

  if (last < text.length) {
    out.push(...applyBold(text.slice(last), selfPath));
  }

  return out;
}

export function ArticleRichText({ text }: { text: string }) {
  const { pathname } = useLocation();
  const parts = parseRichText(text, pathname);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{part}</Fragment>
      ))}
    </>
  );
}
