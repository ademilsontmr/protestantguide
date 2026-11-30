/**
 * Central site navigation & routes (Guide Catholic–style IA for Protestant Guide).
 * Import from here instead of hardcoding paths in components.
 */

import { PILLARS } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export const SITE_ROUTES = {
  home: "/",
  blog: linkTo("/blog"),
  bible: linkTo("/bible"),
  about: linkTo("/about"),
  contact: linkTo("/contact"),
  dailyVerse: linkTo("/daily-verse"),
  randomVerse: linkTo("/random-bible-verse"),
  bibleVerses: linkTo("/bible-verses"),
  donate: linkTo("/donate"),
  quiz: linkTo("/quiz"),
  denominationQuiz: linkTo("/which-protestant-denomination-am-i"),
  terms: linkTo("/terms"),
  privacy: linkTo("/privacy"),
  howItWorks: "/#how-it-works",
  testimonials: "/#testimonials",
  prayers: linkTo("/prayers"),
  devotionals: linkTo("/devotionals"),
  bibleStudy: linkTo("/bible-study"),
  protestantism: linkTo("/protestantism"),
  christianLiving: linkTo("/christian-living"),
} as const;

/** Six content pillars — same order as homepage strategy. */
export const PILLAR_NAV_LINKS = PILLARS.map((pillar) => ({
  label: pillar.navLabel,
  to: linkTo(pillar.path),
}));

export const MAIN_NAV_LINKS = [...PILLAR_NAV_LINKS] as const;

export const BLOG_NAV_LINK = {
  label: "Blog",
  to: SITE_ROUTES.blog,
} as const;

export const DONATE_NAV_LINK = {
  label: "Donate",
  to: SITE_ROUTES.donate,
  accent: true,
} as const;

export const QUIZ_CTA = {
  label: "Take the Quiz",
  to: SITE_ROUTES.quiz,
  startFresh: true,
} as const;

export type FooterQuizLink = {
  label: string;
  to: string;
  startFresh?: boolean;
  accent?: boolean;
};

export const FOOTER_EXPLORE_LINKS = [
  { label: "Blog", to: SITE_ROUTES.blog },
  ...PILLAR_NAV_LINKS,
] as const;

export const FOOTER_QUIZ_LINKS: FooterQuizLink[] = [
  { label: QUIZ_CTA.label, to: QUIZ_CTA.to, startFresh: true },
  { label: "Which Denomination Am I?", to: SITE_ROUTES.denominationQuiz },
  { label: "How It Works", to: SITE_ROUTES.howItWorks },
  { label: "Testimonials", to: SITE_ROUTES.testimonials },
  { label: DONATE_NAV_LINK.label, to: DONATE_NAV_LINK.to, accent: true },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms of Use", to: SITE_ROUTES.terms },
  { label: "Privacy Policy", to: SITE_ROUTES.privacy },
  { label: "Contact", to: SITE_ROUTES.contact },
  { label: "About", to: SITE_ROUTES.about },
] as const;

export const FOOTER_TAGLINE =
  "Helping Protestants live their faith more deeply and consciously. Scripture guides, prayers, devotionals, and tools for your spiritual journey.";
