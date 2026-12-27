/**
 * Textes des pages formation : source unique pour la page et ses données structurées.
 * Tous les faits viennent des réponses de Sofiane du 26 décembre 2026 : formation dans l'entreprise du client,
 * une journée ou deux jours, de 1 à 10 personnes, programme construit avec l'entreprise (ni programme fixe,
 * ni dates de session, ni prérequis), outils choisis selon l'entreprise, organisme partenaire certifié Qualiopi
 * (sans le nommer), aucun prix écrit.
 * Dans les textes, [libellé](/chemin) devient un lien.
 */
export type Formation = {
  slug: string;
  /** Nom court : fil d'Ariane, service déclaré à Google, objet des demandes reçues. */
  name: string;
  title: string;
  description: string;
  /** Titre de la page. Il commence par h1Accent, affiché en bleu. */
  h1: string;
  h1Accent: string;
  intro: string;
  /** Encadré sous l'introduction : le financement, avec un lien vers la section « financement ». */
  funding: { title: string; text: string; link: string };
  /** Phrase au-dessus du formulaire. */
  formIntro: string;
  formQuestion: string;
  formExample: string;
  factsTitle: string;
  /** Tableau « en bref » : un libellé court et sa valeur. */
  facts: { label: string; value: string }[];
  /** Sections H2 : texte, sous-sections H3 facultatives, puis un dernier paragraphe facultatif. */
  sections: {
    /** Ancre de la section, pour y mener depuis le haut de la page. */
    id?: string;
    title: string;
    text?: string;
    /** prompt : exemple de demande faite à l'IA, affiché dans un encadré au-dessus du texte. */
    subsections?: { title: string; prompt?: string; text: string }[];
    after?: string;
  }[];
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
};

