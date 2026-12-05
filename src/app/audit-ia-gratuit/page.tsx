import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AGENTS } from "@/lib/agents";
import { AuditForm, ReserverButton } from "./audit-form";
import "@/styles/pages/agents-ia.css";

/**
 * Page « Audit IA gratuit » : brief Semchat du 5 décembre 2026, complété par les réponses
 * du propriétaire : gratuit et sans engagement, rien n'est vendu pendant l'échange ; environ
 * 30 minutes en visio ou par téléphone ; formulaire de 4 questions ; Sofiane rappelle pour caler
 * le créneau et mène l'entretien ; les pistes sont données pendant l'échange ; aucun accès aux
 * outils pendant l'audit.
 */
const URL_PAGE = "https://www.pulseoai.fr/audit-ia-gratuit";
const TITLE = "Audit IA gratuit PME : quelles tâches confier ? · PulseoAI";
const DESCRIPTION =
  "Un échange gratuit pour repérer les tâches de votre PME qu’un agent IA peut prendre en charge : questions, entretien, pistes concrètes.";
const H1 = "Audit IA gratuit : quelles tâches de votre PME confier à un agent ?";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/audit-ia-gratuit" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL_PAGE,
    siteName: "PulseoAI",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

/** Rend les liens écrits [libellé](/chemin). */
function withLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <Link key={i} href={m[2]}>
        {m[1]}
      </Link>
    ) : (
      part
    );
  });
}

/** Texte brut d'un texte à liens, pour le JSON-LD (identique à l'affichage, sans les liens). */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** Première phrase d'un texte de la page de l'agent (aucune reformulation). */
const premierePhrase = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};
/** La description de l'agent administratif est écrite pour Google : on prend la première phrase de son intro. */
const phraseAgent = (a: (typeof AGENTS)[number]) => {
  const p = premierePhrase(a.slug === "agent-administratif" ? a.intro : a.description);
  // Après « Nom de l'agent : », la phrase commence par une minuscule.
  return p.charAt(0).toLowerCase() + p.slice(1);
};

const APPORTS = [
  "La liste des tâches répétitives de votre entreprise qu’un agent IA peut prendre en charge.",
  "Un tri en trois niveaux : ce qu’un agent peut faire seul une fois que vous êtes en confiance, ce qui passe par votre validation, et ce qui reste humain.",
  "Une première piste pour commencer, sans engagement.",
];

const ETAPES = [
  {
    titre: "1. Quatre questions",
    texte:
      "Dans le formulaire de cette page : votre activité, les outils que vous utilisez, les tâches qui vous prennent le plus de temps et le nombre de salariés.",
  },
  {
    titre: "2. Un échange d’environ 30 minutes",
    texte:
      "Sofiane Aiche, co-fondateur de PulseoAI, vous recontacte sous 48 h maximum, souvent plus vite, pour caler un créneau. L’échange se fait en visio ou par téléphone, à partir de vos tâches réelles.",
  },
  {
    titre: "3. Des pistes données pendant l’échange",
    texte:
      "Vous repartez avec les tâches repérées, classées par ordre de mise en place, et une première piste pour commencer.",
  },
];

/** FAQ affichée et balisée avec le même texte. */
const FAQ = [
  {
    q: "Faut-il être technique pour participer ?",
    a: "Non. L’échange part de votre métier et de vos tâches, pas de votre informatique.",
  },
  {
    q: "Quelle différence avec le chiffrage en 7 questions ?",
    a: "Le [chiffrage en 7 questions](/chiffrage-agent-ia) sert à faire chiffrer un agent dont vous connaissez déjà la tâche. L’audit sert à choisir quelle tâche confier en premier.",
  },
  {
    q: "Mes données sont-elles protégées ?",
    a: "Pendant l’audit, vous ne nous ouvrez aucun accès à vos outils : on parle de vos tâches, pas de vos données. Pour la suite, les points à vérifier sont détaillés dans notre guide [agent IA et RGPD](/blog/agent-ia-rgpd-ai-act-pme).",
  },
  {
    q: "Comment réserver ?",
    a: "Remplissez le formulaire de cette page. Sofiane vous recontacte sous 48 h maximum, souvent plus vite, pour caler un échange d’environ 30 minutes, en visio ou par téléphone.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.pulseoai.fr" },
        { "@type": "ListItem", position: 2, name: "Audit IA gratuit", item: URL_PAGE },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
      })),
    },
  ],
};

