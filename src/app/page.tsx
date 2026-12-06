import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "@/styles/pages/home.css";
import { HeroStepForm } from "@/components/hero-step-form";

/**
 * PAGE D'ACCUEIL
 *
 * Prototype du HERO de la home pulseoai en Direction papier.
 * Valeurs strictement issues de la DA fournie (aucune source externe).
 * Passe par src/app/layout.tsx : conserve le Header et le Footer du site.
 * Uniquement le hero, aucune carte. CSS scope par le prefixe .th-.
 */

export const metadata: Metadata = {
  title: { absolute: "Agence IA Nantes sur mesure, sp\u00e9cialis\u00e9e pour les PME" },
  description:
    "Agence IA Nantes sur mesure pour PME : agents IA de prospection, service client, e-mails et recrutement. Nantes, France, Suisse.",
  openGraph: {
    title: "Agence IA Nantes sur mesure, sp\u00e9cialis\u00e9e pour les PME",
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
    a: "Oui. Nous sommes basés à Saint-Herblain et nous nous déplaçons dans toute la métropole nantaise. Ailleurs en Loire-Atlantique, en France et en Suisse, tout se fait à distance, en visio, par téléphone et par e-mail.",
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeBreadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />

      <section className="th-hero th-hero-split">
        <div className="th-inner">
          <h1 className="th-title">
            <span className="th-mark">
              <span>Agence IA</span>
            </span>{" "}
            Nantes sur mesure, spécialisée pour les{" "}
            <span className="th-mark">
              <span>PME</span>
            </span>
          </h1>

          <p className="th-sub">
            Des agents IA conçus avec vous, qui prennent en charge les tâches
            répétitives de votre entreprise.
          </p>

          {/* lion au centre, un bouton de chaque cote */}
          <div className="th-stage">
            <a href="/contact" className="th-btn th-btn-primary">
              <span>Parler de mon projet</span>
            </a>

            <div className="th-stage-lion">
              <Image
                sizes="(max-width: 767px) 200px, 420px"
                src="/illustrations/lion-salutation.png"
                alt="Mascotte lion pointant vers les deux boutons"
                width={1536}
                height={1536}
                className="th-lion"
                priority
              />
            </div>

            <Link href="/agents-ia" className="th-btn th-btn-ghost">
              <span>Recruter mon agent IA</span>
            </Link>
          </div>

          {/* formulaire en 3 étapes, dans un cadre crayon, à droite sur grand écran */}
          <div className="th-aside">
            <HeroStepForm />
          </div>

          <ul className="th-chips" aria-label="Nos engagements">
            <li className="th-chip th-chip-strong">Plus de 40 entreprises accompagnées sur l’IA</li>
            <li className="th-chip">Réponse sous 48 h maximum</li>
            <li className="th-chip">Audit IA gratuit et sans engagement</li>
            <li className="th-chip">Devis avant tout lancement</li>
            <li className="th-chip">Agent testé avant sa mise en service</li>
            <li className="th-chip">En place en un mois environ</li>
            <li className="th-chip">Accès retirables à tout moment</li>
            <li className="th-chip">Données en France, en Suisse ou dans l’UE selon le projet</li>
          </ul>

          <p className="th-brief">
            <strong>En bref.</strong> PulseoAI est une agence IA basée à Saint-Herblain, dans la métropole
            nantaise. Nous concevons des agents IA sur mesure pour les PME : chaque agent prend en charge une
            tâche répétitive précise, comme relancer des devis, trier des e-mails ou répondre aux clients,
            directement dans vos outils. Au démarrage, vous validez ce qu’il prépare ; une fois en confiance, il
            agit seul. Comptez environ un mois entre le premier échange et un agent qui tourne. Nous avons déjà
            accompagné plus de 40 entreprises sur l’IA.
          </p>
        </div>
      </section>

      {/* ---------- SECTION TACHES REPETITIVES : paragraphe court + lion pas content ---------- */}
      <section className="tp">
        <div className="tp-head">
          <h2 className="tp-title">
            Vos équipes passent trop de temps sur des{" "}
            <span className="th-mark">
              <span>tâches répétitives</span>
            </span>{" "}
            ?
          </h2>
          <p className="tp-sub">
            Relancer les devis, répondre aux mêmes questions, trier les
            e-mails, saisir les mêmes informations : ces tâches reviennent
            chaque jour et prennent le temps de vos équipes.
          </p>
          <p className="tp-sub">
            Un <Link href="/blog/agent-ia-sur-mesure-pme">agent IA sur mesure pour PME</Link> les prend en charge de
            bout en bout, selon vos règles. Ce n’est pas
            un chatbot qui attend qu’on lui parle : il se déclenche quand une demande arrive et agit dans votre
            messagerie, votre CRM ou votre logiciel de devis.{" "}
            <Link href="/blog/agent-ia-vs-chatbot-difference-pme">Voir la différence entre un agent IA et un chatbot</Link>.
          </p>
        </div>

        <div className="tp-body">
          <div className="tp-lion">
            <Image
              sizes="(max-width: 767px) 200px, 420px"
              src="/illustrations/ptOopEas.png"
              alt="Mascotte lion mécontente, pouce vers le bas"
              width={1536}
              height={1536}
              className="tp-lion-img"
            />
          </div>
        </div>
      </section>

      {/* ---------- SECTION METHODE : 4 etapes en grille 2x2 ---------- */}
      <section className="tm">
        <div className="tm-head">
          <div className="tm-head-lion">
            <Image
              sizes="(max-width: 767px) 200px, 420px"
              src="/illustrations/xyEexm52.png"
              alt="Mascotte lion pensive, qui réfléchit à la question"
              width={1536}
              height={1536}
              className="tm-lion-img"
            />
          </div>

          <div className="tm-head-text">
            <h2 className="tm-title">Comment ça marche ?</h2>
            <p className="tm-sub">
              Quatre étapes, du premier échange à un agent qui travaille dans vos outils. À chaque étape, vous
              savez ce que fait l’agent et ce qu’il vous soumet.
            </p>
          </div>
        </div>

        <div className="tm-grid">
          <article className="tm-card tm-card-1">
            <span className="tm-step">01</span>
            <h3 className="tm-card-title">Vous nous décrivez la tâche</h3>
            <p className="tm-text">
              Lors d’un premier échange, en visio, par téléphone ou dans vos locaux si vous êtes dans la
              métropole nantaise, vous nous racontez la tâche qui vous prend du temps : ce qui arrive, qui s’en
              occupe et dans quels outils.
            </p>
            <p className="tm-detail">
              Vous hésitez sur la tâche ? <Link href="/audit-ia-gratuit">L’audit IA gratuit</Link> sert à la
              choisir.
            </p>
          </article>

          <article className="tm-card tm-card-2">
            <span className="tm-step">02</span>
            <h3 className="tm-card-title">Nous concevons l’agent sur mesure</h3>
            <p className="tm-text">
              Nous définissons avec vous ce que l’agent fait seul, ce qu’il vous soumet et les outils auxquels
              il se connecte. Le budget est fixé sur devis, après l’étude du projet, avant tout lancement.
            </p>
            <p className="tm-detail">
              Pour une première estimation : <Link href="/chiffrage-agent-ia">le chiffrage en 7 questions</Link>.
            </p>
          </article>

          <article className="tm-card tm-card-3">
            <span className="tm-step">03</span>
            <h3 className="tm-card-title">Nous le mettons en place</h3>
            <p className="tm-text">
              L’agent est installé dans vos outils, avec les accès que vous lui donnez, puis longuement testé
              par notre équipe avant la mise en service. Comptez environ un mois entre le premier échange et un
              agent qui tourne.
            </p>
            <p className="tm-detail">Vos accès restent retirables à tout moment.</p>
          </article>

          <article className="tm-card tm-card-4">
            <span className="tm-step">04</span>
            <h3 className="tm-card-title">Vous suivez ses résultats</h3>
            <p className="tm-text">
              Au démarrage, les actions sensibles passent par votre validation ; une fois que vous êtes en
              confiance, l’agent gagne en autonomie. Un abonnement mensuel couvre la maintenance, les mises à
              jour et les modifications.
            </p>
            <p className="tm-detail">Ensuite, vous décidez de lui confier d’autres tâches.</p>
          </article>
        </div>
      </section>

      {/* ---------- SECTION AGENTS : les 8 agents, lien unique vers /agents-ia ---------- */}
      <section className="tg">
        <div className="tg-head">
          <h2 className="tg-title">
            Huit{" "}
            <span className="th-mark">
              <span>agents IA</span>
            </span>{" "}
            pour les tâches de votre entreprise
          </h2>
          <p className="tg-intro">
            Chaque agent est conçu sur mesure pour une tâche précise. Il travaille dans les logiciels que vous
            utilisez déjà (<Link href="/agents-ia/outils-connectes">voir les outils connectés</Link>) et, au
            démarrage, vous soumet ce qui engage votre entreprise.
          </p>
        </div>

        <div className="tg-grid">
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
            <Link key={a.href} href={a.href} className={`tg-card tg-g${i + 1}`}>
              <h3 className="tg-card-title">{a.title}</h3>
              <p className="tg-card-text">{a.text}</p>
              <span className="tg-card-cta">Voir l’agent →</span>
            </Link>
          ))}
        </div>

        <div className="tr-foot">
          <Image
            sizes="(max-width: 767px) 200px, 420px"
            src="/illustrations/numeros1.png"
            alt="Mascotte lion satisfaite, pouce vers le haut"
            width={1536}
            height={1536}
            loading="lazy"
            className="tr-lion-img"
          />
          <Link href="/agents-ia" className="th-btn th-btn-ghost">
            <span>Recruter mon agent IA</span>
          </Link>
        </div>
      </section>

      {/* ---------- SECTION AGENCE LOCALE ---------- */}
      <section className="tr">
        <div className="tr-head">
          <h2 className="tr-title">
            Une{" "}
            <span className="th-mark">
              <span>agence IA locale</span>
            </span>{" "}
            pour les PME de Nantes et de Loire-Atlantique
          </h2>
          <p className="tp-sub">
            Basés à Saint-Herblain, dans la métropole nantaise, nous nous déplaçons chez vous dans toute
            l’agglomération : Nantes, Saint-Herblain, Rezé, Orvault, Saint-Sébastien-sur-Loire et les autres
            communes de la métropole. Pour le reste de la Loire-Atlantique et des Pays de la Loire, partout en
            France et en Suisse, nous travaillons à distance, en visio, par téléphone et par e-mail.
          </p>
          <p className="tp-sub">
            Une PME de la région peut aussi faire financer une partie de son projet : nous détaillons les{" "}
            <Link href="/aides-financement-agent-ia-pays-de-la-loire">aides pour financer un agent IA en Pays de la Loire</Link>.
          </p>
        </div>

        <div className="tr-foot">
          <Image
            sizes="(max-width: 767px) 200px, 420px"
            src="/illustrations/q0BWcbVt.png"
            alt="Mascotte lion qui célèbre les résultats"
            width={1536}
            height={1536}
            loading="lazy"
            className="tr-lion-img"
          />
        </div>
      </section>

      {/* ---------- SECTION POURQUOI PULSEOAI ---------- */}
      <section className="tw">
        <div className="tw-head">
          <div className="tw-head-text">
            <h2 className="tw-title">
              Des{" "}
              <span className="th-mark">
                <span>agents IA</span>
              </span>{" "}
              conçus pour votre entreprise
            </h2>
          </div>

          <Image
            sizes="(max-width: 767px) 200px, 420px"
            src="/illustrations/g3p2LNK1.png"
            alt="Mascotte lion qui salue"
            width={1536}
            height={1536}
            loading="lazy"
            className="tw-lion-img"
          />
        </div>

        <div className="tw-grid tw-grid-2x2">
          <article className="tw-card tw-c1">
            <h3 className="tw-card-title">
              <span className="tw-mark">Agents IA sur mesure</span>
            </h3>
              <p className="tw-card-text">
              Chaque agent est conçu pour une tâche précise de votre entreprise, selon vos règles et vos
              outils. Pas de solution toute faite : c’est l’agent qui s’adapte à votre façon de travailler.
            </p>
          </article>

          <article className="tw-card tw-c4">
            <h3 className="tw-card-title">
              <span className="tw-mark">Vous gardez la main</span>
            </h3>
            <p className="tw-card-text">
              L’agent travaille avec les accès que vous lui donnez, retirables à tout moment. Selon le projet,
              vos données sont hébergées le plus souvent en France, en Suisse ou dans l’Union européenne.
            </p>
          </article>

          <article className="tw-card tw-c5">
            <h3 className="tw-card-title">
              <span className="tw-mark">Approche pédagogique</span>
            </h3>
            <p className="tw-card-text">
              Vous comprenez ce que fait l’agent, pourquoi il le fait et ce qu’il vous soumet. Et si une tâche
              ne vaut pas un agent, nous vous le disons.
            </p>
          </article>

          <article className="tw-card tw-c6">
            <h3 className="tw-card-title">
              <span className="tw-mark">Tous secteurs</span>
            </h3>
            <p className="tw-card-text">
              Par exemple : <Link href="/blog/agent-ia-artisan-devis-relances">artisans du bâtiment</Link>, hôtels,{" "}
              <Link href="/blog/agent-ia-restaurant-reservations-avis">restaurants</Link>,{" "}
              <Link href="/blog/agent-ia-agence-immobiliere-contacts-visites">agences immobilières</Link>, commerces et
              e-commerce, <Link href="/blog/agent-ia-comptabilite-pme">cabinets comptables</Link> et services aux
              entreprises, PME industrielles. Nous adaptons l’agent à votre métier.
            </p>
          </article>
        </div>
      </section>

      {/* ---------- SECTION LIMITES : ce qu'un agent IA ne fait pas ---------- */}
      <section className="tq">
        <div className="tq-head">
          <h2 className="tq-title">Ce qu’un agent IA ne fait pas</h2>
          <p className="tq-intro">Mieux vaut connaître ses limites avant de commencer.</p>
        </div>
        <ul className="tl-list">
          <li>Il ne décide pas à votre place : vos prix, le choix de vos clients et vos engagements restent les vôtres.</li>
          <li>
            Il ne répare pas une information éparpillée : si les documents vivent sur papier ou dans des bouts de
            notes, on commence par les ranger.
          </li>
          <li>
            Il peut se tromper : au démarrage, les actions sensibles passent par une validation humaine, et
            l’autonomie se gagne tâche par tâche.
          </li>
          <li>Il ne vaut la peine que pour une tâche qui revient souvent. Si ce n’est pas le cas, nous vous le disons.</li>
          <li>
            Il ne se connecte qu’aux outils qui ont une interface de connexion. Si le vôtre n’en a pas, nous le
            vérifions dès le premier échange.
          </li>
        </ul>
      </section>

      {/* ---------- SECTION EQUIPE : la personne qui vous accompagne ---------- */}
      <section className="tq">
        <div className="tq-head">
          <h2 className="tq-title">Qui vous accompagne</h2>
        </div>
        <div className="tt-card">
          <div className="tt-photo">
            <Image
              src="/team/sofiane.png"
              alt="Portrait de Sofiane Aiche, co-fondateur de PulseoAI"
              width={96}
              height={96}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="tt-body">
            <p className="tt-name">Sofiane Aiche</p>
            <p className="tt-role">Co-fondateur, relation client et accompagnement</p>
            <p className="tt-text">
              Sofiane accompagne les entreprises dans la compréhension des enjeux, le cadrage des besoins et le
              suivi des actions. C’est lui qui mène l’audit IA gratuit et qui se déplace chez vous dans la
              métropole nantaise.
            </p>
            <p className="tt-link">
              <Link href="/a-propos">Découvrir l’équipe de PulseoAI</Link>
              {" · "}
              <a href="https://www.linkedin.com/in/sofiane-aiche-0ab833277/" target="_blank" rel="noopener noreferrer">
                Profil LinkedIn de Sofiane Aiche
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- SECTION APPEL A L'ACTION : bouton vers /contact ---------- */}
      <section className="tf">
        <div className="tf-head">
          <Image
            sizes="(max-width: 767px) 200px, 420px"
            src="/illustrations/VHl73R9s.png"
            alt="Mascotte lion qui invite à parler de votre projet"
            width={1536}
            height={1536}
            loading="lazy"
            className="tf-lion-img"
          />
          <h2 className="tf-title">
            Une{" "}
            <span className="th-mark">
              <span>tâche répétitive</span>
            </span>{" "}
            à confier à un agent ?
          </h2>
        </div>

        <div className="tr-foot">
          <a href="/contact" className="th-btn th-btn-primary">
            <span>Parler de mon projet</span>
          </a>
        </div>
        <p className="tr-audit-link">
          Vous ne savez pas encore quelle tâche confier ?{" "}
          <Link href="/audit-ia-gratuit">Réservez un audit IA gratuit</Link>. Vous la connaissez déjà ?{" "}
          <Link href="/chiffrage-agent-ia">Faites chiffrer votre agent IA en 7 questions</Link>.
        </p>
      </section>

      {/* ---------- SECTION RESSOURCES ---------- */}
      <section className="tg">
        <div className="tg-head">
          <h2 className="tg-title">Ressources pour choisir un agent IA</h2>
        </div>

        <div className="tg-grid">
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
            <a key={g.href} href={g.href} className={`tg-card tg-g${i + 1}`}>
              <h3 className="tg-card-title">{g.title}</h3>
              <p className="tg-card-text">{g.text}</p>
              <span className="tg-card-cta">Lire le guide →</span>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- SECTION FAQ ---------- */}
      <section className="tq">
        <div className="tq-head">
          <h2 className="tq-title">Questions fréquentes sur les agents IA</h2>
        </div>

        <div className="tq-list">
          {HOME_FAQ.map((item) => (
            <details key={item.q} className="tq-item">
              <summary>
                <span>{item.q}</span>
                <span className="tq-sign" aria-hidden>
                  +
                </span>
              </summary>
              <p className="tq-answer">{withLinks(item.a)}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- SECTION ECONOMIE NANTAISE : chiffres publics sourcés (Insee) ---------- */}
      <section className="tq">
        <div className="tq-head">
          <h2 className="tq-title">Les entreprises de la métropole nantaise en chiffres</h2>
          <p className="tq-intro">
            Nantes Métropole réunit 24 communes et comptait 689 456 habitants en 2023. Son tissu économique repose
            surtout sur de petites structures : c’est pour elles que nous concevons des agents IA.
          </p>
        </div>
        <div className="te-grid">
          <div className="te-card tw-c1">
            <p className="te-num">23 779</p>
            <p className="te-label">établissements employeurs fin 2024</p>
          </div>
          <div className="te-card tw-c2">
            <p className="te-num">Près de 2 sur 3</p>
            <p className="te-label">comptent de 1 à 9 salariés (15 516 établissements)</p>
          </div>
          <div className="te-card tw-c3">
            <p className="te-num">Plus de 9 sur 10</p>
            <p className="te-label">ont moins de 50 salariés</p>
          </div>
          <div className="te-card tw-c4">
            <p className="te-num">11 453</p>
            <p className="te-label">entreprises créées en 2025</p>
          </div>
        </div>
        <p className="te-source">
          Commerce, transports et services divers représentent 75,5 % des établissements employeurs. Sources :{" "}
          <a href="https://www.insee.fr/fr/statistiques/2011101?geo=EPCI-244400404" target="_blank" rel="noopener noreferrer">
            Insee, dossier complet Nantes Métropole
          </a>{" "}
          (paru le 27 août 2026) et{" "}
          <a href="https://metropole.nantes.fr/ma-ville-ma-metropole/ma-metropole-et-ses-24-communes" target="_blank" rel="noopener noreferrer">
            Nantes Métropole
          </a>
          .
        </p>
      </section>
    </>
  );
}
