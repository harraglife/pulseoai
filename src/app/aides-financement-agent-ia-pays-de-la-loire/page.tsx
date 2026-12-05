import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import "@/styles/pages/agents-ia.css";

/**
 * Page « Aides pour financer un agent IA en Pays de la Loire » : brief Semchat du 5 décembre 2026.
 * Chaque montant et chaque condition vient d'une source officielle lue le 5 décembre 2026
 * (Région Pays de la Loire, Bpifrance, Direction générale des Entreprises, France Num).
 * Aucune promesse d'éligibilité : l'organisme qui instruit le dossier décide.
 */
const URL_PAGE = "https://www.pulseoai.fr/aides-financement-agent-ia-pays-de-la-loire";
const TITLE = "Aides pour financer un agent IA en Pays de la Loire · PulseoAI";
const DESCRIPTION =
  "Aides régionales et nationales pour financer un agent IA en PME : conditions, sources officielles et date de vérification.";
const H1 = "Aides pour financer un agent IA en Pays de la Loire";
const VERIFIE = "5 décembre 2026";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/aides-financement-agent-ia-pays-de-la-loire" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL_PAGE,
    siteName: "PulseoAI",
    locale: "fr_FR",
    type: "article",
    publishedTime: "2026-12-05",
    modifiedTime: "2026-12-05",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

/* Sources officielles, lues le 5 décembre 2026. */
const SRC = {
  regionInvest: "https://www.paysdelaloire.fr/les-aides/pays-de-la-loire-investissement-numerique",
  regionInvestReglement:
    "https://www.paysdelaloire.fr/sites/default/files/aides/e6430c27-2274-11ea-998f-67dc6da911d7/subvention_reglementintervention_e6430c27_ri.pdf",
  regionInvestFaq:
    "https://www.paysdelaloire.fr/sites/default/files/aides/e6430c27-2274-11ea-998f-67dc6da911d7/subvention_faq_e6430c27_annexe-2.pdf",
  franceNumInvest: "https://www.francenum.gouv.fr/aides-financieres/pays-de-la-loire-investissement-numerique",
  regionConseil: "https://www.paysdelaloire.fr/conseil",
  regionPret: "https://www.paysdelaloire.fr/les-aides/pays-de-la-loire-pret-entreprise",
  bpiDiag: "https://www.bpifrance.fr/catalogue-offres/diag-data-ia",
  dgeOsezIa: "https://www.entreprises.gouv.fr/osez-lia",
  franceNumBoost:
    "https://www.francenum.gouv.fr/aides-financieres/financez-la-numerisation-de-votre-tpe-pme-avec-le-pret-boost-transformation",
  franceNumRegion: "https://www.francenum.gouv.fr/pres-de-chez-moi/pays-de-la-loire",
  solutionsCo: "https://www.solutions-eco.fr/",
};

/** Rend les liens écrits [libellé](adresse) : liens internes en <Link>, sources externes dans un nouvel onglet. */
function withLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    return m[2].startsWith("/") ? (
      <Link key={i} href={m[2]}>
        {m[1]}
      </Link>
    ) : (
      <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">
        {m[1]}
      </a>
    );
  });
}

/** Texte brut d'un texte à liens, pour le JSON-LD (identique à l'affichage, sans les liens). */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const QUESTIONS = [
  "**Quelle est la taille de votre entreprise ?** Effectif, chiffre d’affaires et ancienneté : chaque aide fixe ses propres seuils.",
  "**Que voulez-vous financer : un logiciel, une prestation de conseil ou un diagnostic ?** Les aides ne prennent pas en charge les mêmes dépenses.",
  "**Avez-vous déjà signé le devis ?** Pour les subventions de la Région, le dossier se dépose avant d’engager la dépense. Une fois le devis signé, il est trop tard.",
];

type Aide = {
  nom: string;
  intro: string;
  points: string[];
  note?: string;
  sources: string;
};

