import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LionField } from "@/components/lion/lion-field";
import { Questionnaire } from "./questionnaire";
import "@/styles/lion/pages/offres.css";

/**
 * Page « Chiffrage d'un agent IA sur mesure en 7 questions » : brief Semchat du 5 décembre 2026
 * (simulateur de coût), adapté aux choix du propriétaire : aucun prix affiché, uniquement des
 * agents sur mesure, pas de case de consentement. Les quatre postes de coût et la FAQ reprennent
 * le guide /blog/combien-coute-agent-ia-pme, sans aucun chiffre.
 */
const URL_PAGE = "https://www.pulseoai.fr/chiffrage-agent-ia";
const TITLE = "Chiffrage d’un agent IA sur mesure en 7 questions · PulseoAI";
const DESCRIPTION =
  "Agence IA à Nantes : répondez à 7 questions sur la tâche à confier à un agent IA, voyez ce qui fait varier son coût et recevez notre réponse sous 48 h.";
const H1 = "Faites chiffrer votre agent IA sur mesure en 7 questions";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/chiffrage-agent-ia" },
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

/** Les quatre postes de coût, d'après le guide de prix (sans chiffre). */
const POSTES = [
  {
    titre: "Le cadrage",
    texte:
      "Il décrit le processus, ses exceptions, les outils concernés et les règles de décision. C’est lui qui évite les mauvaises surprises ensuite.",
  },
  {
    titre: "La construction",
    texte:
      "Elle couvre la connexion aux outils, l’écriture des instructions de l’agent, les tests sur des cas réels et la mise en production. Son prix dépend surtout du nombre d’outils à relier et de la qualité de leurs interfaces.",
  },
  {
    titre: "Les appels au modèle",
    texte:
      "Ils sont facturés à l’usage par le fournisseur d’IA, selon le volume de texte traité. Le modèle de langage est devenu le poste le moins cher.",
  },
  {
    titre: "L’hébergement et la maintenance",
    texte:
      "Ils couvrent le serveur ou la plateforme, la surveillance des erreurs et les ajustements quand vos outils ou vos règles changent.",
  },
];

/** FAQ du guide de prix, sans chiffre, ramenée à l'agent sur mesure. Même texte dans le JSON-LD. */
const FAQ = [
  {
    q: "Un agent IA coûte-t-il moins cher qu’un salarié ?",
    a: "La comparaison est trompeuse. Un agent IA ne remplace pas un poste, il absorbe une partie répétitive d’un processus : tri, qualification, relance, saisie. Le bon calcul compare le coût de l’agent au temps libéré sur ces tâches, valorisé au coût horaire réel de la personne qui les faisait. Notre article [agent IA ou embauche](/blog/agent-ia-ou-embauche-pme) détaille la comparaison.",
  },
  {
    q: "Faut-il payer un abonnement chaque mois ?",
    a: "Oui. Même un agent sur mesure consomme des appels au modèle, un hébergement et une maintenance. Chez nous, un abonnement mensuel couvre la maintenance, les mises à jour et les modifications.",
  },
  {
    q: "Combien de temps faut-il pour rentabiliser un agent IA ?",
    a: "Cela dépend du volume de la tâche. Un agent qui traite chaque jour de nombreuses demandes libère vite du temps. Un agent qui tourne rarement, sur une tâche marginale, peut ne jamais être rentable, même s’il fonctionne parfaitement : dans ce cas, nous vous le disons.",
  },
  {
    q: "Peut-on commencer avec un petit budget ?",
    a: "Oui, en commençant par une tâche étroite et bien décrite. Un premier agent limité à une tâche permet de mesurer le gain réel avant d’en confier d’autres. Pour la choisir, voir notre article [par quelle tâche commencer](/blog/premier-agent-ia-quelle-tache-confier).",
  },
  {
    q: "Le prix dépend-il du nombre d’utilisateurs ?",
    a: "Rarement pour un agent sur mesure, qui se paie à la construction et à l’usage plutôt que par utilisateur.",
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
        { "@type": "ListItem", position: 2, name: "Chiffrage d’un agent IA", item: URL_PAGE },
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

export default function ChiffrageAgentIaPage() {
  return (
    <div className="pg-of">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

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
              <li>Chiffrage d’un agent IA</li>
            </ol>
          </nav>

          <h1 className="h1">{H1}</h1>
          <p className="lead">
            Agence IA Nantes sur mesure, spécialisée pour les PME. Répondez à 7 questions sur la tâche à confier
            à un agent IA : vous voyez ce qui fera varier son coût, puis vous recevez notre réponse sous 48 h
            maximum, souvent plus vite. Il n’y a pas de prix catalogue : chaque agent est construit pour votre
            tâche, et son budget est fixé avec vous sur devis.
          </p>
        </div>
      </section>

      <section className="pg-of__quiz" aria-label="Questionnaire de chiffrage">
        <div className="wrap is-wide">
          <Questionnaire />
        </div>
      </section>

      <section className="pg-of__body">
        <div className="wrap is-col">
          <div className="pg-of__block">
            <h2 className="h2" data-reveal>Ce qui compose le coût d’un agent IA sur mesure</h2>
            <p className="txt">
              Un agent IA coûte ce que coûte le processus qu’il prend en charge. Son coût se lit en quatre postes :
            </p>
            {POSTES.map((p) => (
              <div key={p.titre} className="pg-of__sub">
                <h3 className="pg-of__h3">{p.titre}</h3>
                <p className="txt">{p.texte}</p>
              </div>
            ))}
            <p className="txt">
              Le détail de ces postes est dans notre guide{" "}
              <Link href="/blog/combien-coute-agent-ia-pme">combien coûte un agent IA pour une PME</Link>.
            </p>
          </div>

          <div className="pg-of__block pg-of__faq" data-surface="light">
            <h2 className="h2" data-reveal>Questions fréquentes</h2>
            <div className="faq__list">
              {FAQ.map((item) => (
                <details key={item.q} className="faq__item">
                  <summary className="faq__q">
                    <span>{item.q}</span>
                    <span className="faq__ic" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="faq__a">{withLinks(item.a)}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="pg-of__block pg-of__last">
            <p className="txt">
              Vous préférez nous écrire directement ? Passez par notre <Link href="/contact">page contact</Link>.
              Toute notre offre est sur la page <Link href="/agents-ia">nos agents IA pour PME</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
