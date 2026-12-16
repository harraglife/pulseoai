import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { LionField } from "@/components/lion/lion-field";
import "@/styles/lion/pages/a-propos.css";

const TITLE = "Agence IA Nantes pour PME · Agents IA sur mesure · PulseoAI";
const DESCRIPTION =
  "PulseoAI, agence IA à Nantes, cofondée par Romain Duclos et Sofiane Aiche : agents IA sur mesure pour PME, en France et en Suisse.";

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
    jobTitle: "Co-fondateur",
    url: PAGE_URL,
    image: "https://www.pulseoai.fr/team/romain.jpg",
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
    icon: ["#######", "#.#.#.#", "#.#.#.#", "#.....#", "#######", ".......", "......."],
    title: "Une tâche, un agent",
    text: "Chaque agent est conçu pour une tâche précise de votre entreprise, selon vos règles et vos outils.",
  },
  {
    icon: ["##.##.#", "##.##.#", ".......", "##.##.#", "##.##.#", ".......", "##.##.#"],
    title: "Dans vos outils",
    text: "L’agent travaille dans les outils de votre entreprise, avec les accès que vous lui donnez, et vous pouvez les retirer à tout moment.",
  },
  {
    icon: ["..###..", ".#...#.", ".#...#.", "#######", "###.###", "###.###", "#######"],
    title: "Vous gardez la main",
    text: "Au démarrage, les actions sensibles passent par votre validation, puis l’agent gagne en autonomie une fois que vous êtes en confiance. Vos données restent sur des serveurs sécurisés dont vous gardez le contrôle.",
  },
];

const methodCards = [
  {
    title: "Vous nous contactez",
    text: "On échange sur votre quotidien et ce qui vous fait perdre du temps.",
  },
  {
    title: "On cadre le projet",
    text: "On identifie le bon premier cas, celui qui a le plus d’impact et le moins de risque. On définit ce que l’agent fait seul et ce qu’il vous soumet.",
  },
  {
    title: "Nous construisons et livrons",
    text: "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils. Vous relisez ses premières sorties et on ajuste avant de lui laisser la main.",
  },
  {
    title: "Nous restons là",
    text: "Un abonnement mensuel couvre la maintenance, les mises à jour et les modifications au fil du temps. Un agent vit avec votre entreprise, il évolue avec elle.",
  },
];

