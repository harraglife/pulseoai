import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, ExternalLink, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: { absolute: "Parler de votre projet d'agent IA · PulseoAI" },
  description:
    "Décrivez-nous la tâche à automatiser. Nous vous répondons sous 48 h maximum, souvent plus vite. Nantes, France et Suisse.",
  openGraph: {
    title: "Parler de votre projet d'agent IA · PulseoAI",
    description:
      "Décrivez-nous la tâche à automatiser. Nous vous répondons sous 48 h maximum, souvent plus vite. Nantes, France et Suisse.",
    url: "https://www.pulseoai.fr/contact",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parler de votre projet d'agent IA · PulseoAI",
    description:
      "Décrivez-nous la tâche à automatiser. Nous vous répondons sous 48 h maximum, souvent plus vite. Nantes, France et Suisse.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/contact" },
};

/** Les 4 etapes reprises de /agents-ia. */
const ETAPES = [
  "Vous nous décrivez la tâche",
  "On cadre le projet",
  "Nous construisons et livrons l'agent (environ un mois)",
  "Nous restons là : l’abonnement mensuel couvre la maintenance et les mises à jour",
];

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
              Une tâche répétitive à confier à un{" "}
              <span className="text-cyan">agent IA</span> ?
            </h1>
            <p className="mt-6 text-[15px] text-[#6B7280] leading-relaxed">
              Décrivez-nous la tâche qui vous prend du temps chaque semaine.
              Nous vous répondons sous 48 h maximum, souvent plus vite.
            </p>
          </div>

          <div className="mb-8 max-w-[780px] rounded-[24px] border border-[#DEE6F3] bg-white px-5 py-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:mb-10 sm:px-6">
            <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-navy">
              Ce qui se passe ensuite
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
          </div>

          {/* Two columns */}
          <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Left: form (3 cols) */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Right: contact info (2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact details */}
              <div className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:space-y-6 sm:p-8">
                <h2 className="text-lg font-bold text-navy">
                  Coordonnées
                </h2>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-cyan/10 p-2.5">
                    <Mail className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">Email</p>
                    <a
                      href="mailto:contact@pulseoai.fr"
                      className="text-navy font-medium hover:text-cyan transition-colors"
                    >
                      contact@pulseoai.fr
                    </a>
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
                    <MapPin className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">
                      Localisation
                    </p>
                    <p className="text-navy font-medium">17 rue Océane, 44800 Saint-Herblain, France</p>
                    <p className="mt-1 text-sm leading-5 text-navy/60">
                      Agence IA basée à Saint-Herblain, près de Nantes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-cyan/10 p-2.5">
                    <Phone className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy/60">
                      Téléphone
                    </p>
                    <a
                      href="tel:+33695771783"
                      className="text-navy font-medium hover:text-cyan transition-colors"
                    >
                      06 95 77 17 83
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
