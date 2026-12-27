import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ChevronRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FaqJsonLd } from "@/components/json-ld";
import { LionField } from "@/components/lion/lion-field";
import "@/styles/lion/pages/faq.css";

const TITLE = "Agents IA pour PME : questions fréquentes · PulseoAI";
const DESCRIPTION =
  "Questions fréquentes sur les agents IA pour PME : fonctionnement, prix, données et mise en place. PulseoAI, agence IA sur mesure à Nantes.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.pulseoai.fr/faq",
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
  alternates: { canonical: "/faq" },
};

type FaqLink = { href: string; label: string };
/** La réponse reste en texte brut : c'est elle qui alimente le JSON-LD. Les liens vont dans links. */
type FaqItem = { question: string; answer: string; links?: FaqLink[] };
type FaqGroup = { id: string; title: string; markWord: string; items: FaqItem[] };

const faqGroups: FaqGroup[] = [
  {
    id: "fonctionnement",
    title: "Fonctionnement des agents IA",
    markWord: "agents IA",
    items: [
      {
        question: "Qu’est-ce qu’un agent IA en entreprise ?",
        answer:
          "Un agent IA est un programme qui exécute une tâche de bout en bout dans vos outils, sans qu’on ait besoin de lui parler. Il se déclenche sur un événement, une demande qui arrive, une échéance ou un dossier qui change d’état. Il va chercher l’information là où elle se trouve, dans votre boîte mail, votre CRM ou votre base de données, puis il prépare ou exécute l’action.",
        links: [{ href: "/agents-ia", label: "Voir tous nos agents IA" }],
      },
      {
        question: "Quelle différence entre un agent IA et ChatGPT ?",
        answer:
          "ChatGPT répond quand vous lui écrivez. Un agent IA agit sans qu’on le sollicite. La différence n’est pas l’intelligence du modèle, c’est l’accès et le droit d’agir. Un agent est connecté à vos outils, il lit vos données réelles et produit un résultat concret : un devis préparé, une relance envoyée, une demande qualifiée dans votre CRM. ChatGPT, lui, ne sait rien de votre entreprise tant que vous ne lui copiez pas les informations.",
        links: [{ href: "/blog/agent-ia-vs-chatbot-difference-pme", label: "Agent IA ou chatbot : la comparaison détaillée" }],
      },
      {
        question: "Quelle différence entre un agent IA et une automatisation classique ?",
        answer:
          "Une automatisation classique suit une règle fixe, si ceci alors cela. Elle ne sait rien faire d’autre que ce qui a été prévu. Un agent IA comprend le contexte, interprète une demande formulée librement et s’adapte aux cas particuliers. Concrètement, une automatisation peut envoyer un mail type à date fixe. Un agent peut lire la demande d’un client, comprendre ce qu’il veut, vérifier l’historique et rédiger une réponse adaptée à sa situation.",
      },
      {
        question: "Quelles tâches peut-on automatiser avec un agent IA ?",
        answer:
          "Toutes les tâches répétitives qui reposent sur de l’information disponible dans vos outils. Les plus fréquentes chez les PME : la relance des factures impayées, la qualification des demandes entrantes, la préparation de devis, le tri et le résumé de la boîte mail, la réponse de premier niveau au support client, la mise à jour de données entre plusieurs logiciels et la préparation de rapports. Si la tâche demande de lire, chercher, recouper et préparer, un agent sait la faire.",
        links: [
          { href: "/blog/agent-ia-outlook-gestion-emails-pme", label: "Agent IA et gestion des e-mails" },
          { href: "/blog/agent-ia-artisan-devis-relances", label: "Agent IA, devis et relances" },
        ],
      },
      {
        question: "Un agent IA peut-il se connecter à mon CRM et à mes outils ?",
        answer:
          "Oui. Un agent se branche sur les outils que vous utilisez déjà : messagerie, agenda, CRM, tableurs, outils de facturation, bases de données internes, messageries d’équipe. Le principe est de ne rien changer à votre environnement de travail : l’agent vient travailler dans vos outils, pas à côté.",
      },
      {
        question: "Que se passe-t-il si l’agent IA se trompe ?",
        answer:
          "Un agent n’est pas mis en service tant qu’il n’a pas été testé sur vos cas réels. Au démarrage, les actions sensibles passent par votre validation : l’agent vous soumet ce qu’il a préparé au lieu de l’envoyer seul. Une fois que vous êtes en confiance, il agit seul sur ce que vous lui confiez. Si quelque chose doit être ajusté avant la mise en service, on le reprend sans surcoût par rapport au budget fixé. Ensuite, l’abonnement mensuel couvre la maintenance, les mises à jour et les modifications.",
      },
      {
        question: "Un agent IA remplace-t-il un salarié ?",
        answer:
          "Non. Un agent IA retire des tâches, pas des personnes. Il prend en charge les relances qu’on repousse, le tri qu’on fait le soir, la saisie que personne ne veut faire. Vos équipes récupèrent le temps passé sur ces tâches et le consacrent au travail qui demande vraiment un humain : relation client, décision, terrain.",
      },
    ],
  },
  {
    id: "prix",
    title: "Prix et budget",
    markWord: "budget",
    items: [
      {
        question: "Combien coûte un agent IA pour une PME ?",
        answer:
          "Le prix dépend du cas d’usage, du nombre d’outils à connecter et du niveau d’autonomie souhaité. Un agent qui trie et prépare n’a pas le même coût qu’un agent qui exécute des actions dans plusieurs logiciels. Le prix est donc sur devis. Le premier échange sert à cadrer le besoin réel avant de chiffrer. Le budget est fixé avec vous avant le lancement, pour chaque agent.",
        links: [{ href: "/blog/combien-coute-agent-ia-pme", label: "Ce que coûte un agent IA : le détail des postes" }],
      },
    ],
  },
  {
    id: "donnees",
    title: "Données et sécurité",
    markWord: "Données",
    items: [
      {
        question: "Mes données restent-elles confidentielles avec un agent IA ?",
        answer:
          "La confidentialité est traitée dès le début du projet, avant la construction de l’agent. L’hébergement dépend du projet, mais vos données restent sur des serveurs sécurisés dont vous gardez le contrôle. Selon l’agent, nous faisons appel aux services d’IA les plus adaptés à la tâche. Ce sont des offres pour les entreprises : vos données ne servent pas à entraîner leurs modèles.",
      },
    ],
  },
  {
    id: "mise-en-place",
    title: "Mise en place",
    markWord: "Mise en place",
    items: [
      {
        question: "Comment intégrer l’IA dans les process d’une entreprise ?",
        answer:
          "On commence par un seul cas, pas par une refonte globale. On identifie la tâche qui coûte le plus de temps et qui présente le moins de risque, on construit l’agent autour de vos outils existants, on le teste sur vos cas réels, puis on le met en production. Les autres agents viennent ensuite, une fois que le premier a fait ses preuves. Intégrer l’IA ne veut pas dire changer votre façon de travailler, mais retirer de votre quotidien ce qui n’a jamais eu besoin d’un humain.",
      },
      {
        question: "Combien de temps faut-il pour mettre en place un agent IA ?",
        answer:
          "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils. Ce délai couvre le cadrage du cas d’usage, la construction, les tests sur vos données réelles et la mise en production.",
      },
      {
        question: "Par quel agent IA faut-il commencer ?",
        answer:
          "Par celui qui a le plus d’impact et le moins de risque. En pratique, c’est souvent une tâche qui revient chaque semaine, qui prend du temps et ne demande aucune expertise particulière, comme la relance des impayés ou la qualification des demandes entrantes. Le cadrage sert précisément à identifier ce premier cas plutôt que de tout automatiser d’un coup.",
        links: [{ href: "/agents-ia", label: "Choisir son premier agent" }],
      },
      {
        question: "Faut-il changer d’outils pour utiliser un agent IA ?",
        answer:
          "Non. Un agent se connecte à ce que vous avez déjà. La difficulté n’est jamais la technologie, c’est l’adoption par les équipes : l’agent s’adapte à votre environnement, pas l’inverse.",
      },
      {
        question: "Une petite entreprise peut-elle utiliser des agents IA ?",
        answer:
          "Oui. Il n’y a pas de taille minimale : il faut une tâche répétitive et des outils dans lesquels l’information existe déjà. Dans une PME, le dirigeant fait souvent lui-même les relances, les devis et le tri des e-mails : chaque tâche retirée se voit immédiatement dans sa semaine.",
      },
      {
        question: "Travaillez-vous avec des entreprises hors de Nantes ?",
        answer:
          "Oui. PulseoAI accompagne des entreprises à Nantes et en Loire-Atlantique, partout en France et en Suisse. Le travail se fait chez vous ou à distance, en visio et par e-mail. Au début, les points de suivi sont très réguliers, une fois par semaine ou plus. Ils s’espacent ensuite, selon les mises à jour et les ajouts à faire.",
        links: [{ href: "/contact", label: "Parler de mon projet" }],
      },
    ],
  },
];

