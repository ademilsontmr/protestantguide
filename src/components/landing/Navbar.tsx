import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import {
  BIBLE_GUIDES_NAV_LINK,
  DONATE_NAV_LINK,
  MAIN_NAV_LINKS,
  QUIZ_CTA,
  VERSE_OF_THE_DAY_NAV_LINK,
} from "@/lib/siteNav";
import { PILLARS } from "@/lib/pillars";
import { cn } from "@/lib/utils";

const SECTION_LINKS = [...MAIN_NAV_LINKS, VERSE_OF_THE_DAY_NAV_LINK, BIBLE_GUIDES_NAV_LINK];

/**
 * The menu section a page belongs to. Every article is a Bible guide and its pillar ("Protestantism") is only its
 * category, so articles mark Bible Guides. Section pages, and Bible books and chapters, mark their own section.
 */
function sectionPath(pathname: string): string {
  const path = pathname.replace(/\/+$/, "");
  const isArticle = PILLARS.some((p) => p.id !== "bible" && path.startsWith(`${p.path}/`));
  return isArticle ? BIBLE_GUIDES_NAV_LINK.to.replace(/\/+$/, "") : path;
}

/** Subtle gold underline on the section the reader is in. */
const ACTIVE_LINK = "text-primary underline decoration-accent decoration-2 underline-offset-8";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const section = sectionPath(pathname);
  const linkState = (to: string) => {
    const hub = to.replace(/\/+$/, "");
    const active = section === hub || section.startsWith(`${hub}/`);
    return {
      "aria-current": active ? (pathname.replace(/\/+$/, "") === hub ? ("page" as const) : ("true" as const)) : undefined,
      stateClass: active ? ACTIVE_LINK : "text-foreground/80",
    };
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:gap-4 sm:px-4 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-4">
        <div className="shrink-0 justify-self-start">
          <BrandLogo size="header" />
        </div>

        <nav aria-label="Main" className="hidden lg:flex lg:justify-center">
          <ul className="flex max-w-4xl flex-nowrap items-center justify-center gap-x-2 whitespace-nowrap text-xs font-medium xl:text-[13px]">
            {SECTION_LINKS.map((item) => {
              const { stateClass, ...aria } = linkState(item.to);
              return (
                <li key={item.to}>
                  <Link to={item.to} {...aria} className={cn("transition-colors hover:text-primary", stateClass)}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center justify-end gap-1.5 sm:gap-2 lg:ml-0">
          <Link
            to={DONATE_NAV_LINK.to}
            className={cn(
              "hidden items-center whitespace-nowrap rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-button-hover sm:inline-flex lg:hidden xl:inline-flex"
            )}
          >
            {DONATE_NAV_LINK.label}
          </Link>
          <Link
            to={QUIZ_CTA.to}
            state={QUIZ_CTA.startFresh ? { startFresh: true } : undefined}
            className={cn(
              "hidden whitespace-nowrap rounded-full bg-gradient-accent px-3.5 py-1.5 text-sm font-semibold text-accent-foreground shadow-sm transition hover:opacity-90 sm:inline-flex"
            )}
          >
            {QUIZ_CTA.label}
          </Link>
          <Link
            to={DONATE_NAV_LINK.to}
            className="rounded-full bg-primary px-2 py-1.5 text-[11px] font-semibold leading-none text-primary-foreground shadow-sm transition hover:bg-button-hover sm:hidden"
          >
            Donate
          </Link>
          <Link
            to={QUIZ_CTA.to}
            state={{ startFresh: true }}
            className="rounded-full bg-gradient-accent px-2 py-1.5 text-[11px] font-semibold leading-none text-accent-foreground sm:hidden"
          >
            Quiz
          </Link>
          <button
            type="button"
            className="min-h-11 min-w-11 rounded-md border border-border px-2 text-xs text-foreground sm:px-3 sm:text-sm lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsOpen((open) => !open)}
          >
            Menu
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-sm font-medium">
            {SECTION_LINKS.map((item) => {
              const { stateClass, ...aria } = linkState(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    {...aria}
                    className={cn("block py-2.5 text-center transition-colors hover:text-primary", stateClass)}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 flex flex-col gap-2 px-2">
              <Link
                to={DONATE_NAV_LINK.to}
                className="block rounded-full bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground shadow-sm"
                onClick={() => setIsOpen(false)}
              >
                {DONATE_NAV_LINK.label}
              </Link>
              <Link
                to={QUIZ_CTA.to}
                state={{ startFresh: true }}
                className="block rounded-full bg-gradient-accent py-2.5 text-center text-sm font-semibold text-accent-foreground shadow-sm"
                onClick={() => setIsOpen(false)}
              >
                {QUIZ_CTA.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