const AIDES_REGION: Aide[] = [
  {
    nom: "Pays de la Loire Investissement numérique",
    intro:
      "Cette subvention aide les petites entreprises à acquérir des logiciels à forte valeur ajoutée, dans le cadre d’un projet de développement significatif.",
    points: [
      "**Montant :** 30 % du coût hors taxe des dépenses éligibles (40 % pour une solution éco-conçue), avec au moins 5 000 € HT de dépenses. L’aide est plafonnée à 15 000 €, et une entreprise ne peut l’obtenir qu’une seule fois.",
      "**Dépenses retenues :** acquisition, installation, paramétrage et intégration du logiciel, abonnement et maintenance sur un an au plus, formation liée à l’intégration du logiciel, hors formations prises en charge par un OPCO.",
      "**Pour qui :** entreprises de moins de 50 salariés, créées depuis plus de 2 ans, à activité marchande majoritaire, avec un chiffre d’affaires d’au plus 10 M€ et implantées en Pays de la Loire. Les professions non commerciales réglementées, les établissements publics et l’e-commerce sont exclus.",
      "**À fournir :** la preuve que l’investissement s’inscrit dans une démarche stratégique, par un rapport d’étude rédigé par un conseil externe ou par l’entreprise elle-même.",
      "**Non retenu :** les achats financés par crédit-bail ou location financière.",
    ],
    note: "**Et un agent IA sur mesure ?** Parmi les investissements éligibles, le règlement de l’aide cite le logiciel ou l’application métier développé selon un cahier des charges, pour un besoin que les logiciels standards ne couvrent pas. Un agent conçu sur mesure n’entre pas forcément dans cette catégorie. Demandez la réponse à la Région ou à Solutions&co avant de compter dessus.",
    sources: `Sources : [fiche de la Région](${SRC.regionInvest}), [règlement d’intervention](${SRC.regionInvestReglement}) et [fiche France Num](${SRC.franceNumInvest}). Vérifié le ${VERIFIE}.`,
  },
  {
    nom: "Pays de la Loire Conseil",
    intro:
      "Cette subvention prend en charge une partie d’une prestation de conseil ponctuelle, confiée au consultant choisi par l’entreprise. La transition numérique fait partie des thèmes retenus, avec la cybersécurité.",
    points: [
      "**Montant :** jusqu’à 30 % du coût hors taxe, pour au moins 5 000 € HT de dépenses, avec un plafond de 15 000 € par aide. Le total des aides « Pays de la Loire Conseil » d’une même entreprise ne dépasse pas 30 000 € sur trois années civiles.",
      "**Pour qui :** PME, associations et groupements situés en Pays de la Loire, dans un secteur éligible (industrie, artisanat, numérique, commerce de détail, tourisme et d’autres), créés depuis au moins deux ans.",
      "**Démarche :** le dossier se dépose à la Région avant d’engager la dépense.",
    ],
    sources: `Source : [fiche de la Région](${SRC.regionConseil}). Vérifié le ${VERIFIE}.`,
  },
  {
    nom: "Pays de la Loire Prêt Entreprise",
    intro:
      "Ce prêt de la Région s’adresse aux entreprises industrielles, pour des projets d’investissement conséquents. Il peut couvrir des dépenses immatérielles et des besoins en fonds de roulement.",
    points: [
      "**Montant :** de 50 000 € à 2 000 000 €, à un taux de 1,9 % (TEG), sans garantie ni coûts additionnels.",
      "**Pour qui :** les entreprises industrielles des Pays de la Loire. La Région intervient aux côtés de financeurs privés, comme les banques.",
    ],
    sources: `Source : [fiche de la Région](${SRC.regionPret}). Vérifié le ${VERIFIE}.`,
  },
];

