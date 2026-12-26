import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LionField } from "@/components/lion/lion-field";
import { ORG_SIREN } from "@/config/site";
import "@/styles/lion/pages/mentions-legales.css";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Consultez les mentions légales du site PulseoAI : éditeur, direction de publication, propriété intellectuelle, données personnelles et contact.",
  alternates: { canonical: "/mentions-legales" },
  openGraph: {
    title: "Mentions légales | PulseoAI",
    description:
      "Consultez les mentions légales du site PulseoAI : éditeur, direction de publication, propriété intellectuelle, données personnelles et contact.",
    url: "https://www.pulseoai.fr/mentions-legales",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI – Mentions légales" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentions légales | PulseoAI",
    description:
      "Consultez les mentions légales du site PulseoAI : éditeur, direction de publication, propriété intellectuelle, données personnelles et contact.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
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
      name: "Mentions légales",
      item: "https://www.pulseoai.fr/mentions-legales",
    },
  ],
};

const sections = [
  {
    title: "Éditeur du site",
    content: (
      <>
        <p>
          Le site pulseoai.fr est édité par PulseoAI. PulseoAI est exploitée par Sofiane Aiche, entrepreneur individuel (EI), SIREN {ORG_SIREN.replace(/(\d{3})(?=\d)/g, "$1 ")}.
        </p>
        <ul>
          <li>Nom : PulseoAI</li>
          <li>Bureaux : 17 rue Océane, 44800 Saint-Herblain, France</li>
          <li>Email : contact@pulseoai.fr</li>
        </ul>
      </>
    ),
  },
  {
    title: "Direction de la publication",
    content: (
      <>
        <p>Le directeur de la publication du site est Sofiane Aiche.</p>
      </>
    ),
  },
  {
    title: "Hébergement",
    content: (
      <>
        <p>Hébergeur : Vercel Inc.</p>
        <p>
          Site web :{" "}
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
            vercel.com
          </a>
        </p>
      </>
    ),
  },
  {
    title: "Propriété intellectuelle",
    content: (
      <>
        <p>
          L’ensemble des contenus présents sur le site pulseoai.fr, incluant notamment les textes, éléments graphiques, logos, interfaces, visuels, éléments de design et structures de pages, est la propriété exclusive de PulseoAI, sauf mention contraire.
        </p>
        <p>
          Toute reproduction, représentation, modification, diffusion ou exploitation, totale ou partielle, sans autorisation préalable écrite de PulseoAI, est interdite.
        </p>
      </>
    ),
  },
  {
    title: "Responsabilité",
    content: (
      <>
        <p>
          PulseoAI s’efforce de fournir sur son site des informations fiables, exactes et régulièrement mises à jour. Toutefois, PulseoAI ne saurait garantir l’exactitude, l’exhaustivité ou l’actualité permanente des informations diffusées.
        </p>
        <p>
          L’utilisateur reste seul responsable de l’usage qu’il fait des informations présentes sur le site.
        </p>
      </>
    ),
  },
  {
    title: "Données personnelles et RGPD",
    content: (
      <>
        <p>
          Les informations transmises via les formulaires du site sont utilisées uniquement pour répondre aux demandes reçues, assurer le suivi commercial et échanger avec les personnes ayant contacté PulseoAI.
        </p>
        <p>
          Conformément au Règlement Général sur la Protection des Données, vous disposez d’un droit d’accès, de rectification, d’opposition, de suppression et de limitation du traitement de vos données personnelles.
        </p>
        <p>
          Pour exercer vos droits, vous pouvez contacter PulseoAI à l’adresse suivante :{" "}
          <a href="mailto:contact@pulseoai.fr">
            contact@pulseoai.fr
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "Cookies",
    content: (
      <>
        <p>
          Le site pulseoai.fr utilise uniquement des cookies essentiels au bon fonctionnement du site, sauf indication contraire.
        </p>
        <p>
          Vous pouvez configurer votre navigateur pour bloquer ou supprimer les cookies. Certaines fonctionnalités du site peuvent toutefois être limitées en cas de désactivation des cookies essentiels.
        </p>
      </>
    ),
  },
  {
    title: "Contact",
    content: (
      <p>
        Pour toute question relative aux mentions légales du site, vous pouvez contacter PulseoAI à l’adresse suivante :{" "}
        <a href="mailto:contact@pulseoai.fr">
          contact@pulseoai.fr
        </a>
        .
      </p>
    ),
  },
];



export default function MentionsLegalesPage() {
  return (
    <div className="pg-ml">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="band">
        <LionField variant="band" />
        <div className="band__inner">
          <nav aria-label="Fil d'Ariane" className="crumb">
            <ol>
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li aria-hidden>
                <ChevronRight />
              </li>
              <li>Mentions légales</li>
            </ol>
          </nav>

          <span className="eyebrow pg-ml__eyebrow">MENTIONS LÉGALES</span>
          <h1 className="h1">Mentions légales</h1>
          <p className="lead">Informations légales relatives au site pulseoai.fr.</p>
        </div>
      </section>

      <div className="sec sec--flush pg-ml__body">
        <div className="wrap">
          <div className="prose pg-ml__prose">
            {sections.map((section) => (
              <section key={section.title} className="pg-ml__sec">
                <h2>{section.title}</h2>
                <div className="pg-ml__text">{section.content}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
