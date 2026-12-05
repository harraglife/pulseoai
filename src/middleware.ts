import { NextResponse, type NextRequest } from "next/server";

/**
 * Pages de l'ancienne offre SEO / GEO, supprimees definitivement : reponse 410.
 * Les redirections de next.config.ts ne savent pas renvoyer un 410, d'ou ce middleware.
 * Le corps HTML reste lisible pour un visiteur qui arrive par un ancien lien.
 */
const GONE = ["/geo-hotellerie", "/blog/geo-hotels-guide-complet"];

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
  if (GONE.includes(req.nextUrl.pathname)) {
    return new NextResponse(PAGE_410, {
      status: 410,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/geo-hotellerie", "/blog/geo-hotels-guide-complet"],
};
