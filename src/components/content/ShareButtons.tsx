import { useEffect, useState } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

/** Brand marks from Simple Icons (CC0). */
const BRAND_PATHS = {
  whatsapp:
    "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.41 9.41 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2 .52 3.96 1.52 5.69L.55 23.63l6.05-1.59a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.07z",
  telegram:
    "M11.94 0C5.35 0 0 5.35 0 11.94s5.35 11.94 11.94 11.94 11.94-5.35 11.94-11.94S18.53 0 11.94 0zm5.54 8.12-1.82 8.6c-.14.61-.5.76-1.01.47l-2.79-2.06-1.35 1.3c-.15.15-.27.27-.56.27l.2-2.83 5.16-4.66c.22-.2-.05-.31-.35-.11L8.6 13.12l-2.75-.86c-.6-.19-.61-.6.13-.89l10.73-4.14c.5-.18.93.12.77.89z",
  facebook:
    "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z",
  x: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z",
} as const;

function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/** Keeps the message short enough for X once the link is added. */
function clip(text: string, max = 200): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

/** `title` is the email subject; `text` (default: title) is the message sent with the link. */
function shareTargets(url: string, title: string, text: string) {
  const u = encodeURIComponent(url);
  const s = encodeURIComponent(title);
  const t = encodeURIComponent(clip(text));
  const body = encodeURIComponent(text === title ? url : `${text}\n\n${url}`);
  return [
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <BrandIcon path={BRAND_PATHS.whatsapp} /> },
    { label: "Share on Telegram", href: `https://t.me/share/url?url=${u}&text=${t}`, icon: <BrandIcon path={BRAND_PATHS.telegram} /> },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <BrandIcon path={BRAND_PATHS.facebook} /> },
    { label: "Share on X", href: `https://x.com/intent/post?url=${u}&text=${t}`, icon: <BrandIcon path={BRAND_PATHS.x} /> },
    { label: "Share by email", href: `mailto:?subject=${s}&body=${body}`, icon: <Mail className="h-4 w-4" aria-hidden /> },
  ];
}

const VARIANT = {
  /** Small muted icons that sit in the article's meta row. */
  inline: "h-8 w-8 text-text-muted hover:bg-primary/10 hover:text-primary",
  /** Outlined circles for the end-of-article box. */
  boxed: "h-10 w-10 border border-border bg-background text-text-muted hover:border-primary hover:text-primary",
} as const;

export function ShareButtons({
  url,
  title,
  text = title,
  variant = "inline",
  label = "Share this article",
  className,
}: {
  url: string;
  title: string;
  text?: string;
  variant?: keyof typeof VARIANT;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const itemClass = cn(
    "inline-flex items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    VARIANT[variant]
  );

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex items-center", variant === "boxed" ? "justify-center gap-3" : "gap-1", className)}
    >
      {shareTargets(url, title, text).map((t) => (
        <a
          key={t.label}
          href={t.href}
          target="_blank"
          rel="noopener noreferrer nofollow"
          aria-label={t.label}
          title={t.label}
          className={itemClass}
        >
          {t.icon}
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        aria-label={copied ? "Link copied" : "Copy link"}
        title={copied ? "Link copied" : "Copy link"}
        className={itemClass}
      >
        {copied ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}

/** End-of-article prompt, as on the reference blog: a quiet bordered box with outlined icons. */
export function ShareBox({
  url,
  title,
  text,
  label = "Share this article",
  prompt = "Found this helpful? Share it with someone who would appreciate it.",
  className,
}: {
  url: string;
  title: string;
  text?: string;
  label?: string;
  prompt?: string;
  className?: string;
}) {
  return (
    <aside
      aria-label={label}
      className={cn("mt-12 rounded-2xl border border-border bg-surface p-6 text-center", className)}
    >
      <p className="mb-4 font-display text-xl font-bold text-text">{prompt}</p>
      <ShareButtons url={url} title={title} text={text} variant="boxed" label="Share options" />
    </aside>
  );
}
