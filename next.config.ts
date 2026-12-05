import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF en priorite, WebP en repli pour les navigateurs qui ne le lisent pas.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        // anciens guides GEO sectoriels : la cible d'origine (geo-local-guide-entreprises) est en noindex,
        // on vise l'article agents IA le plus proche (Semchat, 5 decembre 2026) ; geo-hotels-guide-complet est en 410 (middleware)
        source: "/blog/geo-restaurants-guide-visibilite-ia",
        destination: "/blog/agent-ia-restaurant-reservations-avis",
        statusCode: 301,
      },
      {
        source: "/blog/geo-commerces-pme-visibilite-locale",
        destination: "/blog/agent-ia-artisan-devis-relances",
        statusCode: 301,
      },
      {
        // l'ancienne page de test de la home est devenue la page d'accueil
        source: "/test-hero",
        destination: "/",
        statusCode: 301,
      },
      {
        // offre SEO / GEO arretee : la page agence locale renvoie vers l'accueil, page de l'agence IA a Nantes
        source: "/agence-seo-geo-nantes",
        destination: "/",
        statusCode: 301,
      },
      {
        // anciens articles GEO sortis du blog : ils recoivent des liens externes (Search Console, 5 decembre 2026),
        // on les redirige vers l'article garde le plus proche au lieu de les passer en noindex (conseil Semchat)
        source: "/blog/referencement-chatgpt-apparaitre-ia",
        destination: "/blog/suivre-visibilite-chatgpt-ia",
        statusCode: 301,
      },
      {
        source: "/blog/comment-se-referencer-sur-perplexity",
        destination: "/blog/suivre-visibilite-chatgpt-ia",
        statusCode: 301,
      },
      {
        // article fusionne : ses criteres utiles sont repris dans le guide pour choisir une agence d'agents IA
        source: "/blog/agence-referencement-chatgpt-comment-choisir",
        destination: "/blog/agence-agents-ia-comment-choisir-prestataire",
        statusCode: 301,
      },
      {
        // ancienne page d'offre SEO / GEO (410 depuis le 4 decembre) : elle recoit un lien externe,
        // redirigee vers la page de l'offre agents IA (Semchat, 5 decembre 2026)
        source: "/offre",
        destination: "/agents-ia",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