/** Toutes les questions, dans l'ordre affiché : source unique de la page et du JSON-LD FAQPage. */
const allItems: FaqItem[] = faqGroups.flatMap((group) => group.items);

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
      name: "FAQ",
      item: "https://www.pulseoai.fr/faq",
    },
  ],
};


function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq__list pg-faq__list" data-reveal>
      {items.map((item) => (
        <details key={item.question} className="faq__item">
          <summary className="faq__q">
            <h3>{item.question}</h3>
            <span className="faq__ic" aria-hidden>+</span>
          </summary>
          <div className="faq__a">
            <p>{item.answer}</p>
            {item.links?.length ? (
              <p className="pg-faq__more">
                {item.links.map((link, i) => (
                  <span key={link.href + link.label}>
                    {i > 0 ? " · " : null}
                    <Link href={link.href} className="ul">{link.label}</Link>
                  </span>
                ))}
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Coupe le titre autour du mot mis en valeur, sans en modifier le texte. */
function MarkedTitle({ title, word }: { title: string; word: string }) {
  const i = title.indexOf(word);
  if (i < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <span className="kw">{word}</span>
      {title.slice(i + word.length)}
    </>
  );
}

function FaqSection({ id, n, title, markWord, items }: { id: string; n: number; title: string; markWord: string; items: FaqItem[] }) {
  return (
    <section className="pg-faq__group" id={id}>
      <div className="wrap pg-faq__grid">
        <div className="pg-faq__head">
          <div className="sec__label" data-n={`${String(n).padStart(2, "0")} / ${String(faqGroups.length).padStart(2, "0")}`} aria-hidden="true" />
          <h2 className="h2" data-reveal>
            <MarkedTitle title={title} word={markWord} />
          </h2>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}

export default function FaqPage() {
  return (
    <div className="pg-faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <FaqJsonLd items={allItems.map(({ question, answer }) => ({ question, answer }))} />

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
              <li>FAQ</li>
            </ol>
          </nav>

          <h1 className="h1">
            Questions fréquentes sur les{" "}
            <span className="kw">agents IA</span> pour PME
          </h1>

          <p className="lead">
            Ce que fait concrètement un agent IA dans une entreprise, ce qui le distingue d’un assistant comme ChatGPT, comment se passe une mise en place, combien ça coûte et comment vos données sont protégées.
          </p>
          <p className="txt">
            Réponses simples, sans jargon, pour les dirigeants de PME qui veulent confier une tâche répétitive à un agent IA sur mesure, à Nantes ou ailleurs en France.
          </p>

          <div className="badges pg-faq__chips">
            <span className="badge badge--dot">Agents IA</span>
            <span className="badge badge--dot">Vos outils</span>
            <span className="badge badge--dot">Mise en place</span>
            <span className="badge badge--dot">Budget fixe</span>
          </div>

          <div className="btns">
            <Link href="/contact" className="btn btn--acc">
              Parler de mon projet
            </Link>
            <Link href="/agents-ia" className="btn btn--ghost">
              Découvrir notre offre
            </Link>
          </div>
        </div>
      </section>

      {/* ----------------------- QUESTIONS (crème) ----------------------- */}
      <div className="surface-cream pg-faq__cream" data-surface="light">
        {faqGroups.map((group, i) => (
          <FaqSection
            key={group.id}
            id={group.id}
            n={i + 1}
            title={group.title}
            markWord={group.markWord}
            items={group.items}
          />
        ))}
      </div>

      {/* ----------------------------- APPEL FINAL ----------------------- */}
      <section className="sec pg-faq__cta">
        <div className="wrap">
          <div className="sec__head pg-faq__cta-head">
            <h2 className="h2" data-reveal>
              Une tâche répétitive à confier à un{" "}
              <span className="kw">agent IA</span> ?
            </h2>
            <p className="lead" data-reveal style={{ "--rd": "80ms" } as CSSProperties}>
              Décrivez-nous la tâche qui vous prend du temps chaque semaine. Nous vous répondons sous 48 h maximum, souvent plus vite.
            </p>

            <div className="btns" data-reveal style={{ "--rd": "140ms" } as CSSProperties}>
              <Link href="/contact" className="btn btn--acc btn--lg">
                Parler de mon projet
              </Link>
              <Link href="/agents-ia" className="btn btn--ghost btn--lg">
                Découvrir notre offre
              </Link>
            </div>
          </div>

          <div className="is-wide pg-faq__form">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
