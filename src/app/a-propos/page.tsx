import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import "@/styles/pages/a-propos.css";

const TITLE = "Agence IA Nantes pour PME · Agents IA sur mesure · PulseoAI";
const DESCRIPTION =
  "PulseoAI, agence IA à Nantes, est portée par Romain Duclos et Sofiane Aiche : agents IA sur mesure pour PME, en France et en Suisse.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.pulseoai.fr/a-propos",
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
  alternates: { canonical: "/a-propos" },
};

const jsonLdBreadcrumb = {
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
      name: "À propos",
      item: "https://www.pulseoai.fr/a-propos",
    },
  ],
};

const PAGE_URL = "https://www.pulseoai.fr/a-propos";

const personJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${PAGE_URL}#romain-duclos`,
    name: "Romain Duclos",
    jobTitle: "Co-fondateur, stratégie",
    url: PAGE_URL,
    image: "https://www.pulseoai.fr/team/romain.jpg",
    worksFor: {
      "@id": "https://www.pulseoai.fr/#organization",
    },
    sameAs: ["https://fr.linkedin.com/in/romaindcl"],
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${PAGE_URL}#sofiane-aiche`,
    name: "Sofiane Aiche",
    jobTitle: "Co-fondateur, relation client et accompagnement",
    url: PAGE_URL,
    image: "https://www.pulseoai.fr/team/sofiane.png",
    worksFor: {
      "@id": "https://www.pulseoai.fr/#organization",
    },
    sameAs: ["https://www.linkedin.com/in/sofiane-aiche-0ab833277/"],
  },
];

const whyCards = [
  {
    k: "ap-k1",
    title: "Une tâche, un agent",
    text: "Chaque agent est conçu pour une tâche précise de votre entreprise, selon vos règles et vos outils.",
  },
  {
    k: "ap-k2",
    title: "Dans vos outils",
    text: "L’agent travaille dans les outils de votre entreprise, avec les accès que vous lui donnez, et vous pouvez les retirer à tout moment.",
  },
  {
    k: "ap-k3",
    title: "Vous gardez la main",
    text: "Au démarrage, les actions sensibles passent par votre validation, puis l’agent gagne en autonomie une fois que vous êtes en confiance. Vos données restent sur des serveurs sécurisés dont vous gardez le contrôle.",
  },
];

const methodCards = [
  {
    k: "ap-k1",
    title: "Vous nous contactez",
    text: "On échange sur votre quotidien et ce qui vous fait perdre du temps.",
  },
  {
    k: "ap-k2",
    title: "On cadre le projet",
    text: "On identifie le bon premier cas, celui qui a le plus d’impact et le moins de risque. On définit ce que l’agent fait seul et ce qu’il vous soumet.",
  },
  {
    k: "ap-k3",
    title: "Nous construisons et livrons",
    text: "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils. Vous relisez ses premières sorties et on ajuste avant de lui laisser la main.",
  },
  {
    k: "ap-k4",
    title: "Nous restons là",
    text: "Un abonnement mensuel couvre la maintenance, les mises à jour et les modifications au fil du temps. Un agent vit avec votre entreprise, il évolue avec elle.",
  },
];

const founderCards = [
  {
    k: "ap-k5",
    name: "Romain Duclos",
    role: "Co-fondateur · stratégie",
    photo: "/team/romain.jpg",
    photoAlt: "Portrait de Romain Duclos, co-fondateur de PulseoAI",
    objectPosition: "50% 30%",
    text: "Romain a cofondé PulseoAI et en pilote la stratégie.",
    focus: "Focus : stratégie et vision de l’agence.",
    linkedin: "https://fr.linkedin.com/in/romaindcl",
  },
  {
    k: "ap-k6",
    name: "Sofiane Aiche",
    role: "Co-fondateur · relation client & accompagnement",
    photo: "/team/sofiane.png",
    photoAlt: "Portrait de Sofiane Aiche, co-fondateur de PulseoAI",
    objectPosition: "50% 35%",
    text: "Sofiane accompagne les entreprises dans la compréhension des enjeux, le cadrage des besoins et le suivi des actions. Son rôle est de transformer un sujet technique en plan d’action clair, lisible et exploitable.",
    focus: "Focus : client, pédagogie, suivi, déploiement.",
    linkedin: "https://www.linkedin.com/in/sofiane-aiche-0ab833277/",
  },
];

