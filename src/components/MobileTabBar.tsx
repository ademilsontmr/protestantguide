import { Link, useLocation } from "react-router-dom";
import { BookOpen, Flame, Quote, Search, Sunrise } from "lucide-react";
import { SITE_ROUTES } from "@/lib/siteNav";
import { canonicalPathname } from "@/lib/site";

const TABS = [
  { to: SITE_ROUTES.bible, label: "Bible", Icon: BookOpen },
  { to: SITE_ROUTES.prayers, label: "Prayers", Icon: Flame },
  { to: SITE_ROUTES.dailyVerse, label: "Verse", Icon: Quote },
  { to: SITE_ROUTES.devotionals, label: "Devotions", Icon: Sunrise },
  { to: SITE_ROUTES.bibleGuides, label: "Search", Icon: Search }, // the list of all guides, with the search box at its top
];

/** The quiz and the payment pages, which should not distract. */
const HIDDEN_ON = new Set(["/quiz/", "/quiz-results/", "/checkout/", "/payment-success/"]);

/** Quick links fixed at the bottom of small screens, where the header has no links (below lg). */
export function MobileTabBar() {
  const pathname = canonicalPathname(useLocation().pathname);
  if (HIDDEN_ON.has(pathname)) return null;

  return (
    <>
      {/* Keeps the end of the footer above the bar */}
      <div className="h-16 bg-primary lg:hidden print:hidden" aria-hidden="true" />
      <nav
        aria-label="Shortcuts"
        className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t border-border bg-surface lg:hidden print:hidden"
      >
        {TABS.map(({ to, label, Icon }) => {
          // Pages below a tab mark it too, except the guides, which are not the search.
          const active = to === SITE_ROUTES.bibleGuides ? pathname === to : pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              onClick={() => pathname === to && window.scrollTo({ top: 0 })}
              aria-current={active ? (pathname === to ? "page" : "true") : undefined}
              className={`flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors ${
                active ? "text-accent-ink" : "text-text-muted hover:text-text"
              }`}
            >
              <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
