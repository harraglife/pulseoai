import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OUTILS } from "@/lib/agents";
import "@/styles/pages/agents-ia.css";

/**
 * Page « Agent IA et vos outils » : brief Semchat du 5 décembre 2026.
 * Les outils viennent de la liste commune OUTILS (aussi affichée sur /agents-ia), confirmée par le
 * propriétaire le 5 décembre 2026, Odoo compris.
 * Validation au démarrage, puis autonomie une fois le client en confiance (règle du site).
 */
const URL_PAGE = "https://www.pulseoai.fr/agents-ia/outils-connectes";
const TITLE = "Agent IA et vos outils : CRM, mail, compta · PulseoAI";
const DESCRIPTION =
  "Quels outils un agent IA peut brancher (messagerie, CRM, compta, agenda), ce qui change chaque jour et ce qu’il ne fait pas seul.";
const H1 = "Votre agent IA travaille dans les outils que vous utilisez déjà";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/agents-ia/outils-connectes" },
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

/** Familles d'outils et ce qui change au quotidien. La liste des outils vient d'OUTILS (domaine). */
const FAMILLES: { titre: string; domaine: string; texte: string }[] = [
  {
    titre: "Messagerie",
    domaine: "Messagerie",
    texte:
      "Chaque demande qui arrive est lue, triée et priorisée. Les messages qui demandent une décision vous sont résumés et les réponses sont préparées. Au démarrage, vous validez avant envoi ; une fois que vous êtes en confiance, l’agent envoie seul celles que vous lui confiez. Notre [guide sur la gestion des e-mails](/blog/agent-ia-outlook-gestion-emails-pme) détaille ce travail.",
  },
  {
    titre: "CRM, gestion et vente",
    domaine: "CRM et vente",
    texte:
      "Avant un rendez-vous, l’agent retrouve l’historique du client déjà rangé dans votre CRM ou votre logiciel de gestion, comme Odoo. Un devis resté sans réponse déclenche une relance préparée. Voir notre guide sur [l’agent IA de prospection commerciale](/blog/agent-ia-prospection-commerciale-pme) et celui sur [les devis et les relances](/blog/agent-ia-artisan-devis-relances).",
  },
  {
    titre: "Prospection et e-mailing",
    domaine: "Prospection et e-mailing",
    texte:
      "L’agent prépare les premiers messages et programme les relances selon vos règles. Au démarrage, vous validez chaque message avant qu’il parte.",
  },
  {
    titre: "Agenda et documents",
    domaine: "Agenda et documents",
    texte:
      "Les rendez-vous et les documents sont rassemblés au bon endroit, sans ressaisie. C’est le cœur du travail de [l’assistant IA du dirigeant](/agents-ia/assistant-dirigeant).",
  },
  {
    titre: "Compta et paiement",
    domaine: "Compta et paiement",
    texte:
      "Les factures impayées sont relancées avec un ton adapté au retard. Le suivi des acomptes est tenu à jour.",
  },
  {
    titre: "Service client et téléphonie",
    domaine: "Service client et téléphonie",
    texte:
      "Les questions qui reviennent reçoivent un premier niveau de réponse, avec l’historique du client sous les yeux. Au téléphone, l’agent vocal décroche, comprend la demande, prend un rendez-vous ou transfère à la bonne personne, et annonce qu’il est une IA. Voir notre [guide sur le service client](/blog/agent-ia-service-client-pme).",
  },
  {
    titre: "E-commerce",
    domaine: "E-commerce",
    texte: "L’agent répond aux clients sur leurs commandes, à partir des informations de votre boutique.",
  },
  {
    titre: "Signature",
    domaine: "Signature",
    texte:
      "L’agent envoie les devis à signer et relance ceux qui attendent encore une signature. Au démarrage, vous validez chaque envoi.",
  },
  {
    titre: "Recrutement",
    domaine: "Recrutement",
    texte:
      "Les candidatures sont triées et les entretiens préparés. Voir notre [guide sur le tri des candidatures](/blog/agent-ia-recrutement-pme-trier-candidatures).",
  },
  {
    titre: "Outils de liaison",
    domaine: "Automatisation",
    texte: "Ils servent à relier deux outils qui ne savent pas se parler directement.",
  },
];

const outilsDe = (domaine: string) => {
  const ligne = OUTILS.find((o) => o.domaine === domaine);
  if (!ligne) throw new Error(`/agents-ia/outils-connectes : domaine introuvable (${domaine})`);
  return ligne.outils;
};

const NE_FAIT_PAS = [
  "Il ne décide pas à votre place. Il prépare, trie, rédige et relance ; vos prix, le choix de vos clients et vos engagements restent les vôtres.",
  "Au démarrage, un envoi client, un devis ou un paiement vous est soumis avant de partir. Une fois que vous êtes en confiance, vous choisissez ce qu’il traite seul.",
  "Il ne répare pas une organisation floue. Si les informations n’existent nulle part, on commence par les remettre au bon endroit.",
];

