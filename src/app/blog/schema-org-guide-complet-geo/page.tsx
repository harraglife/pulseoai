import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { getArticleSchemaEnhancements } from "@/lib/article-metadata";
import { QuickAnswer } from "@/components/quick-answer";
import { ContactForm } from "@/components/contact-form";
import { RelatedPosts } from "@/components/related-posts";
import "@/styles/article.css";

export const metadata: Metadata = {
  title: "Schema.org : guide complet pour le GEO",
  description:
    "Guide Schema.org pour le SEO et le GEO : types Hotel, Restaurant, LocalBusiness, Organization, JSON-LD, outils de test, erreurs et limites.",
  openGraph: {
    title: "Schema.org : guide complet pour le GEO",
    description:
      "Guide Schema.org pour le SEO et le GEO : types Hotel, Restaurant, LocalBusiness, Organization, JSON-LD, outils de test, erreurs et limites.",
    url: "https://www.pulseoai.fr/blog/schema-org-guide-complet-geo",
    type: "article",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Schema.org : guide complet pour le GEO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Schema.org : guide complet pour le GEO",
    description:
      "Guide Schema.org pour le SEO et le GEO : types Hotel, Restaurant, LocalBusiness, Organization, JSON-LD, outils de test, erreurs et limites.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/blog/schema-org-guide-complet-geo" },
};

const articleSchemaEnhancements = getArticleSchemaEnhancements("schema-org-guide-complet-geo");

const blogPostingJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Schema.org pour le GEO : le guide complet du balisage structur\u00e9 en 2026",
  datePublished: "2026-04-28",
  dateModified: "2026-12-03",
  inLanguage: "fr-FR",
  url: "https://www.pulseoai.fr/blog/schema-org-guide-complet-geo",
  articleSection: "Technique",
  keywords: [
    "Schema.org",
    "données structurées",
    "référencement IA",
    "SEO / GEO",
    "Google AI Overviews",
    "ChatGPT",
    "llms.txt",
    "sources citées par les IA",
  ],
  author: {
    "@type": "Person",
    name: "Romain Duclos",
    jobTitle: "Fondateur & Expert GEO",
    url: "https://www.pulseoai.fr/a-propos",
  },
  publisher: {
    "@type": "Organization",
    name: "PulseoAI",
    url: "https://www.pulseoai.fr",
    logo: {
      "@type": "ImageObject",
      url: "https://www.pulseoai.fr/logo.png",
    },
  },
  image: "https://www.pulseoai.fr/og-image.png",
  description:
    "Guide Schema.org pour le GEO. Comprendre les données structurées qui aident Google, ChatGPT, Gemini et les moteurs IA à mieux interpréter votre entreprise.",
  ...(articleSchemaEnhancements?.about ? { about: articleSchemaEnhancements.about } : {}),
  ...(articleSchemaEnhancements?.mentions
    ? { mentions: articleSchemaEnhancements.mentions }
    : {}),
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.pulseoai.fr/blog/schema-org-guide-complet-geo",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Qu’est-ce que Schema.org et pourquoi l’utiliser ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Schema.org est un vocabulaire partagé de données structurées, créé par les grands moteurs de recherche, qui décrit le contenu d’une page dans un format lisible par les machines : entreprise, produit, article, FAQ, événement. On l’utilise pour que Google comprenne la page sans ambiguïté, affiche des résultats enrichis quand il le décide, et pour fournir aux moteurs IA des informations factuelles et cohérentes sur l’entreprise."
      }
    },
    {
      "@type": "Question",
      "name": "Le balisage Schema.org améliore-t-il directement le classement Google ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Google indique que les données structurées rendent une page éligible aux résultats enrichis, sans garantir leur affichage ni améliorer le classement en soi. Le gain vient de la compréhension de la page, d’un affichage plus visible quand un résultat enrichi est accordé, et de la cohérence des informations que Google et les IA retrouvent partout."
      }
    },
    {
      "@type": "Question",
      "name": "Schema.org est-il obligatoire pour apparaître dans ChatGPT ou les Aperçus IA ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Google précise qu’aucun balisage spécial n’est nécessaire pour ses fonctionnalités d’IA générative, tout en recommandant les données structurées dans une stratégie SEO globale. Pour les moteurs IA, le balisage reste un signal de clarté parmi d’autres : un contenu qui répond directement, des informations identiques sur toutes les sources et des mentions sur des sites tiers pèsent au moins autant."
      }
    },
    {
      "@type": "Question",
      "name": "Quel format choisir : JSON-LD, microdonnées ou RDFa ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Les trois formats sont acceptés par Google, mais JSON-LD est recommandé parce qu’il se place dans une balise script indépendante du HTML visible, se génère facilement depuis un CMS ou un framework et se maintient à grande échelle sans toucher au gabarit des pages. Choisissez JSON-LD sauf si votre outil ne produit que des microdonnées."
      }
    },
    {
      "@type": "Question",
      "name": "Faut-il encore baliser une FAQ en FAQPage ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui si la FAQ est réellement présente sur la page et utile aux lecteurs, mais sans attendre de résultat enrichi : Google ne les affiche plus que pour des sites gouvernementaux et de santé reconnus. Le balisage garde un intérêt de structuration pour les moteurs et les outils IA qui lisent le JSON-LD, à condition que les réponses soient courtes et factuelles."
      }
    },
    {
      "@type": "Question",
      "name": "Comment vérifier le balisage Schema.org de tout un site, pas seulement d’une page ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Utilisez le rapport sur les résultats enrichis de la Search Console, qui liste les pages valides, avec avertissements ou en erreur pour chaque type détecté, puis un crawler comme Screaming Frog, qui extrait et valide le JSON-LD de toutes les URL en une passe. Le test des résultats enrichis et le Schema Markup Validator servent ensuite à corriger page par page."
      }
    },
    {
      "@type": "Question",
      "name": "Que faire si le balisage est correct mais que rien ne change dans les résultats ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Vérifiez d’abord que le contenu balisé est bien visible sur la page et cohérent avec votre fiche Google Business Profile et vos autres profils. Attendez une réindexation, suivez l’apparence dans les résultats de recherche dans la Search Console, puis travaillez les autres leviers : réponses directes dans le texte, avis, sources tierces qui citent l’entreprise."
      }
    }
  ]
};
const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Accueil",
      item: "https://www.pulseoai.fr",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://www.pulseoai.fr/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Schema.org : guide complet pour le GEO",
      item: "https://www.pulseoai.fr/blog/schema-org-guide-complet-geo",
    },
  ],
};

