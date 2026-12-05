import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, ExternalLink, Phone, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />

      <section className="bg-[#F8F9FA] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1100px] px-6">
          {/* Breadcrumb */}
          <nav aria-label="Fil d'Ariane" className="mb-6 sm:mb-8">
            <ol className="flex items-center gap-2 text-sm text-navy/60">
              <li>
                <Link href="/" className="hover:text-cyan transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li className="font-medium text-navy">Contact</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-10 max-w-[680px] sm:mb-12">
            <h1 className="text-[24px] font-bold tracking-tight text-navy sm:text-[36px] lg:text-[44px]">
              Confiez une tâche répétitive à un{" "}
              <span className="text-cyan">agent IA</span> sur mesure
            </h1>
            <p className="mt-6 text-[15px] text-[#5E5E5C] leading-relaxed">
              Vous êtes dirigeant ou responsable d’une PME et une tâche vous
              prend du temps chaque semaine ? Relances, e-mails, appels, tri de
              candidatures, saisie administrative : décrivez-la-nous. Cette page
              s’adresse aux dirigeants et responsables de PME de Nantes, de
              Loire-Atlantique, de France et de Suisse qui veulent confier ces
              tâches à un agent IA.
            </p>
            <p className="mt-4 text-[15px] text-[#5E5E5C] leading-relaxed">
              Pour aller vite, indiquez la tâche, à quelle fréquence elle
              revient, les outils où elle se fait et la personne qui la fait
              aujourd’hui.
            </p>
          </div>

          {/* Two columns */}
          <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Left: form (3 cols) */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Right: contact info (2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Nos coordonnées */}
              <div className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:space-y-6 sm:p-8">
                <h2 className="text-lg font-bold text-navy">
                  Nos coordonnées
                </h2>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-cyan/10 p-2.5">
                    <Mail className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">E-mail</p>
                    <a href="mailto:contact@pulseoai.fr" className="text-navy font-medium hover:text-cyan transition-colors">
                      contact@pulseoai.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-cyan/10 p-2.5">
                    <Phone className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">Téléphone</p>
                    <a href="tel:+33695771783" className="text-navy font-medium hover:text-cyan transition-colors">
                      06 95 77 17 83
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-cyan/10 p-2.5">
                    <MapPin className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">Adresse</p>
                    <p className="text-navy font-medium">17 rue Océane, 44800 Saint-Herblain, France</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-cyan/10 p-2.5">
                    <ExternalLink className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">LinkedIn</p>
                    <a
                      href="https://www.linkedin.com/company/pulseoai-fr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy font-medium hover:text-cyan transition-colors"
                    >
                      PulseoAI
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-cyan/10 p-2.5">
                    <Clock className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">Horaires</p>
                    <p className="text-navy font-medium">Du lundi au vendredi, de 9 h à 18 h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tâches, étapes et zones, texte de Semchat */}
          <div className="mt-10 grid gap-6 sm:mt-12">
            <div className="rounded-[24px] border border-[#DEE6F3] bg-white px-5 py-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:px-6">
              <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-navy">
                Quelles tâches pouvons-nous confier ?
              </h2>
              <p className="mt-3 text-[15px] text-[#5E5E5C] leading-relaxed">
                Nous concevons des agents IA sur mesure pour les PME :
                prospection et qualification de leads, agent commercial, service
                client, agent vocal, gestion des e-mails, administratif,
                recrutement et assistant IA du dirigeant. Chaque agent est adapté
                à vos outils et à vos règles, pas à un modèle standard.
              </p>
            </div>

            <div className="rounded-[24px] border border-[#DEE6F3] bg-white px-5 py-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:px-6">
              <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-navy">
                Ce qui se passe après l’envoi
              </h2>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {ETAPES.map((etape, i) => (
                  <li key={etape} className="flex items-start gap-3 text-[14px] text-navy/72">
                    <span className="shrink-0 font-semibold text-navy">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{etape}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[15px] text-[#5E5E5C] leading-relaxed">
                Nous vous répondons sous 48 h maximum, souvent plus vite.
              </p>
            </div>

            <div className="rounded-[24px] border border-[#DEE6F3] bg-white px-5 py-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:px-6">
              <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-navy">
                Où nous intervenons
              </h2>
              <p className="mt-3 text-[15px] text-[#5E5E5C] leading-relaxed">
                Nantes et la Loire-Atlantique, partout en France et en Suisse.
                Notre agence est basée à Saint-Herblain, près de Nantes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
