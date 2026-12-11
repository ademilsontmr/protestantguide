import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO } from "@/components/seo/PageSEO";
import { ArticleBreadcrumbs } from "@/components/content/ArticleEeat";
import { NAV_PILLARS } from "@/lib/pillars";
import { SITE_EMAIL, SITE_NAME, absoluteUrl, linkTo } from "@/lib/site";
import { SITE_ROUTES } from "@/lib/siteNav";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { breadcrumbJsonLd, ORGANIZATION_ID } from "@/lib/structuredData";
import { EDITORIAL_TEAM_NAME } from "@/lib/articleEeat";

const PATH = "/editorial-team";

const DESCRIPTION =
  "How the Protestant Guide editorial team researches, writes, reviews, and corrects its Bible guides, and the standards every article must meet before it is published.";

const REVIEW_STEPS = [
  {
    title: "Start with the text",
    body: "Each guide begins in the Bible itself. We read the passage in its chapter and book, ask who first heard it and why, and trace how the rest of Scripture uses it. Commentaries, confessions, and church history come second, as helpers rather than judges.",
  },
  {
    title: "Quote Scripture you can check",
    body: "Verses on Protestant Guide are quoted from the World English Bible, a public-domain translation, so every quotation can be read and verified for free. Chapter references link to the full text in our online Bible.",
  },
  {
    title: "Measure against Reformation teaching",
    body: "A second reviewer checks the draft against the 66-book Protestant canon and the gospel of grace alone, through faith alone, in Christ alone, as the historic Protestant confessions state it.",
  },
  {
    title: "Write for the whole church",
    body: "We edit for short paragraphs, plain words, and real application, so the same guide serves someone opening the Bible for the first time and a small-group leader preparing a lesson.",
  },
  {
    title: "Date it, then keep it current",
    body: "Every article shows when it was first published and when it was last reviewed. When we fix a reference, add a section, or sharpen an explanation, we change the updated date and describe the change at the top of the page.",
  },
];

const PRINCIPLES = [
  "The Bible has the final word. Scholarship and tradition are servants of Scripture, not its masters.",
  "Where faithful Protestants disagree, such as on baptism, predestination, or spiritual gifts, we present the main views fairly and say plainly that it is a disputed question.",
  "We describe Catholic, Orthodox, and other traditions the way their own teachers would recognize, even when we disagree.",
  "We do not give medical, legal, or financial advice. In a crisis we point readers to their pastor, their church, and qualified professionals.",
  "We cite primary sources, such as the biblical text, the creeds, and the confessions, so readers can test what we write.",
  "We never publish paid placements or sponsored theology. Donations support hosting and never buy editorial influence.",
];

export default function EditorialTeamPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Editorial Team", path: PATH },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absoluteUrl(PATH),
    name: `${EDITORIAL_TEAM_NAME}`,
    description: DESCRIPTION,
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Organization",
      name: EDITORIAL_TEAM_NAME,
      url: absoluteUrl(PATH),
      parentOrganization: { "@id": ORGANIZATION_ID() },
      email: SITE_EMAIL,
    },
  };

  return (
    <>
      <PageSEO
        title={`Editorial Team & Review Standards | ${SITE_NAME}`}
        description={DESCRIPTION}
        path={PATH}
        keywords={getStaticPageKeywords(PATH)}
        jsonLd={[jsonLd, breadcrumbJsonLd(crumbs)]}
      />
      <SiteShell mainClassName="mx-auto w-full max-w-3xl px-4 py-10 md:py-14">
        <ArticleBreadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "About", to: SITE_ROUTES.about },
            { label: "Editorial Team", to: null },
          ]}
        />

        <header className="flex items-start gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-button-text"
            aria-hidden
          >
            PG
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Who writes our guides</p>
            <h1 className="font-display mt-1 text-3xl font-bold text-primary md:text-4xl">{EDITORIAL_TEAM_NAME}</h1>
          </div>
        </header>

        <p className="mt-6 text-lg leading-relaxed text-text-muted">
          Every Bible guide, prayer, and devotional on {SITE_NAME} is produced by our editorial team: a small group
          of Protestant writers and reviewers who want ordinary Christians to read Scripture with understanding and
          confidence.
        </p>
        <p className="mt-4 leading-relaxed text-text-muted">
          Guides carry the team's name instead of one person's byline because no article reaches the site through a
          single pair of hands. One person researches and drafts, another checks the theology and the references, and
          an editor reworks the result until it reads clearly. The byline reflects that shared responsibility.
        </p>

        <section className="mt-10" aria-labelledby="coverage">
          <h2 id="coverage" className="font-display text-2xl font-bold text-primary">
            What we write about
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            <li>
              <Link
                to={SITE_ROUTES.bibleGuides}
                className="block rounded-xl border border-border bg-surface px-4 py-3 font-medium text-primary hover:border-primary"
              >
                Bible Guides
              </Link>
            </li>
            {NAV_PILLARS.map((p) => (
              <li key={p.id}>
                <Link
                  to={linkTo(p.path)}
                  className="block rounded-xl border border-border bg-surface px-4 py-3 font-medium text-primary hover:border-primary"
                >
                  {p.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="review-process">
          <h2 id="review-process" className="font-display text-2xl font-bold text-primary">
            Our review process
          </h2>
          <ol className="mt-6 space-y-6">
            {REVIEW_STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-accent text-sm font-bold text-accent-foreground"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-primary">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12" aria-labelledby="principles">
          <h2 id="principles" className="font-display text-2xl font-bold text-primary">
            Editorial principles
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-text-muted">
            {PRINCIPLES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section
          className="mt-12 rounded-2xl border border-border bg-secondary/40 p-6"
          aria-labelledby="corrections"
        >
          <h2 id="corrections" className="font-display text-2xl font-bold text-primary">
            Corrections and feedback
          </h2>
          <p className="mt-3 leading-relaxed text-text-muted">
            Spotted a wrong verse reference, a confusing paragraph, or a description of a church tradition you think is
            unfair? Tell us. We read every message, and when a correction is warranted we fix the article and update
            its review date.
          </p>
          <a
            href={`mailto:${SITE_EMAIL}`}
            className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-ink hover:underline"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {SITE_EMAIL}
          </a>
        </section>

        <p className="mt-10 text-sm text-text-muted">
          Read more <Link to={SITE_ROUTES.about} className="text-accent-ink hover:underline">about {SITE_NAME}</Link>{" "}
          or browse{" "}
          <Link to={SITE_ROUTES.bibleGuides} className="text-accent-ink hover:underline">
            all Bible guides
          </Link>
          .
        </p>
      </SiteShell>
    </>
  );
}