const AIDES_NATIONALES: Aide[] = [
  {
    nom: "Diag Data IA (Bpifrance, France 2030)",
    intro:
      "Un expert agréé par Bpifrance intervient 8 jours, sur 3 mois au plus : état des lieux, repérage de cas d’usage concrets de l’IA dans votre entreprise, puis priorisation et feuille de route. Le diagnostic sert à choisir les bons cas d’usage ; la construction d’un agent se finance à part.",
    points: [
      "**Montant :** devis de 10 000 € HT au plus. Après une subvention de 40 % financée par France 2030, il reste 6 000 € HT à la charge de l’entreprise.",
      "**Pour qui :** PME ou ETI indépendante de 10 à 2 000 salariés en équivalent temps plein, avec au moins 1 000 000 € de chiffre d’affaires sur un exercice de 12 mois et plus d’un an d’existence. Les entreprises en difficulté sont exclues.",
    ],
    note: "Certaines pages de France Num indiquent un autre taux de prise en charge. La fiche de Bpifrance et la page de la Direction générale des Entreprises, mise à jour le 25 novembre 2026, donnent toutes deux 40 % : c’est le chiffre retenu ici. Confirmez-le avec Bpifrance avant de signer.",
    sources: `Sources : [fiche Bpifrance](${SRC.bpiDiag}) et [plan Osez l’IA de la Direction générale des Entreprises](${SRC.dgeOsezIa}). Vérifié le ${VERIFIE}.`,
  },
  {
    nom: "Accélérateur IA (Bpifrance, France 2030)",
    intro:
      "Un accompagnement individuel sur 18 mois : un diagnostic de 12 jours centré sur l’IA, deux modules de 13 jours, des sessions collectives et une mise en réseau. Le coût est pris en charge à 46 % par France 2030.",
    points: [
      "**Pour qui :** PME et ETI de plus de 50 collaborateurs, avec un chiffre d’affaires supérieur à 8 M€ et au moins 3 ans d’existence. La plupart des PME n’y ont donc pas accès.",
    ],
    sources: `Source : [plan Osez l’IA de la Direction générale des Entreprises](${SRC.dgeOsezIa}). Vérifié le ${VERIFIE}.`,
  },
  {
    nom: "Prêt Boost Transformation numérique (Bpifrance)",
    intro:
      "Un prêt pour financer un projet numérique : logiciels et équipements, prestations de conseil ou d’assistance technique, formation, besoin en fonds de roulement.",
    points: [
      "**Montant :** de 5 000 € à 100 000 €, sur 3 à 5 ans, sans garantie personnelle, avec 9 à 12 mois avant le premier remboursement.",
      "**Pour qui :** entreprises de plus de 3 ans, de 2 à 49 salariés.",
    ],
    sources: `Source : [fiche France Num du Prêt Boost](${SRC.franceNumBoost}), mise à jour le 24 novembre 2026. Vérifié le ${VERIFIE} ; confirmez les conditions auprès de Bpifrance.`,
  },
];

const TABLEAU = [
  {
    taille: "Moins de 10 salariés",
    aides:
      "Investissement numérique, Pays de la Loire Conseil, Prêt Boost à partir de 2 salariés, Prêt Entreprise si l’entreprise est industrielle",
    hors: "Diag Data IA (10 salariés au moins), Accélérateur IA",
  },
  {
    taille: "De 10 à 49 salariés",
    aides:
      "Investissement numérique, Pays de la Loire Conseil, Diag Data IA, Prêt Boost, Prêt Entreprise si l’entreprise est industrielle",
    hors: "Accélérateur IA",
  },
  {
    taille: "50 salariés et plus",
    aides:
      "Pays de la Loire Conseil pour une PME, Diag Data IA, Accélérateur IA au-delà de 50 collaborateurs, Prêt Entreprise si l’entreprise est industrielle",
    hors: "Investissement numérique (moins de 50 salariés), Prêt Boost (jusqu’à 49 salariés)",
  },
];

const REGLES = [
  `**Demander avant de dépenser.** Pour les subventions de la Région, le dossier se dépose avant d’engager la dépense. Pour l’aide « Investissement numérique », le règlement précise que le devis ne doit pas être signé ni la facture payée. Une subvention doit permettre un projet qui ne se ferait pas sans elle.`,
  `**Le versement vient après.** Pour l’aide « Investissement numérique », la Région verse la subvention en deux fois : une avance une fois la commande signée, puis le solde sur présentation des factures payées. Elle ne s’engage pas sur un délai et indique compter au moins un mois avant le versement. Prévoyez la trésorerie en conséquence ([FAQ de la Région](${SRC.regionInvestFaq})).`,
  `**Le cumul est encadré.** L’aide « Investissement numérique » ne s’obtient qu’une fois par entreprise. Les aides « Pays de la Loire Conseil » d’une même entreprise sont plafonnées à 30 000 € sur trois années civiles. Pour combiner plusieurs aides sur un même projet, posez la question à l’organisme qui instruit le dossier.`,
  `**Le prestataire est libre.** La Région ne tient pas de liste de prestataires agréés : chaque entreprise choisit le sien.`,
];

