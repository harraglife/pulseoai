import {
  SITE_URL,
  SITE_NAME,
  ORG_EMAIL,
  ORG_STREET,
  ORG_CITY,
  ORG_POSTAL,
  ORG_REGION,
  ORG_COUNTRY,
  ORG_LAT,
  ORG_LNG,
  ORG_PHONE,
  ORG_SIREN,
  SAME_AS,
} from "@/config/site";

// Source unique des données structurées d'entité : un seul nœud organisation
// (#organization) et un seul WebSite (#website), consommés sur tout le site.
export function OrganizationJsonLd() {
  const organization: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["Pulseo AI"],
    description:
      "Agence IA à Nantes qui forme les entreprises à l’IA et conçoit des agents IA sur mesure pour les PME : prospection, service client, e-mails et recrutement.",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    image: `${SITE_URL}/og-image.png`,
    email: ORG_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: ORG_STREET,
      postalCode: ORG_POSTAL,
      addressLocality: ORG_CITY,
      addressRegion: ORG_REGION,
      addressCountry: ORG_COUNTRY,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ORG_LAT,
      longitude: ORG_LNG,
    },
    areaServed: ["Nantes", "Loire-Atlantique", "France", "Suisse"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    founder: [
      { "@type": "Person", name: "Sofiane Aiche", jobTitle: "Formateur IA et fondateur" },
    ],
    foundingLocation: { "@type": "Place", name: "Nantes, France" },
    // SIREN de l'entreprise individuelle qui exploite PulseoAI : 0002 est le préfixe du répertoire SIRENE.
    iso6523Code: `0002:${ORG_SIREN}`,
    identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: ORG_SIREN },
    sameAs: SAME_AS,
  };

  // Téléphone émis uniquement s'il est renseigné (évite de publier un placeholder).
  if (ORG_PHONE) {
    organization.telephone = ORG_PHONE;
  }

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "Agence IA à Nantes, agents IA sur mesure pour les PME",
        inLanguage: "fr-FR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-agents-ia`,
        name: "Création d'agents IA sur mesure",
        serviceType: "Création d'agents IA sur mesure",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ["Nantes", "Loire-Atlantique", "France", "Suisse"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { question: string; answer: string }[] }) {
  // Note: Google supprime les rich results FAQ le 07/05/2026, mais ce balisage reste utile pour ChatGPT/Perplexity.
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