export default function SchemaOrgGuideCompletGeo() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <article className="ba bg-white">
        {/* Header */}
        <div className="bg-[#F8F9FA]">
          <div className="mx-auto max-w-3xl px-6 py-24 lg:py-28">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline"
            >
              <ArrowLeft className="size-4" />
              Retour au blog
            </Link>

            <h1 className="mt-6 text-[24px] font-bold leading-tight tracking-tight text-navy sm:text-[36px] lg:text-[44px]">
              <span className="ba-mark">Schema.org</span> pour le GEO : le guide complet du balisage
              structuré en 2026
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-navy/50">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4" />28 avril 2026
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4" />Mis à jour le 3 décembre 2026
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" />19 min de lecture
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="size-4" />Romain Duclos
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
          <div className="space-y-8 text-navy/80 leading-relaxed text-[17px]">
            {/* Introduction */}
            <p className="text-lg text-navy/90 font-medium leading-relaxed">
              Google, ChatGPT, Gemini et Claude ne lisent pas vos pages comme un
              humain : ils cherchent des informations claires, cohérentes et
              vérifiables pour comprendre qui vous êtes et ce que vous proposez.
              Le balisage Schema.org, aussi appelé schema markup, décrit ces
              informations dans un vocabulaire que les machines comprennent sans
              deviner. Il ne garantit ni classement ni citation, mais il retire
              l’ambiguïté qui fait perdre des places aux établissements mal décrits.
            </p>

            <QuickAnswer
              question="À quoi sert Schema.org pour le GEO ?"
              answer="Schema.org est un vocabulaire de données structurées, inséré en JSON-LD dans le HTML, qui décrit sans ambiguïté votre entreprise, vos services, votre adresse, vos horaires et vos contenus. Pour le GEO, il sert à donner aux moteurs IA et à Google des faits cohérents et faciles à extraire, en complément de pages qui répondent directement aux questions des clients et de sources tierces qui vous citent. Il rend éligible aux résultats enrichis Google, sans garantir ni classement ni citation par les IA."
            />

            <p>
              Ce guide couvre tout ce que vous devez savoir sur Schema.org
              dans le contexte du GEO (Generative Engine Optimization) : les
              types de balisage essentiels, les exemples de code concrets
              pour chaque secteur, les outils de test, les erreurs courantes
              et les bonnes pratiques pour maximiser votre visibilité
              sur les moteurs IA.
            </p>

            <div className="rounded-2xl border border-[#DDE7F4] bg-white px-5 py-4 text-[15px] leading-7 text-navy/68">
              <span className="font-semibold text-navy">À lire aussi :</span>{" "}
              <Link href="/blog/llms-txt-guide-pratique" className="font-medium text-cyan transition-colors hover:text-cyan-dark">
                le guide llms.txt
              </Link>
              {", "}
              <Link href="/blog/sources-citees-ia-site-ne-suffit-pas" className="font-medium text-cyan transition-colors hover:text-cyan-dark">
                les sources citées par les IA
              </Link>
              {" et "}
              <Link href="/offre" className="font-medium text-cyan transition-colors hover:text-cyan-dark">
                notre offre SEO / GEO
              </Link>
              .
            </div>

            {/* Section 1 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Qu'est-ce que Schema.org et pourquoi c'est
              indispensable pour le GEO
            </h2>

            <p>
              Schema.org est un vocabulaire de données
              structurées créé conjointement par Google,
              Microsoft, Yahoo et Yandex. Il permet de décrire le
              contenu d'une page web dans un format que les machines
              comprennent nativement. Au lieu de deviner que votre page parle
              d'un hôtel 4 étoiles à Lyon, le
              balisage Schema.org le dit explicitement.
            </p>

            <p>
              En SEO classique, Schema.org rend vos pages éligibles aux résultats
              enrichis de Google. En GEO, il sert de fiche d’identité lisible par
              les systèmes qui alimentent ChatGPT, Gemini, Copilot ou Claude.
              <a href="https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">D’après le compte rendu de Search Engine Land d’une intervention de Fabrice Canel au SMX Munich, Microsoft utilise le balisage schema pour aider ses modèles de langage à comprendre les contenus</a>.
              Un établissement décrit sans ambiguïté part donc avec un avantage sur
              un concurrent dont l’IA doit deviner l’activité et l’adresse.
            </p>

            <ul className="space-y-2 pl-5 text-[15px] leading-7 text-navy/68">
              <li className="list-disc marker:text-cyan">Schema.org aide Google à enrichir votre compréhension sémantique.</li>
              <li className="list-disc marker:text-cyan">Les moteurs IA utilisent ces signaux pour citer votre marque plus précisément.</li>
              <li className="list-disc marker:text-cyan">Le balisage complète les contenus optimisés IA et les sources externes.</li>
            </ul>

            <p>
              Le format privilégié est le JSON-LD (JavaScript
              Object Notation for Linked Data). Il s'insère dans
              une balise <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">&lt;script type=&quot;application/ld+json&quot;&gt;</code>{" "}
              directement dans le HTML de la page. <a href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Google indique accepter JSON-LD, les microdonnées et RDFa, et recommande JSON-LD parce qu’il est le plus simple à mettre en œuvre et à gérer à grande échelle</a>.
              Les moteurs IA qui lisent le HTML y accèdent tout aussi facilement.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Qui a créé Schema.org et que contient le vocabulaire ?
            </h3>

            <p>
              <a href="https://schema.org/docs/about.html" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Schema.org se présente comme une activité communautaire fondée par Google, Microsoft, Yahoo et Yandex, ouverte à la contribution du reste du Web</a>. Le projet a démarré en 2011 et reste maintenu en continu, avec des versions publiées plusieurs fois par an.
            </p>

            <p>
              <a href="https://schema.org/docs/schemas.html" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">La page Schemas de schema.org recense 826 types et 1 540 propriétés, organisés en hiérarchie</a>. Chaque type hérite des propriétés de son parent : Restaurant hérite de FoodEstablishment, qui hérite de LocalBusiness, lui-même enfant d’Organization et de Place.
            </p>

            <p>
              Cette hiérarchie explique pourquoi on parle tantôt de schema.org Organization, tantôt de Corporation ou de LocalBusiness : ce sont des niveaux de précision différents pour décrire la même entreprise. Le bon réflexe consiste à choisir le type le plus précis qui reste exact.
            </p>

            {/* Section 2 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Les types Schema.org essentiels pour le GEO
            </h2>

            <p>
              Selon votre secteur d'activité, vous utiliserez
              différents types de balisage. Voici les principaux,
              avec des exemples complets prêts à être
              intégrés.
            </p>

            <p className="rounded-[20px] border border-[#DDE7F4] bg-[#F8FBFF] px-4 py-4 text-[15px] leading-7 text-navy/72">
              Si vous voulez savoir quels balisages manquent déjà sur votre site,
              vous pouvez demander un{" "}
              <Link href="/contact" className="font-semibold text-cyan transition-colors hover:text-cyan-dark">
                audit SEO / GEO
              </Link>
              .
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Quel type Schema.org choisir selon votre activité ?
            </h3>

            <p>
              Le tableau ci-dessous résume le type à utiliser sur la page principale de l’établissement, les propriétés à renseigner en priorité et le résultat Google auquel la page devient éligible. <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Google précise que les données structurées d’établissement local servent à indiquer les horaires d’ouverture, les services et les avis, et peuvent alimenter la fiche info et les carrousels</a>.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-[#DDE7F4]">
              <table className="w-full border-collapse text-[15px] leading-7 text-navy/80">
                <caption className="px-4 py-3 text-left text-sm text-navy/60">Types Schema.org par activité, propriétés prioritaires et usage côté Google.</caption>
                <thead>
                  <tr className="bg-[#F0F5FB]">
                    <th className="border-b border-[#DDE7F4] px-4 py-3 text-left font-semibold text-navy">Activité</th>
                    <th className="border-b border-[#DDE7F4] px-4 py-3 text-left font-semibold text-navy">Type recommandé</th>
                    <th className="border-b border-[#DDE7F4] px-4 py-3 text-left font-semibold text-navy">Propriétés prioritaires</th>
                    <th className="border-b border-[#DDE7F4] px-4 py-3 text-left font-semibold text-navy">Côté Google</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Hôtel, chambre d’hôtes</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Hotel ou LodgingBusiness</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">address, geo, starRating, amenityFeature, priceRange, aggregateRating</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Fiche établissement, résultats enrichis d’établissement local</td>
                  </tr>
                  <tr className="bg-[#F7F8FB]">
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Restaurant, bar, traiteur</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Restaurant ou FoodEstablishment</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">servesCuisine, openingHoursSpecification, menu, acceptsReservations</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Fiche établissement, carrousel</td>
                  </tr>
                  <tr>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Commerce de proximité</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">LocalBusiness ou sous-type (Store, HairSalon, AutoRepair)</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">address, geo, openingHoursSpecification, telephone, priceRange</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Fiche établissement</td>
                  </tr>
                  <tr className="bg-[#F7F8FB]">
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Cabinet, agence, consultant</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">ProfessionalService, LegalService, AccountingService</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">areaServed, knowsAbout, sameAs, founder</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Fiche établissement, panneau de connaissances</td>
                  </tr>
                  <tr>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Entreprise sans accueil physique, marque</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Organization ou Corporation</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">name, url, logo, sameAs, contactPoint</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Panneau de connaissances, logo</td>
                  </tr>
                  <tr className="bg-[#F7F8FB]">
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Article de blog, guide</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Article ou BlogPosting</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">headline, image, datePublished, dateModified, author</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Résultats enrichis d’article, À la une</td>
                  </tr>
                  <tr>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Page de questions fréquentes</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">FAQPage</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">mainEntity (Question, Answer)</td>
                    <td className="border-b border-[#EEF2F8] px-4 py-3 align-top">Résultat enrichi réservé aux sites de santé et gouvernementaux</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Hotel : le balisage pour les hôtels
            </h3>

            <p>
              Le type <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">Hotel</code>{" "}
              est le plus spécifique pour les établissements
              hôteliers. Il hérite de{" "}
              <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">LodgingBusiness</code>{" "}
              et permet de décrire les étoiles, les
              équipements, la fourchette de prix et les avis.
              Lorsqu'un utilisateur demande à ChatGPT
              « Quel hôtel 4 étoiles avec spa à
              Bordeaux ? », ce balisage permet à l'IA
              d'identifier votre établissement avec certitude.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`{
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "H\u00f4tel Le Jardin de Bordeaux",
  "description": "H\u00f4tel 4 \u00e9toiles avec spa et restaurant gastronomique au c\u0153ur de Bordeaux. 45 chambres avec vue sur le jardin int\u00e9rieur.",
  "starRating": {
    "@type": "Rating",
    "ratingValue": "4"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Rue Sainte-Catherine",
    "addressLocality": "Bordeaux",
    "postalCode": "33000",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 44.8378,
    "longitude": -0.5792
  },
  "telephone": "+33 5 56 00 00 00",
  "url": "https://www.hotel-jardin-bordeaux.fr",
  "image": "https://www.hotel-jardin-bordeaux.fr/facade.jpg",
  "priceRange": "150\u20ac - 350\u20ac",
  "amenityFeature": [
    { "@type": "LocationFeatureSpecification", "name": "Spa", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Piscine int\u00e9rieure", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Restaurant gastronomique", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Parking priv\u00e9", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Wi-Fi gratuit", "value": true }
  ],
  "checkinTime": "15:00",
  "checkoutTime": "11:00",
  "numberOfRooms": 45,
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "324",
    "bestRating": "5"
  }
}`}</code></pre>
            </div>

            <ul className="space-y-2 pl-5 text-[15px] leading-7 text-navy/68">
              <li className="list-disc marker:text-cyan">Hotel, Restaurant et LocalBusiness sont les types les plus fréquents pour une visibilité locale et sectorielle.</li>
              <li className="list-disc marker:text-cyan">FAQPage, BreadcrumbList et BlogPosting structurent vos contenus éditoriaux.</li>
              <li className="list-disc marker:text-cyan">Un balisage utile doit rester exact, maintenu et cohérent avec le contenu visible.</li>
            </ul>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Restaurant : le balisage pour la restauration
            </h3>

            <p>
              Le type <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">Restaurant</code>{" "}
              permet de décrire votre cuisine, vos horaires, votre
              carte et vos avis. Les IA utilisent ces données pour
              répondre aux requêtes du type « Meilleur
              restaurant italien à Marseille » ou « Où
              manger sans gluten à Paris ». Un balisage complet
              inclut le type de cuisine, les options alimentaires et les
              moyens de réservation.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "La Table Proven\u00e7ale",
  "description": "Restaurant de cuisine proven\u00e7ale \u00e0 Aix-en-Provence. Produits locaux et de saison, terrasse ombrag\u00e9e avec vue sur le cours Mirabeau.",
  "servesCuisine": ["Proven\u00e7ale", "M\u00e9diterran\u00e9enne", "Fran\u00e7aise"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8 Cours Mirabeau",
    "addressLocality": "Aix-en-Provence",
    "postalCode": "13100",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 43.5263,
    "longitude": 5.4474
  },
  "telephone": "+33 4 42 00 00 00",
  "url": "https://www.table-provencale.fr",
  "image": "https://www.table-provencale.fr/terrasse.jpg",
  "priceRange": "25\u20ac - 65\u20ac",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "12:00",
      "closes": "14:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "19:00",
      "closes": "22:30"
    }
  ],
  "acceptsReservations": "True",
  "menu": "https://www.table-provencale.fr/carte",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": "187",
    "bestRating": "5"
  }
}`}</code></pre>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              LocalBusiness : le balisage universel pour les commerces
            </h3>

            <p>
              Le type <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">LocalBusiness</code>{" "}
              convient à tout commerce local : boulangerie, salon de
              coiffure, garage, boutique. Il sert également de base
              pour les types plus spécifiques. Si aucun sous-type
              spécifique ne correspond à votre activité,
              utilisez <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">LocalBusiness</code>{" "}
              avec une description détaillée.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Boulangerie Durand",
  "description": "Boulangerie artisanale \u00e0 Toulouse. Pain au levain, viennoiseries maison et p\u00e2tisseries depuis 1987.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "24 Rue Alsace-Lorraine",
    "addressLocality": "Toulouse",
    "postalCode": "31000",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 43.6047,
    "longitude": 1.4442
  },
  "telephone": "+33 5 61 00 00 00",
  "url": "https://www.boulangerie-durand.fr",
  "image": "https://www.boulangerie-durand.fr/facade.jpg",
  "priceRange": "\u20ac",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "06:30",
      "closes": "19:30"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "512",
    "bestRating": "5"
  }
}`}</code></pre>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              ProfessionalService : pour les professions libérales et
              les agences
            </h3>

            <p>
              Le type <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">ProfessionalService</code>{" "}
              est adapté aux cabinets d'avocats, cabinets
              comptables, agences marketing, consultants et toute
              activité de service professionnel. Il permet de
              décrire vos domaines d'expertise et votre zone
              d'intervention, deux informations que les IA utilisent
              pour les recommandations géolocalisées.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Cabinet Martin & Associ\u00e9s",
  "description": "Cabinet d'expertise comptable \u00e0 Lyon sp\u00e9cialis\u00e9 dans l'accompagnement des PME, start-ups et professions lib\u00e9rales.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "15 Place Bellecour",
    "addressLocality": "Lyon",
    "postalCode": "69002",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 45.7578,
    "longitude": 4.8320
  },
  "telephone": "+33 4 72 00 00 00",
  "url": "https://www.cabinet-martin.fr",
  "areaServed": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": 45.7578,
      "longitude": 4.8320
    },
    "geoRadius": "50000"
  },
  "knowsAbout": [
    "Expertise comptable",
    "Audit financier",
    "Conseil fiscal",
    "Cr\u00e9ation d'entreprise"
  ]
}`}</code></pre>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Organization : la fiche d’identité de l’entreprise sur tout le site
            </h3>

            <p>
              Le type Organization, ou son sous-type Corporation pour une société, décrit l’entreprise elle-même : nom légal, logo, site, réseaux sociaux via sameAs, moyens de contact. Il se place en général sur la page d’accueil et sert de référence commune aux autres balisages du site.
            </p>

            <p>
              C’est le balisage à poser en premier quand l’entreprise n’a pas de point de vente physique, par exemple un éditeur de logiciel ou une agence en ligne. Notre guide pour <Link href="/blog/schema-org-organization-baliser-entreprise" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">baliser son entreprise avec Schema.org Organization</Link> détaille chaque propriété et donne un exemple complet.
            </p>

            {/* Section 3 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Schema.org pour le contenu : FAQPage, HowTo et Article
            </h2>

            <p>
              Au-delà des fiches établissements, Schema.org
              permet également de baliser votre contenu éditorial.
              Ces balisages sont particulièrement puissants pour le
              GEO car ils fournissent des réponses structurées
              que les IA peuvent directement intégrer dans leurs
              réponses.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              FAQPage : vos questions/réponses structurées
            </h3>

            <p>
              Le balisage <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">FAQPage</code>{" "}
              est l'un des plus utiles pour le GEO. Lorsqu'un
              utilisateur pose une question à une IA, celle-ci
              recherche des réponses courtes et structurées. Une FAQ
              balisée en Schema.org fournit exactement ce format.
              Chaque question/réponse doit être concise,
              factuelle et directement utile.
            </p>

            <p>
              Une précision importante côté Google : <a href="https://developers.google.com/search/blog/2023/08/howto-faq-changes?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">depuis août 2023, Google annonce que les résultats enrichis FAQ ne s’affichent plus que pour les sites Web connus, gouvernementaux et de santé</a>. Une PME ne doit donc plus attendre de questions dépliées sous son résultat, mais le balisage reste lu et valide.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Quels sont les horaires du spa ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Le spa est ouvert tous les jours de 9h \u00e0 21h. L'acc\u00e8s est inclus pour tous les clients de l'h\u00f4tel."
      }
    },
    {
      "@type": "Question",
      "name": "L'h\u00f4tel dispose-t-il d'un parking ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui, un parking priv\u00e9 souterrain de 30 places est disponible au tarif de 18\u20ac par nuit. La r\u00e9servation est recommand\u00e9e."
      }
    },
    {
      "@type": "Question",
      "name": "Le petit-d\u00e9jeuner est-il inclus ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Le petit-d\u00e9jeuner buffet est propos\u00e9 en suppl\u00e9ment \u00e0 22\u20ac par personne. Il est servi de 7h \u00e0 10h30 en semaine et jusqu'\u00e0 11h le week-end."
      }
    }
  ]
}`}</code></pre>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              HowTo : structurer vos guides et tutoriels
            </h3>

            <p>
              Le type <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">HowTo</code>{" "}
              est conçu pour les guides étape par étape.
              Les IA apprécient ce format car il leur permet de
              fournir des réponses organisées et actionables.
              Si votre site propose des tutoriels ou des processus (par
              exemple « Comment réserver une table » ou
              « Comment accéder à l'hôtel depuis
              la gare »), le balisage HowTo structure ces étapes
              de façon lisible pour les machines.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Le balisage HowTo est-il encore utile en 2026 ?
            </h3>

            <p>
              Côté Google, la réponse a changé. <a href="https://developers.google.com/search/blog/2023/08/howto-faq-changes?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Google indique que, depuis le 13 septembre 2023, la recherche n’affiche plus de résultats enrichis de type HowTo, et que le rapport et le test associés ont été retirés dans les trente jours</a>. Aucun gain d’affichage n’est donc à attendre sur Google.
            </p>

            <p>
              Le type reste pourtant valide dans le vocabulaire Schema.org, et les étapes balisées sont lisibles par tout outil qui extrait le JSON-LD, y compris les moteurs IA. Notre position : balisez en HowTo seulement les vrais tutoriels, sans y consacrer de budget, et investissez d’abord dans les types d’établissement et Organization.
            </p>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>Utile : guide réellement procédural, étapes visibles dans la page, outils ou durée indiqués</li>
              <li>Inutile : page commerciale maquillée en tutoriel, étapes absentes du texte visible</li>
              <li>Mesure : aucun rapport Search Console dédié depuis 2023, suivez la page comme une page classique</li>
            </ul>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Comment impl\u00e9menter le balisage Schema.org sur votre site",
  "description": "Guide en 4 \u00e9tapes pour ajouter le balisage JSON-LD Schema.org \u00e0 votre site web.",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Identifier le type Schema.org adapt\u00e9",
      "text": "Consultez schema.org/docs/full.html et identifiez le type qui correspond le mieux \u00e0 votre activit\u00e9 : Hotel, Restaurant, LocalBusiness, ProfessionalService, etc."
    },
    {
      "@type": "HowToStep",
      "name": "R\u00e9diger le code JSON-LD",
      "text": "Cr\u00e9ez un objet JSON contenant toutes les propri\u00e9t\u00e9s pertinentes : nom, adresse, description, horaires, avis, services."
    },
    {
      "@type": "HowToStep",
      "name": "Int\u00e9grer le balisage dans votre page",
      "text": "Ajoutez le code JSON-LD dans une balise script type application/ld+json dans le head ou le body de votre page HTML."
    },
    {
      "@type": "HowToStep",
      "name": "Valider avec les outils de test",
      "text": "Utilisez le Google Rich Results Test et le Schema Markup Validator pour v\u00e9rifier que votre balisage est correct et complet."
    }
  ]
}`}</code></pre>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Article et BlogPosting : baliser votre contenu
              éditorial
            </h3>

            <p>
              Chaque article de blog ou page de contenu devrait inclure un
              balisage <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">Article</code>{" "}
              ou <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">BlogPosting</code>.
              Ce balisage identifie l'auteur, la date de publication,
              l'éditeur et le sujet. Les IA utilisent ces
              informations pour évaluer la fiabilité et la
              fraîcheur du contenu. Un article avec un auteur
              identifié et une date récente sera
              privilégié par rapport à du contenu
              anonyme ou daté.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Quel balisage Schema.org pour un blog ?
            </h3>

            <p>
              Pour un blog d’entreprise, le type BlogPosting suffit sur chaque article, avec un Organization sur l’accueil et un BreadcrumbList partout. <a href="https://developers.google.com/search/docs/appearance/structured-data/article?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">La documentation Article de Google montre un exemple avec headline, plusieurs images, datePublished, dateModified et un auteur décrit par son nom et son URL</a>.
            </p>

            <p>
              Trois détails font la différence pour les IA : une date de modification sincère, mise à jour seulement quand le texte change, un auteur identifiable avec une page de présentation, et une description qui résume la réponse de l’article en une phrase. Le présent article applique exactement ce schéma.
            </p>

            {/* Section 4 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              BreadcrumbList : améliorer la navigation pour les IA
            </h2>

            <p>
              Le balisage <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">BreadcrumbList</code>{" "}
              décrit la hiérarchie de navigation de votre site.
              Il aide les moteurs IA à comprendre la structure de
              votre site et le contexte de chaque page. Un fil d'Ariane
              balisé indique, par exemple, que la page
              « Chambre Supérieure » se trouve sous
              « Nos Chambres », qui se trouve sous la page
              d'accueil de l'hôtel.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Accueil",
      "item": "https://www.votre-hotel.fr"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Nos Chambres",
      "item": "https://www.votre-hotel.fr/chambres"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Chambre Sup\u00e9rieure",
      "item": "https://www.votre-hotel.fr/chambres/superieure"
    }
  ]
}`}</code></pre>
            </div>

            {/* Section 5 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Comment tester votre balisage Schema.org
            </h2>

            <p>
              Un balisage mal formaté ou incomplet est pire que pas de
              balisage du tout. Il peut envoyer des signaux contradictoires
              aux IA et réduire votre visibilité. Voici les
              outils essentiels pour valider votre implémentation.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Google Rich Results Test
            </h3>

            <p>
              Accessible sur{" "}
              <strong className="text-navy">search.google.com/test/rich-results</strong>,
              cet outil vérifie que votre balisage est valide et
              éligible aux résultats enrichis Google. Il
              signale les erreurs et les avertissements, et affiche un
              aperçu du rendu. Même si votre objectif est le
              GEO, un balisage valide pour Google sera également bien
              interprété par les LLMs.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Schema Markup Validator
            </h3>

            <p>
              Disponible sur{" "}
              <strong className="text-navy">validator.schema.org</strong>, cet
              outil valide votre balisage directement contre la
              spécification Schema.org. Il est plus strict que le test
              Google et identifie les propriétés manquantes ou
              mal utilisées. Utilisez-le en complément du
              Google Rich Results Test pour une validation complète.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Test manuel avec les IA
            </h3>

            <p>
              Une fois votre balisage en place, testez directement en posant
              des questions aux IA. Demandez à ChatGPT ou Gemini de
              recommander un établissement correspondant à
              votre profil dans votre zone géographique. Si vous
              n'apparaissez pas après quelques semaines, revoyez
              votre balisage et complétez les propriétés
              manquantes.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Existe-t-il un outil qui audite le balisage Schema de tout un site ?
            </h3>

            <p>
              Oui, en deux temps. <a href="https://support.google.com/webmasters/answer/7552505?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">La Search Console fournit un rapport distinct pour chaque type de résultat enrichi trouvé sur la propriété, avec un échantillon des éléments valides, avec avertissements ou en erreur</a>. C’est le premier endroit où regarder, mais il ne couvre que les types liés à un résultat enrichi Google.
            </p>

            <p>
              Pour un inventaire complet, un crawler fait le travail à l’échelle du site. <a href="https://www.screamingfrog.co.uk/seo-spider/tutorials/structured-data-testing-validation/" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Le tutoriel de Screaming Frog explique qu’il faut activer JSON-LD, microdonnées, RDFa, la validation Schema.org et la validation des résultats enrichis Google dans Configuration, Spider, Extraction, puis lire l’onglet Structured Data et ses filtres</a>. Le filtre « Missing Structured Data » liste les pages sans aucun balisage.
            </p>

            <p>
              Notre guide pour <Link href="/blog/tester-balisage-schema-org-validateur" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">tester son balisage Schema.org avec les validateurs</Link> compare ces outils, et notre méthode d’<Link href="/blog/audit-seo-geo-visibilite-ia" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">audit SEO et GEO</Link> intègre cet inventaire dans un diagnostic plus large.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Comment savoir si les changements de balisage Schema ont amélioré nos résultats ?
            </h3>

            <p>
              Dans la Search Console, le rapport sur les performances se filtre par apparence dans les résultats de recherche : vous voyez les clics et impressions obtenus par chaque type de résultat enrichi, avant et après la modification. Comparez deux périodes de 28 jours sur les mêmes pages.
            </p>

            <p>
              Pour les expériences d’IA de Google, <a href="https://developers.google.com/search/docs/appearance/ai-features?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Google indique que la Search Console permet de voir comment les internautes trouvent votre contenu grâce aux Aperçus IA et au Mode IA</a>. Pour ChatGPT ou Perplexity, aucun rapport n’existe : suivez un jeu de questions fixe, comme expliqué dans notre guide pour <Link href="/blog/suivre-visibilite-chatgpt-ia" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">suivre sa visibilité dans ChatGPT</Link>.
            </p>

            {/* Section 6 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Les erreurs courantes à éviter
            </h2>

            <p>
              Après avoir audité des centaines de sites, nous
              avons identifié les erreurs les plus fréquentes
              dans l'implémentation du balisage Schema.org.
            </p>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>
                <strong className="text-navy">Balisage incomplet.</strong>{" "}
                Indiquer uniquement le nom et l'adresse ne suffit pas.
                Les IA ont besoin d'informations riches : description
                détaillée, services, horaires, fourchette de
                prix, avis agrégés. Plus votre balisage est
                complet, plus vous avez de chances d'être
                recommandé.
              </li>
              <li>
                <strong className="text-navy">Informations incohérentes.</strong>{" "}
                Si votre balisage indique une adresse différente de
                celle affichée sur la page, ou un nom
                différent de votre fiche Google Business, les IA
                perdent confiance. Assurez-vous que toutes vos
                données sont parfaitement alignées.
              </li>
              <li>
                <strong className="text-navy">Utiliser le mauvais type.</strong>{" "}
                Un restaurant balisé comme{" "}
                <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">LocalBusiness</code>{" "}
                au lieu de{" "}
                <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">Restaurant</code>{" "}
                perd les propriétés spécifiques comme{" "}
                <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">servesCuisine</code>{" "}
                ou{" "}
                <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">menu</code>.
                Utilisez toujours le type le plus spécifique
                disponible.
              </li>
              <li>
                <strong className="text-navy">Oublier les coordonnées géographiques.</strong>{" "}
                Les propriétés{" "}
                <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">latitude</code> et{" "}
                <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">longitude</code>{" "}
                sont essentielles pour les requêtes
                géolocalisées. Sans elles, les IA ne peuvent
                pas associer votre établissement à une zone
                géographique précise.
              </li>
              <li>
                <strong className="text-navy">Ne pas mettre à jour le balisage.</strong>{" "}
                Des horaires obsolètes, un ancien numéro de
                téléphone ou une description datée
                envoient un signal négatif. Mettez à jour
                votre balisage à chaque modification de vos services.
              </li>
              <li>
                <strong className="text-navy">Dupliquer le balisage sur plusieurs pages.</strong>{" "}
                Chaque page doit avoir son propre balisage contextuel. Ne
                copiez pas le même bloc JSON-LD sur toutes les pages
                de votre site. La page d'accueil peut porter le balisage
                principal de l'établissement, tandis que les pages
                internes portent des balisages spécifiques (chambres,
                restaurant, spa).
              </li>
            </ul>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Quelles erreurs de balisage Schema nuisent à la visibilité dans Google ?
            </h3>

            <p>
              Au-delà des erreurs techniques, certaines pratiques font perdre les résultats enrichis. <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Les consignes de Google demandent de ne pas baliser un contenu non visible pour les lecteurs de la page, ni un contenu non pertinent ou trompeur comme de faux avis</a>. Un balisage qui décrit un artiste ou un produit absent du HTML est hors règles.
            </p>

            <p>
              <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Google précise qu’une action manuelle sur les données structurées empêche la page d’apparaître en résultat enrichi, sans affecter son classement dans la recherche Web</a>. La même page rappelle que Google ne garantit pas l’affichage des données structurées, même valides dans le test des résultats enrichis.
            </p>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>Balisage de contenu invisible : FAQ dans le JSON-LD mais absente de la page</li>
              <li>Avis et notes auto-attribués : aggregateRating sans avis réels et vérifiables sur le site</li>
              <li>Type trompeur : page commerciale balisée en Article ou en HowTo</li>
              <li>Informations périmées : horaires, prix ou adresse différents du contenu visible</li>
              <li>Balisage identique dupliqué sur des pages qui parlent de choses différentes</li>
            </ul>

            {/* Section 7 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Bonnes pratiques Schema.org pour maximiser l'impact GEO
            </h2>

            <p>
              Au-delà de la simple conformité technique, voici
              les stratégies qui font la différence en
              termes de visibilité IA.
            </p>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>
                <strong className="text-navy">Combinez plusieurs types de balisage.</strong>{" "}
                Un hôtel peut intégrer un balisage Hotel sur
                la page d'accueil, un balisage Restaurant pour sa page
                restauration, un balisage FAQPage pour sa FAQ et un
                balisage BreadcrumbList sur chaque page. Cette approche
                multi-balisage crée un maillage de données
                riche que les IA exploitent efficacement.
              </li>
              <li>
                <strong className="text-navy">Renseignez l'aggregateRating.</strong>{" "}
                Les avis agrégés sont un signal fort pour les
                IA. Si vous avez des avis sur Google ou TripAdvisor,
                intégrez votre note moyenne et le nombre d'avis
                dans votre balisage. Attention : les données doivent
                être exactes et vérifiables.
              </li>
              <li>
                <strong className="text-navy">Soignez la propriété description.</strong>{" "}
                La description dans votre balisage est directement
                utilisée par les IA. Rédigez-la comme une
                réponse factuelle à la question « Que
                propose cet établissement ? ». Évitez
                le jargon marketing et privilégiez les faits
                concrets.
              </li>
              <li>
                <strong className="text-navy">Ajoutez le balisage sameAs.</strong>{" "}
                La propriété{" "}
                <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">sameAs</code>{" "}
                liste vos profils sur les plateformes tierces (Google
                Business, TripAdvisor, Instagram, Facebook). Elle
                permet aux IA de recouper vos informations et de renforcer
                votre autorité.
              </li>
              <li>
                <strong className="text-navy">Utilisez des images avec URL absolues.</strong>{" "}
                Toutes les URLs d'images dans votre balisage doivent
                être absolues (commençant par https://). Les
                URLs relatives ne sont pas toujours correctement
                interprétées par les crawlers.
              </li>
            </ul>

            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Quelles sont les 5 étapes pour utiliser le balisage Schema ?
            </h2>

            <p>
              La mise en place suit toujours le même chemin, quelle que soit la taille du site. Comptez une demi-journée pour un commerce avec un site vitrine, quelques jours pour un site de plusieurs centaines de pages avec un CMS.
            </p>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>Choisir le type : partez de votre activité réelle et prenez le type le plus précis qui reste exact, en vous aidant du tableau plus haut</li>
              <li>Rassembler les données : nom exact, adresse, téléphone, horaires, services, profils externes, identiques à votre fiche Google Business Profile</li>
              <li>Écrire le JSON-LD : une propriété par information vérifiable, des URL absolues, une description factuelle, pas de superlatif</li>
              <li>Intégrer le code : dans le head ou le body de la page concernée, via votre CMS, votre framework ou un fichier HTML statique</li>
              <li>Tester puis suivre : test des résultats enrichis, Schema Markup Validator, rapport Search Console à 28 jours, puis mise à jour à chaque changement</li>
            </ul>

            <p>
              L’erreur la plus fréquente consiste à sauter l’étape 2 et à baliser de mémoire : c’est ainsi qu’apparaissent les incohérences entre site, fiche Google et annuaires que les IA détectent et qui font baisser la confiance.
            </p>

            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Les données structurées suffisent-elles pour être cité par les IA ?
            </h2>

            <p>
              Non, et il faut le dire clairement. <a href="https://developers.google.com/search/docs/appearance/ai-features?hl=fr" target="_blank" rel="noopener noreferrer" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">Google indique que les données structurées ne sont pas une obligation pour la recherche optimisée par l’IA générative, qu’aucun balisage schema.org spécial n’est nécessaire, et que leur usage reste recommandé dans la stratégie SEO globale</a>. Le balisage est un socle, pas un déclencheur.
            </p>

            <p>
              Les moteurs IA s’appuient sur des pages accessibles à leurs robots, des réponses directes dans le texte visible et des sources tierces qui confirment ce que votre site affirme. Notre article sur <Link href="/blog/sources-citees-ia-site-ne-suffit-pas" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">les sources citées par les IA</Link> montre pourquoi un site seul ne suffit pas, et celui sur <Link href="/blog/etre-cite-par-chatgpt-devenir-source" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">être cité par ChatGPT</Link> détaille l’ordre des priorités.
            </p>

            <p>
              Le balisage Schema.org intervient au bon moment dans cet ensemble : il rend l’extraction fiable une fois que le contenu existe. Un fichier <Link href="/blog/llms-txt-guide-pratique" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">llms.txt</Link> peut compléter la description du site, et nos conseils pour <Link href="/blog/etre-visible-google-ai-overviews" className="font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark">être visible dans les Aperçus IA de Google</Link> reprennent cette logique de clarté d’abord.
            </p>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>Priorité 1 : pages accessibles aux robots des moteurs IA et contenu qui répond à la question posée</li>
              <li>Priorité 2 : informations identiques sur le site, la fiche Google, les annuaires et les réseaux</li>
              <li>Priorité 3 : balisage Schema.org exact pour rendre ces informations extractibles sans erreur</li>
              <li>Priorité 4 : mentions et avis sur des sources tierces que les IA consultent</li>
            </ul>

            {/* Section 8 */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Implémenter Schema.org selon votre technologie
            </h2>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Dans Next.js (React)
            </h3>

            <p>
              Dans un projet Next.js, la méthode la plus propre
              consiste à définir votre objet JSON-LD comme une
              constante puis à l'injecter via une balise{" "}
              <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">script</code>{" "}
              avec <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">dangerouslySetInnerHTML</code>.
              Cette approche fonctionne avec le Server Side Rendering et
              garantit que le balisage est présent dès le
              premier rendu HTML.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`// app/page.tsx (Next.js App Router)
const hotelJsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Mon H\u00f4tel",
  "description": "Description compl\u00e8te...",
  // ... toutes les propri\u00e9t\u00e9s
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hotelJsonLd),
        }}
      />
      {/* Le contenu de votre page */}
    </>
  );
}`}</code></pre>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Dans WordPress
            </h3>

            <p>
              Pour WordPress, trois options s'offrent à vous.
              La plus simple est d'utiliser une extension comme Yoast
              SEO ou Rank Math, qui génèrent automatiquement
              certains balisages. Cependant, pour un balisage complet et
              optimisé GEO, nous recommandons d'ajouter
              manuellement le JSON-LD via le fichier{" "}
              <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">functions.php</code>{" "}
              de votre thème ou via un plugin custom.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`// functions.php (WordPress)
function add_schema_markup() {
  if ( is_front_page() ) {
    ?>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Hotel",
      "name": "<?php echo get_bloginfo('name'); ?>",
      "description": "<?php echo get_bloginfo('description'); ?>",
      "url": "<?php echo home_url(); ?>"
    }
    </script>
    <?php
  }
}
add_action('wp_head', 'add_schema_markup');`}</code></pre>
            </div>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              En HTML statique
            </h3>

            <p>
              Pour un site HTML statique, insérez simplement le bloc
              JSON-LD dans la balise{" "}
              <code className="bg-navy/5 px-1.5 py-0.5 rounded text-sm">&lt;head&gt;</code>{" "}
              de chaque page concernée. C'est la méthode
              la plus directe et elle fonctionne avec n'importe quel
              hébergeur.
            </p>

            <div className="bg-navy/5 rounded-lg p-4 sm:p-6 my-6 overflow-x-auto">
              <pre className="text-sm text-navy/80 whitespace-pre-wrap"><code>{`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Mon H\u00f4tel</title>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "Mon H\u00f4tel",
    "description": "H\u00f4tel 4 \u00e9toiles au c\u0153ur de Paris...",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Paris",
      "addressCountry": "FR"
    }
  }
  </script>
</head>
<body>
  {/* Contenu de la page */}
</body>
</html>`}</code></pre>
            </div>

            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Scénario illustratif : un hôtel indépendant corrige son balisage en six semaines
            </h2>

            <p>
              Ce scénario est illustratif : il décrit une mise en place type, pas un résultat garanti. Un hôtel de 32 chambres en bord de mer a un site WordPress avec un balisage Hotel généré par une extension, mais incomplet, et une fiche Google dont les horaires de réception diffèrent du site.
            </p>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>Semaine 1 : inventaire avec un crawler et la Search Console. Le balisage Hotel est présent sur toutes les pages à l’identique, sans geo ni amenityFeature, avec une note aggregateRating sans avis sur le site.</li>
              <li>Semaine 2 : alignement des informations. Horaires, téléphone et nom de l’établissement sont harmonisés entre le site, la fiche Google et les deux annuaires qui citent l’hôtel.</li>
              <li>Semaines 3 et 4 : réécriture du balisage. Un Hotel complet sur l’accueil, un BreadcrumbList sur chaque page, un FAQPage sur la page pratique dont les questions sont visibles, suppression de la note non justifiée.</li>
              <li>Semaine 5 : validation page par page, puis demande d’indexation des pages modifiées et suivi du rapport sur les résultats enrichis.</li>
              <li>Semaine 6 : bilan. Le rapport Search Console ne signale plus d’erreur, les impressions des pages modifiées progressent légèrement, et l’hôtel est cité avec les bons horaires dans deux des huit questions suivies sur ChatGPT, contre zéro au départ.</li>
            </ul>

            <p>
              La leçon du scénario : les gains visibles viennent de la cohérence retrouvée entre le balisage, la page et les sources externes, pas du balisage seul. Les positions Google n’ont pas bougé de façon mesurable en six semaines, ce qui est normal pour une action de ce type.
            </p>

            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Ce qu’il faut retenir
            </h2>

            <ul className="list-disc pl-6 text-navy/70 leading-relaxed mb-4 space-y-2">
              <li>Schema.org est un vocabulaire partagé, maintenu par une communauté fondée par les grands moteurs ; JSON-LD est le format recommandé par Google</li>
              <li>Choisissez le type le plus précis qui reste exact : Hotel, Restaurant, LocalBusiness, ProfessionalService ou Organization pour la fiche d’identité</li>
              <li>Les résultats enrichis FAQ et HowTo ont disparu pour la plupart des sites en 2023 : balisez pour la structure, pas pour l’affichage</li>
              <li>Ne balisez que ce qui est visible et vrai : contenu caché, faux avis et types trompeurs exposent à une action manuelle</li>
              <li>Auditez le site entier avec la Search Console et un crawler, puis corrigez page par page avec les validateurs</li>
              <li>Pour les IA, le balisage est un socle : accessibilité, réponses directes, cohérence des informations et sources tierces comptent au moins autant</li>
              <li>Mesurez sur 28 jours avec l’apparence dans les résultats de recherche et un jeu de questions fixe posé aux IA</li>
            </ul>

            {/* Conclusion */}
            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              Conclusion : le balisage structuré est la fondation du
              GEO
            </h2>

            <p>
              Le balisage Schema.org n'est pas un détail
              technique. C'est la fondation sur laquelle repose
              votre stratégie GEO, avec des pages qui répondent
              directement et des sources externes cohérentes. Sans données
              structurées, les moteurs IA doivent deviner qui vous
              êtes et ce que vous proposez. Avec un balisage complet,
              exact et bien implémenté, vous leur fournissez une
              fiche d'identité claire et fiable qui augmente
              vos chances d'être recommandé.
            </p>

            <p>
              L'effort est ponctuel : une fois le balisage en place,
              il suffit de le maintenir à jour lors des
              changements de services ou d'horaires. Le retour sur
              investissement, en revanche, est durable. Les
              établissements qui investissent aujourd'hui dans
              un balisage structuré complet construisent un avantage
              concurrentiel qui se renforcera au fil des mois, à
              mesure que les moteurs IA gagnent en importance.
            </p>

            <p>
              Commencez par le balisage principal de votre
              établissement (Hotel, Restaurant ou LocalBusiness),
              puis étendez progressivement avec FAQPage,
              BreadcrumbList et le balisage de votre contenu
              éditorial. Testez systématiquement avec les
              outils de validation. Et surtout, pensez chaque
              propriété comme une réponse à
              une question que pourrait poser un utilisateur à une
              IA.
            </p>

            <h2 className="text-[20px] sm:text-2xl font-bold text-navy pt-4">
              FAQ : Schema.org, SEO et GEO
            </h2>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Qu’est-ce que Schema.org et pourquoi l’utiliser ?
            </h3>

            <p>
              Schema.org est un vocabulaire partagé de données structurées, créé par les grands moteurs de recherche, qui décrit le contenu d’une page dans un format lisible par les machines : entreprise, produit, article, FAQ, événement. On l’utilise pour que Google comprenne la page sans ambiguïté, affiche des résultats enrichis quand il le décide, et pour fournir aux moteurs IA des informations factuelles et cohérentes sur l’entreprise.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Le balisage Schema.org améliore-t-il directement le classement Google ?
            </h3>

            <p>
              Non. Google indique que les données structurées rendent une page éligible aux résultats enrichis, sans garantir leur affichage ni améliorer le classement en soi. Le gain vient de la compréhension de la page, d’un affichage plus visible quand un résultat enrichi est accordé, et de la cohérence des informations que Google et les IA retrouvent partout.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Schema.org est-il obligatoire pour apparaître dans ChatGPT ou les Aperçus IA ?
            </h3>

            <p>
              Non. Google précise qu’aucun balisage spécial n’est nécessaire pour ses fonctionnalités d’IA générative, tout en recommandant les données structurées dans une stratégie SEO globale. Pour les moteurs IA, le balisage reste un signal de clarté parmi d’autres : un contenu qui répond directement, des informations identiques sur toutes les sources et des mentions sur des sites tiers pèsent au moins autant.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Quel format choisir : JSON-LD, microdonnées ou RDFa ?
            </h3>

            <p>
              Les trois formats sont acceptés par Google, mais JSON-LD est recommandé parce qu’il se place dans une balise script indépendante du HTML visible, se génère facilement depuis un CMS ou un framework et se maintient à grande échelle sans toucher au gabarit des pages. Choisissez JSON-LD sauf si votre outil ne produit que des microdonnées.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Faut-il encore baliser une FAQ en FAQPage ?
            </h3>

            <p>
              Oui si la FAQ est réellement présente sur la page et utile aux lecteurs, mais sans attendre de résultat enrichi : Google ne les affiche plus que pour des sites gouvernementaux et de santé reconnus. Le balisage garde un intérêt de structuration pour les moteurs et les outils IA qui lisent le JSON-LD, à condition que les réponses soient courtes et factuelles.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Comment vérifier le balisage Schema.org de tout un site, pas seulement d’une page ?
            </h3>

            <p>
              Utilisez le rapport sur les résultats enrichis de la Search Console, qui liste les pages valides, avec avertissements ou en erreur pour chaque type détecté, puis un crawler comme Screaming Frog, qui extrait et valide le JSON-LD de toutes les URL en une passe. Le test des résultats enrichis et le Schema Markup Validator servent ensuite à corriger page par page.
            </p>

            <h3 className="text-lg font-semibold text-navy mt-8 mb-3">
              Que faire si le balisage est correct mais que rien ne change dans les résultats ?
            </h3>

            <p>
              Vérifiez d’abord que le contenu balisé est bien visible sur la page et cohérent avec votre fiche Google Business Profile et vos autres profils. Attendez une réindexation, suivez l’apparence dans les résultats de recherche dans la Search Console, puis travaillez les autres leviers : réponses directes dans le texte, avis, sources tierces qui citent l’entreprise.
            </p>
          </div>

          <RelatedPosts
            currentSlug="schema-org-guide-complet-geo"
            explicitSlugs={[
              "tester-balisage-schema-org-validateur",
              "schema-org-organization-baliser-entreprise",
              "llms-txt-guide-pratique",
              "sources-citees-ia-site-ne-suffit-pas",
              "audit-seo-geo-visibilite-ia",
            ]}
          />

          {/* CTA : formulaire d'audit */}
          <div className="ba-cta-form">
            <Image
              sizes="(max-width: 767px) 200px, 420px"
              src="/illustrations/VHl73R9s.png"
              alt="Mascotte lion qui invite à demander un audit"
              width={1536}
              height={1536}
              loading="lazy"
              className="ba-lion"
            />
            <h2 className="text-[20px] sm:text-2xl font-bold">
              Besoin d'aide pour votre balisage Schema.org ?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Nous auditons votre site, identifions les balisages manquants
              et implémentons un Schema.org complet optimisé
              pour le GEO. Résultats mesurables en quelques semaines.
            </p>
            <div className="ba-form-wrap">
              <ContactForm />
            </div>

            <p className="ba-form-links">
              <Link href="/contact">Demander un audit Schema.org</Link>
            </p>
          </div>

          {/* Navigation */}
          <div className="mt-12 flex justify-between items-center border-t border-gray-100 pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline"
            >
              <ArrowLeft className="size-4" />
              Retour au blog
            </Link>
            <Link
              href="/blog/geo-2026-pourquoi-votre-entreprise-ne-peut-plus-ignorer-les-moteurs-ia"
              className="inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline"
            >
              Article suivant
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
