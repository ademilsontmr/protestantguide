export const HOME_PAGE_KEYWORDS =
  "Protestant Guide homepage, Protestant Scripture hub, English Bible prayers devotionals, Six pillars discipleship";

export const BLOG_PAGE_KEYWORDS =
  "Protestant Guide blog index, Protestant faith articles hub, Scripture prayer study guides catalog";

export const STATIC_PAGE_KEYWORDS: Record<string, string> = {
  "/about":
    "about Protestant Guide, Protestant editorial mission, free Bible study resources team",
  "/donate":
    "support Protestant Guide, donate Protestant Bible resources, Stripe PayPal ministry gift",
  "/contact":
    "contact Protestant Guide, Bible resource questions, Protestant content feedback email",
  "/terms":
    "Protestant Guide terms of use, website terms Protestant quiz editorial",
  "/privacy":
    "Protestant Guide privacy policy, data cookies quiz checkout Protestant site",
  "/quiz":
    "Christian faith quiz Protestant, Bible prayer church assessment, discipleship self check",
  "/checkout":
    "Protestant Guide quiz checkout, Protestant faith assessment purchase",
  "/payment-success":
    "Protestant Guide payment confirmation, quiz purchase receipt Protestant",
  "/quiz-results":
    "Protestant faith quiz results, full score breakdown Protestant Guide",
  "/daily-verse":
    "daily bible verse, daily Bible verse today, verse of the day Protestant WEB, Scripture meditation English",
  "/which-protestant-denomination-am-i":
    "which protestant denomination am i, denomination quiz, what denomination am i quiz, which church fits my beliefs",
  "/random-bible-verse":
    "random Bible verse generator, surprise Scripture Protestant canon WEB",
  "/bible-verses":
    "Bible verses hub, verse of the day, random verse topics hope strength anxiety healing Protestant WEB",
  "/404":
    "Protestant Guide page not found, missing URL Protestant resources",
};

export function getStaticPageKeywords(path: string): string {
  /** Routes use trailing slashes (`/bible-verses/`); the registry is keyed without them. */
  const key = path.length > 1 ? path.replace(/\/+$/, "") : path;
  const keywords = STATIC_PAGE_KEYWORDS[key];
  if (!keywords) {
    throw new Error(`Missing static page keywords for path: ${path}`);
  }
  return keywords;
}
