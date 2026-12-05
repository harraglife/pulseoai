import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OUTILS } from "@/lib/agents";
import "@/styles/pages/agents-ia.css";

/**
 * Page « Agent IA pour PME en Suisse » : brief Semchat du 5 décembre 2026, complété par les
 * réponses du propriétaire (devis en euros, agents en français, allemand et italien, hébergement
 * des données en Suisse possible sur demande, travail en visio, par e-mail et par téléphone).
 * Les règles locales sont présentées comme des questions à poser à un juriste, jamais comme un avis.
 */
const URL_PAGE = "https://www.pulseoai.fr/agent-ia-pme-suisse";
const TITLE = "Agent IA PME en Suisse : que vérifier avant de démarrer";
const DESCRIPTION =
  "Agent IA pour PME en Suisse romande : données, langue, règles locales et budget à vérifier avant de lancer un projet avec PulseoAI.";
const H1 = "Agent IA pour PME en Suisse : ce qu’il faut vérifier avant de démarrer";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/agent-ia-pme-suisse" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL_PAGE,
    locale: "fr_CH",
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

const NLPD_SOURCE = "https://www.kmu.admin.ch/fr/nouvelle-loi-sur-la-protection-des-donnees-nlpd";

const DONNEES = [
  "Quelles données l’agent lit, et lesquelles il n’a pas le droit de lire.",
  "Où les données sont hébergées, et chez quel sous-traitant. Si vous le demandez, l’hébergement de vos données peut se faire en Suisse. Les services d’IA que l’agent utilise se choisissent au cadrage : on vérifie pour chacun où les données sont traitées.",
  "Le contrat écrit avec chaque sous-traitant.",
  "Qui peut accéder aux journaux de l’agent, et combien de temps ils sont conservés.",
  "La possibilité de retirer un accès à tout moment : c’est le cas pour tous nos agents.",
  "Les données sensibles exclues du périmètre : santé, candidatures, litiges.",
];

const QUESTIONS_JURISTE = [
  "Les outils d’IA utilisés traitent-ils des données hors de Suisse, dans quels pays, et sur quelle base contractuelle ?",
  "Quels contrats de sous-traitance faut-il signer, avec l’agence et avec les éditeurs des outils connectés ?",
  "Comment informer vos clients ou vos candidats quand un traitement est automatisé ?",
  "Le tri de candidatures ou le suivi des salariés relève-t-il de règles particulières ?",
  "Votre entreprise doit-elle tenir un registre des activités de traitement, selon sa taille et ses données ?",
  "Vos clients situés dans l’Union européenne relèvent-ils aussi du RGPD ?",
];

