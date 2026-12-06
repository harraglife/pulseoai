/**
 * Les 8 agents IA : source unique pour le hub /agents-ia, les pages /agents-ia/[agent]
 * et le sitemap. Textes : spec Semchat du 5 décembre 2026 (title, description, H1, intro),
 * puis ses textes de contenu et ses arbitrages de mots-clés du même jour, élargis avec les
 * précisions du propriétaire (agents sur mesure, validation au démarrage puis autonomie une
 * fois le client en confiance, options du vocal). Les lignes des cartes du hub (cardItems)
 * reprennent les formulations déjà présentes sur /agents-ia.
 * Dans les textes, [libellé](/chemin) devient un lien.
 */
export type Agent = {
  slug: string;
  /** Nom de l'agent : carte du hub, fil d'Ariane, agents voisins. */
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Lignes de la carte de l'agent sur /agents-ia. */
  cardItems?: string[];
  /** Texte de la carte, à la place des lignes. */
  cardText?: string;
  /** Lien vers un guide, en bas de la carte du hub. */
  cardGuide?: { href: string; label: string };
  /** Lien vers la comparaison des premières tâches, après la première section. */
  firstTaskLink?: boolean;
  /** Sections H2 sous l'intro, avec sous-sections H3 et liste facultatives. */
  sections: {
    title: string;
    text: string;
    subsections?: { title: string; text: string }[];
    bullets?: string[];
  }[];
  /** Balisage Service propre à la page, quand le brief le demande. */
  serviceType?: string;
  /** Phrase propre à l'agent, à la fin du bloc « Comment on démarre ». */
  start: string;
  faq: { q: string; a: string }[];
  /** Phrase au-dessus du bouton « Parler de mon projet », quand le brief en donne une. */
  cta?: string;
  neighbours: string[];
  guides: { href: string; label: string }[];
};

/** Bloc commun « Comment on démarre », complété par la phrase de chaque agent. */
export const START_COMMON =
  "Le premier échange décrit votre activité, vos outils et la tâche à confier à l’agent. Le budget est fixé avec vous sur devis avant le lancement, puis comptez environ un mois entre ce premier échange et un agent qui tourne. Un abonnement mensuel couvre ensuite la maintenance, les mises à jour et les modifications.";

