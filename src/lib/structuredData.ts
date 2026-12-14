import { SITE_EMAIL, SITE_NAME, absoluteUrl, linkTo } from "@/lib/site";
import { BIOGRAPHY_PEOPLE } from "@/data/biographyPeople";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, ogImageUrl } from "@/lib/ogImage";

/** Raster logo for Google (min 112px; SVG favicons are not reliable for rich results). */
export function logoImageJsonLd() {
  return { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 };
}

/** Default share image used when a page has no image of its own. */
export function defaultImageJsonLd() {
  return { "@type": "ImageObject", url: absoluteUrl("/og-image.png"), width: 1200, height: 630 };
}

/** The page's own share card (or the default when it has none). */
export function pageImageJsonLd(path: string) {
  return { "@type": "ImageObject", url: ogImageUrl(path), width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT };
}

export const ORGANIZATION_ID = () => `${absoluteUrl("/")}#organization`;
const ORG_ID = () => `${absoluteUrl("/")}#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID(),
        name: SITE_NAME,
        url: absoluteUrl("/"),
        logo: logoImageJsonLd(),
        image: defaultImageJsonLd(),
        email: SITE_EMAIL,
      },
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: SITE_NAME,
        publisher: { "@id": ORG_ID() },
        inLanguage: "en-US",
      },
    ],
  };
}

/** Google wants a full ISO 8601 date-time with a time zone; content dates are stored as YYYY-MM-DD. */
export function isoDateTime(date: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00+00:00` : date;
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  about,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  /** Entity the article is about, e.g. `{ "@id": ".../#person" }` on biographies. */
  about?: Record<string, unknown>;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(datePublished && { datePublished: isoDateTime(datePublished) }),
    ...(dateModified && { dateModified: isoDateTime(dateModified) }),
    ...(about && { about, mainEntity: about }),
    image: pageImageJsonLd(path),
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Editorial Team`,
      url: absoluteUrl("/editorial-team/"),
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID(),
      name: SITE_NAME,
      url: absoluteUrl("/"),
      logo: logoImageJsonLd(),
    },
    inLanguage: "en-US",
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(linkTo(c.path)),
    })),
  };
}

/** AboutPage / ContactPage for the editorial pages. */
export function aboutPageJsonLd(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-US",
    mainEntity: { "@type": "Organization", "@id": ORG_ID(), name: SITE_NAME, url: absoluteUrl("/"), logo: logoImageJsonLd() },
  };
}

export function contactPageJsonLd(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Organization",
      "@id": ORG_ID(),
      name: SITE_NAME,
      url: absoluteUrl("/"),
      email: SITE_EMAIL,
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE_EMAIL, availableLanguage: "English" },
    },
  };
}

/** Person JSON-LD for a biography article, or null when the slug is not a biography. */
export function biographyPersonJsonLd(slug: string, path: string) {
  const p = BIOGRAPHY_PEOPLE[slug];
  if (!p) return null;
  const known = p.knowsAbout.join(", ").replace(/, ([^,]*)$/, ", and $1");
  const description = `${p.jobTitle}, known for ${known}.`;
  const place = (name: string) => ({ "@type": "Place", name });
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${absoluteUrl(path)}#person`,
    name: p.name,
    ...(p.alternateName && { alternateName: p.alternateName }),
    description,
    jobTitle: p.jobTitle,
    ...(p.birthDate && { birthDate: p.birthDate }),
    birthPlace: place(p.birthPlace),
    ...(p.deathDate && { deathDate: p.deathDate }),
    deathPlace: place(p.deathPlace),
    knowsAbout: p.knowsAbout,
    sameAs: [p.wikipedia, p.wikidata],
    mainEntityOfPage: absoluteUrl(path),
  };
}

/** Article + (for biographies) Person, linked through `about`. */
export function articleWithPersonJsonLd(args: Parameters<typeof articleJsonLd>[0] & { slug: string }) {
  const { slug, ...rest } = args;
  const person = biographyPersonJsonLd(slug, rest.path);
  const article = articleJsonLd(person ? { ...rest, about: { "@id": person["@id"] } } : rest);
  return person ? [article, person] : [article];
}