/** FAQ affichée et balisée avec le même texte. */
const FAQ = [
  {
    q: "Un agent IA peut-il traiter les données de clients suisses ?",
    a: "Oui, sous conditions : le périmètre des données, le lieu d’hébergement et les contrats de sous-traitance se vérifient avant le démarrage, avec votre juriste.",
  },
  {
    q: "Les données doivent-elles rester en Suisse ?",
    a: "Cela dépend des outils et des pays de traitement : la réponse se fixe avec votre juriste au cadrage. Si vous le souhaitez, l’hébergement de vos données peut se faire en Suisse.",
  },
  {
    q: "Faut-il un agent en allemand ?",
    a: "Cela dépend de votre clientèle. L’agent écrit en français, en allemand ou en italien, dans la langue choisie au cadrage.",
  },
  {
    q: "Combien coûte un agent IA en Suisse ?",
    a: "Le prix dépend de la tâche et de la maintenance. Le budget est fixé avec vous sur devis, en euros, avant le lancement.",
  },
  {
    q: "Travaillez-vous à distance avec une entreprise suisse ?",
    a: "Oui. Tout se fait à distance, en visio, par e-mail et par téléphone. Au début, les points de suivi sont très réguliers, une fois par semaine ou plus ; ils s’espacent ensuite, selon les mises à jour et les ajouts à faire.",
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
    },
    {
      "@type": "Service",
      name: "Agent IA sur mesure pour PME en Suisse",
      serviceType: "Création et intégration d’agents IA pour PME",
      provider: { "@id": "https://www.pulseoai.fr/#organization" },
      areaServed: { "@type": "Country", name: "Suisse" },
      url: URL_PAGE,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.pulseoai.fr" },
        { "@type": "ListItem", position: 2, name: "Agent IA PME en Suisse", item: URL_PAGE },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function AgentIaPmeSuissePage() {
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
                <li className="pa-crumb-now">Agent IA PME en Suisse</li>
              </ol>
            </nav>

            <h1 className="pa-h1 pa-h1-agent">{H1}</h1>
            <p className="pa-lead">
              Un agent IA lit vos e-mails, votre CRM et vos devis. Avant de lui ouvrir ces accès, quelques
              points se vérifient. PulseoAI, agence IA spécialisée pour les PME, conçoit des agents IA sur mesure,
              en Suisse comme en France : voici ce qu’il faut regarder avant de démarrer. Cette page ne remplace pas l’avis d’un
              juriste.
            </p>
          </div>
        </section>

        <section className="pa-section pa-agent-body">
          <div className="pa-article">
            <div className="pa-article-block">
              <h2 className="pa-article-h2">Ce qu’un agent IA touche dans votre entreprise</h2>
              <p className="pa-article-text">
                Messagerie, CRM, devis, facturation, planning : un agent travaille dans les outils que vous
                utilisez déjà, et il y agit. C’est ce qui le distingue d’un simple chatbot, comme nous
                l’expliquons dans notre article{" "}
                <Link href="/blog/agent-ia-vs-chatbot-difference-pme">agent IA ou chatbot</Link>. Par exemple,
                un{" "}
                <Link href="/blog/agent-ia-outlook-gestion-emails-pme">agent de gestion des e-mails</Link> lit et
                trie votre messagerie. Voici les outils qu’un agent peut brancher, par domaine :
              </p>
              <ul className="pa-article-list">
                {OUTILS.map((o) => (
                  <li key={o.domaine}>
                    <strong>{o.domaine} :</strong> {o.outils}
                  </li>
                ))}
              </ul>
              <p className="pa-article-text">
                La liste n’est pas exhaustive. Ce que chaque outil change au quotidien est détaillé sur notre page{" "}
                <Link href="/agents-ia/outils-connectes">agent IA et vos outils</Link>.
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Données : six points à vérifier</h2>
              <p className="pa-article-text">
                Avant de démarrer, ces six points se règlent par écrit. Les services d’IA que nous utilisons sont
                des offres pour les entreprises : vos données ne servent pas à entraîner leurs modèles.
              </p>
              <ul className="pa-article-list">
                {DONNEES.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Langue : français, allemand, italien</h2>
              <p className="pa-article-text">
                Selon la région de vos clients, l’agent écrit en français, en allemand ou en italien. La langue se
                décide au cadrage, avec le ton : vouvoiement, formules de politesse et usages de chaque région.
                Nous avons déjà livré un agent qui écrit à ses clients dans une autre langue que le français.
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Règles locales à confirmer avec un juriste</h2>
              <p className="pa-article-text">
                La loi fédérale sur la protection des données révisée (nLPD) s’applique depuis le 1er septembre
                2023 : le{" "}
                <a href={NLPD_SOURCE} target="_blank" rel="noopener noreferrer">
                  portail PME de la Confédération
                </a>{" "}
                résume ce qui change pour les entreprises. Pour votre projet, voici les questions à poser à votre
                juriste avant de démarrer :
              </p>
              <ul className="pa-article-list">
                {QUESTIONS_JURISTE.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Budget</h2>
              <p className="pa-article-text">
                Le budget est fixé avec vous sur devis, avant le lancement, pour chaque agent. Nos devis sont
                établis en euros. Le coût dépend de la tâche à confier et de l’abonnement mensuel, qui couvre la
                maintenance, les mises à jour et les modifications. Pour comprendre les postes de coût, lisez
                notre article{" "}
                <Link href="/blog/combien-coute-agent-ia-pme">combien coûte un agent IA pour une PME</Link>.
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Comment on démarre</h2>
              <p className="pa-article-text">
                Tout se fait à distance, en visio, par e-mail et par téléphone. Le premier échange sert à cadrer
                le projet et à choisir la tâche à confier. Au démarrage, les actions sensibles passent par votre
                validation ; l’agent gagne en autonomie une fois que vous êtes en confiance. Comptez environ un
                mois entre le premier échange et un agent qui tourne dans vos outils. Toute notre offre est sur la
                page <Link href="/agents-ia">nos agents IA pour PME</Link>.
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
                    <p className="pa-faq-answer">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pa-section pa-agent-links">
          <div className="pa-inner">
            <h2 className="pa-h2">Parler de votre projet</h2>
            <p className="pa-lead">
              Décrivez-nous la tâche à confier à un agent : nous vous répondons sous 48 h maximum, souvent plus
              vite.
            </p>
            <div className="pa-actions">
              <Link href="/contact" className="pa-btn pa-btn-primary">
                <span>Parler de mon projet</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
