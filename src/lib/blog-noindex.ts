/**
 * Anciens articles SEO / GEO sortis de l'index (recommandation Semchat du 5 décembre 2026,
 * validée par le propriétaire). Ils portent un noindex, follow ; ils sont retirés de /blog,
 * du sitemap, du flux RSS et des articles liés, et les liens internes qui pointaient vers eux
 * deviennent du texte simple.
 * Depuis la troisième réponse de Semchat (5 décembre 2026), les 22 qui ne sont pas redirigés
 * répondent 410 (src/middleware.ts) : aucun n'avait de lien externe dans la Search Console.
 * Ne pas les bloquer dans robots.txt : Google doit pouvoir lire le 410.
 * Trois d'entre eux sont redirigés en 301 dans next.config.ts : referencement-chatgpt-apparaitre-ia
 * et comment-se-referencer-sur-perplexity (liens externes), agence-referencement-chatgpt-comment-choisir
 * (fusionné dans agence-agents-ia-comment-choisir-prestataire). Ils restent dans cette liste pour
 * rester hors du blog, du sitemap et des liens internes.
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
  // ajoutés le 5 décembre 2026 (deuxième réponse de Semchat)
  "utiliser-chatgpt-pour-le-seo",
  "agence-referencement-chatgpt-comment-choisir",
]);

export const isNoindexedBlogSlug = (slug: string) => NOINDEX_BLOG_SLUGS.has(slug);

/** Vrai si un lien interne pointe vers un article sorti de l'index. */
export const isNoindexedBlogHref = (href: string) => {
  const m = href.match(/^\/blog\/([^/?#]+)/);
  return Boolean(m && NOINDEX_BLOG_SLUGS.has(m[1]));
};

/** Balise robots des articles sortis de l'index. */
export const NOINDEX_ROBOTS = { index: false, follow: true } as const;
