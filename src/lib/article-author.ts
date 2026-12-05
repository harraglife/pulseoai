/**
 * Auteur des articles du blog : source unique pour la signature visible et le JSON-LD,
 * pour qu'ils ne divergent jamais (correctif Semchat du 5 décembre 2026).
 * Décision du propriétaire : option D, les articles sont signés par l'agence.
 */
export const ARTICLE_AUTHOR: {
  type: "Person" | "Organization";
  name: string;
  url: string;
  jobTitle?: string;
} = {
  type: "Organization",
  name: "PulseoAI",
  url: "https://www.pulseoai.fr/a-propos",
};

/** Lien de la signature, en chemin relatif au site. */
export const ARTICLE_AUTHOR_PATH = new URL(ARTICLE_AUTHOR.url).pathname;

/** Bloc author du JSON-LD des articles. */
export const articleAuthorJsonLd = {
  "@type": ARTICLE_AUTHOR.type,
  name: ARTICLE_AUTHOR.name,
  url: ARTICLE_AUTHOR.url,
  ...(ARTICLE_AUTHOR.jobTitle && { jobTitle: ARTICLE_AUTHOR.jobTitle }),
};
