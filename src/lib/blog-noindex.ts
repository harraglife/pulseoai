/**
 * Anciens articles SEO / GEO sortis de l'index (recommandation Semchat du 5 décembre 2026,
 * validée par le propriétaire). Ils restent en ligne mais portent un noindex, follow ;
 * ils sont retirés de /blog, du sitemap, du flux RSS et des articles liés, et les liens
 * internes qui pointaient vers eux deviennent du texte simple.
 * Ne pas les bloquer dans robots.txt : Google doit pouvoir lire le noindex.
 * Deux d'entre eux recoivent des liens externes et sont redirigés en 301 dans next.config.ts
 * (referencement-chatgpt-apparaitre-ia et comment-se-referencer-sur-perplexity) ; ils restent
 * dans cette liste pour rester hors du blog, du sitemap et des liens internes.
 */
export const NOINDEX_BLOG_SLUGS = new Set<string>([
  "apparaitre-chatgpt-client-cherche-entreprise",
  "comment-se-referencer-sur-gemini",
  "sources-citees-ia-site-ne-suffit-pas",
  "outil-geo-suite-seo-ou-plateforme-dediee",
  "chatgpt-recommande-concurrent-pourquoi",
  "consultant-geo-role-missions-choisir",
  "referencement-local-chatgpt-apparaitre-ville",
  "veille-seo-methode-outils",
  "referencement-chatgpt-apparaitre-ia",
  "referencement-searchgpt-chatgpt-search",
  "comment-se-referencer-sur-perplexity",
  "veille-concurrentielle-seo-ia-serp-locales",
  "geo-local-guide-entreprises",
  "google-ai-overviews-entreprises-comprendre",
  "booking-vs-reservations-directes-geo",
  "hotel-invisible-chatgpt",
  "geo-2026-pourquoi-votre-entreprise-ne-peut-plus-ignorer-les-moteurs-ia",
  "seo-ia-ecommerce-recommandation-marketplace",
  "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini",
  "seo-classique-vs-geo-acquisition-client",
  "etre-visible-google-ai-overviews",
  "etre-cite-par-chatgpt-devenir-source",
  "serp-locale-definition-apparaitre",
]);

export const isNoindexedBlogSlug = (slug: string) => NOINDEX_BLOG_SLUGS.has(slug);

/** Vrai si un lien interne pointe vers un article sorti de l'index. */
export const isNoindexedBlogHref = (href: string) => {
  const m = href.match(/^\/blog\/([^/?#]+)/);
  return Boolean(m && NOINDEX_BLOG_SLUGS.has(m[1]));
};

/** Balise robots des articles sortis de l'index. */
export const NOINDEX_ROBOTS = { index: false, follow: true } as const;
