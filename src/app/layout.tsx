import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingCta } from "@/components/floating-cta";
import { SmoothScroll } from "@/components/lion/smooth-scroll";
import { Reveal } from "@/components/lion/reveal";
import { blogPosts } from "@/lib/blog-posts";
import { OrganizationJsonLd } from "@/components/json-ld";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · Agence IA Nantes sur mesure, spécialisée pour les PME`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: {
      "fr-FR": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} · Agence IA Nantes sur mesure, spécialisée pour les PME`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "PulseoAI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} · Agence IA Nantes sur mesure, spécialisée pour les PME`,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Vérification du site pour la fiche ChatGPT Business Hub (OpenAI), ajoutée le 15/12/2026
  verification: {
    other: {
      "business-profile-verification": "eiDzxUExUHmq4MB6YwSVKtbIY_1SZw3kD7QcBC1Ebjo",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/** Fenêtre : même réglage qu'avant (viewport-fit=cover pour la barre d'appel), couleur de thème papier. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3efe6",
};

/**
 * Polices : fichiers du paquet geist 1.10 réduits aux caractères du site (latin, src/styles/lion/fonts :
 * 27 + 21 + 19 Ko au lieu de 70 + 71 + 29), rendu identique au pixel près (dessins, axes, tables et
 * fonctions OpenType appliquées par le navigateur conservées, chiffres tabulaires compris). Recréés par :
 * pyftsubset <police du paquet> --unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+0178,U+02C6,
 * U+02DA,U+02DC,U+2010-2027,U+202F,U+2030,U+2039-203A,U+20AC,U+2122,U+2190-2193,U+2212"
 * --layout-features="kern,liga,calt,clig,ccmp,locl,mark,mkmk,rlig,rclt,rvrn,curs,dist,abvm,blwm,tnum,lnum,pnum"
 * --drop-tables= --name-IDs='*' --name-languages='*' --glyph-names --notdef-glyph --notdef-outline
 * --recommended-glyphs --no-prune-unicode-ranges --flavor=woff2
 * - Geist (texte courant, élément LCP des pages) : préchargée ;
 * - Geist Pixel Square (mots-clés des H1, seule variante Pixel utilisée) : préchargée ;
 * - Geist Mono (fil d'Ariane, libellés) : ni préchargée ni demandée au premier rendu. Sa variable
 *   (--font-geist-mono) n'est posée qu'une fois la page chargée (HEAD_SCRIPT) : la police arrive après
 *   le premier affichage, hors du chemin critique. En attendant, les replis (Menlo, Courier New…) ont la
 *   même chasse (0,6 em) et les interlignes sont fixés : pas de saut de mise en page.
 */
const GeistSans = localFont({
  src: "../styles/lion/fonts/Geist-Variable-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: true,
});
const GeistMono = localFont({
  src: "../styles/lion/fonts/GeistMono-Variable-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Roboto Mono", "Menlo", "Monaco", "Liberation Mono", "DejaVu Sans Mono", "Courier New", "monospace"],
});

const GeistPixelSquare = localFont({
  src: "../styles/lion/fonts/GeistPixel-Square-latin.woff2",
  variable: "--font-geist-pixel-square",
  weight: "500",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Roboto Mono", "Menlo", "Monaco", "Liberation Mono", "DejaVu Sans Mono", "Courier New", "monospace"],
});

/**
 * Repli de General Sans en attendant Fontshare : Geist (même fichier, même adresse que GeistSans, donc
 * aucun téléchargement en plus) ramenée à la chasse moyenne et aux hauteurs de General Sans. Mesuré sur les
 * 50 H1 du site en 390, 412, 820 et 1350 px : 4 coupures de ligne différentes sur 200 à l'arrivée de la
 * police (5 avec Geist telle quelle, 16 avec Arial ajusté).
 */
const GeneralSansFallback = localFont({
  src: "../styles/lion/fonts/Geist-Variable-latin.woff2",
  variable: "--font-general-sans-fallback",
  weight: "100 900",
  display: "swap",
  preload: true,
  declarations: [
    { prop: "size-adjust", value: "98.5%" },
    { prop: "ascent-override", value: "102.54%" },
    { prop: "descent-override", value: "24.37%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});

/**
 * General Sans (titres) depuis Fontshare : préconnexion aux deux serveurs, feuille ajoutée sans bloquer le
 * rendu (font-display: swap), repli ci-dessus en attendant.
 */
const GENERAL_SANS = "https://api.fontshare.com/v2/css?f[]=general-sans@500,600&display=swap";

/** Famille Geist Mono générée par next/font (nom et replis), posée après le chargement de la page. */
const MONO_FAMILY = GeistMono.style.fontFamily;

/**
 * Avant le rendu : classe « js » (animations d'entrée de la navigation et du hero de l'accueil),
 * feuille General Sans ajoutée sans bloquer (priorité réseau basse, fetchPriority « low » : ce petit fichier
 * externe ne passe plus devant la page, et ne compte plus comme ressource bloquante quand il arrive avant le
 * premier affichage), Geist Mono activée au premier moment libre après l'événement load (sur l'accueil,
 * load peut précéder le premier affichage : la police passait alors devant lui), et filet de
 * sécurité : si les scripts du site n'ont pas démarré au bout de 3,5 s, tout s'affiche (classe
 * « reveal-off », utilisée aussi par le hero de l'accueil). Les révélations au défilement ne cachent
 * plus rien d'avance (reveal.tsx).
 */
const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');var l=document.createElement('link');l.rel='stylesheet';l.fetchPriority='low';l.href='${GENERAL_SANS}';document.head.appendChild(l);function m(){d.style.setProperty('--font-geist-mono',${JSON.stringify(MONO_FAMILY)})}function n(){var r=window.requestIdleCallback;r?r(m,{timeout:1000}):setTimeout(m,200)}if(document.readyState==='complete')n();else addEventListener('load',n);setTimeout(function(){if(!window.__lionReveal)d.classList.add('reveal-off')},3500)})();`;

/** Articles du cluster agents IA : leur bouton fixe renvoie vers le formulaire de /agents-ia. */
const agentSlugs = blogPosts.filter((post) => post.category === "Agents IA").map((post) => post.slug);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${GeistSans.variable} ${GeistPixelSquare.variable} ${GeneralSansFallback.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <noscript>
          <link rel="stylesheet" href={GENERAL_SANS} />
          <style>{`:root{--font-geist-mono:${MONO_FAMILY}}`}</style>
        </noscript>
      </head>
      <body>
        {/*
          Google Analytics 4 charge apres le chargement de la page, hors du chemin critique (vitesse).
          Meme balise et meme configuration qu'avant ; seul le moment change : au premier moment libre
          apres load, et au plus tard 1,5 s apres load (avec lazyOnload seul, les animations de la page
          pouvaient le repousser de plusieurs secondes et faire perdre des visites courtes).
        */}
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-SCDJ15J0KC');(function(){var d=false;function l(){if(d)return;d=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-SCDJ15J0KC';document.head.appendChild(s)}function q(){if('requestIdleCallback' in window){requestIdleCallback(l,{timeout:1500})}else{setTimeout(l,1)}}if(document.readyState==='complete'){q()}else{window.addEventListener('load',q,{once:true})}})();`}
        </Script>
        <a href="#contenu" className="skip">
          Aller au contenu
        </a>
        <div className="grain" aria-hidden />
        <Header />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <FloatingCta agentSlugs={agentSlugs} />
        <OrganizationJsonLd />
        <SmoothScroll />
        <Reveal />
      </body>
    </html>
  );
}
