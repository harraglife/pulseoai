import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "@/styles/lion/pages/home.css";
import { AvisBandeau } from "@/components/avis-bandeau";
import { HeroStepForm } from "@/components/hero-step-form";
import { HeroLion } from "@/components/lion/hero/hero-lion";
import { LionDefs } from "@/components/lion/hero/lion-defs";
import { ENTRANCE_SCRIPT } from "@/components/lion/hero/entrance";
import { HomeFx } from "@/components/lion/home/home-fx";
import { Px, type PxName } from "@/components/lion/home/pixels";
import { Viz1, Viz2, Viz3, Viz4 } from "@/components/lion/home/viz";

/**
 * PAGE D'ACCUEIL
 *
 * Refonte « lion » (maquette 8-lion v5, teinte papier) : même contenu, même ordre, seule la mise en forme change.
 * Passe par src/app/layout.tsx : conserve le Header et le Footer du site.
 * Décor (lion WebGL, champ de lettres, schémas, visuels) : aria-hidden, sans aucun texte HTML.
 */

export const metadata: Metadata = {
  title: { absolute: "Agence IA Nantes sur mesure, spécialisée pour les PME" },
  description:
    "Agence IA Nantes sur mesure pour PME : agents IA de prospection, service client, e-mails et recrutement. Nantes, France, Suisse.",
  openGraph: {
    title: "Agence IA Nantes sur mesure, spécialisée pour les PME",
    description:
      "Agence IA Nantes sur mesure pour PME : agents IA de prospection, service client, e-mails et recrutement. Nantes, France, Suisse.",
    url: "https://www.pulseoai.fr",
    siteName: "PulseoAI",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PulseoAI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agence IA Nantes sur mesure, spécialisée pour les PME",
    description:
      "Agence IA Nantes sur mesure pour PME : agents IA de prospection, service client, e-mails et recrutement. Nantes, France, Suisse.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/" },
};

/** Rend les liens écrits [libellé](/chemin). */
function withLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <Link key={i} href={m[2]} className="ul">
        {m[1]}
      </Link>
    ) : (
      part
    );
  });
}

/** Texte brut d'un texte à liens, pour le JSON-LD (identique à l'affichage, sans les liens). */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** FAQ affichee en bas de page, source unique du balisage FAQPage. */
const HOME_FAQ = [
  {
    q: "Qu’est-ce qu’un agent IA ?",
    a: "Un programme qui prend en charge une tâche répétitive de votre entreprise, de bout en bout, selon vos règles et vos outils. Contrairement à un chatbot, qui attend qu’on lui parle, l’agent se déclenche quand une demande arrive et agit dans vos outils : voir [agent IA ou chatbot](/blog/agent-ia-vs-chatbot-difference-pme).",
  },
  {
    q: "Combien coûte un agent IA pour une PME ?",
    a: "Le prix dépend de la tâche et de son périmètre. Le budget est fixé avec vous sur devis, après l’étude du projet, puis un abonnement mensuel couvre la maintenance, les mises à jour et les modifications. Les postes de coût sont détaillés dans notre guide [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme).",
  },
  {
    q: "Mes données sont-elles en sécurité ?",
    a: "Selon le projet, vos données sont hébergées le plus souvent en France, en Suisse ou dans l’Union européenne, et les services d’IA que nous utilisons n’entraînent pas leurs modèles sur vos données. L’agent travaille dans les outils de votre entreprise, avec les accès que vous lui donnez, et vous pouvez les retirer à tout moment. Au démarrage, les actions sensibles passent par votre validation, puis l’agent gagne en autonomie une fois que vous êtes en confiance.",
  },
  {
    q: "Combien de temps faut-il pour mettre en place un agent ?",
    a: "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils. Ce mois sert au cadrage, aux accès, à la construction et aux tests sur vos vrais dossiers.",
  },
  {
    q: "Vous déplacez-vous à Nantes ?",
    a: "Oui. Nous sommes basés à Saint-Herblain et nous nous déplaçons dans toute la métropole nantaise et en Loire-Atlantique, comme partout en France.",
  },
  {
    q: "Intervenez-vous partout en France ?",
    a: "Oui. Nous sommes basés à Saint-Herblain, à côté de Nantes, et nous nous déplaçons partout en France. Nous travaillons aussi à distance, en visio, par téléphone et par e-mail, comme avec les entreprises suisses.",
  },
  {
    q: "Avec quels outils un agent IA peut-il travailler ?",
    a: "Avec ceux que vous utilisez déjà, s’ils ont une interface de connexion : messagerie comme Gmail ou Outlook, CRM comme HubSpot, Pipedrive, Sellsy ou Odoo, agenda, facturation comme Pennylane ou Qonto. La liste complète est sur notre page [agent IA et vos outils](/agents-ia/outils-connectes).",
  },
  {
    q: "Par où commencer si je ne sais pas quelle tâche confier ?",
    a: "Par un [audit IA gratuit](/audit-ia-gratuit) : un échange d’environ 30 minutes pour repérer les tâches qu’un agent peut prendre en charge, gratuit et sans engagement.",
  },
  {
    q: "Comment choisir une agence d’agents IA pour sa PME ?",
    a: "Demandez-lui ce que l’agent fera seul et ce qu’il vous soumettra, qui le maintient après la livraison et le détail de son devis. Notre guide [comment choisir une agence d’agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) liste les questions à poser.",
  },
] as const;

const homeBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.pulseoai.fr" },
  ],
};

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
  })),
};

/** Délais des révélations et des animations (propriétés CSS personnalisées). */
const d = (name: string, ms: number) => ({ [name]: ms + "ms" }) as CSSProperties;

/** Icône pixel de chaque carte d'agent (même ordre que les cartes). */
const AGENT_ICONS: PxName[] = ["prospection", "commercial", "chat", "vocal", "mail", "doc", "person", "agenda"];

/** H1 : texte identique à la page d'origine ; découpé en mots par le script d'entrée, jamais par le serveur. */
const H1_HTML =
  '<span><span class="kw">Agence IA</span></span> Nantes sur mesure, spécialisée pour les <span><span class="kw">PME</span></span>';

export default function Home() {
  return (
    <div className="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeBreadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <LionDefs />

      {/* barre d'étapes collante et pastille du rail (décor, textes en CSS) */}
      <div className="stepbar" aria-hidden="true" data-stepbar>
        <div className="wrap stepbar__in">
          <span data-n="01" />
          <span data-n="02" />
          <span data-n="03" />
          <span data-n="04" />
          <i />
        </div>
      </div>
      <div className="pastille" aria-hidden="true" data-pastille data-s="0" data-n="">
        <Px name="compass" i={0} />
        <Px name="chat" i={1} />
        <Px name="pencil" i={2} />
        <Px name="plug" i={3} />
        <Px name="eye" i={4} />
      </div>

      {/* ---------- HERO : la scène du lion ---------- */}
      <section className="hero" aria-labelledby="titre-principal">
        <div className="stage lion-attente" data-stage suppressHydrationWarning>
          <div className="lion-box" data-lion-box aria-hidden="true">
            <div className="lion-static" data-lion-static>
              {/* gravure du lion fixe : variantes en niveaux de gris, zone toujours masquée aplatie (le filtre papier ne lit
                  que la luminance : même rendu), AVIF ou WebP ; le WebGL garde ses .webp en couleur (lion.ts) */}
              <picture>
                <source media="(max-width: 767px)" srcSet="/lion/lion-satisfait-820-gris.avif" type="image/avif" />
                <source media="(max-width: 767px)" srcSet="/lion/lion-satisfait-820-gris.webp" type="image/webp" />
                <source srcSet="/lion/lion-satisfait-1254-gris.avif" type="image/avif" />
                <img
                  className="lion-static__plate"
                  src="/lion/lion-satisfait-1254.webp"
                  alt=""
                  width={1254}
                  height={1254}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              {/* eslint-disable-next-line @next/next/no-img-element -- visage grognon décoratif */}
              <img
                className="lion-static__gro"
                src="/lion/lion-grognon-visage-gris.webp"
                alt=""
                width={420}
                height={420}
                decoding="async"
              />
              <svg className="gsvg" viewBox="0 0 1254 1254" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
                <g className="gsvg__g">
                  <use href="#gGoggles" />
                </g>
              </svg>
            </div>
          </div>
          <div className="stage__veil stage__veil--warm" aria-hidden="true" />
          <div className="stage__veil stage__veil--cool" aria-hidden="true" />
          <div className="stage__sweep" aria-hidden="true" />
          <div className="stage__vignette" aria-hidden="true" />
          <div className="stage__flash" aria-hidden="true" data-flash />
          <HeroLion />

          <div className="stage__copy wrap">
            <h1
              className="h1 h1--hero"
              id="titre-principal"
              data-split
              suppressHydrationWarning
              dangerouslySetInnerHTML={{ __html: H1_HTML }}
            />

            <p className="hero__lead hero-in" style={d("--hd", 520)} suppressHydrationWarning>
              Des agents IA conçus avec vous, qui prennent en charge les tâches
              répétitives de votre entreprise. À Nantes et partout en France.
            </p>

            <div className="hero__actions hero-in" style={d("--hd", 660)} suppressHydrationWarning>
              <a href="/contact" className="btn btn--solid btn--acc">
                Parler de mon projet
              </a>{" "}
              <Link href="/agents-ia" className="btn btn--ghost">
                Recruter mon agent IA
              </Link>
            </div>
            <div className="hero__aside hero-in" style={d("--hd", 800)} aria-hidden="true" suppressHydrationWarning />
          </div>
          <script dangerouslySetInnerHTML={{ __html: ENTRANCE_SCRIPT }} />
        </div>

        <div className="wrap hero__below">
          <AvisBandeau />

          {/* formulaire en 3 étapes */}
          <div className="qcard" data-reveal>
            <HeroStepForm />
          </div>

          <ul className="guar px-lit" aria-label="Nos engagements" data-reveal style={d("--rd", 80)}>
            <li><span>Plus de <span className="px-n">40</span> entreprises accompagnées sur l’IA</span></li>
            <li><span>Réponse sous <span className="px-n">48 h</span> maximum</span></li>
            <li><span>Audit IA gratuit et sans engagement</span></li>
            <li><span>Devis avant tout lancement</span></li>
            <li><span>Agent testé avant sa mise en service</span></li>
            <li><span>En place en <span className="px-n">un mois</span> environ</span></li>
            <li><span>Accès retirables à tout moment</span></li>
            <li><span>Données en France, en Suisse ou dans l’UE selon le projet</span></li>
          </ul>

          <p className="brief" data-reveal style={d("--rd", 140)}>
            <strong>En bref.</strong> PulseoAI est une agence IA basée à Saint-Herblain, dans la métropole
            nantaise, qui travaille avec des PME à Nantes, en Loire-Atlantique et partout en France. Nous concevons des agents IA sur mesure pour les PME : chaque agent prend en charge une
            tâche répétitive précise, comme relancer des devis, trier des e-mails ou répondre aux clients,
            directement dans vos outils. Au démarrage, vous validez ce qu’il prépare ; une fois en confiance, il
            agit seul. Comptez environ un mois entre le premier échange et un agent qui tourne. Nous avons déjà
            accompagné plus de 40 entreprises sur l’IA.
          </p>
        </div>
      </section>

      <div className="flow" data-flow>
        <div className="rail" aria-hidden="true" data-rail>
          <div className="rail__fill" />
        </div>

        {/* ---------- SECTION TACHES REPETITIVES : du bruit à l'ordre ---------- */}
        <section className="sec pain" aria-labelledby="t-pain" data-surface="dark">
          <div className="wrap pain__grid">
            <div className="pain__text">
              <p className="sec__label">Le constat</p>
              <h2 className="h2" id="t-pain" data-reveal>
                Vos équipes passent trop de temps sur des{" "}
                <span className="kw">tâches répétitives</span>{" "}
                ?
              </h2>
              <p className="lead" data-reveal style={d("--rd", 80)}>
                Relancer les devis, répondre aux mêmes questions, trier les
                e-mails, saisir les mêmes informations : ces tâches reviennent
                chaque jour et prennent le temps de vos équipes.
              </p>
              <p className="txt" data-reveal style={d("--rd", 140)}>
                Un <Link className="ul" href="/blog/agent-ia-sur-mesure-pme">agent IA sur mesure pour PME</Link> les prend en charge de
                bout en bout, selon vos règles. Ce n’est pas
                un chatbot qui attend qu’on lui parle : il se déclenche quand une demande arrive et agit dans votre
                messagerie, votre CRM ou votre logiciel de devis.{" "}
                <Link className="ul" href="/blog/agent-ia-vs-chatbot-difference-pme">Voir la différence entre un agent IA et un chatbot</Link>.
              </p>
            </div>
            <div className="wall" aria-hidden="true" data-wall data-reveal style={d("--rd", 120)}>
              <canvas />
            </div>
          </div>
        </section>

        {/* ---------- SECTION METHODE : schéma et 4 étapes ---------- */}
        <section className="how" aria-labelledby="t-how">
          <div className="surface-light" data-surface="light">
            <div className="wrap how__head sec__head">
              <div>
                <p className="sec__label">Méthode · 4 étapes</p>
                <h2 className="h2" id="t-how" data-reveal>
                  Comment ça <span className="kw">marche</span> ?
                </h2>
              </div>
              <p className="lead" data-reveal style={d("--rd", 100)}>
                Quatre étapes, du premier échange à un agent qui travaille dans vos outils. À chaque étape, vous
                savez ce que fait l’agent et ce qu’il vous soumet.
              </p>
            </div>
            <div className="wrap chain" aria-hidden="true" data-chain />
          </div>

          <article className="step surface-light" data-step="1" data-surface="light">
            <div className="step__link" aria-hidden="true" />
            <div className="wrap step__grid">
              <div className="step__copy">
                <span className="step__n">01</span>
                <h3>Vous nous décrivez la tâche</h3>
                <p>
                  Lors d’un premier échange, en visio, par téléphone ou dans vos locaux, dans la métropole
                  nantaise comme partout en France, vous nous racontez la tâche qui vous prend du temps : ce qui arrive, qui s’en
                  occupe et dans quels outils.
                </p>
                <p className="step__note">
                  Vous hésitez sur la tâche ? <Link className="ul" href="/audit-ia-gratuit">L’audit IA gratuit</Link> sert à la
                  choisir.
                </p>
              </div>
              <Viz1 />
            </div>
          </article>

          <article className="step step--r surface-dark" data-step="2" data-surface="dark">
            <div className="step__link" aria-hidden="true" />
            <div className="wrap step__grid">
              <div className="step__copy">
                <span className="step__n">02</span>
                <h3>Nous concevons l’agent sur mesure</h3>
                <p>
                  Nous définissons avec vous ce que l’agent fait seul, ce qu’il vous soumet et les outils auxquels
                  il se connecte. Le budget est fixé sur devis, après l’étude du projet, avant tout lancement.
                </p>
                <p className="step__note">
                  Pour une première estimation : <Link className="ul" href="/chiffrage-agent-ia">le chiffrage en 7 questions</Link>.
                </p>
              </div>
              <Viz2 />
            </div>
          </article>

          <article className="step surface-light" data-step="3" data-surface="light">
            <div className="step__link" aria-hidden="true" />
            <div className="wrap step__grid">
              <div className="step__copy">
                <span className="step__n">03</span>
                <h3>Nous le mettons en place</h3>
                <p>
                  L’agent est installé dans vos outils, avec les accès que vous lui donnez, puis longuement testé
                  par notre équipe avant la mise en service. Comptez environ un mois entre le premier échange et un
                  agent qui tourne.
                </p>
                <p className="step__note">Vos accès restent retirables à tout moment.</p>
              </div>
              <Viz3 />
            </div>
          </article>

          <article className="step step--r surface-dark" data-step="4" data-surface="dark">
            <div className="step__link" aria-hidden="true" />
            <div className="wrap step__grid">
              <div className="step__copy">
                <span className="step__n">04</span>
                <h3>Vous suivez ses résultats</h3>
                <p>
                  Au démarrage, les actions sensibles passent par votre validation ; une fois que vous êtes en
                  confiance, l’agent gagne en autonomie. Un abonnement mensuel couvre la maintenance, les mises à
                  jour et les modifications.
                </p>
              </div>
              <Viz4 />
            </div>
            <div className="wrap loop" data-loop>
              <svg viewBox="-110 -60 220 120" aria-hidden="true" focusable="false">
                <path d="" />
              </svg>
              <p className="step__end">Ensuite, vous décidez de lui confier d’autres tâches.</p>
            </div>
          </article>
        </section>
      </div>

      {/* ---------- SECTION AGENTS : les 8 agents, lien unique vers /agents-ia ---------- */}
      <section className="sec agents" aria-labelledby="t-agents" data-surface="dark">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="sec__label">Les agents · 08</p>
              <h2 className="h2" id="t-agents" data-reveal>
                Huit exemples d’<span className="kw">agents IA</span> pour les tâches de votre entreprise
              </h2>
            </div>
            <p className="lead" data-reveal style={d("--rd", 100)}>
              Ces huit agents sont des exemples, pas un catalogue. Le vôtre est conçu sur mesure, pour la tâche
              que vous nous décrivez, même si elle n’est pas dans la liste. Il travaille dans les logiciels que vous
              utilisez déjà (<Link className="ul" href="/agents-ia/outils-connectes">voir les outils connectés</Link>) et, au
              démarrage, vous soumet ce qui engage votre entreprise.
            </p>
          </div>

          <div className="agents__grid">
            {[
              {
                href: "/agents-ia/agent-prospection",
                title: "Agent IA de prospection commerciale",
                text: "Il repère les entreprises de votre cible, les qualifie selon vos règles, prépare le premier message et programme les relances dans votre CRM. Au démarrage, vous validez chaque message.",
              },
              {
                href: "/agents-ia/agent-commercial",
                title: "Agent IA commercial : devis et relances",
                text: "Il relance les devis sans réponse, suit vos prospects et prépare vos rendez-vous dans votre CRM, comme HubSpot, Pipedrive ou Sellsy.",
              },
              {
                href: "/agents-ia/agent-service-client",
                title: "Agent IA service client",
                text: "Il répond aux demandes courantes par e-mail, chat ou messagerie, trie les demandes et vous transmet les cas particuliers.",
              },
              {
                href: "/agents-ia/agent-vocal",
                title: "Agent vocal IA pour entreprise",
                text: "Il décroche à la place de votre standard, comprend la demande, prend un rendez-vous ou transfère vers la bonne personne, et annonce qu’il est une IA.",
              },
              {
                href: "/agents-ia/agent-emails",
                title: "Agent IA de gestion des e-mails",
                text: "Il trie votre boîte mail, résume ce qui demande une décision, prépare et envoie les réponses dans Gmail ou Outlook.",
              },
              {
                href: "/agents-ia/agent-administratif",
                title: "Agent IA administratif",
                text: "Il saisit les documents dans vos outils, classe les pièces, tient vos tableaux à jour et prépare les courriers types.",
              },
              {
                href: "/agents-ia/agent-recrutement",
                title: "Agent IA de recrutement",
                text: "Il trie les candidatures selon vos critères, répond aux candidats et cale les entretiens dans votre agenda. La décision d’embauche reste la vôtre.",
              },
              {
                href: "/agents-ia/assistant-dirigeant",
                title: "Assistant IA du dirigeant",
                text: "Il prépare votre agenda, résume vos e-mails, rédige vos comptes rendus et suit vos dossiers ouverts.",
              },
            ].map((a, i) => (
              <Link key={a.href} href={a.href} className="agent px-lit" data-reveal style={d("--rd", (i % 4) * 60)}>
                <span className="agent__ico" aria-hidden="true" data-n={"0" + (i + 1)}>
                  <Px name={AGENT_ICONS[i]} />
                </span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <span className="more">Voir l’exemple <span className="ar">→</span></span>
              </Link>
            ))}
          </div>

          <div className="agents__foot" data-reveal>
            <Link href="/agents-ia" className="btn btn--ghost">
              Recruter mon agent IA
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- SECTION FORMATION : la formation IA et son financement ---------- */}
      <section className="sec formation" aria-labelledby="t-formation" data-surface="dark">
        <div className="wrap">
          <div className="formation__card" data-reveal>
            <p className="sec__label">Formation IA</p>
            <h2 className="h2" id="t-formation">
              Une <span className="kw">formation IA</span> qui peut être gratuite pour votre entreprise
            </h2>
            <p className="lead">
              Votre OPCO, l’organisme qui finance la formation des salariés, peut la payer en entier. Cela dépend
              de votre branche et de la taille de votre entreprise : on regarde avec vous.
            </p>
            <p className="txt">
              Nous venons dans vos locaux, partout en France, apprendre à votre équipe à se servir de l’IA sur son
              propre travail. Une journée ou deux jours, de 1 à 10 personnes. La formation est portée par un
              organisme partenaire certifié Qualiopi.
            </p>
            <Link href="/formation-ia-entreprise" className="btn btn--solid btn--acc">
              Voir la formation IA
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- SECTION AGENCE LOCALE : texte et carte Google ---------- */}
      <section className="sec local" aria-labelledby="t-local" data-surface="dark">
        <div className="wrap local__grid">
          <div className="local__text">
            <p className="sec__label">Saint-Herblain · Nantes</p>
            <h2 className="h2" id="t-local" data-reveal>
              Une <span className="kw">agence IA locale</span> pour les PME de Nantes et de Loire-Atlantique, et partout en France
            </h2>
            <p className="lead" data-reveal style={d("--rd", 80)}>
              Basés à Saint-Herblain, dans la métropole nantaise, nous nous déplaçons chez vous dans toute
              l’agglomération : Nantes, Saint-Herblain, Rezé, Orvault, Saint-Sébastien-sur-Loire et les autres
              communes de la métropole. Nous venons aussi dans le reste de la Loire-Atlantique, dans les Pays de la
              Loire et partout en France. Et si vous préférez, nous travaillons à distance, en visio, par téléphone
              et par e-mail, comme avec les entreprises suisses.
            </p>
            <p className="txt" data-reveal style={d("--rd", 140)}>
              Une PME des Pays de la Loire peut aussi faire financer une partie de son projet : nous détaillons les{" "}
              <Link className="ul" href="/aides-financement-agent-ia-pays-de-la-loire">aides pour financer un agent IA en Pays de la Loire</Link>.
            </p>
          </div>
          <div className="map" data-map data-reveal style={d("--rd", 120)}>
            <iframe
              src="https://www.google.com/maps?q=17%20rue%20Oc%C3%A9ane%2C%2044800%20Saint-Herblain&z=14&output=embed"
              title="Carte Google Maps de PulseoAI, 17 rue Océane, 44800 Saint-Herblain"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              tabIndex={-1}
            />
          </div>
        </div>
      </section>

      {/* ---------- SECTION POURQUOI PULSEOAI ---------- */}
      <section className="sec why surface-light" aria-labelledby="t-why" data-surface="light">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="sec__label">Notre approche</p>
              <h2 className="h2" id="t-why" data-reveal>
                Des <span className="kw">agents IA</span> conçus pour votre entreprise
              </h2>
            </div>
          </div>

          <div className="why__grid">
            <article className="why__item px-lit" data-reveal style={d("--rd", 0)}>
              <Px name="mesure" />
              <h3>Agents IA sur mesure</h3>
              <p>
                Chaque agent est conçu pour une tâche précise de votre entreprise, selon vos règles et vos
                outils. Pas de solution toute faite : c’est l’agent qui s’adapte à votre façon de travailler.
              </p>
            </article>

            <article className="why__item px-lit" data-reveal style={d("--rd", 80)}>
              <Px name="lock" />
              <h3>Vous gardez la main</h3>
              <p>
                L’agent travaille avec les accès que vous lui donnez, retirables à tout moment. Selon le projet,
                vos données sont hébergées le plus souvent en France, en Suisse ou dans l’Union européenne.
              </p>
            </article>

            <article className="why__item px-lit" data-reveal style={d("--rd", 160)}>
              <Px name="bulb" />
              <h3>Approche pédagogique</h3>
              <p>
                Vous comprenez ce que fait l’agent, pourquoi il le fait et ce qu’il vous soumet. Et si une tâche
                ne vaut pas un agent, nous vous le disons.
              </p>
            </article>

            <article className="why__item px-lit" data-reveal style={d("--rd", 240)}>
              <Px name="grid" />
              <h3>Tous secteurs</h3>
              <p>
                Par exemple : <Link className="chipl" href="/blog/agent-ia-artisan-devis-relances">artisans du bâtiment</Link>, hôtels,{" "}
                <Link className="chipl" href="/blog/agent-ia-restaurant-reservations-avis">restaurants</Link>,{" "}
                <Link className="chipl" href="/blog/agent-ia-agence-immobiliere-contacts-visites">agences immobilières</Link>, commerces et
                e-commerce, <Link className="chipl" href="/blog/agent-ia-comptabilite-pme">cabinets comptables</Link> et services aux
                entreprises, PME industrielles. Nous adaptons l’agent à votre métier.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- SECTION LIMITES : ce qu'un agent IA ne fait pas ---------- */}
      <section className="sec limits" aria-labelledby="t-limits" data-surface="dark">
        <div className="wrap limits__grid">
          <div>
            <p className="sec__label">En toute franchise</p>
            <h2 className="h2" id="t-limits" data-reveal>
              Ce qu’un agent IA ne fait <span className="kw">pas</span>
            </h2>
            <p className="lead" data-reveal style={d("--rd", 80)}>Mieux vaut connaître ses limites avant de commencer.</p>
          </div>
          <div className="limits__box px-lit" data-reveal style={d("--rd", 120)}>
            <p className="limits__head">Limites · 05</p>
            <ul className="limits__list">
            <li><Px name="cross" /><span>Il ne décide pas à votre place : vos prix, le choix de vos clients et vos engagements restent les vôtres.</span></li>
            <li>
              <Px name="cross" />
              <span>
                Il ne répare pas une information éparpillée : si les documents vivent sur papier ou dans des bouts de
                notes, on commence par les ranger.
              </span>
            </li>
            <li>
              <Px name="cross" />
              <span>
                Il peut se tromper : au démarrage, les actions sensibles passent par une validation humaine, et
                l’autonomie se gagne tâche par tâche.
              </span>
            </li>
            <li><Px name="cross" /><span>Il ne vaut la peine que pour une tâche qui revient souvent. Si ce n’est pas le cas, nous vous le disons.</span></li>
            <li>
              <Px name="cross" />
              <span>
                Il ne se connecte qu’aux outils qui ont une interface de connexion. Si le vôtre n’en a pas, nous le
                vérifions dès le premier échange.
              </span>
            </li>
          </ul>
          </div>
        </div>
      </section>

      {/* ---------- SECTION EQUIPE : la personne qui vous accompagne ---------- */}
      <section className="sec team" aria-labelledby="t-team" data-surface="dark">
        <div className="wrap team__grid">
          <div>
            <p className="sec__label">L’équipe</p>
            <h2 className="h2" id="t-team" data-reveal>
              Qui vous <span className="kw">accompagne</span>
            </h2>
          </div>
          <div className="person" data-reveal style={d("--rd", 100)}>
            <div className="person__photo">
              <Image
                src="/team/sofiane.png"
                alt="Portrait de Sofiane Aiche, formateur IA et fondateur de PulseoAI"
                width={96}
                height={96}
                loading="lazy"
                sizes="(max-width: 767px) 132px, (max-width: 980px) 150px, 128px"
              />
            </div>
            <div>
              <p className="person__name">Sofiane Aiche</p>
              <p className="person__role">Formateur IA et fondateur, relation client et accompagnement</p>
              <p className="person__bio">
                Sofiane accompagne les entreprises dans la compréhension des enjeux, le cadrage des besoins et le
                suivi des actions. C’est lui qui mène l’audit IA gratuit et qui se déplace chez vous, dans la
                métropole nantaise et partout en France. Il anime aussi la{" "}
                <Link className="ul" href="/formation-ia-entreprise">formation IA en entreprise</Link>, dans vos
                locaux.
              </p>
              <p className="person__links">
                <Link className="ul" href="/a-propos">Découvrir l’équipe de PulseoAI</Link>
                {" · "}
                <a className="ul" href="https://www.linkedin.com/in/sofiane-aiche-0ab833277/" target="_blank" rel="noopener noreferrer">
                  Profil LinkedIn de Sofiane Aiche
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SECTION APPEL A L'ACTION : bouton vers /contact ---------- */}
      <section className="cta" aria-labelledby="t-cta" data-surface="dark">
        <div className="cta__fx" aria-hidden="true" data-flowgrad />
        <div className="cta__lion" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- gravure décorative recolorée par filtre SVG */}
          <img src="/lion/lion-satisfait-820.webp" alt="" width={820} height={820} loading="lazy" decoding="async" />
          <svg className="gsvg" viewBox="0 0 1254 1254" aria-hidden="true" focusable="false">
            <use href="#gGoggles" />
          </svg>
        </div>
        <div className="wrap cta__in">
          <div>
            <h2 className="h2" id="t-cta" data-reveal>
              Une <span className="kw">tâche répétitive</span> à confier à un agent ?
            </h2>
            <div className="cta__act" data-reveal style={d("--rd", 100)}>
              <a href="/contact" className="btn btn--solid btn--acc btn--lg">
                Parler de mon projet
              </a>
            </div>
            <p className="cta__more" data-reveal style={d("--rd", 160)}>
              Vous ne savez pas encore quelle tâche confier ?{" "}
              <Link className="ul" href="/audit-ia-gratuit">Réservez un audit IA gratuit</Link>. Vous la connaissez déjà ?{" "}
              <Link className="ul" href="/chiffrage-agent-ia">Faites chiffrer votre agent IA en 7 questions</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- SECTION RESSOURCES ---------- */}
      <section className="sec res" aria-labelledby="t-res" data-surface="dark">
        <div className="wrap res__grid">
          <div>
            <p className="sec__label">Guides</p>
            <h2 className="h2" id="t-res" data-reveal>
              Ressources pour choisir un <span className="kw">agent IA</span>
            </h2>
          </div>

          <div className="res__list">
            {[
              {
                href: "/blog/agent-ia-telephonique-pme",
                title: "Agent IA téléphonique : ce qu’il peut faire pour une PME",
                text: "Ce qu’un agent IA téléphonique sait faire pour une PME, ses limites, les règles à respecter en France et comment le mettre en place.",
              },
              {
                href: "/blog/combien-coute-agent-ia-pme",
                title: "Combien coûte un agent IA pour une PME ? Budget et ROI 2026",
                text: "Quatre postes de coût, prix réel des appels au modèle, no-code ou sur mesure, aides publiques et méthode simple de calcul du ROI d’un agent IA.",
              },
              {
                href: "/blog/agent-ia-vs-chatbot-difference-pme",
                title: "Agent IA vs chatbot : quelle différence pour une PME ?",
                text: "Chatbot, assistant IA, agent IA : ce qui les distingue, quand un chatbot suffit, quand il faut un agent, et les règles à respecter en PME.",
              },
              {
                href: "/blog/agent-ia-prospection-commerciale-pme",
                title: "Agent IA de prospection commerciale : trouver et qualifier vos clients",
                text: "Ce qu’un agent IA de prospection automatise vraiment dans une PME : ciblage, qualification, messages, relances et CRM.",
              },
            ].map((g, i) => (
              <a key={g.href} href={g.href} className="res__item" data-n={"0" + (i + 1)} data-reveal style={d("--rd", i * 60)}>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <span className="more">Lire le guide <span className="ar">→</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SECTION FAQ ---------- */}
      <section className="sec faq surface-light" aria-labelledby="t-faq" data-surface="light">
        <div className="wrap faq__grid">
          <div>
            <p className="sec__label">FAQ</p>
            <h2 className="h2" id="t-faq" data-reveal>
              Questions <span className="kw">fréquentes</span> sur les agents IA
            </h2>
          </div>

          <div className="faq__list" data-reveal style={d("--rd", 100)}>
            {HOME_FAQ.map((item) => (
              <details key={item.q} className="faq__item" name="faq">
                <summary className="faq__q">
                  <span>{item.q}</span>
                  <span className="faq__ic" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="faq__a">
                  <p>{withLinks(item.a)}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SECTION ECONOMIE NANTAISE : chiffres publics sourcés (Insee) ---------- */}
      <section className="sec stats" aria-labelledby="t-stats" data-surface="dark">
        <div className="wrap">
          <div className="stats__head">
            <div>
              <p className="sec__label">Insee · Nantes Métropole</p>
              <h2 className="h2" id="t-stats" data-reveal>
                Les entreprises de la métropole nantaise en <span className="kw">chiffres</span>
              </h2>
            </div>
            <p className="lead" data-reveal style={d("--rd", 80)}>
              Nantes Métropole réunit 24 communes et comptait 689 456 habitants en 2023. Son tissu économique repose
              surtout sur de petites structures : c’est pour elles que nous concevons des agents IA.
            </p>
          </div>
          <div className="stats__panel">
            <div className="stat" data-stat style={d("--sd", 0)}>
              <p className="stat__v"><span className="val">23 779</span></p>
              <p className="stat__l">établissements employeurs fin 2024</p>
            </div>
            <div className="stat" data-stat style={d("--sd", 140)}>
              <p className="stat__v"><span className="pre">Près de</span> <span className="val">2 sur 3</span></p>
              <p className="stat__l">comptent de 1 à 9 salariés (15 516 établissements)</p>
            </div>
            <div className="stat" data-stat style={d("--sd", 280)}>
              <p className="stat__v"><span className="pre">Plus de</span> <span className="val">9 sur 10</span></p>
              <p className="stat__l">ont moins de 50 salariés</p>
            </div>
            <div className="stat" data-stat style={d("--sd", 420)}>
              <p className="stat__v"><span className="val">11 453</span></p>
              <p className="stat__l">entreprises créées en 2025</p>
            </div>
          </div>
          <p className="stats__src" data-reveal>
            Commerce, transports et services divers représentent 75,5 % des établissements employeurs. Sources :{" "}
            <a className="ul" href="https://www.insee.fr/fr/statistiques/2011101?geo=EPCI-244400404" target="_blank" rel="noopener noreferrer">
              Insee, dossier complet Nantes Métropole
            </a>{" "}
            (paru le 27 août 2026) et{" "}
            <a className="ul" href="https://metropole.nantes.fr/ma-ville-ma-metropole/ma-metropole-et-ses-24-communes" target="_blank" rel="noopener noreferrer">
              Nantes Métropole
            </a>
            .
          </p>
        </div>
      </section>

      <HomeFx />
    </div>
  );
}
