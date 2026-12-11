import { Navigate, useParams } from "react-router-dom";

/** Maps legacy Portuguese Catholic blog slugs to new Protestant English URLs (SEO preservation). */
const SLUG_REDIRECTS: Record<string, string> = {
  "como-rezar-rosario": "/prayers/lords-prayer-meaning",
  "plano-leitura-biblia-2026": "/devotionals/one-year-bible-reading-plan",
  "como-ler-biblia-em-um-ano-plano-2026": "/devotionals/one-year-bible-reading-plan",
  "lectio-divina": "/bible-study/what-is-sola-scriptura",
  "lectio-divina-guia-passo-a-passo": "/bible-study/what-is-sola-scriptura",
  "os-quatro-evangelhos-diferencas-riquezas": "/bible-study/book-of-john-study-guide",
  "diferenca-catolicos-evangelicos": "/protestantism/what-is-protestantism",
  "o-que-e-graca-santificante-amizade-de-deus": "/bible-study/fruit-of-the-spirit-study",
  "sete-dons-espirito-santo-como-usar": "/bible-study/fruit-of-the-spirit-study",
  "oracao-pai-nosso": "/prayers/lords-prayer-meaning",
  "fe-e-saude-mental-ansiedade": "/christian-living/faith-and-mental-health",
  "como-transmitir-fe-filhos-era-digital": "/christian-living/teaching-kids-the-bible-at-home",
  "namoro-santo-castidade-2026": "/christian-living/christian-marriage-biblical-principles",
};

export function LegacyBlogRedirect() {
  const { slug } = useParams();
  if (!slug) {
    return <Navigate to="/bible-guides/" replace />;
  }
  const target = SLUG_REDIRECTS[slug] ?? "/bible-guides/";
  return <Navigate to={target} replace />;
}
