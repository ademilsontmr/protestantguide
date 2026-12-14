import { absoluteUrl } from "@/lib/site";
import { ogImageUrl } from "@/lib/ogImage";
import { escapeAttr, escapeHtml } from "./escape";

export type PrerenderHead = {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  ogType?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function buildHeadInjection(head: PrerenderHead): string {
  const url = absoluteUrl(head.path);
  const robots =
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  /** `data-rh` lets react-helmet-async replace these on hydration instead of duplicating them. */
  const rh = 'data-rh="true"';
  const lines: string[] = [
    "<!-- static prerender -->",
    `<link rel="canonical" href="${escapeAttr(url)}" ${rh} />`,
    `<meta name="robots" content="${robots}" ${rh} />`,
  ];
  if (head.keywords) {
    lines.push(`<meta name="keywords" content="${escapeAttr(head.keywords)}" ${rh} />`);
  }
  lines.push(`<meta property="og:title" content="${escapeAttr(head.title)}" ${rh} />`);
  lines.push(`<meta property="og:description" content="${escapeAttr(head.description)}" ${rh} />`);
  lines.push(`<meta property="og:url" content="${escapeAttr(url)}" ${rh} />`);
  lines.push(`<meta property="og:type" content="${escapeAttr(head.ogType ?? "website")}" ${rh} />`);
  const image = ogImageUrl(head.path);
  lines.push(`<meta property="og:image" content="${escapeAttr(image)}" ${rh} />`);
  lines.push(`<meta property="og:image:alt" content="${escapeAttr(head.title)}" ${rh} />`);
  lines.push(`<meta name="twitter:image" content="${escapeAttr(image)}" ${rh} />`);
  lines.push(`<meta name="twitter:title" content="${escapeAttr(head.title)}" ${rh} />`);
  lines.push(`<meta name="twitter:description" content="${escapeAttr(head.description)}" ${rh} />`);

  const ld = head.jsonLd
    ? Array.isArray(head.jsonLd)
      ? head.jsonLd
      : [head.jsonLd]
    : [];
  for (const item of ld) {
    lines.push(
      `<script type="application/ld+json" ${rh}>${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`
    );
  }
  return lines.join("\n");
}

/** Template meta that buildHeadInjection re-emits per page; leaving them causes duplicates (first one wins for social crawlers). */
const TEMPLATE_META_REPLACED = [
  /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>\s*/g,
  /<meta\s+property="og:(?:title|description|url|type|image|image:alt)"\s+content="[^"]*"\s*\/?>\s*/g,
  /<meta\s+name="twitter:(?:title|description|image)"\s+content="[^"]*"\s*\/?>\s*/g,
];

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Inject react-helmet-async server output; template tags with the same name/property are dropped. */
export function applyHelmetHeadToTemplate(html: string, headHtml: string): string {
  let out = html.replace(/<title>[\s\S]*?<\/title>\s*/, "");
  const keys = new Set(
    [...headHtml.matchAll(/<meta[^>]*\s(?:name|property)="([^"]+)"/g)].map((m) => m[1])
  );
  for (const key of keys) {
    const re = new RegExp(
      `<meta\\s+(?:name|property)="${escapeRegExp(key)}"\\s+content="[^"]*"\\s*\\/?>\\s*`,
      "g"
    );
    out = out.replace(re, "");
  }
  return out.replace("</head>", `<!-- static prerender (ssr) -->\n${headHtml}\n</head>`);
}

export function applyHeadToTemplate(html: string, head: PrerenderHead): string {
  let out = html;
  for (const re of TEMPLATE_META_REPLACED) {
    out = out.replace(re, "");
  }
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(head.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(head.description)}" data-rh="true" />`
  );
  out = out.replace("</head>", `${buildHeadInjection(head)}\n</head>`);
  return out;
}
