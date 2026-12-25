import { Helmet } from "react-helmet-async";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { ogImageUrl } from "@/lib/ogImage";

type PageSEOProps = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  /** "follow" keeps the page out of search results but lets crawlers follow its links. */
  noindex?: boolean | "follow";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  ogType?: string;
};

export function PageSEO({
  title,
  description,
  path,
  keywords,
  noindex = false,
  jsonLd,
  ogType = "website",
}: PageSEOProps) {
  const url = absoluteUrl(path);
  const image = ogImageUrl(path);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      {noindex ? (
        <meta name="robots" content={noindex === "follow" ? "noindex, follow" : "noindex, nofollow"} />
      ) : (
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
      )}
      <meta name="publisher" content={SITE_NAME} />
      <meta property="article:publisher" content={absoluteUrl("/")} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {jsonLd &&
        (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((item, index) => (
          <script key={index} type="application/ld+json">
            {JSON.stringify(item)}
          </script>
        ))}
    </Helmet>
  );
}

