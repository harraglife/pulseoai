import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, ExternalLink, Phone, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { LionField } from "@/components/lion/lion-field";
import "@/styles/lion/pages/contact.css";

const TITLE = "Parler de votre projet d'agent IA à Nantes · PulseoAI";
const DESCRIPTION =
  "Décrivez la tâche à confier à un agent IA dans votre PME. Réponse sous 48 h maximum. Agence IA à Nantes, en France et en Suisse.";
const SHARE_DESCRIPTION =
  "Décrivez la tâche à confier à un agent IA dans votre PME. Réponse sous 48 h maximum.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SHARE_DESCRIPTION,
    url: "https://www.pulseoai.fr/contact",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SHARE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/contact" },
};

/** Ce qui se passe après l'envoi, texte de Semchat. */
const ETAPES = [
  "Vous nous décrivez la tâche qui vous prend du temps.",
  "On cadre le projet ensemble.",
  "Nous construisons et livrons l’agent, environ un mois.",
  "Nous restons là : l’abonnement mensuel couvre la maintenance et les mises à jour.",
];

/**
 * Page de contact. L'agence (ProfessionalService, avec e-mail, téléphone, adresse
 * et zone) est déjà déclarée sur toutes les pages par le layout, avec l'@id
 * https://www.pulseoai.fr/#organization : on y renvoie pour ne pas la déclarer deux fois.
 */
const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.pulseoai.fr/contact#page",
  name: "Parler de votre projet d'agent IA",
  url: "https://www.pulseoai.fr/contact",
  mainEntity: { "@id": "https://www.pulseoai.fr/#organization" },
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
      name: "Contact",
      item: "https://www.pulseoai.fr/contact",
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="pg-ct">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />

      {/* Bandeau : fil d'Ariane, titre, intro */}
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
              <li>Contact</li>
            </ol>
          </nav>

          <h1 className="h1">
            Confiez une tâche répétitive à un{" "}
            <span className="kw">agent IA</span> sur mesure
          </h1>
          <p className="lead">
            Vous êtes dirigeant ou responsable d’une PME et une tâche vous
            prend du temps chaque semaine ? Relances, e-mails, appels, tri de
            candidatures, saisie administrative : décrivez-la-nous. Cette page
            s’adresse aux dirigeants et responsables de PME de Nantes, de
            Loire-Atlantique, de France et de Suisse qui veulent confier ces
            tâches à un agent IA.
          </p>
          <p className="txt">
            Pour aller vite, indiquez la tâche, à quelle fréquence elle
            revient, les outils où elle se fait et la personne qui la fait
            aujourd’hui.
          </p>
        </div>
      </section>

      <section className="sec sec--flush pg-ct__main">
        <div className="wrap is-wide">
          {/* Formulaire */}
          <div className="pg-ct__form">
            <ContactForm />
          </div>

          {/* Nos coordonnées */}
          <div className="pg-ct__coords" data-reveal>
            <h2 className="pg-ct__h">
              Nos coordonnées
            </h2>

            <div className="pg-ct__cells">
              <div className="pg-ct__row">
                <div className="pg-ct__ico">
                  <Mail />
                </div>
                <div>
                  <p className="pg-ct__k">E-mail</p>
                  <a href="mailto:contact@pulseoai.fr" className="pg-ct__v ul">
                    contact@pulseoai.fr
                  </a>
                </div>
              </div>

              <div className="pg-ct__row">
                <div className="pg-ct__ico">
                  <Phone />
                </div>
                <div>
                  <p className="pg-ct__k">Téléphone</p>
                  <a href="tel:+33695771783" className="pg-ct__v ul">
                    06 95 77 17 83
                  </a>
                </div>
              </div>

              <div className="pg-ct__row">
                <div className="pg-ct__ico">
                  <MapPin />
                </div>
                <div>
                  <p className="pg-ct__k">Adresse</p>
                  <p className="pg-ct__v">17 rue Océane, 44800 Saint-Herblain, France</p>
                </div>
              </div>

              <div className="pg-ct__row">
                <div className="pg-ct__ico">
                  <ExternalLink />
                </div>
                <div>
                  <p className="pg-ct__k">LinkedIn</p>
                  <a
                    href="https://www.linkedin.com/company/pulseoai-fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pg-ct__v ul"
                  >
                    PulseoAI
                  </a>
                </div>
              </div>

              <div className="pg-ct__row">
                <div className="pg-ct__ico">
                  <Clock />
                </div>
                <div>
                  <p className="pg-ct__k">Horaires</p>
                  <p className="pg-ct__v">Du lundi au vendredi, de 9 h à 18 h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tâches, étapes et zones, texte de Semchat */}
      <section className="sec sec--tight pg-ct__more">
        <div className="wrap is-col">
          <div className="pg-ct__block" data-reveal>
            <h2 className="pg-ct__h2">
              Quelles tâches pouvons-nous confier ?
            </h2>
            <p className="txt">
              Nous concevons des agents IA sur mesure pour les PME :
              prospection et qualification de leads, agent commercial, service
              client, agent vocal, gestion des e-mails, administratif,
              recrutement et assistant IA du dirigeant. Chaque agent est adapté
              à vos outils et à vos règles, pas à un modèle standard.
            </p>
          </div>

          <div className="pg-ct__block" data-reveal>
            <h2 className="pg-ct__h2">
              Ce qui se passe après l’envoi
            </h2>
            <ol className="pg-ct__steps">
              {ETAPES.map((etape, i) => (
                <li key={etape}>
                  <span className="pg-ct__n">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{etape}</span>
                </li>
              ))}
            </ol>
            <p className="txt">
              Nous vous répondons sous 48 h maximum, souvent plus vite.
            </p>
          </div>

          <div className="pg-ct__block" data-reveal>
            <h2 className="pg-ct__h2">
              Où nous intervenons
            </h2>
            <p className="txt">
              Nantes et la Loire-Atlantique, partout en France et en Suisse.
              Notre agence est basée à Saint-Herblain, près de Nantes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