export const AGENTS: Agent[] = [
  {
    slug: "agent-commercial",
    firstTaskLink: true,
    name: "Agent IA commercial",
    title: "Agent IA commercial pour PME : suivi des devis · PulseoAI",
    description:
      "Un agent qui relance vos devis sans réponse, suit vos prospects et prépare vos rendez-vous, dans vos outils. Vous validez au début, puis il gagne en autonomie.",
    h1: "Agent IA commercial : ne laissez plus un devis sans réponse",
    intro:
      "Automatiser la relance client quand un devis reste sans réponse, et préparer vos rendez-vous avec l’historique déjà réuni depuis votre CRM. Un agent IA pour vos devis et vos relances, construit sur mesure.",
    cardItems: [
      "Automatiser la relance client quand un devis reste sans réponse",
      "Préparer vos rendez-vous avec l’historique déjà réuni depuis votre CRM",
      "Automatiser les devis à partir de notes prises sur le terrain",
    ],
    sections: [
      {
        title: "Ce que l’agent commercial prend en charge",
        text: "L’agent commercial suit les opportunités déjà ouvertes. Il relance les devis restés sans réponse, rappelle les prospects qui ont demandé une information, prépare vos rendez-vous avec l’historique du client et tient le suivi à jour dans votre CRM, par exemple HubSpot, Pipedrive, Salesforce, Sellsy ou Axonaut. Il peut aussi préparer vos devis à partir de notes prises sur le terrain. Comme chaque agent est construit sur mesure, il suit votre propre cycle de vente : relance après un premier rendez-vous, rappel des clients sans commande depuis longtemps, ou toute autre étape où des ventes vous échappent.",
      },
      {
        title: "Pourquoi un devis reste sans réponse",
        text: "Dans beaucoup de PME, un devis part et le suivi repose sur la mémoire de chacun. Une relance oubliée, un prospect qui attend depuis plusieurs jours : l’agent garde le fil, à condition d’avoir accès aux outils où se trouvent vos devis et vos échanges.",
      },
      {
        title: "Ce qui reste à votre équipe",
        text: "Au démarrage, l’agent vous soumet chaque envoi qui engage l’entreprise, comme un devis, une proposition ou une relance importante, avant de le faire partir. Une fois que vous avez vu comment il travaille et que vous êtes en confiance, il envoie seul ce que vous lui confiez. Vos prix et vos offres restent fixés par votre équipe.",
      },
    ],
    start: "Pour le commercial, le premier échange porte sur votre cycle de vente et les étapes à automatiser.",
    faq: [
      {
        q: "L’agent peut-il envoyer un devis sans moi ?",
        a: "Au début, non : chaque devis vous est soumis avant envoi. Une fois que vous êtes en confiance, vous pouvez le laisser envoyer seul les devis et les relances que vous choisissez.",
      },
      {
        q: "Puis-je retirer son accès ?",
        a: "Oui. L’agent travaille avec les accès que vous lui donnez dans vos outils, et ces accès restent retirables à tout moment.",
      },
    ],
    neighbours: ["agent-prospection", "agent-emails", "agent-administratif"],
    guides: [{ href: "/blog/agent-ia-artisan-devis-relances", label: "Lire le guide : agent IA pour les devis et les relances" }],
  },
  {
    slug: "agent-prospection",
    name: "Agent IA de prospection",
    title: "Agent IA de prospection sur mesure pour PME · PulseoAI",
    description:
      "Un agent qui trouve des prospects dans votre cible, les qualifie et prépare le premier contact. Vous validez au début, puis il gagne en autonomie.",
    h1: "Un agent IA de prospection conçu pour votre PME",
    intro:
      "Trouver de nouveaux prospects dans votre cible, qualifier les demandes entrantes avant votre première lecture et préparer le suivi de chaque prospect. C’est le rôle d’un agent IA de prospection commerciale, construit sur mesure pour votre PME.",
    cardItems: [
      "Trouver des prospects dans votre cible en croisant des dizaines de sources",
      "Qualifier les demandes entrantes avant votre première lecture",
      "Préparer le suivi de chaque prospect",
    ],
    cardGuide: {
      href: "/blog/agent-ia-prospection-commerciale-pme",
      label: "Lire le guide : ce que fait un agent de prospection dans une PME",
    },
    sections: [
      {
        title: "Ce que l’agent de prospection fait",
        text: "L’agent part à la recherche d’entreprises et de contacts qui correspondent à votre cible. Il croise des dizaines de sites et de sources en même temps pour repérer les bons prospects, puis les qualifie selon les critères définis avec vous : secteur, taille, zone, besoin. Il trie aussi les demandes qui arrivent d’elles-mêmes, par votre site ou par e-mail. Le résultat est une liste de prospects qualifiés, rangée dans votre CRM, avec le contexte utile pour un premier échange.",
      },
      {
        title: "De la liste au premier message",
        text: "L’agent prépare les fiches prospects, rédige les premiers messages puis les relances. Il travaille avec vos outils d’e-mailing et votre CRM, par exemple lemlist, Brevo, HubSpot ou Pipedrive. Au démarrage, chaque message vous est soumis avant envoi. Une fois que vous êtes en confiance, l’agent envoie seul les messages et les relances que vous lui confiez.",
      },
      {
        title: "Ce qu’il ne décide pas seul",
        text: "Vos cibles prioritaires, le ton de votre marque et les offres présentées se définissent avec vous avant le lancement. L’agent applique ces règles, il ne les invente pas.",
      },
    ],
    start:
      "Pour la prospection, le premier échange porte sur votre cible, vos critères de qualification et les outils où se tient votre suivi commercial.",
    faq: [
      {
        q: "Quelles données l’agent utilise-t-il ?",
        a: "Celles que vous lui ouvrez dans vos outils, avec des accès que vous pouvez retirer à tout moment.",
      },
      {
        q: "Les données de mes prospects servent-elles à entraîner une IA ?",
        a: "Non. Les données de votre entreprise ne servent pas à entraîner les modèles.",
      },
    ],
    neighbours: ["agent-commercial", "agent-service-client", "agent-vocal"],
    guides: [{ href: "/blog/agent-ia-prospection-commerciale-pme", label: "Lire le guide : agent IA de prospection commerciale" }],
  },
  {
    slug: "agent-service-client",
    name: "Agent IA service client",
    title: "Agent IA service client sur mesure · PulseoAI",
    description:
      "Un agent qui répond à vos clients par e-mail, chat ou messagerie, trie les demandes et résume les avis. Vous validez au début, puis il gagne en autonomie.",
    h1: "Un agent IA pour répondre à vos clients, sur mesure",
    intro:
      "Automatiser le traitement des e-mails entrants, répondre au premier niveau sur les questions qui reviennent chaque semaine. Un agent IA service client pour PME, construit sur mesure selon vos règles.",
    cardItems: [
      "Automatiser le traitement des emails entrants, tri et priorisation",
      "Répondre au premier niveau sur les questions qui reviennent chaque semaine",
      "Rassembler et résumer les avis clients",
    ],
    cardGuide: { href: "/blog/agent-ia-whatsapp-business-pme", label: "Lire le guide : agent IA sur WhatsApp Business" },
    sections: [
      {
        title: "Ce que l’agent traite",
        text: "L’agent reçoit les demandes de vos clients là où elles arrivent : e-mail, formulaire, chat, WhatsApp Business, Instagram ou Messenger. Il reconnaît le sujet, répond aux questions dont la réponse figure dans vos documents ou dans vos outils, comme une question sur une commande ou une réservation, et prépare un ticket complet pour l’équipe quand il ne peut pas répondre. Il rassemble et résume aussi les avis clients. Il s’adapte à vos outils de support, par exemple Zendesk ou Intercom.",
      },
      {
        title: "Quand il passe la main",
        text: "Dès qu’une demande sort des réponses que vous avez validées, comme une réclamation ou un cas particulier, elle part vers une personne de votre équipe, avec le contexte. Les règles de transfert se définissent avec vous.",
      },
      {
        title: "Un cadre défini avant le lancement",
        text: "Le ton, les réponses autorisées et les cas à transmettre se préparent à partir de vos réponses habituelles. Cela évite qu’un agent improvise une réponse que vous n’avez pas validée. Au démarrage, ses réponses vous sont soumises avant envoi. Une fois que vous êtes en confiance, il répond seul sur les sujets que vous lui confiez.",
      },
    ],
    start:
      "Pour le service client, le premier échange porte sur vos questions les plus fréquentes et sur les cas à transmettre.",
    faq: [
      {
        q: "L’agent répond-il à la place de l’équipe ?",
        a: "Il répond aux demandes couvertes par les règles validées avec vous. Le reste part vers une personne.",
      },
      {
        q: "Et si le client est mécontent ?",
        a: "Une réclamation est transmise à une personne de votre équipe, avec le contexte, sauf si vous décidez ensemble que l’agent peut en traiter certaines seul.",
      },
    ],
    neighbours: ["agent-vocal", "agent-emails", "agent-prospection"],
    guides: [
      { href: "/blog/agent-ia-service-client-pme", label: "Lire le guide : agent IA service client pour PME" },
      { href: "/blog/agent-ia-whatsapp-business-pme", label: "Lire le guide WhatsApp Business" },
    ],
  },
  {
    slug: "agent-vocal",
    firstTaskLink: true,
    name: "Agent vocal IA",
    title: "Agent vocal IA sur mesure pour entreprise · PulseoAI",
    description:
      "Un agent vocal qui décroche à la place de votre standard, prend un rendez-vous ou transfère vers la bonne personne. Il annonce qu’il est une IA.",
    h1: "Un agent vocal IA conçu pour les appels de votre entreprise",
    intro:
      "Décrocher à la place d’un standard, comprendre la demande, prendre un rendez-vous ou transférer vers la bonne personne. On parle aussi d’agent téléphonique IA : un agent vocal IA pour entreprise, construit sur mesure.",
    cardText:
      "Il décroche à la place d’un standard, comprend la demande, prend un rendez-vous ou transfère vers la bonne personne. Il annonce qu’il est une IA.",
    cardGuide: { href: "/blog/agent-ia-telephonique-pme", label: "Lire le guide : agent IA téléphonique pour PME" },
    sections: [
      {
        title: "Ce que l’agent vocal fait au téléphone",
        text: "L’agent décroche à la place de votre standard, annonce qu’il est une IA, comprend la demande de l’appelant et répond aux questions prévues. Il peut prendre un rendez-vous dans votre agenda, enregistrer une demande ou orienter l’appel vers le bon service. Quand une personne est nécessaire, il transfère l’appel vers le bon interlocuteur. Il fonctionne avec votre téléphonie, par exemple Aircall ou Ringover.",
      },
      {
        title: "Le transfert vers une personne",
        text: "Les cas qui demandent un humain sont listés avec vous avant le lancement. Selon ce que vous préférez, l’appelant est mis en relation tout de suite avec la bonne personne, ou l’agent prend sa demande et programme un rappel. Le transfert peut fonctionner à toute heure ou seulement pendant vos horaires d’ouverture. En dehors, l’agent prend un message, propose un rappel ou cale directement un rendez-vous dans votre agenda : c’est vous qui choisissez.",
      },
      {
        title: "Un appel n’est pas un e-mail",
        text: "Au téléphone, le ton et la reprise de la conversation comptent autant que la réponse. Les scénarios d’appel se définissent avec vous pour votre activité, puis ils sont testés en interne avant la mise en service. Au démarrage, l’agent demande confirmation à la personne qui le supervise avant d’agir. Une fois que vous êtes en confiance, il traite seul les appels prévus.",
      },
    ],
    start:
      "Pour le vocal, le premier échange porte sur les appels que vous recevez le plus souvent et sur ceux qui doivent toujours aller vers une personne.",
    faq: [
      {
        q: "L’agent remplace-t-il toute mon équipe téléphonique ?",
        a: "Non. Il traite les demandes prévues et transfère le reste vers une personne.",
      },
      {
        q: "Un engagement pris au téléphone est-il validé ?",
        a: "Au démarrage, oui : un devis, une réservation ou un paiement passe par la validation de la personne qui supervise l’agent. Une fois en confiance, vous choisissez ce qu’il peut confirmer seul.",
      },
    ],
    neighbours: ["agent-service-client", "agent-prospection"],
    guides: [
      { href: "/blog/agent-ia-telephonique-pme", label: "Lire le guide : agent IA téléphonique pour PME" },
      {
        href: "/blog/agent-vocal-ia-transfert-conseiller-humain-comparer",
        label: "Comparer le transfert vers un conseiller",
      },
    ],
  },
  {
    slug: "agent-emails",
    firstTaskLink: true,
    name: "Agent IA e-mails",
    title: "Agent IA pour trier et répondre aux e-mails · PulseoAI",
    description:
      "Un agent qui trie votre boîte mail, prépare et envoie vos réponses, relance et résume ce qui demande une décision. Vous validez au début, puis il agit seul.",
    h1: "Un agent IA qui trie vos e-mails et prépare vos réponses",
    intro:
      "Trier et prioriser vos e-mails, préparer et envoyer les réponses, relancer, et résumer votre boîte mail pour sortir les points qui demandent une décision. C’est un agent IA de gestion des e-mails, construit sur mesure pour votre boîte.",
    cardItems: [
      "Résumer votre boîte mail et sortir les points qui demandent une décision",
      "Trier et prioriser les messages entrants",
      "Préparer et envoyer les réponses, relancer les messages sans réponse",
    ],
    sections: [
      {
        title: "Ce que l’agent fait dans la boîte mail",
        text: "L’agent trie les messages entrants, repère ceux qui demandent une action rapide et prépare une réponse pour chaque type de message. Il peut aussi envoyer vos e-mails, relancer les messages restés sans réponse, classer les pièces jointes et reporter les informations utiles dans vos autres outils, comme votre CRM. Comme il est construit sur mesure, il suit vos règles : qui répond à quoi, sur quel ton, et ce qui doit toujours vous être remonté.",
      },
      {
        title: "Ce qu’il envoie seul, et à partir de quand",
        text: "Au démarrage, les réponses qui engagent l’entreprise, comme un devis, un accord commercial ou un paiement, vous sont soumises avant envoi. Une fois que vous êtes en confiance, l’agent envoie seul les e-mails que vous lui confiez.",
      },
      {
        title: "Dans quels outils il travaille",
        text: "Il travaille dans votre messagerie, Gmail ou Outlook, avec les accès que vous lui donnez. Les outils compatibles par domaine sont listés sur [notre page agents IA](/agents-ia).",
      },
    ],
    start:
      "Pour les e-mails, le premier échange porte sur les types de messages que vous recevez et sur ceux qui doivent toujours passer par vous.",
    faq: [
      {
        q: "Cela remplace-t-il ma messagerie ?",
        a: "Non. L’agent s’appuie sur votre messagerie existante.",
      },
      {
        q: "Et si l’agent prépare une mauvaise réponse ?",
        a: "Avant la mise en service, l’agent est longuement testé par notre équipe. Au démarrage, il demande confirmation à la personne qui le supervise avant chaque envoi. Une fois que vous avez confiance dans son travail, ces validations peuvent être levées.",
      },
    ],
    neighbours: ["agent-service-client", "agent-administratif", "assistant-dirigeant"],
    guides: [{ href: "/blog/agent-ia-outlook-gestion-emails-pme", label: "Lire le guide : agent IA de gestion des e-mails" }],
  },
  {
    slug: "agent-administratif",
    firstTaskLink: true,
    name: "Agent IA administratif",
    // Page étoffée : spec Semchat du 5 décembre 2026 (même URL, pas de doublon dans le blog).
    title: "Agent IA administratif PME : tâches de bureau et limites",
    description:
      "Saisie entre logiciels, classement des pièces, tableaux à jour : les tâches de bureau qu’un agent IA prend en charge, ce qu’il ne fait pas et comment démarrer.",
    h1: "Agent IA administratif pour PME : les tâches de bureau qu’il prend en charge",
    intro:
      "Un agent IA administratif prend en charge les tâches de bureau qui reviennent chaque semaine : saisir un document dans un outil, classer les pièces, tenir des tableaux à jour, préparer des courriers types. Il agit à partir des accès que vous lui ouvrez et, au démarrage, vous soumet ce qui engage l’entreprise. Il ne remplace ni votre comptable ni votre logiciel de comptabilité. Pour les factures et les relances, voir notre [guide comptabilité](/blog/agent-ia-comptabilite-pme).",
    serviceType: "Agent IA administratif",
    cardItems: [
      "Automatiser les tâches administratives qui reviennent chaque semaine",
      "Mettre à jour vos données entre deux logiciels, sans ressaisie",
      "Automatiser la relance des factures impayées, avec le ton adapté au retard",
      "Automatiser la facturation récurrente et le suivi des acomptes",
    ],
    cardGuide: { href: "/blog/agent-ia-comptabilite-pme", label: "Lire le guide : agent IA comptabilité dans une PME" },
    sections: [
      {
        title: "Les tâches de bureau répétitives",
        text: "Voici les tâches de bureau que l’agent peut reprendre, à partir des accès que vous lui ouvrez. Construit sur mesure, il s’adapte aussi à toute autre tâche administrative qui revient chez vous chaque semaine.",
        subsections: [
          {
            title: "Saisie d’un document vers un outil",
            text: "L’agent lit le document reçu, bon de commande, formulaire ou fiche client, et remplit les champs de l’outil cible. Au démarrage, une personne valide les champs avant l’enregistrement ; une fois en confiance, l’agent enregistre seul.",
          },
          {
            title: "Classement et nommage des pièces",
            text: "Il range et nomme les pièces dans Google Drive ou SharePoint, selon une règle écrite avec vous. Les pièces douteuses, ou celles qu’aucune règle ne couvre, vous sont remontées.",
          },
          {
            title: "Mise à jour de vos tableaux",
            text: "Il reporte dans vos tableaux Excel ou Google Sheets les données qui viennent d’autres sources. Les écarts et les exceptions vous sont signalés.",
          },
          {
            title: "Données entre deux logiciels, sans ressaisie",
            text: "Il copie un dossier d’un outil à l’autre, par exemple un dossier client du CRM vers l’outil de facturation, sans ressaisie. Si les deux sources ne concordent pas, l’incohérence vous est remontée.",
          },
          {
            title: "Courriers et documents types",
            text: "Il prépare le brouillon d’un courrier ou d’un document à partir de vos modèles. Au démarrage, vous le relisez avant l’envoi.",
          },
          {
            title: "Facturation récurrente et suivi des acomptes",
            text: "Il prépare les factures récurrentes et suit les acomptes. Au démarrage, chaque facture est validée avant son émission. Les relances de factures impayées relèvent du même travail : notre article [agent IA comptabilité](/blog/agent-ia-comptabilite-pme) les détaille, avec les factures fournisseurs, le rapprochement bancaire et la clôture.",
          },
        ],
      },
      {
        title: "Ce qu’il traite seul, et ce qu’il vous remonte",
        text: "Au démarrage, l’agent vous soumet chaque écriture et chaque paiement avant de les passer. Une fois que vous êtes en confiance, vous choisissez ce qu’il traite seul. Les cas que vous préférez garder en main, comme les montants inhabituels, les exceptions ou les pièces douteuses, continuent de vous être envoyés.",
      },
      {
        title: "Ce qu’un agent administratif ne fait pas",
        text: "Mieux vaut connaître ses limites avant de commencer.",
        bullets: [
          "Il ne décide pas à votre place : prix, engagements et écritures comptables restent à vous ou à votre comptable.",
          "Il ne répare pas une information éparpillée. Si les documents vivent sur papier ou dans des bouts de notes, il n’a rien à lire : on commence par les ranger.",
          "Il peut se tromper. Au démarrage, les actions sensibles passent par une validation humaine ; l’autonomie se gagne tâche par tâche.",
          "Il ne vaut la peine que pour une tâche qui revient chaque semaine. Si ce n’est pas le cas, nous vous le disons.",
          "Il ne se connecte qu’aux outils qui exposent une interface de connexion.",
          "Il ne règle pas à lui seul la question des données personnelles de vos clients et salariés : notre guide [agent IA et RGPD](/blog/agent-ia-rgpd-ai-act-pme) détaille les points à vérifier.",
        ],
      },
      {
        title: "Comment il s’intègre à vos outils",
        text: "Il travaille là où vos documents existent : tableurs comme Excel ou Google Sheets, stockage comme Google Drive ou SharePoint, outils de compta et de paiement comme Pennylane, Qonto ou Stripe. La liste des outils compatibles par domaine est sur [notre page agents IA](/agents-ia).",
      },
    ],
    start: "Pour l’administratif, le premier échange porte sur les documents qui reviennent chaque semaine.",
    faq: [
      {
        q: "Quelles tâches administratives un agent IA peut-il prendre en charge ?",
        a: "Les tâches de bureau répétitives décrites plus haut : saisie d’un document, classement des pièces, tableaux à jour, données entre deux outils, courriers types. Les relances de factures sont traitées dans notre article [agent IA comptabilité](/blog/agent-ia-comptabilite-pme).",
      },
      {
        q: "Un agent administratif remplace-t-il mon assistante ?",
        a: "Il prend les tâches répétitives. La personne garde les exceptions, les décisions et, au démarrage, la relecture de ce qui sort.",
      },
      {
        q: "Quelle est la différence avec l’agent comptabilité ?",
        a: "L’agent comptabilité traite les factures fournisseurs, les relances, le rapprochement bancaire et la clôture : voir notre article [agent IA comptabilité](/blog/agent-ia-comptabilite-pme). L’agent administratif couvre les autres tâches de bureau.",
      },
      {
        q: "Quelle tâche confier en premier ?",
        a: "Celle qui revient chaque semaine, avec un risque faible. Notre comparatif [par quelle tâche commencer](/blog/premier-agent-ia-quelle-tache-confier) vous aide à choisir.",
      },
      {
        q: "Combien de temps avant qu’il tourne ?",
        a: "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils.",
      },
      {
        q: "Mes données sont-elles protégées ?",
        a: "Les accès se limitent à ce que vous ouvrez, et vous pouvez les retirer à tout moment. Les points à vérifier sur les données personnelles sont détaillés dans notre guide [agent IA et RGPD](/blog/agent-ia-rgpd-ai-act-pme).",
      },
      {
        q: "Cela remplace-t-il mon comptable ?",
        a: "Non. L’agent prépare et range le travail administratif ; les décisions comptables restent à votre comptable ou à vous.",
      },
      {
        q: "Puis-je arrêter l’agent ?",
        a: "Oui. Les accès restent retirables à tout moment.",
      },
    ],
    neighbours: ["agent-emails", "agent-recrutement", "assistant-dirigeant"],
    guides: [{ href: "/blog/agent-ia-comptabilite-pme", label: "Agent IA comptabilité : factures, relances et clôture" }],
  },
  {
    slug: "agent-recrutement",
    name: "Agent IA de recrutement",
    title: "Agent IA de recrutement sur mesure · PulseoAI",
    description:
      "Un agent qui trie les candidatures, répond aux candidats, cale les entretiens dans votre agenda et suit l’arrivée d’un nouveau salarié.",
    h1: "Un agent IA de recrutement, configuré pour vos postes",
    intro:
      "Trier les candidatures, répondre aux candidats, caler les entretiens et suivre l’arrivée d’un nouveau salarié étape par étape. Un agent IA de recrutement pour PME, configuré pour vos postes.",
    cardItems: [
      "Trier les candidatures et préparer les entretiens",
      "Suivre l’arrivée d’un nouveau salarié, étape par étape",
      "Réduire les tâches répétitives de réponse aux questions internes",
    ],
    sections: [
      {
        title: "Trier les candidatures",
        text: "L’agent lit les candidatures reçues, par e-mail ou dans votre outil de recrutement comme Teamtailor, les compare aux critères du poste et prépare une liste pour le recruteur. Les critères sont définis avec vous avant le lancement.",
      },
      {
        title: "Répondre et planifier",
        text: "Il répond aux questions standard des candidats et place lui-même les entretiens dans votre agenda, auquel il est connecté. Une fois la personne recrutée, il peut suivre son arrivée étape par étape et répondre aux questions internes qui reviennent.",
      },
      {
        title: "La décision reste humaine",
        text: "Le choix d’un candidat reste le vôtre : l’agent ne prend pas de décision d’embauche. Au démarrage, ses réponses aux candidats, refus compris, vous sont soumises avant envoi. Une fois que vous êtes en confiance, il envoie seul les messages que vous lui confiez.",
      },
    ],
    start:
      "Pour le recrutement, le premier échange porte sur le ou les postes concernés et sur les critères retenus.",
    faq: [
      {
        q: "L’agent peut-il écarter un candidat ?",
        a: "Il signale les profils qui ne correspondent pas aux critères. Au début, chaque refus est décidé et envoyé par une personne. Ensuite, vous pouvez lui confier l’envoi des réponses, selon vos critères.",
      },
    ],
    neighbours: ["agent-administratif", "assistant-dirigeant"],
    guides: [{ href: "/blog/agent-ia-recrutement-pme-trier-candidatures", label: "Lire le guide : agent IA de recrutement pour PME" }],
  },
  {
    slug: "assistant-dirigeant",
    firstTaskLink: true,
    name: "Assistant IA du dirigeant",
    // Page réécrite : brief Semchat du 5 décembre 2026 (même URL, aucune autre page sur ce sujet).
    title: "Assistant IA du dirigeant : agenda, e-mails, comptes rendus",
    description:
      "Un assistant IA qui prépare votre agenda et vos e-mails, rédige vos comptes rendus et suit vos dossiers. Vous validez ce qui engage votre entreprise.",
    h1: "Assistant IA du dirigeant : ce qu’il fait pour vous libérer du temps",
    intro:
      "Agence IA Nantes sur mesure, spécialisée pour les PME. Un assistant IA prend en charge votre agenda, vos e-mails, vos comptes rendus et le suivi de vos dossiers. Les décisions et les engagements restent les vôtres.",
    cardItems: [
      "Construire un rapport de situation à partir de plusieurs outils",
      "Suivre votre marché et vos concurrents sans y passer vos soirées",
      "Faire circuler l’information entre vos outils de pilotage",
    ],
    cardGuide: { href: "/blog/assistant-ia-dirigeant-pme", label: "Lire le guide : ce qu’un assistant IA du dirigeant prend en charge" },
    sections: [
      {
        title: "Ce que l’assistant prend en charge",
        text: "L’agenda, le tri des e-mails, la préparation des comptes rendus, le suivi des sujets ouverts, la veille sur votre marché et vos concurrents : ce sont les tâches qui morcellent la journée d’un dirigeant. L’assistant les prend en charge à partir des accès que vous lui donnez. Construit sur mesure, il reprend aussi les autres tâches que vous voulez déléguer.",
        subsections: [
          {
            title: "Agenda",
            text: "Il prépare le planning de la semaine, repère les conflits entre deux rendez-vous et rassemble, avant chaque réunion, les documents utiles. Il travaille dans votre agenda, Google Agenda ou Outlook, et avec vos outils comme Calendly, Notion ou Monday.com. Au démarrage, il vous propose les créneaux et les changements de rendez-vous ; une fois que vous êtes en confiance, il les cale et les déplace lui-même dans votre agenda. Le détail des outils connectés est sur notre page [agent IA et vos outils](/agents-ia/outils-connectes).",
          },
          {
            title: "E-mails",
            text: "Il trie vos messages, résume ceux qui demandent une décision et prépare les réponses. Le détail du travail dans la boîte mail est sur la page de [l’agent IA e-mails](/agents-ia/agent-emails).",
          },
          {
            title: "Comptes rendus",
            text: "À partir de vos notes de réunion, il rédige le compte rendu et vous le soumet avant de l’envoyer.",
          },
          {
            title: "Suivi des dossiers",
            text: "Il tient la liste des sujets ouverts, signale ceux qui attendent encore une réponse et prépare la relance. Pour les dossiers administratifs, voir [l’agent IA administratif](/agents-ia/agent-administratif).",
          },
        ],
      },
      {
        title: "Une journée type, heure par heure",
        text: "Voici une journée au démarrage, quand vous validez encore ce qu’il prépare. C’est un exemple : l’assistant est conçu sur mesure, et chaque dirigeant le règle selon ses habitudes et ses préférences.",
        bullets: [
          "7 h 30 : le rapport de situation arrive, avec l’agenda du jour, les e-mails classés (urgent, à répondre, pour information) et les relances dues.",
          "8 h : les réponses aux demandes simples sont prêtes. Vous les relisez et les validez.",
          "De 9 h à 12 h : pendant vos rendez-vous, l’assistant range les demandes qui arrivent.",
          "12 h 30 : un client relance pour un devis resté sans réponse. L’assistant vous le signale et ne répond pas seul, puisque la réponse engage l’entreprise.",
          "16 h 30 : les comptes rendus de l’après-midi sont prêts à valider, puis envoyés à l’équipe.",
          "17 h 30 : point sur les sujets restés ouverts.",
          "18 h : le résumé de la veille sur votre marché et vos concurrents arrive, et l’agenda de demain est prêt.",
        ],
      },
      {
        title: "Ce qu’il fait seul, et à partir de quand",
        text: "Au démarrage, il ne répond pas en votre nom aux messages engageants et ne valide aucun paiement sans votre accord. Une fois que vous êtes en confiance, vous choisissez ce qu’il peut faire seul : comme [l’agent IA e-mails](/agents-ia/agent-emails), il envoie alors seul les e-mails que vous lui confiez. [Un cas réel dans une PME suisse : voir l’article](/blog/assistant-ia-dirigeant-pme).",
      },
    ],
    start:
      "Pour l’assistant, le premier échange porte sur vos priorités, vos réunions récurrentes et les tâches à déléguer en premier. Si vous hésitez entre un assistant IA et un recrutement, notre article [agent IA ou embauche](/blog/agent-ia-ou-embauche-pme) vous aide à trancher.",
    faq: [
      {
        q: "Mes données servent-elles à entraîner une IA ?",
        a: "Non. Les données de votre entreprise ne servent pas à entraîner les modèles.",
      },
      {
        q: "Puis-je retirer l’accès ?",
        a: "Oui, à tout moment.",
      },
      {
        q: "Quelle différence avec ChatGPT ?",
        a: "ChatGPT attend votre message. L’assistant IA du dirigeant est un agent : il se déclenche sur un événement, comme une demande qui arrive, une échéance ou un dossier qui change d’état, et il agit dans vos outils.",
      },
      {
        q: "Combien coûte un assistant IA du dirigeant ?",
        a: "Le budget est fixé avec vous sur devis, avant le lancement. Un abonnement mensuel couvre ensuite la maintenance, les mises à jour et les modifications ; son montant dépend de l’agent. Les postes de coût sont détaillés dans notre article [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme).",
      },
      {
        q: "Avec quels outils travaille-t-il ?",
        a: "Avec ceux que vous utilisez déjà, par exemple Google Agenda, Outlook, Gmail, Calendly, Notion ou Monday.com. La liste des outils compatibles par domaine est sur [notre page agents IA](/agents-ia).",
      },
    ],
    cta: "Dites-nous quelle tâche vous prend le plus de temps. Nous vous répondons sous 48 h maximum, souvent plus vite.",
    neighbours: ["agent-emails", "agent-administratif", "agent-prospection", "agent-service-client"],
    guides: [],
  },
];

// --- outils que l'agent peut brancher, par domaine ---
export const OUTILS: { domaine: string; outils: string }[] = [
  { domaine: "Messagerie", outils: "Gmail, Outlook, Microsoft Teams, Slack, WhatsApp Business, Instagram et Messenger" },
  { domaine: "Agenda et documents", outils: "Google Agenda, Google Drive et Sheets, Excel et SharePoint, Notion, Calendly, Monday.com" },
  { domaine: "CRM et vente", outils: "HubSpot, Salesforce, Pipedrive, Sellsy, Axonaut, Odoo" },
  { domaine: "Prospection et e-mailing", outils: "lemlist, Brevo" },
  { domaine: "Service client et téléphonie", outils: "Zendesk, Intercom, Aircall, Ringover" },
  { domaine: "Compta et paiement", outils: "Pennylane, Qonto, Stripe" },
  { domaine: "E-commerce", outils: "Shopify, WooCommerce" },
  { domaine: "Signature", outils: "Yousign" },
  { domaine: "Recrutement", outils: "Teamtailor" },
  { domaine: "Automatisation", outils: "Zapier, Make, n8n" },
];

export const getAgent = (slug: string) => AGENTS.find((a) => a.slug === slug);