const OU_VALIDER = [
  `**La Région Pays de la Loire**, qui instruit ses propres aides : chaque fiche donne le service à contacter, et le dépôt se fait en ligne sur son portail des aides.`,
  `**[Solutions&co](${SRC.solutionsCo})**, dont les principales activités sont intégrées aux services économiques de la Région depuis le 1er avril 2026, pour vous orienter parmi les dispositifs.`,
  `**La CCI ou la CMA de votre département** : leurs conseillers font partie des Activateurs France Num, les experts du numérique référencés près de chez vous.`,
  `**Les Activateurs France Num référencés Ambassadeurs IA en Pays de la Loire**, listés sur la [page régionale de France Num](${SRC.franceNumRegion}), pour comprendre et adopter l’IA.`,
  `**Bpifrance**, pour le Diag Data IA, l’Accélérateur IA et le Prêt Boost.`,
];

/** FAQ affichée et balisée avec le même texte (liens retirés dans le JSON-LD). */
const FAQ = [
  {
    q: "Quelles aides existent pour financer un agent IA en Pays de la Loire ?",
    a: "Côté Région : les subventions « Investissement numérique » et « Pays de la Loire Conseil », et le Prêt Entreprise pour les entreprises industrielles. Côté national : le Diag Data IA et l’Accélérateur IA de Bpifrance, et le Prêt Boost Transformation numérique. Le tableau « Quelle aide pour quelle entreprise » indique lesquelles regarder selon votre taille.",
  },
  {
    q: "L’aide « Investissement numérique » finance-t-elle un agent IA ?",
    a: "Pas forcément. Elle finance l’acquisition de logiciels, et son règlement cite le logiciel métier développé selon un cahier des charges. Un agent conçu sur mesure n’entre pas forcément dans cette catégorie : demandez la réponse à la Région ou à Solutions&co avant de compter dessus.",
  },
  {
    q: "Faut-il signer le devis avant de demander l’aide ?",
    a: "Non. Pour les subventions de la Région, le dossier se dépose avant d’engager la dépense : le devis ne doit pas être signé. Pour les autres aides, vérifiez la règle sur chaque fiche.",
  },
  {
    q: "Une TPE de moins de 10 salariés peut-elle y prétendre ?",
    a: "Oui pour certaines aides : « Investissement numérique », « Pays de la Loire Conseil » et le Prêt Boost à partir de 2 salariés, sous réserve d’ancienneté et des autres conditions de chaque fiche. Le Diag Data IA demande au moins 10 salariés.",
  },
  {
    q: "Le Diag Data IA est-il ouvert aux petites entreprises ?",
    a: "Selon la fiche de Bpifrance, il est ouvert aux PME et ETI de 10 à 2 000 salariés, avec au moins 1 000 000 € de chiffre d’affaires et plus d’un an d’existence. En dessous de 10 salariés, il n’est pas accessible.",
  },
  {
    q: "Qui vérifie l’éligibilité ?",
    a: "L’organisme qui instruit le dossier : la Région pour ses aides, Bpifrance pour les siennes. Solutions&co, la CCI ou la CMA peuvent vous orienter avant le dépôt.",
  },
  {
    q: "Combien coûte un agent IA ?",
    a: "Cela dépend de la tâche à confier et de l’abonnement mensuel. Le budget est fixé avec vous sur devis, avant le lancement. Les postes de coût sont détaillés dans notre article [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme).",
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
      datePublished: "2026-12-05",
      dateModified: "2026-12-05",
      isPartOf: { "@id": "https://www.pulseoai.fr/#website" },
      publisher: { "@id": "https://www.pulseoai.fr/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.pulseoai.fr" },
        { "@type": "ListItem", position: 2, name: "Aides pour financer un agent IA", item: URL_PAGE },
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

/** Gras écrit **texte** en début de puce, puis liens. */
function rich(text: string) {
  const m = text.match(/^\*\*(.+?)\*\*(\s?)([\s\S]*)$/);
  if (!m) return withLinks(text);
  return (
    <>
      <strong>{withLinks(m[1])}</strong>
      {m[2]}
      {withLinks(m[3])}
    </>
  );
}

function BlocAide({ aide }: { aide: Aide }) {
  return (
    <div className="pa-article-sub">
      <h3 className="pa-article-h3">{aide.nom}</h3>
      <p className="pa-article-text">{aide.intro}</p>
      <ul className="pa-article-list">
        {aide.points.map((p) => (
          <li key={p}>{rich(p)}</li>
        ))}
      </ul>
      {aide.note ? <p className="pa-article-text">{rich(aide.note)}</p> : null}
      <p className="pa-article-text pa-source">{withLinks(aide.sources)}</p>
    </div>
  );
}

export default function AidesFinancementAgentIaPage() {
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
                <li className="pa-crumb-now">Aides pour financer un agent IA</li>
              </ol>
            </nav>

            <h1 className="pa-h1 pa-h1-agent">{H1}</h1>
            <p className="pa-lead">
              Agence IA Nantes sur mesure, spécialisée pour les PME, PulseoAI conçoit des agents IA qui prennent en
              charge les tâches répétitives de votre entreprise. Avant de demander un devis, vous voulez savoir ce
              qui peut être financé. Cette page liste les aides réelles pour un projet d’agent IA en Pays de la
              Loire, avec leurs conditions et leurs sources officielles, et dit ce qu’il faut vérifier avant de
              compter dessus.
            </p>
            <p className="pa-lead">
              Dernière vérification : {VERIFIE}. Les montants et les conditions peuvent changer : la fiche
              officielle de chaque aide fait foi.
            </p>
          </div>
        </section>

        <section className="pa-section pa-agent-body">
          <div className="pa-article">
            <div className="pa-article-block">
              <h2 className="pa-article-h2">Trois questions à vous poser avant de chercher une aide</h2>
              <ul className="pa-article-list">
                {QUESTIONS.map((q) => (
                  <li key={q}>{rich(q)}</li>
                ))}
              </ul>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Les aides de la Région Pays de la Loire</h2>
              <p className="pa-article-text">
                La Région instruit elle-même ces dossiers. En cas d’écart entre deux sites, sa fiche fait foi.
              </p>
              {AIDES_REGION.map((aide) => (
                <BlocAide key={aide.nom} aide={aide} />
              ))}
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Les aides nationales accessibles aux PME</h2>
              <p className="pa-article-text">
                Bpifrance met en œuvre ces dispositifs, dont deux sont financés par France 2030 dans le cadre du
                plan Osez l’IA.
              </p>
              {AIDES_NATIONALES.map((aide) => (
                <BlocAide key={aide.nom} aide={aide} />
              ))}
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Quelle aide pour quelle entreprise ?</h2>
              <p className="pa-article-text">
                Ce tableau résume les seuils de taille. Il ne vaut pas accord : chaque fiche ajoute ses propres
                critères, comme l’ancienneté, le chiffre d’affaires ou le secteur.
              </p>
              <div className="pa-tools-wrap">
                <table className="pa-tools pa-tools-stack">
                  <thead>
                    <tr>
                      <th scope="col">Taille</th>
                      <th scope="col">Aides à regarder</th>
                      <th scope="col">Exclues par la taille</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLEAU.map((row) => (
                      <tr key={row.taille}>
                        <th scope="row">{row.taille}</th>
                        <td data-label="Aides à regarder">{row.aides}</td>
                        <td data-label="Exclues par la taille">{row.hors}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Les règles qui comptent : demander avant de dépenser, versement, cumul</h2>
              <ul className="pa-article-list">
                {REGLES.map((r) => (
                  <li key={r}>{rich(r)}</li>
                ))}
              </ul>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Où faire valider son dossier</h2>
              <ul className="pa-article-list">
                {OU_VALIDER.map((r) => (
                  <li key={r}>{rich(r)}</li>
                ))}
              </ul>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Ce que coûte un agent IA</h2>
              <p className="pa-article-text">
                Le prix d’un agent dépend de la tâche à confier et de l’abonnement mensuel, qui couvre la
                maintenance, les mises à jour et les modifications. Le budget est fixé avec vous sur devis, avant le
                lancement. Les postes de coût sont détaillés dans notre article{" "}
                <Link href="/blog/combien-coute-agent-ia-pme">combien coûte un agent IA pour une PME</Link>, et
                toute notre offre est sur la page <Link href="/agents-ia">nos agents IA pour PME</Link>.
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
            <h2 className="pa-h2">Parler de votre projet</h2>
            <p className="pa-lead">
              Décrivez-nous le processus à automatiser. Nous vous disons si un agent IA peut le prendre en charge
              et quels postes de coût peuvent être financés, sans promesse d’éligibilité. Nous vous répondons sous
              48 h maximum, souvent plus vite.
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
