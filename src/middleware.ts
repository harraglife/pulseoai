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
<title>Page supprimée · PulseoAI</title>
<style>
  /* papier lion, polices système (page servie hors de Next, sans les polices du site) */
  *,*::before,*::after{box-sizing:border-box}
  html{background:#f3efe6;color-scheme:light}
  body{position:relative;margin:0;min-height:100vh;min-height:100svh;display:flex;align-items:center;justify-content:center;padding:40px 24px;background:#f3efe6;color:#15171f;font-family:ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:17px;line-height:1.7;text-align:center;-webkit-font-smoothing:antialiased;overflow-x:hidden}
  body::before{content:"";position:fixed;inset:-40px;z-index:2;pointer-events:none;opacity:.06;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:180px 180px}
  body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background-image:radial-gradient(rgba(21,23,31,.2) 1px,transparent 1.3px);background-size:22px 22px;-webkit-mask-image:radial-gradient(ellipse 62% 58% at 50% 46%,transparent 34%,#000 100%);mask-image:radial-gradient(ellipse 62% 58% at 50% 46%,transparent 34%,#000 100%);opacity:.55}
  main{position:relative;z-index:1;width:min(100%,600px)}
  main::before{content:"410";display:block;margin-bottom:22px;font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:13px;letter-spacing:.24em;color:#2547d0}
  h1{margin:0 0 18px;font-size:clamp(2.1rem,3.6vw + 1rem,3.4rem);font-weight:500;line-height:1.04;letter-spacing:-.04em;color:#000;text-wrap:balance}
  p{margin:0 auto 34px;max-width:40ch;line-height:1.7;color:rgba(21,23,31,.76);text-wrap:pretty}
  a{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:46px;margin:6px;padding:0 18px;border-radius:8px;font-size:16px;font-weight:500;letter-spacing:-.02em;line-height:1;color:#15171f;text-decoration:none;background:rgba(255,255,255,.02);box-shadow:inset 0 0 0 1px rgba(21,23,31,.26);transition:background-color .2s,box-shadow .3s,transform .15s}
  a::after{content:"";width:12px;height:12px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M1 6h9M6.5 2.5 10 6l-3.5 3.5' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='square'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M1 6h9M6.5 2.5 10 6l-3.5 3.5' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='square'/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .3s}
  a.plein{background:#15171f;color:#f7f3ea;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}
  a:hover{background:rgba(21,23,31,.09);box-shadow:inset 0 0 0 1px rgba(21,23,31,.42)}
  a.plein:hover{background:#000;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 0 4px rgba(37,71,208,.14),0 10px 30px -12px rgba(37,71,208,.55)}
  a:hover::after{transform:translateX(3px)}
  a:active{transform:translateY(1px) scale(.99)}
  a:focus-visible{outline:2px solid #2547d0;outline-offset:4px}
  @media (max-width:480px){a{display:flex;width:100%;margin:10px 0 0}}
  @media (prefers-reduced-motion:reduce){a,a::after{transition:none}}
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
