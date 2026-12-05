import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "@/styles/pages/home.css";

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

/** FAQ affichee en bas de page, source unique du balisage FAQPage. */
const HOME_FAQ = [
  {
    q: "Qu\u2019est-ce qu\u2019un agent IA ?",
    a: "Un programme qui prend en charge une t\u00e2che r\u00e9p\u00e9titive de votre entreprise, de bout en bout, selon vos r\u00e8gles et vos outils.",
  },
  {
    q: "Combien co\u00fbte un agent IA ?",
    a: "Le prix d\u00e9pend de la t\u00e2che et de son p\u00e9rim\u00e8tre. Le budget est fix\u00e9 avec vous avant le lancement, pour chaque agent.",
  },
  {
    q: "Mes donn\u00e9es sont-elles en s\u00e9curit\u00e9 ?",
    a: "L\u2019h\u00e9bergement d\u00e9pend du projet, mais vos donn\u00e9es restent sur des serveurs s\u00e9curis\u00e9s dont vous gardez le contr\u00f4le. L\u2019agent travaille dans les outils de votre entreprise, avec les acc\u00e8s que vous lui donnez, et vous pouvez les retirer \u00e0 tout moment. Au d\u00e9marrage, les actions sensibles passent par votre validation, puis l\u2019agent gagne en autonomie une fois que vous \u00eates en confiance.",
  },
  {
    q: "Combien de temps faut-il pour mettre en place un agent ?",
    a: "Comptez environ un mois entre le premier \u00e9change et un agent qui tourne dans vos outils.",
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
    acceptedAnswer: { "@type": "Answer", text: item.a },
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

      <section className="th-hero">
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
          </div>
        </div>

        <div className="tm-grid">
          <article className="tm-card tm-card-1">
            <span className="tm-step">01</span>
            <h3 className="tm-card-title">Vous nous décrivez la tâche</h3>
          </article>

          <article className="tm-card tm-card-2">
            <span className="tm-step">02</span>
            <h3 className="tm-card-title">Nous concevons l'agent sur mesure</h3>
          </article>

          <article className="tm-card tm-card-3">
            <span className="tm-step">03</span>
            <h3 className="tm-card-title">Nous le mettons en place</h3>
          </article>

          <article className="tm-card tm-card-4">
            <span className="tm-step">04</span>
            <h3 className="tm-card-title">Vous suivez ses résultats</h3>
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
        </div>

        <div className="tg-grid">
          {[
            { title: "Agent de prospection", text: "Génération et qualification de leads." },
            { title: "Agent commercial", text: "Suivi des demandes et des devis sans réponse." },
            { title: "Agent service client", text: "Réponses aux demandes courantes." },
            { title: "Agent vocal", text: "Prise en charge des appels." },
            { title: "Agent e-mails", text: "Tri et traitement de la boîte de réception." },
            { title: "Agent administratif", text: "Tâches de bureau répétitives." },
            { title: "Agent de recrutement", text: "Tri des candidatures." },
            { title: "Assistant IA du dirigeant", text: "Organisation de la journée (agenda, e-mails, suivi)." },
          ].map((a, i) => (
            <article key={a.title} className={`tg-card tg-g${i + 1}`}>
              <h3 className="tg-card-title">{a.title}</h3>
              <p className="tg-card-text">{a.text}</p>
            </article>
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
            </span>
            , centrée sur les PME
          </h2>
          <p className="tp-sub">
            Basée à Saint-Herblain, près de Nantes, nous intervenons en
            Loire-Atlantique, partout en France et en Suisse.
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
              Chaque agent est conçu pour une tâche précise de votre
              entreprise, selon vos règles et vos outils.
            </p>
          </article>

          <article className="tw-card tw-c4">
            <h3 className="tw-card-title">
              <span className="tw-mark">Basés à Saint-Herblain, près de Nantes</span>
            </h3>
            <p className="tw-card-text">
              Nous travaillons à distance avec des entreprises partout en
              France et en Suisse, avec des échanges simples en visio et par
              email.
            </p>
          </article>

          <article className="tw-card tw-c5">
            <h3 className="tw-card-title">
              <span className="tw-mark">Approche pédagogique</span>
            </h3>
            <p className="tw-card-text">
              Vous comprenez ce que nous faisons et pourquoi nous le faisons.
            </p>
          </article>

          <article className="tw-card tw-c6">
            <h3 className="tw-card-title">
              <span className="tw-mark">Tous secteurs</span>
            </h3>
            <p className="tw-card-text">
              Hôtels, restaurants, commerces, services, PME et e-commerce. Nous
              adaptons la méthode à votre marché.
            </p>
          </article>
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
          <Link href="/audit-ia-gratuit">Réservez un audit IA gratuit</Link>.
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
              <p className="tq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