export default function AuditIaGratuitPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="pa">
        <section className="pa-section pa-agent-hero">
          <div className="pa-inner">
            <nav aria-label="Fil d'Ariane">
              <ol className="pa-crumb">
                <li>
                  <Link href="/">Accueil</Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li className="pa-crumb-now">Audit IA gratuit</li>
              </ol>
            </nav>

            <h1 className="pa-h1 pa-h1-agent">{H1}</h1>
            <p className="pa-lead">
              Agence IA Nantes sur mesure, spécialisée pour les PME. Un échange d’environ 30 minutes, en visio ou
              par téléphone, pour lister les tâches de votre entreprise qu’un agent IA peut prendre en charge, et
              les trier par ordre de mise en place. Gratuit et sans engagement.
            </p>
            <div className="pa-actions">
              <ReserverButton />
              <Link href="/agents-ia" className="pa-btn pa-btn-ghost">
                <span>Voir les agents IA</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="pa-section pa-agent-body">
          <div className="pa-article">
            <div className="pa-article-block">
              <h2 className="pa-article-h2">Ce que l’audit vous apporte</h2>
              <ul className="pa-article-list">
                {APPORTS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="pa-article-text">
                Pour vous préparer, lisez notre guide sur{" "}
                <Link href="/blog/premier-agent-ia-quelle-tache-confier">la première tâche à confier à un agent IA</Link>.
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Le déroulé en trois étapes</h2>
              {ETAPES.map((e) => (
                <div key={e.titre} className="pa-article-sub">
                  <h3 className="pa-article-h3">{e.titre}</h3>
                  <p className="pa-article-text">{e.texte}</p>
                </div>
              ))}
              <p className="pa-article-text">
                L’échange se fait à distance : il est ouvert aux PME de Nantes et de Loire-Atlantique, de toute la
                France et de Suisse. Projet en Suisse ? Voir{" "}
                <Link href="/agent-ia-pme-suisse">ce qu’il faut vérifier avant de démarrer</Link>.
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Les tâches que nos agents peuvent prendre en charge</h2>
              <ul className="pa-article-list">
                {AGENTS.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/agents-ia/${a.slug}`}>{a.name}</Link> : {phraseAgent(a)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Ce que l’audit n’engage pas</h2>
              <p className="pa-article-text">
                L’audit est gratuit et sans engagement : rien n’est vendu pendant l’échange. Si une piste vous
                intéresse, la suite se décide plus tard, sur devis, après l’étude du projet. Pour estimer un projet
                dont vous connaissez déjà la tâche, passez par notre{" "}
                <Link href="/chiffrage-agent-ia">chiffrage en 7 questions</Link>.
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Questions fréquentes</h2>
              <div className="pa-faq">
                {FAQ.map((item) => (
                  <details key={item.q} className="pa-faq-item">
                    <summary>
                      <span>{item.q}</span>
                      <span className="pa-faq-sign" aria-hidden>
                        +
                      </span>
                    </summary>
                    <p className="pa-faq-answer">{withLinks(item.a)}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="reserver" className="pa-section pa-agent-links">
          <div className="pa-inner">
            <h2 className="pa-h2">Parlons de votre première tâche</h2>
            <p className="pa-lead">
              Répondez aux quatre questions et laissez vos coordonnées : Sofiane vous recontacte sous 48 h maximum,
              souvent plus vite, pour caler votre échange.
            </p>
            <AuditForm />
          </div>
        </section>
      </div>
    </>
  );
}
