import { NextResponse, type NextRequest } from "next/server";

/**
 * Pages de l'ancienne offre SEO / GEO, supprimees definitivement : reponse 410.
 * Les redirections de next.config.ts ne savent pas renvoyer un 410, d'ou ce middleware.
 * Le corps HTML reste lisible pour un visiteur qui arrive par un ancien lien.
 * La liste des adresses est celle du matcher (en bas du fichier) : le middleware ne tourne que sur elles.
 * Les 22 articles de blog ajoutes le 5 decembre 2026 (Semchat) etaient en noindex et n'ont aucun lien
 * externe dans le rapport Liens de la Search Console ; ils restent dans blog-noindex.ts pour rester
 * hors du blog, du sitemap, du flux RSS et des liens internes.
 */

const PAGE_410 = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page supprimée · PulseoAI</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f4f1ea;color:#111110;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;text-align:center;padding:24px}
  h1{font-size:1.8rem;margin:0 0 12px}
  p{margin:0 0 24px;line-height:1.6;color:rgba(17,17,16,.7)}
  a{display:inline-block;margin:0 8px;padding:12px 20px;border:2px solid #111110;color:#111110;text-decoration:none;font-weight:600}
  a.plein{background:#111110;color:#fff}
</style>
</head>
<body>
<main>
<h1>Cette page n’existe plus</h1>
<p>PulseoAI est une agence IA à Nantes qui conçoit des agents IA sur mesure pour les PME.</p>
<a class="plein" href="/">Accueil</a><a href="/agents-ia">Nos agents IA</a>
</main>
</body>
</html>`;

export function middleware(req: NextRequest) {
  if ((config.matcher as readonly string[]).includes(req.nextUrl.pathname)) {
    return new NextResponse(PAGE_410, {
      status: 410,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/geo-hotellerie",
    "/blog/geo-hotels-guide-complet",
    // anciens articles SEO / GEO passes du noindex au 410 (Semchat, 5 decembre 2026)
    "/blog/apparaitre-chatgpt-client-cherche-entreprise",
    "/blog/comment-se-referencer-sur-gemini",
    "/blog/sources-citees-ia-site-ne-suffit-pas",
    "/blog/outil-geo-suite-seo-ou-plateforme-dediee",
    "/blog/chatgpt-recommande-concurrent-pourquoi",
    "/blog/consultant-geo-role-missions-choisir",
    "/blog/referencement-local-chatgpt-apparaitre-ville",
    "/blog/veille-seo-methode-outils",
    "/blog/referencement-searchgpt-chatgpt-search",
    "/blog/veille-concurrentielle-seo-ia-serp-locales",
    "/blog/geo-local-guide-entreprises",
    "/blog/google-ai-overviews-entreprises-comprendre",
    "/blog/booking-vs-reservations-directes-geo",
    "/blog/hotel-invisible-chatgpt",
    "/blog/geo-2026-pourquoi-votre-entreprise-ne-peut-plus-ignorer-les-moteurs-ia",
    "/blog/seo-ia-ecommerce-recommandation-marketplace",
    "/blog/seo-geo-rendre-entreprise-visible-google-chatgpt-gemini",
    "/blog/seo-classique-vs-geo-acquisition-client",
    "/blog/etre-visible-google-ai-overviews",
    "/blog/etre-cite-par-chatgpt-devenir-source",
    "/blog/serp-locale-definition-apparaitre",
    "/blog/utiliser-chatgpt-pour-le-seo",
  ],
};