const sectors = [
  "Hôtels",
  "Restaurants",
  "Commerces locaux",
  "PME",
  "Services B2B",
  "Marques e-commerce",
];

const agents = [
  { name: "Agent de prospection", href: "/agents-ia/agent-prospection" },
  { name: "Assistant IA du dirigeant", href: "/agents-ia/assistant-dirigeant" },
  { name: "Agent commercial", href: "/agents-ia/agent-commercial" },
  { name: "Agent service client", href: "/agents-ia/agent-service-client" },
  { name: "Agent administratif", href: "/agents-ia/agent-administratif" },
  { name: "Agent e-mails", href: "/agents-ia/agent-emails" },
  { name: "Agent de recrutement", href: "/agents-ia/agent-recrutement" },
  { name: "Agent vocal", href: "/agents-ia/agent-vocal" },
];


export default function AProposPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* ---------------------------- HERO ---------------------------- */}
      <section className="ap ap-hero">
        <div className="ap-inner">
          <nav aria-label="Fil d'Ariane">
            <ol className="ap-crumb">
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li className="ap-crumb-now">À propos</li>
            </ol>
          </nav>

          <h1>
            PulseoAI conçoit des{" "}
            <span className="ap-m ap-m2">agents IA sur mesure</span> pour les PME.
          </h1>

          <p className="ap-lead">
            Nous sommes une agence IA basée à Saint-Herblain, près de Nantes. Nous concevons des agents IA qui prennent en charge les tâches répétitives des PME, partout en France et en Suisse.
          </p>

          <div className="ap-chips">
            <span className="ap-chip">Nantes, France, Suisse</span>
            <span className="ap-chip">Agents IA sur mesure</span>
            <span className="ap-chip">Tous secteurs</span>
            <span className="ap-chip">Maintenance incluse</span>
          </div>

          <div className="ap-cta">
            <Link href="/contact" className="ap-btn ap-btn-1">
              Parler de mon projet
            </Link>
            <Link href="/agents-ia" className="ap-btn ap-btn-2">
              Découvrir nos agents IA
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------ POURQUOI PULSEOAI -------------------- */}
      <section className="ap">
        <div className="ap-inner">
          <h2>
            Le déclic : vos équipes passent trop de temps sur des{" "}
            <span className="ap-m ap-m3">tâches répétitives</span>.
          </h2>
          <p className="ap-lead">
            Relancer les devis, répondre aux mêmes questions, trier les e-mails, saisir les mêmes informations : ces tâches reviennent chaque jour et prennent le temps de vos équipes.
          </p>
          <p className="ap-lead">
            Un agent IA peut les prendre en charge de bout en bout, selon vos règles et vos outils.
          </p>
        </div>

        <div className="ap-grid ap-grid-3">
          {whyCards.map((card) => (
            <div key={card.title} className={`ap-card ${card.k}`}>
              <h3>
                <span>{card.title}</span>
              </h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------------------- MISSION ------------------------- */}
      <section className="ap">
        <div className="ap-inner">
          <h2>
            <span className="ap-m ap-m4">Libérer du temps</span> à vos équipes.
          </h2>
          <p className="ap-lead">
            Notre mission est de concevoir avec vous des agents IA qui prennent en charge les tâches répétitives de votre entreprise, puis de les faire évoluer avec elle.
          </p>
          <p className="ap-lead">
            Basés à Saint-Herblain, près de Nantes, nous intervenons en Loire-Atlantique, partout en France et en Suisse.
          </p>
        </div>

        <div className="ap-solo">
          <div className="ap-card ap-k4">
            <h3>
              <span>Les agents que nous concevons</span>
            </h3>
            <p>Huit agents, chacun dédié à une partie de votre activité.</p>
            <ul className="ap-list">
              {agents.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </ul>
            <p className="ap-all-agents">
              <Link href="/agents-ia">Tous les agents IA</Link>
            </p>
          </div>
        </div>
      </section>

      {/* --------------------------- MÉTHODE --------------------------- */}
      <section className="ap">
        <div className="ap-inner">
          <h2>
            Une méthode claire, du{" "}
            <span className="ap-m ap-m5">premier échange</span> à la maintenance.
          </h2>
        </div>

        <div className="ap-grid ap-grid-4">
          {methodCards.map((card) => (
            <div key={card.title} className={`ap-card ${card.k}`}>
              <h3>
                <span>{card.title}</span>
              </h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>

        <div className="ap-inner">
          <p className="ap-note">
            Le budget est fixé avec vous avant le lancement, pour chaque agent.
          </p>
        </div>
      </section>

      {/* ----------------------------- ÉQUIPE -------------------------- */}
      <section className="ap">
        <div className="ap-inner">
          <h2>
            Deux profils, une même conviction :{" "}
            <span className="ap-m ap-m6">un agent IA</span> doit faire gagner du temps à votre entreprise.
          </h2>
          <p className="ap-lead">
            PulseoAI est porté par Romain Duclos et Sofiane Aiche, avec une approche simple : rendre les agents IA compréhensibles et utiles à votre entreprise.
          </p>
        </div>

        <div className="ap-grid">
          {founderCards.map((member) => (
            <div key={member.name} className={`ap-card ${member.k}`}>
              <div className="ap-who">
                <div className="ap-photo">
                  <Image
                    src={member.photo}
                    alt={member.photoAlt}
                    width={68}
                    height={68}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: member.objectPosition as CSSProperties["objectPosition"] }}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="ap-name">{member.name}</h3>
                  <p className="ap-role">{member.role}</p>
                </div>
              </div>
              <p>{member.text}</p>
              <p className="ap-focus">{member.focus}</p>
              <p className="ap-linkedin">
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                  Profil LinkedIn de {member.name}
                </a>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------- NOUS JOINDRE ------------------------ */}
      <section className="ap" aria-labelledby="nous-joindre">
        <div className="ap-inner">
          <h2 id="nous-joindre">
            Nous <span className="ap-m ap-m3">joindre</span>
          </h2>
          <address className="ap-note ap-contact">
            <a href="mailto:contact@pulseoai.fr">contact@pulseoai.fr</a>
            <br />
            <a href="tel:+33695771783">06 95 77 17 83</a>
            <br />
            17 rue Océane, 44800 Saint-Herblain
          </address>
          <div className="ap-cta">
            <Link href="/contact" className="ap-btn ap-btn-1">
              Parler de mon projet
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------- SECTEURS ------------------------- */}
      <section className="ap">
        <div className="ap-inner">
          <h2>
            Des agents IA pensés pour{" "}
            <span className="ap-m ap-m7">tous les secteurs</span>.
          </h2>
          <p className="ap-lead">
            PulseoAI a construit une partie de son expérience avec des hôtels. Aujourd’hui, nos agents IA s’adressent aux PME de tous les secteurs.
          </p>
        </div>

        <div className="ap-solo">
          <div className="ap-card ap-k7">
            <div className="ap-sectors">
              {sectors.map((sector) => (
                <span key={sector}>{sector}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="ap-inner">
          <p className="ap-lead">
            Chaque métier a ses propres tâches, ses outils et ses règles. Notre travail consiste à adapter l’agent à votre réalité.
          </p>
        </div>
      </section>

      {/* ------------------- FORMULAIRE + AGENTS IA -------------------- */}
      <section className="ap">
        <div className="ap-form-head">
          <Image
            sizes="(max-width: 767px) 200px, 420px"
            src="/illustrations/VHl73R9s.png"
            alt="Mascotte lion qui invite à parler de votre projet"
            width={1536}
            height={1536}
            loading="lazy"
            className="ap-lion"
          />
          <h2>
            Une tâche répétitive à confier à un{" "}
            <span className="ap-m ap-m1">agent IA</span> ?
          </h2>
          <p className="ap-lead">
            Décrivez-nous la tâche qui vous prend du temps chaque semaine. Nous vous répondons sous 48 h maximum, souvent plus vite.
          </p>
        </div>

        <div className="ap-form-wrap">
          <ContactForm />
        </div>

        <div className="ap-after-form">
          <Link href="/agents-ia" className="ap-btn ap-btn-2">
            Recruter mon agent IA
          </Link>
        </div>
      </section>
    </>
  );
}