export const FORMATIONS: Formation[] = [
  {
    slug: "formation-ia-entreprise",
    name: "Formation IA en entreprise",
    title: "Formation IA en entreprise à Nantes et en France · PulseoAI",
    description:
      "Formation IA dans vos locaux, à Nantes et partout en France, de 1 à 10 personnes, sur vos propres tâches. Elle peut être gratuite, payée par votre OPCO.",
    h1: "Formation IA en entreprise, chez vous et sur vos tâches",
    h1Accent: "Formation IA",
    intro:
      "Votre équipe apprend à se servir de l’intelligence artificielle (IA) sur son propre travail, dans vos locaux, partout en France. Une journée ou deux jours, de 1 à 10 personnes, avec un programme sur mesure.",
    funding: {
      title: "Votre formation peut être gratuite",
      text: "Votre OPCO, l’organisme qui finance la formation des salariés, peut la payer en entier, selon votre branche et la taille de votre entreprise.",
      link: "Voir comment ça marche",
    },
    formIntro:
      "Dites-nous qui vous voulez former et sur quoi. Nous vous répondons sous 48 h maximum, souvent plus vite.",
    formQuestion: "Qui voulez-vous former, et sur quelles tâches\u00a0?",
    formExample: "5 personnes à l’administratif, pour les e-mails et les comptes rendus…",
    factsTitle: "La formation en bref",
    facts: [
      { label: "Financement", value: "Votre OPCO peut tout payer : la formation est alors gratuite pour vous" },
      { label: "Lieu", value: "Dans votre entreprise, partout en France" },
      { label: "Durée", value: "Une journée ou deux jours, selon le sujet" },
      { label: "Participants", value: "De 1 à 10 personnes" },
      { label: "Niveau", value: "Aucun prérequis" },
      { label: "Outils", value: "ChatGPT, Claude ou Microsoft Copilot par exemple, selon votre entreprise" },
      { label: "Programme", value: "Sur mesure : construit avec vous, à partir de vos tâches" },
      { label: "Date", value: "Calée avec vous" },
      { label: "Prix", value: "Donné pendant un échange, une fois votre besoin compris" },
    ],
    sections: [
      {
        title: "Ce que votre équipe peut apprendre à faire",
        text: "Écrire un e-mail avec l’IA, tout le monde y arrive. Voici plutôt le genre de demandes qu’on peut travailler ensemble. Les vôtres partiront de vos documents et de votre métier.",
        subsections: [
          {
            title: "Faire parler un fichier Excel",
            prompt:
              "Voici nos ventes des douze derniers mois. Trouve les clients qui sont en train de nous quitter sans le dire, explique ce qui te le fait penser, et prépare le graphique que je montrerai à l’équipe lundi.",
            text: "L’IA lit le fichier, fait les calculs et montre ce que personne n’avait le temps d’aller chercher.",
          },
          {
            title: "S’entraîner contre son client le plus dur",
            prompt:
              "Tu es un acheteur qui me trouve trop cher. Négocie avec moi à voix haute et ne me lâche rien. À la fin, dis-moi à quel moment j’ai perdu la main et ce que j’aurais dû répondre.",
            text: "Un commercial répète son rendez-vous autant de fois qu’il veut, avant de le jouer pour de vrai.",
          },
          {
            title: "Fabriquer son propre outil, sans savoir coder",
            prompt:
              "Crée-moi un petit outil : je rentre les dimensions d’une pièce, il calcule les quantités, ajoute les pertes et sort la liste de ce que je dois commander.",
            text: "L’outil s’affiche et s’essaie tout de suite. On le corrige ensuite en lui parlant, avec des phrases normales.",
          },
          {
            title: "Trouver le piège dans trois devis",
            prompt:
              "Voici trois devis de fournisseurs. Compare-les ligne par ligne, trouve ce que chacun a oublié et ce qui se cache dans les conditions, puis écris l’e-mail pour négocier avec le meilleur.",
            text: "Des pages que personne n’a envie de lire deviennent un tableau clair, avec un e-mail prêt à relire.",
          },
          {
            title: "Passer de notes en vrac à un dossier complet",
            prompt:
              "Voici mes notes de réunion, dans le désordre. Fais-en un compte rendu, la liste de qui fait quoi, l’e-mail au client et une présentation de cinq diapositives.",
            text: "Une seule demande, quatre documents à relire au lieu de quatre documents à écrire.",
          },
          {
            title: "Créer un assistant qui connaît votre entreprise",
            prompt:
              "Réponds à ce client comme on le fait chez nous, à partir de nos procédures et de nos anciens échanges. S’il te manque une information, demande-la-moi au lieu d’inventer.",
            text: "L’équipe prépare un assistant avec ses propres documents, et tout le monde peut s’en servir.",
          },
        ],
        after:
          "On apprend aussi à vérifier ce que l’IA répond, à repérer quand elle se trompe et à choisir les données qu’on ne lui donne pas. Pour vous faire une idée avant d’en parler, lisez notre guide [comment utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise).",
      },
      {
        id: "financement",
        title: "Une formation IA qui peut être gratuite, payée par votre OPCO",
        text: "Un OPCO est l’organisme qui finance la formation des salariés dans votre branche. Notre formation est portée par un organisme partenaire certifié Qualiopi : votre OPCO peut donc la financer. S’il prend tout en charge, vous n’avez rien à payer.",
        after:
          "Le montant pris en charge dépend de votre branche et de la taille de votre entreprise. Le plus simple : dites-nous votre activité et votre nombre de salariés, et on regarde avec vous ce qui est possible.",
      },
      {
        title: "Pour qui",
        text: "Pour les dirigeants, les équipes administratives, commerciales ou techniques, dans tous les secteurs. Le groupe peut réunir une seule personne ou aller jusqu’à dix, débutants compris.",
        after:
          "Un client nous a dit qu’après la formation, son équipe utilisait l’IA tous les jours et que des salariés étaient montés en compétence. C’est le but : que l’IA serve encore une fois la formation terminée.",
      },
      {
        title: "Formation IA pour PME : ce qui change avec une petite équipe",
        text: "Dans une petite équipe, chacun fait plusieurs métiers à la fois et personne ne peut s’absenter longtemps. La formation se passe donc chez vous, à une date qui vous arrange, et chacun travaille sur ce qu’il a vraiment à faire dans sa semaine.",
      },
      {
        title: "Comment ça se passe",
        subsections: [
          {
            title: "1. On échange sur votre quotidien",
            text: "Qui sera formé, sur quelles tâches, avec quels outils. C’est ce qui décide du sujet et de la durée.",
          },
          {
            title: "2. On construit le programme ensemble",
            text: "Les exercices partent de votre activité, pas d’exemples théoriques. La date se cale avec vous.",
          },
          {
            title: "3. La formation se passe chez vous",
            text: "Le formateur vient dans votre entreprise. Chacun travaille sur ses propres tâches, avec les outils retenus pour votre équipe.",
          },
        ],
      },
      {
        title: "Votre formateur",
        text: "Sofiane Aiche est formateur IA et [fondateur de PulseoAI](/a-propos). Il forme les équipes, et il construit aussi des agents IA sur mesure pour des entreprises : ce qu’il montre en formation, il s’en sert dans son propre travail.",
      },
      {
        title: "Formation IA à Nantes et partout en France",
        text: "PulseoAI est basée à Saint-Herblain, dans la métropole nantaise. Nous nous déplaçons à Nantes, en Loire-Atlantique et partout en France : la formation se passe dans votre entreprise, votre équipe n’a pas à bouger.",
      },
      {
        title: "De la formation à l’agent IA",
        text: "Une fois que l’équipe sait se servir de l’IA, certaines tâches ressortent : elles reviennent chaque semaine et suivent toujours les mêmes règles. Celles-là peuvent être confiées à un [agent IA sur mesure](/agents-ia), branché sur vos outils. Pour savoir par laquelle commencer, il y a l’[audit IA gratuit](/audit-ia-gratuit).",
      },
    ],
    faq: [
      {
        q: "Combien de temps dure une formation IA en entreprise ?",
        a: "Une journée ou deux jours, selon le sujet et le niveau de votre équipe. La durée se décide avec vous, après un premier échange.",
      },
      {
        q: "Faut-il déjà connaître l’IA pour participer ?",
        a: "Non, il n’y a aucun prérequis. La formation part de votre métier et du niveau réel de l’équipe.",
      },
      {
        q: "Est-ce une formation intra-entreprise ?",
        a: "Oui. Elle se passe dans votre entreprise, uniquement avec votre équipe, de 1 à 10 personnes. Le programme et la date sont décidés avec vous.",
      },
      {
        q: "Quelle différence avec une acculturation à l’IA ?",
        a: "Une acculturation à l’IA sert à comprendre ce que l’IA sait faire et ce qu’elle ne sait pas faire. Une formation va jusqu’à la pratique, sur vos tâches. Comme le programme se construit avec vous, on peut commencer par ces bases si votre équipe débute.",
      },
      {
        q: "Quels outils sont utilisés pendant la formation ?",
        a: "ChatGPT, Claude ou Microsoft Copilot, par exemple. Le choix se fait selon votre entreprise : l’outil que vous avez déjà, ou celui qui convient à vos tâches.",
      },
      {
        q: "Peut-on faire une formation ChatGPT pour notre équipe ?",
        a: "Oui. Si votre équipe utilise ChatGPT, la formation se fait dessus, à partir de vos tâches. C’est pareil avec Claude ou Microsoft Copilot.",
      },
      {
        q: "La formation peut-elle être gratuite grâce à un OPCO ?",
        a: "Oui, c’est possible. Elle est portée par un organisme partenaire certifié Qualiopi et finançable par votre OPCO. S’il prend tout en charge, vous n’avez rien à payer. Le montant pris en charge dépend de votre branche et de la taille de votre entreprise. Dites-nous votre activité et votre nombre de salariés, et on regarde avec vous ce qui est possible.",
      },
      {
        q: "Combien coûte une formation IA en entreprise ?",
        a: "Le prix se donne pendant un échange, parce que la formation est construite pour votre entreprise. Il dépend du sujet, de la durée et du nombre de participants. Votre OPCO peut en payer une partie ou la totalité.",
      },
      {
        q: "Quelle différence entre une formation IA et un agent IA ?",
        a: "La formation apprend à votre équipe à se servir de l’IA elle-même. Un agent IA prend en charge une tâche dans vos outils. Les deux se complètent : la formation aide souvent à voir quelle tâche confier ensuite à un agent.",
      },
    ],
    ctaTitle: "Parlons de votre formation",
    ctaText: "Le formulaire est en haut de la page : quelques lignes suffisent pour commencer.",
  },
];

/** Formation d'une page. Un slug inconnu fait échouer le build. */
export function getFormation(slug: string): Formation {
  const formation = FORMATIONS.find((f) => f.slug === slug);
  if (!formation) throw new Error(`Formation introuvable : ${slug}`);
  return formation;
}
