import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { BIBLE_VERSES_FOOTER_LINKS, BIBLE_VERSES_NAV_LABEL } from "@/lib/bibleVersesNav";
import { FOOTER_EXPLORE_LINKS, FOOTER_LEGAL_LINKS, FOOTER_QUIZ_LINKS, FOOTER_TAGLINE } from "@/lib/siteNav";
import { DonateCta } from "@/components/landing/DonateCta";
import { cn } from "@/lib/utils";

function FooterLinkColumn({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex h-full min-w-[9.5rem] flex-col lg:min-w-[8.5rem] xl:min-w-[9.5rem]", className)}>
      <h2 className="mb-4 min-h-[1.75rem] text-center font-display text-lg font-semibold leading-tight md:text-left">
        {title}
      </h2>
      <ul className="space-y-2.5 text-left text-sm text-button-text/70">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <>
      <DonateCta />
    <footer className="bg-primary px-4 py-14 text-button-text">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="flex w-full max-w-sm flex-col items-center text-center md:items-start md:text-left">
            <BrandLogo variant="onDark" className="mb-4 self-center md:self-start" />
            <p className="mb-3 text-sm leading-relaxed text-button-text/70">{FOOTER_TAGLINE}</p>
            <p className="text-sm text-button-text/70">
              <a href={`mailto:${SITE_EMAIL}`} className="hover:text-button-text break-all">
                {SITE_EMAIL}
              </a>
            </p>
          </div>

          <div className="grid w-full grid-cols-2 items-stretch gap-x-12 gap-y-10 sm:max-w-2xl sm:gap-x-16 md:ml-auto md:w-auto md:max-w-none md:grid-cols-2 lg:grid-cols-4 md:gap-x-10 lg:gap-x-6 xl:gap-x-12 lg:pr-2">
            <FooterLinkColumn title="Explore">
              {FOOTER_EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-button-text">
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterLinkColumn>

            <FooterLinkColumn title={BIBLE_VERSES_NAV_LABEL}>
              {BIBLE_VERSES_FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-button-text">
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterLinkColumn>

            <FooterLinkColumn title="Quiz">
              {FOOTER_QUIZ_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    state={item.startFresh ? { startFresh: true } : undefined}
                    className={cn(
                      "hover:text-button-text",
                      item.accent && "font-medium text-accent-ink hover:text-accent-ink/90"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterLinkColumn>

            <FooterLinkColumn title="Legal">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-button-text">
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterLinkColumn>
          </div>
        </div>

        <div className="mt-12 border-t border-button-text/15 pt-8 text-center text-sm text-button-text/75">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="mt-2 inline-flex items-center justify-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-accent text-accent-ink" aria-hidden /> for the glory of God
          </p>
        </div>
      </div>
    </footer>
    </>
  );
}
