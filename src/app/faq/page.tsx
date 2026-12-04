import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FaqJsonLd } from "@/components/json-ld";
import "@/styles/pages/faq.css";

export const metadata: Metadata = {
  title: "FAQ agents IA",
  description:
    "Questions fréquentes sur les agents IA pour PME : fonctionnement, mise en place, outils, coût et données. PulseoAI, agence IA à Nantes.",
  openGraph: {
    title: "FAQ agents IA · PulseoAI",
    description:
      "Questions fréquentes sur les agents IA pour PME : fonctionnement, mise en place, outils, coût et données. PulseoAI, agence IA à Nantes.",
    url: "https://www.pulseoai.fr/faq",
    siteName: "PulseoAI",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ agents IA · PulseoAI",
    description:
      "Questions fréquentes sur les agents IA pour PME : fonctionnement, mise en place, outils, coût et données. PulseoAI, agence IA à Nantes.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/faq" },
};

type FaqItem = {
  question: string;
  answer: string;
};

const agentItems: FaqItem[] = [
  {
    question: "Qu’est-ce qu’un agent IA en entreprise ?",
    answer:
      "Un agent IA est un programme qui exécute une tâche de bout en bout dans vos outils, sans qu’on ait besoin de lui parler. Il se déclenche sur un événement, une demande qui arrive, une échéance, un dossier qui change d’état. Il va chercher l’information là où elle se trouve, dans votre boîte mail, votre CRM ou votre base de données, puis il prépare ou exécute l’action. C’est la différence avec un assistant conversationnel, qui attend une question pour répondre.",
  },
  {
    question: "Quelle différence entre un agent IA et ChatGPT ?",
    answer:
      "ChatGPT répond quand vous lui écrivez. Un agent IA agit sans qu’on le sollicite. La différence n’est pas l’intelligence du modèle, c’est l’accès et le droit d’agir. Un agent est connecté à vos outils, il lit vos données réelles et il produit un résultat concret, un devis préparé, une relance envoyée, une demande qualifiée dans votre CRM. ChatGPT, lui, ne sait rien de votre entreprise tant que vous ne lui copiez pas les informations.",
  },
  {
    question: "Quelle différence entre un agent IA et une automatisation classique ?",
    answer:
      "Une automatisation classique suit une règle fixe, si ceci alors cela. Elle ne sait rien faire d’autre que ce qui a été prévu. Un agent IA comprend le contexte, interprète une demande formulée librement, et s’adapte aux cas particuliers. Concrètement, une automatisation peut envoyer un mail type à date fixe. Un agent peut lire la demande d’un client, comprendre ce qu’il veut, vérifier l’historique et rédiger une réponse adaptée à sa situation.",
  },
  {
    question: "Comment intégrer l’IA dans les process d’une entreprise ?",
    answer:
      "On commence par un seul cas, pas par une refonte globale. On identifie la tâche qui coûte le plus de temps et qui présente le moins de risque, on construit l’agent autour de vos outils existants, on le teste sur vos cas réels, puis on le met en production. Les autres agents viennent ensuite, une fois que le premier a fait ses preuves. Intégrer l’IA ne veut pas dire changer votre façon de travailler, mais retirer de votre quotidien ce qui n’a jamais eu besoin d’un humain.",
  },
  {
    question: "Quelles tâches peut-on automatiser avec un agent IA ?",
    answer:
      "Toutes les tâches répétitives qui reposent sur de l’information disponible dans vos outils. Les plus fréquentes chez les PME sont la relance des factures impayées, la qualification des demandes entrantes, la préparation de devis, le tri et le résumé de la boîte mail, la réponse de premier niveau au support client, la mise à jour de données entre plusieurs logiciels et la préparation de rapports. La règle est simple, si la tâche demande de lire, chercher, recouper et préparer, un agent sait la faire.",
  },
  {
    question: "Combien de temps faut-il pour mettre en place un agent IA ?",
    answer:
      "Comptez environ un mois entre le premier échange et un agent qui tourne réellement dans vos outils. Ce délai couvre le cadrage du cas d’usage, la construction, les tests sur vos données réelles et la mise en production. Le suivi, lui, ne s’arrête pas là, l’agent est maintenu et ajusté au fil du temps.",
  },
  {
    question: "Combien coûte un agent IA pour une PME ?",
    answer:
      "Le prix dépend du cas, du nombre d’outils à connecter et du niveau d’autonomie souhaité. Un agent qui trie et prépare n’a pas le même coût qu’un agent qui exécute des actions dans plusieurs logiciels. C’est justement l’objet du premier échange, cadrer le besoin réel avant de chiffrer. Le budget est fixé avec vous avant le lancement, pour chaque agent.",
  },
  {
    question: "Un agent IA peut-il se connecter à mon CRM et à mes outils ?",
    answer:
      "Oui. Un agent se branche sur les outils que vous utilisez déjà, messagerie, agenda, CRM, tableurs, outils de facturation, bases de données internes, messageries d’équipe. Le principe est justement de ne rien changer à votre environnement de travail. L’agent vient travailler dans vos outils, pas à côté.",
  },
  {
    question: "Mes données restent-elles confidentielles avec un agent IA ?",
    answer:
      "Oui. L’hébergement dépend du projet, mais vos données restent sur des serveurs sécurisés dont vous gardez le contrôle, au même titre que nous. Elles ne sont pas dispersées dans des outils tiers et vous savez à tout moment où elles se trouvent. La confidentialité est un point de cadrage traité dès le départ du projet, avant même la construction de l’agent.",
  },
  {
    question: "Que se passe-t-il si l’agent IA se trompe ?",
    answer:
      "On ne livre pas un agent tant qu’il n’est pas fiable. Il est testé sur vos cas réels avant d’entrer en production, et sur les actions sensibles il vous soumet ce qu’il a préparé au lieu de l’envoyer seul. Si quelque chose doit être ajusté, on le reprend jusqu’à ce que ce soit carré, sans surcoût par rapport au budget fixé au départ.",
  },
  {
    question: "Un agent IA remplace-t-il un salarié ?",
    answer:
      "Non. Un agent IA retire des tâches, pas des personnes. Ce qu’il prend en charge, ce sont les relances qu’on repousse, le tri qu’on fait le soir, la saisie que personne ne veut faire. Vos équipes récupèrent le temps qu’elles passaient sur ces tâches et le rendent au travail qui demande vraiment un humain, la relation client, la décision, le terrain.",
  },
  {
    question: "Une petite entreprise peut-elle utiliser des agents IA ?",
    answer:
      "Oui, et souvent avec plus d’impact qu’une grande. Dans une PME, le dirigeant fait lui-même les relances, les devis et le tri des mails. Chaque tâche retirée se voit immédiatement dans sa semaine. Il n’y a pas de taille minimale, il faut simplement une tâche répétitive et des outils dans lesquels l’information existe déjà.",
  },
  {
    question: "Par quel agent IA faut-il commencer ?",
    answer:
      "Par celui qui a le plus d’impact et le moins de risque. En pratique, c’est souvent une tâche qui revient chaque semaine, qui prend du temps et qui ne demande aucune expertise particulière, comme la relance des impayés ou la qualification des demandes entrantes. Le cadrage sert précisément à identifier ce premier cas plutôt que de tout automatiser d’un coup.",
  },
  {
    question: "Faut-il changer d’outils pour utiliser un agent IA ?",
    answer:
      "Non. Un agent se connecte à ce que vous avez déjà. Changer d’outils serait le meilleur moyen de faire échouer le projet, parce que la difficulté n’est jamais la technologie, c’est l’adoption par les équipes. L’agent s’adapte à votre environnement, pas l’inverse.",
  },
  {
    question: "Travaillez-vous avec des entreprises hors de Nantes ?",
    answer:
      "Oui. PulseoAI accompagne des entreprises partout en France, ainsi qu’en Suisse. Le travail se fait à distance, avec des points réguliers.",
  },
];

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
    <div className="fq-list">
      {items.map((item) => (
        <details key={item.question}>
          <summary>
            <h3>{item.question}</h3>
            <span aria-hidden>+</span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Coupe le titre autour du mot a surligner, sans en modifier le texte. */
function MarkedTitle({ title, word, mark }: { title: string; word: string; mark: string }) {
  const i = title.indexOf(word);
  if (i < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <span className={`fq-m ${mark}`}>{word}</span>
      {title.slice(i + word.length)}
    </>
  );
}

function FaqSection({ mark, title, markWord, items }: { mark: string; title: string; markWord: string; items: FaqItem[] }) {
  return (
    <section className="fq">
      <div className="fq-inner">
        <h2>
          <MarkedTitle title={title} word={markWord} mark={mark} />
        </h2>
      </div>
      <FaqAccordion items={items} />
    </section>
  );
}

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <FaqJsonLd items={agentItems} />

      {/* ---------------------------- HERO ---------------------------- */}
      <section className="fq fq-hero">
        <div className="fq-inner">
          <nav aria-label="Fil d'Ariane">
            <ol className="fq-crumb">
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li className="fq-crumb-now">FAQ</li>
            </ol>
          </nav>

          <h1>
            Questions fréquentes sur les{" "}
            <span className="fq-m fq-m1">agents IA</span>.
          </h1>

          <div className="fq-duo">
            <p className="fq-duo-1">
              Ce que fait concrètement un agent IA dans une entreprise, ce qui le distingue d’un assistant comme ChatGPT, et comment se passe une mise en place.
            </p>
            <p className="fq-duo-2">
              Des réponses simples, sans jargon, pour comprendre comment PulseoAI conçoit des agents IA sur mesure pour les PME.
            </p>
          </div>

          <div className="fq-chips">
            <span className="fq-chip">Agents IA</span>
            <span className="fq-chip">Vos outils</span>
            <span className="fq-chip">Mise en place</span>
            <span className="fq-chip">Budget fixe</span>
          </div>

          <div className="fq-cta">
            <Link href="/contact" className="fq-btn fq-btn-1">
              Parler de mon projet
            </Link>
            <Link href="/agents-ia" className="fq-btn fq-btn-2">
              Découvrir notre offre
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        title="Agents IA et automatisation"
        markWord="Agents IA"
        mark="fq-m5"
        items={agentItems}
      />

      {/* ----------------------------- CTA FINAL ----------------------- */}
      <section className="fq">
        <div className="fq-inner">
          <h2>
            Une tâche répétitive à confier à un{" "}
            <span className="fq-m fq-m4">agent IA</span> ?
          </h2>
          <p className="fq-lead">
            Décrivez-nous la tâche qui vous prend du temps chaque semaine. Nous vous répondons sous 48 h maximum, souvent plus vite.
          </p>

          <div className="fq-cta">
            <Link href="/contact" className="fq-btn fq-btn-1">
              Parler de mon projet
            </Link>
            <Link href="/agents-ia" className="fq-btn fq-btn-2">
              Découvrir notre offre
            </Link>
          </div>
        </div>

        <div className="fq-form-head">
          <Image
            sizes="(max-width: 767px) 200px, 420px"
            src="/illustrations/VHl73R9s.png"
            alt="Mascotte lion qui invite à parler de votre projet"
            width={1536}
            height={1536}
            loading="lazy"
            className="fq-lion"
          />
        </div>

        <div className="fq-form-wrap">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