/** FAQ affichée et balisée avec le même texte. */
const FAQ = [
  {
    q: "Faut-il changer de logiciel pour utiliser un agent IA ?",
    a: "Non. L’agent se branche sur les outils que vous utilisez déjà, à condition qu’ils proposent une interface de connexion. Si ce n’est pas le cas, nous le disons dès le premier échange.",
  },
  {
    q: "Combien de temps faut-il pour brancher un outil ?",
    a: "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils. Ce mois comprend le cadrage, les accès, la construction et les tests sur vos vrais dossiers.",
  },
  {
    q: "Qui garde la main sur les accès ?",
    a: "Vous. L’agent travaille avec les accès que vous lui donnez, et vous pouvez les retirer à tout moment.",
  },
  {
    q: "L’agent peut-il modifier mes données sans que je le relise ?",
    a: "Au démarrage, les actions sensibles passent par une validation humaine. L’agent gagne en autonomie une fois que vous avez vu comment il travaille, cas par cas.",
  },
  {
    q: "Mon logiciel n’est pas dans la liste : que faire ?",
    a: "Envoyez-nous son nom depuis la [page contact](/contact). Nous vérifions s’il propose une interface de connexion avant de vous confirmer la faisabilité.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL_PAGE}#webpage`,
      url: URL_PAGE,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "fr",
      isPartOf: { "@id": "https://www.pulseoai.fr/#website" },
      publisher: { "@id": "https://www.pulseoai.fr/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.pulseoai.fr" },
        { "@type": "ListItem", position: 2, name: "Agents IA", item: "https://www.pulseoai.fr/agents-ia" },
        { "@type": "ListItem", position: 3, name: "Agent IA et vos outils", item: URL_PAGE },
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

export default function OutilsConnectesPage() {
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
                <li>
                  <Link href="/agents-ia">Agents IA</Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li className="pa-crumb-now">Agent IA et vos outils</li>
              </ol>
            </nav>

            <h1 className="pa-h1 pa-h1-agent">{H1}</h1>
            <p className="pa-lead">
              Un agent IA ne demande pas à votre équipe d’apprendre un nouvel outil. Il se connecte à ceux que vous
              avez déjà : votre messagerie, votre CRM, votre outil de facturation, votre agenda. Il lit ce qui s’y
              passe, prépare le travail, et vous soumet ce qui doit être validé.
            </p>
          </div>
        </section>

        <section className="pa-section pa-agent-body">
          <div className="pa-article">
            <div className="pa-article-block">
              <h2 className="pa-article-h2">Ce que « brancher un agent » veut dire</h2>
              <p className="pa-article-text">
                Un outil accepte un agent quand il propose une interface de connexion (une API, c’est-à-dire une
                porte d’entrée technique que les logiciels s’ouvrent entre eux). L’agent se sert alors des mêmes
                informations que vous, avec les accès que vous lui donnez. Vous pouvez retirer ces accès à tout
                moment. C’est aussi ce qui distingue un agent d’un chatbot, qui ne fait que répondre :{" "}
                <Link href="/blog/agent-ia-vs-chatbot-difference-pme">agent IA ou chatbot</Link>.
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Avec quels outils, et ce qui change chaque jour</h2>
              <p className="pa-article-text">
                Voici les outils sur lesquels nos agents se branchent, par domaine. La liste n’est pas exhaustive.
              </p>
              {FAMILLES.map((f) => (
                <div key={f.titre} className="pa-article-sub">
                  <h3 className="pa-article-h3">{f.titre}</h3>
                  <p className="pa-article-text pa-source">{outilsDe(f.domaine)}</p>
                  <p className="pa-article-text">{withLinks(f.texte)}</p>
                </div>
              ))}
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Ce que l’agent ne fait pas seul</h2>
              <ul className="pa-article-list">
                {NE_FAIT_PAS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Votre logiciel n’est pas dans la liste ?</h2>
              <p className="pa-article-text">
                Dites-nous son nom depuis la page contact. Nous vérifions s’il propose une interface de connexion,
                et nous confirmons la faisabilité avant de vous engager.
              </p>
              <div className="pa-actions">
                <Link href="/contact" className="pa-btn pa-btn-ghost">
                  <span>Dire quel outil vous utilisez</span>
                </Link>
              </div>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Combien de temps prend la mise en place</h2>
              <p className="pa-article-text">
                Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils. Ce mois
                sert au cadrage, aux accès, à la construction, puis aux tests sur vos vrais dossiers. Le budget est
                fixé avec vous sur devis, après l’étude du projet, puis un abonnement mensuel couvre la maintenance,
                les mises à jour et les modifications ; son montant dépend de l’agent.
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

        <section className="pa-section pa-agent-links">
          <div className="pa-inner">
            <div className="pa-actions">
              <Link href="/chiffrage-agent-ia?src=agents-ia" className="pa-btn pa-btn-primary">
                <span>Faire chiffrer votre agent IA</span>
              </Link>
              <Link href="/agents-ia" className="pa-btn pa-btn-ghost">
                <span>Voir les agents</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
