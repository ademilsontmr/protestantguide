/**
 * Central site navigation & routes (Guide Catholic–style IA for Protestant Guide).
 * Import from here instead of hardcoding paths in components.
 */

import { NAV_PILLARS } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export const SITE_ROUTES = {
  home: "/",
  bibleGuides: linkTo("/bible-guides"),
  bible: linkTo("/bible"),
  about: linkTo("/about"),
  editorialTeam: linkTo("/editorial-team"),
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
  prayers: linkTo("/prayers"),
  devotionals: linkTo("/devotionals"),
  bibleStudy: linkTo("/bible-study"),
  protestantism: linkTo("/protestantism"),
  christianLiving: linkTo("/christian-living"),
} as const;

/** Six content pillars — same order as homepage strategy. */
export const PILLAR_NAV_LINKS = NAV_PILLARS.map((pillar) => ({
  label: pillar.navLabel,
  to: linkTo(pillar.path),
}));

export const MAIN_NAV_LINKS = [...PILLAR_NAV_LINKS] as const;

export const BIBLE_GUIDES_NAV_LINK = {
  label: "Bible Guides",
  to: SITE_ROUTES.bibleGuides,
} as const;

/** Plain header link (no dropdown): the consolidated verse-of-the-day page. */
export const VERSE_OF_THE_DAY_NAV_LINK = {
  label: "Verse of the Day",
  to: SITE_ROUTES.dailyVerse,
} as const;

/** The side menu of small screens: what the MobileTabBar at the bottom does not have. There, the list of guides is only "Search". */
export const MOBILE_MENU_LINKS = [
  { label: "Bible Study", to: SITE_ROUTES.bibleStudy },
  { label: "Protestantism", to: SITE_ROUTES.protestantism },
  { label: "Christian Living", to: SITE_ROUTES.christianLiving },
  { label: "All Bible Guides", to: SITE_ROUTES.bibleGuides },
  { label: "Bible Verses by Topic", to: SITE_ROUTES.bibleVerses },
  { label: "Random Bible Verse", to: SITE_ROUTES.randomVerse },
  { label: "Which Denomination Am I?", to: SITE_ROUTES.denominationQuiz },
] as const;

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

export type FooterLink = {
  label: string;
  to: string;
  accent?: boolean;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Read the Bible",
    links: [
      { label: "Holy Bible", to: SITE_ROUTES.bible },
      { label: "Bible Verse of the Day", to: SITE_ROUTES.dailyVerse },
      { label: "Random Bible Verse", to: SITE_ROUTES.randomVerse },
      { label: "Bible Verses", to: SITE_ROUTES.bibleVerses },
      { label: "Bible Guides", to: SITE_ROUTES.bibleGuides },
    ],
  },
  {
    title: "Grow in Faith",
    links: NAV_PILLARS.filter((p) => p.id !== "bible").map((p) => ({ label: p.navLabel, to: linkTo(p.path) })),
  },
  {
    title: "Protestant Guide",
    links: [
      { label: "About", to: SITE_ROUTES.about },
      { label: "Editorial Team", to: SITE_ROUTES.editorialTeam },
      { label: "Contact", to: SITE_ROUTES.contact },
      { label: "Which Denomination Am I?", to: SITE_ROUTES.denominationQuiz },
      { label: "How the Quiz Works", to: SITE_ROUTES.howItWorks },
      { label: DONATE_NAV_LINK.label, to: DONATE_NAV_LINK.to, accent: true },
    ],
  },
];

/** Chips in the footer's "Popular verse topics" box. */
export const FOOTER_VERSE_TOPICS: FooterLink[] = [
  { label: "Love", to: linkTo("/bible-guides/bible-verses-about-love") },
  { label: "Christmas", to: linkTo("/bible-guides/christmas-bible-verses") },
  { label: "Christmas Cards", to: linkTo("/bible-guides/bible-verses-for-christmas-cards") },
  { label: "New Year", to: linkTo("/bible-guides/bible-verses-for-new-year") },
  { label: "Encouragement", to: linkTo("/bible-guides/bible-verses-for-encouragement") },
  { label: "Peace", to: linkTo("/bible-guides/bible-verses-about-peace") },
  { label: "Faith", to: linkTo("/bible-guides/bible-verses-about-faith") },
  { label: "Hope", to: linkTo("/bible-guides/bible-verses-about-hope") },
  { label: "Strength", to: linkTo("/bible-guides/bible-verses-about-strength") },
  { label: "Anxiety", to: linkTo("/bible-guides/bible-verses-about-anxiety-and-worry") },
  { label: "Psalm 91", to: linkTo("/bible-guides/psalm-91-meaning") },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms of Use", to: SITE_ROUTES.terms },
  { label: "Privacy Policy", to: SITE_ROUTES.privacy },
] as const;

export const FOOTER_TAGLINE =
  "Helping Protestants live their faith more deeply and consciously. Scripture guides, prayers, devotionals, and tools for your spiritual journey.";