const founderCards = [
  {
    name: "Romain Duclos",
    role: "Co-fondateur",
    photo: "/team/romain.jpg",
    photoAlt: "Portrait de Romain Duclos, co-fondateur de PulseoAI",
    objectPosition: "50% 30%",
    text: "Romain a cofondé PulseoAI.",
    linkedin: "https://fr.linkedin.com/in/romaindcl",
  },
  {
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


/** Icône pixel 7 x 7 (décorative) : chaque « # » est une case qui s'allume à l'entrée dans l'écran. */
function Px({ rows }: { rows: string[] }) {
  return (
    <svg className="px" viewBox="0 0 7 7" aria-hidden="true" focusable="false">
      {rows.flatMap((row, y) =>
        row.split("").map((c, x) =>
          c === "#" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" style={{ "--d": `${(x + y) * 28}ms` } as CSSProperties} />
          ) : null,
        ),
      )}
    </svg>
  );
}

const rd = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

export default function AProposPage() {
  return (
    <div className="pg-ap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* ---------------------------- BANDEAU ---------------------------- */}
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
              <li>À propos</li>
            </ol>
          </nav>

          <h1 className="h1">
            PulseoAI conçoit des{" "}
            <span className="kw">agents IA sur mesure</span> pour les PME.
          </h1>

          <p className="lead">
            PulseoAI : agence IA Nantes sur mesure, spécialisée pour les PME. Nous sommes une agence IA basée à Saint-Herblain, près de Nantes. Nous concevons des agents IA qui prennent en charge les tâches répétitives des PME, partout en France et en Suisse. PulseoAI est en activité et accepte de nouveaux projets.
          </p>

          <div className="badges pg-ap__chips">
            <span className="badge badge--dot">Nantes, France, Suisse</span>
            <span className="badge badge--dot">Agents IA sur mesure</span>
            <span className="badge badge--dot">Tous secteurs</span>
            <span className="badge badge--dot">Maintenance incluse</span>
          </div>

          <div className="btns">
            <Link href="/contact" className="btn btn--acc">
              Parler de mon projet
            </Link>
            <Link href="/agents-ia" className="btn btn--ghost">
              Découvrir nos agents IA
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------ POURQUOI PULSEOAI -------------------- */}
      <section className="sec sec--tight pg-ap__first">
        <div className="wrap">
          <div className="sec__head">
            <p className="sec__label">Le constat</p>
            <h2 className="h2" data-reveal>
              Le déclic : vos équipes passent trop de temps sur des{" "}
              <span className="kw">tâches répétitives</span>.
            </h2>
            <p className="lead" data-reveal style={rd(80)}>
              Relancer les devis, répondre aux mêmes questions, trier les e-mails, saisir les mêmes informations : ces tâches reviennent chaque jour et prennent le temps de vos équipes.
            </p>
            <p className="lead" data-reveal style={rd(120)}>
              Un agent IA peut les prendre en charge de bout en bout, selon vos règles et vos outils.
            </p>
          </div>

          <div className="cards is-wide pg-ap__cards">
            {whyCards.map((card, i) => (
              <div key={card.title} className="card px-lit" data-reveal style={rd(i * 80)}>
                <span className="card__ico" aria-hidden="true" data-n={String(i + 1).padStart(2, "0")}>
                  <Px rows={card.icon} />
                </span>
                <h3>
                  <span>{card.title}</span>
                </h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------- MISSION ------------------------- */}
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="sec__head">
            <p className="sec__label">Notre mission</p>
            <h2 className="h2" data-reveal>
              <span className="kw">Libérer du temps</span> à vos équipes.
            </h2>
            <p className="lead" data-reveal style={rd(80)}>
              Notre mission est de concevoir avec vous des agents IA qui prennent en charge les tâches répétitives de votre entreprise, puis de les faire évoluer avec elle.
            </p>
            <p className="lead" data-reveal style={rd(120)}>
              Basés à Saint-Herblain, près de Nantes, nous intervenons en Loire-Atlantique, partout en France et en Suisse.
            </p>
          </div>

          <div className="is-wide">
            <div className="card card--sheet pg-ap__agents" data-reveal>
              <h3>
                <span>Les agents que nous concevons</span>
              </h3>
              <p>Huit agents, chacun dédié à une partie de votre activité.</p>
              <ul className="pg-ap__agent-list">
                {agents.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.name}</Link>
                  </li>
                ))}
              </ul>
              <p className="pg-ap__all">
                <Link href="/agents-ia" className="more">Tous les agents IA</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- MÉTHODE --------------------------- */}
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="sec__head">
            <p className="sec__label">Méthode · 4 étapes</p>
            <h2 className="h2" data-reveal>
              Une méthode claire, du{" "}
              <span className="kw">premier échange</span> à la maintenance.
            </h2>
          </div>

          <div className="is-col pg-ap__steps">
            {methodCards.map((card, i) => (
              <div key={card.title} className="pg-ap__step" data-reveal style={rd(i * 70)}>
                <h3>
                  <span>{card.title}</span>
                </h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>

          <div className="is-col">
            <p className="note note--acc pg-ap__budget" data-reveal>
              Le budget est fixé avec vous avant le lancement, pour chaque agent.
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------- ÉQUIPE -------------------------- */}
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="sec__head">
            <p className="sec__label">L’équipe</p>
            <h2 className="h2" data-reveal>
              Deux profils, une même conviction :{" "}
              <span className="kw">un agent IA</span> doit faire gagner du temps à votre entreprise.
            </h2>
            <p className="lead" data-reveal style={rd(80)}>
              PulseoAI a été cofondé par Romain Duclos et Sofiane Aiche, avec une approche simple : rendre les agents IA compréhensibles et utiles à votre entreprise.
            </p>
          </div>

          <div className="pg-ap__team">
            {founderCards.map((member, i) => (
              <div key={member.name} className="pg-ap__person" data-reveal style={rd(i * 90)}>
                <div className="pg-ap__who">
                  <div className="pg-ap__photo">
                    <Image
                      src={member.photo}
                      alt={member.photoAlt}
                      width={256}
                      height={256}
                      sizes="(max-width: 767px) 132px, 150px"
                      loading="lazy"
                      style={{ objectPosition: member.objectPosition as CSSProperties["objectPosition"] }}
                    />
                  </div>
                  <div className="pg-ap__id">
                    <h3 className="pg-ap__name">{member.name}</h3>
                    <p className="pg-ap__role">{member.role}</p>
                  </div>
                </div>
                <p className="pg-ap__bio">{member.text}</p>
                {member.focus && <p className="pg-ap__focus">{member.focus}</p>}
                <p className="pg-ap__links">
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="ul">
                    Profil LinkedIn de {member.name}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------- NOUS JOINDRE ------------------------ */}
      <section className="sec sec--tight" aria-labelledby="nous-joindre">
        <div className="wrap is-col">
          <p className="sec__label">Saint-Herblain · Nantes</p>
          <h2 id="nous-joindre" className="h2" data-reveal>
            Nous <span className="kw">joindre</span>
          </h2>
          <address className="pg-ap__address" data-reveal style={rd(80)}>
            <a href="mailto:contact@pulseoai.fr" className="ul">contact@pulseoai.fr</a>
            <br />
            <a href="tel:+33695771783" className="ul">06 95 77 17 83</a>
            <br />
            17 rue Océane, 44800 Saint-Herblain
          </address>
          <div className="btns">
            <Link href="/contact" className="btn btn--acc">
              Parler de mon projet
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------- SECTEURS ------------------------- */}
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="sec__head pg-ap__sectors-head">
            <p className="sec__label">Secteurs</p>
            <h2 className="h2" data-reveal>
              Des agents IA pensés pour{" "}
              <span className="kw">tous les secteurs</span>.
            </h2>
            <p className="lead" data-reveal style={rd(80)}>
              PulseoAI a construit une partie de son expérience avec des hôtels. Aujourd’hui, nos agents IA s’adressent aux PME de tous les secteurs.
            </p>
          </div>

          <div className="is-col">
            <div className="pg-ap__sectors" data-reveal>
              {sectors.map((sector) => (
                <span key={sector}>{sector}</span>
              ))}
            </div>
          </div>

          <div className="is-col">
            <p className="lead pg-ap__after" data-reveal>
              Chaque métier a ses propres tâches, ses outils et ses règles. Notre travail consiste à adapter l’agent à votre réalité.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------- FORMULAIRE + AGENTS IA -------------------- */}
      <section className="sec sec--tight pg-ap__cta">
        <div className="wrap">
          <div className="sec__head pg-ap__cta-head">
            <h2 className="h2" data-reveal>
              Une tâche répétitive à confier à un{" "}
              <span className="kw">agent IA</span> ?
            </h2>
            <p className="lead" data-reveal style={rd(80)}>
              Décrivez-nous la tâche qui vous prend du temps chaque semaine. Nous vous répondons sous 48 h maximum, souvent plus vite.
            </p>
          </div>

          <div className="is-wide pg-ap__form">
            <ContactForm />
          </div>

          <div className="sec__foot">
            <Link href="/agents-ia" className="btn btn--ghost">
              Recruter mon agent IA
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
