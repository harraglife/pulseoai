import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingCta } from "@/components/floating-cta";
import { SitePopup } from "@/components/site-popup";
import { blogPosts } from "@/lib/blog-posts";
import { OrganizationJsonLd } from "@/components/json-ld";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/config/site";
import "@/styles/tokens.css";
import "@/styles/paper.css";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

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



/** Articles du cluster agents IA : leur bouton fixe renvoie vers le formulaire de /agents-ia. */
const agentSlugs = blogPosts.filter((post) => post.category === "Agents IA").map((post) => post.slug);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${poppins.variable} h-full antialiased`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-navy font-sans pb-[68px] lg:pb-0">
        {/*
          Google Analytics 4 charge apres le chargement de la page (lazyOnload),
          hors du chemin critique, pour preserver le score PageSpeed.
        */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SCDJ15J0KC"
          strategy="lazyOnload"
        />
        <Script id="ga4" strategy="lazyOnload">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-SCDJ15J0KC');`}
        </Script>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <div className="th-grain" aria-hidden />
        <Header />
        <main id="contenu" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingCta agentSlugs={agentSlugs} />
        <SitePopup />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
