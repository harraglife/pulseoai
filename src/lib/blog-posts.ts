import { septemberArticles, septemberPosts } from "@/lib/blog-articles-2026-09";
import { isNoindexedBlogSlug, NOINDEX_ROBOTS } from "@/lib/blog-noindex";
export type BlogPostMeta = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  featured?: "primary" | "secondary";
};

export type BlogArticle = BlogPostMeta & {
  intro: string;
  /** Description des balises meta, Open Graph, Twitter et JSON-LD, quand elle doit différer du chapô affiché sous le H1. */
  metaDescription?: string;
  /** Headline du JSON-LD BlogPosting, quand il doit différer du H1. */
  schemaHeadline?: string;
  /** Title sans « · PulseoAI », quand le suffixe ferait dépasser 60 caractères. */
  titleWithoutBrand?: boolean;
  /** Nombre de cartes « Articles liés » (3 par défaut). */
  relatedLimit?: number;
  dateModified?: string;
  articleSection?: string;
  keywords?: string[];
  faqTitle?: string;
  faqItems?: Array<{
    question: string;
    answer: string;
  }>;
  quickAnswer?: {
    question: string;
    answer: string;
  };
  contextualLinks?: Array<{
    label: string;
    href: string;
  }>;
  bodyCta?: {
    intro: string;
    linkLabel: string;
    href: string;
    outro?: string;
  };
  relatedSlugs?: string[];
  sections: Array<{
    title: string;
    paragraphs: string[];
    bullets?: string[];
    /** Paragraphes affichés après la liste et le tableau de la section. */
    closing?: string[];
    subsections?: Array<{
      title: string;
      paragraphs: string[];
      bullets?: string[];
    }>;
  }>;
};

const monthMap: Record<string, number> = {
  janvier: 0,
  février: 1,
  mars: 2,
  avril: 3,
  mai: 4,
  juin: 5,
  juillet: 6,
  août: 7,
  septembre: 8,
  octobre: 9,
  novembre: 10,
  décembre: 11,
};

export const blogPosts: BlogPostMeta[] = [
  ...septemberPosts,
  {
    slug: "comment-utiliser-ia-entreprise",
    title: "Comment utiliser l’IA dans son entreprise : le guide concret pour dirigeants",
    seoTitle: "Comment utiliser l’IA dans son entreprise \u00b7 PulseoAI",
    description:
      "Comment utiliser l’IA dans son entreprise concr\u00e8tement : par o\u00f9 commencer, quelles t\u00e2ches automatiser, quel budget et quels d\u00e9lais pr\u00e9voir. Guide pour dirigeants de PME.",
    date: "20 ao\u00fbt 2026",
    readingTime: "9 min",
    category: "Agents IA",
  },
  {
    slug: "outils-ia-pme",
    title: "Quels outils IA pour une PME : le guide pour choisir sans se tromper",
    seoTitle: "Quels outils IA pour une PME \u00b7 PulseoAI",
    description:
      "Quels outils IA choisir pour une PME : les usages qui comptent vraiment, comment \u00e9viter d’empiler des abonnements inutiles, et ce qui fait r\u00e9ellement gagner du temps.",
    date: "20 ao\u00fbt 2026",
    readingTime: "8 min",
    category: "Agents IA",
  },
  {
    slug: "geo-local-guide-entreprises",
    title: "GEO local : rendre votre entreprise visible dans les réponses IA",
    seoTitle: "GEO local : être visible dans les réponses IA",
    description:
      "GEO local : comment rendre votre entreprise visible dans les réponses de ChatGPT, Gemini et Google. Guide pour hôtels, restaurants, commerces et PME.",
    date: "16 juillet 2026",
    readingTime: "12 min",
    category: "SEO IA",
  },
  {
    slug: "comment-se-referencer-sur-gemini",
    title: "Comment se référencer sur Gemini : apparaître dans l'IA de Google",
    seoTitle: "Référencement Gemini : apparaître sur l'IA de Google · PulseoAI",
    description:
      "Référencement Gemini : comment faire apparaître votre entreprise dans les réponses de Gemini, l'IA de Google. Les leviers concrets du référencement IA (GEO).",
    date: "16 juillet 2026",
    readingTime: "8 min",
    category: "SEO IA",
  },
  {
    slug: "referencement-chatgpt-apparaitre-ia",
    title: "Référencement ChatGPT : comment apparaître sur ChatGPT et toutes les autres IA",
    seoTitle: "Référencement ChatGPT : apparaître sur ChatGPT et toutes les IA",
    description:
      "Comment faire apparaître votre entreprise sur ChatGPT, Perplexity, Gemini et Claude. Les 5 leviers du référencement IA (GEO) expliqués.",
    date: "4 juin 2026",
    readingTime: "11 min",
    category: "ChatGPT",
    featured: "primary",
  },
  {
    slug: "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini",
    title: "SEO / GEO : comment rendre votre entreprise visible dans Google, ChatGPT et Gemini",
    seoTitle: "SEO / GEO : être visible sur Google et ChatGPT",
    description:
      "Un guide clair pour comprendre comment le SEO et le GEO se complètent, pourquoi les moteurs IA changent la recherche, et quelles actions prioriser pour être cité dans les réponses.",
    date: "14 mai 2026",
    readingTime: "8 min",
    category: "Guide SEO / GEO",
    featured: "primary",
  },
  {
    slug: "comment-se-referencer-sur-perplexity",
    title: "Comment être référencé sur Perplexity ?",
    seoTitle: "Être référencé sur Perplexity : 6 leviers concrets",
    description:
      "Comment être référencé sur Perplexity : contenus qui répondent aux questions, sources fiables, données structurées et suivi des requêtes, étape par étape.",
    date: "13 mai 2026",
    readingTime: "8 min",
    category: "SEO IA",
  },
  {
    slug: "geo-2026-pourquoi-votre-entreprise-ne-peut-plus-ignorer-les-moteurs-ia",
    title: "GEO en 2026 : pourquoi votre entreprise ne peut plus ignorer les moteurs IA",
    seoTitle: "GEO 2026 : visibilité dans les moteurs IA",
    description:
      "ChatGPT, Gemini, Claude et Google AI Overviews changent la manière dont vos clients découvrent les marques. Voici pourquoi le GEO devient un sujet business.",
    date: "12 mai 2026",
    readingTime: "7 min",
    category: "SEO / GEO",
  },
  {
    slug: "veille-concurrentielle-seo-ia-serp-locales",
    title: "Veille concurrentielle SEO & IA : suivre vos concurrents",
    seoTitle: "Veille concurrentielle SEO & IA : suivre vos concurrents",
    description:
      "Découvrez comment suivre vos concurrents sur Google, ChatGPT, Gemini, Perplexity et les SERP locales pour identifier qui capte la demande avant vous.",
    date: "11 mai 2026",
    readingTime: "11 min",
    category: "SEO / GEO",
  },
  {
    slug: "apparaitre-chatgpt-client-cherche-entreprise",
    title: "Comment se référencer sur ChatGPT ?",
    seoTitle: "Comment se référencer sur ChatGPT ? Guide SEO IA",
    description:
      "Découvrez comment se référencer sur ChatGPT : SEO, GEO, contenus answer-first, Schema.org, citations, sources de confiance et suivi des requêtes IA.",
    date: "10 mai 2026",
    readingTime: "6 min",
    category: "ChatGPT",
    featured: "secondary",
  },
  {
    slug: "audit-seo-geo-visibilite-ia",
    title: "Audit SEO / GEO : la méthode pour mesurer votre visibilité IA",
    seoTitle: "Audit SEO / GEO : mesurer sa visibilité IA",
    description:
      "Comment analyser vos positions sur Google, vos citations dans ChatGPT, les concurrents recommandés et les sources utilisées par les moteurs IA.",
    date: "6 mai 2026",
    readingTime: "7 min",
    category: "Audit SEO / GEO",
  },
  {
    slug: "google-ai-overviews-entreprises-comprendre",
    title: "Google AI Overviews : ce que les entreprises doivent comprendre",
    seoTitle: "Google AI Overviews : guide entreprises",
    description:
      "Pourquoi les réponses générées de Google changent la visibilité organique, et comment adapter votre stratégie SEO.",
    date: "2 mai 2026",
    readingTime: "6 min",
    category: "Google AI",
    featured: "secondary",
  },
  {
    slug: "seo-ia-ecommerce-recommandation-marketplace",
    title: "SEO IA pour e-commerce : être recommandé avant la marketplace",
    seoTitle: "SEO IA e-commerce · PulseoAI",
    description:
      "Pourquoi les marques e-commerce doivent travailler leur visibilité IA pour apparaître dans les recommandations produits, guides d’achat et comparatifs générés.",
    date: "30 avril 2026",
    readingTime: "7 min",
    category: "E-commerce",
  },
  {
    slug: "schema-org-guide-complet-geo",
    title: "Schema.org : le guide du balisage structuré",
    description:
      "Hotel, Restaurant, LocalBusiness, FAQPage : les données structurées aident Google et les moteurs IA à mieux comprendre votre entreprise.",
    date: "28 avril 2026",
    readingTime: "12 min",
    category: "Technique",
  },
  {
    slug: "sources-citees-ia-site-ne-suffit-pas",
    title: "Sources citées par les IA : pourquoi votre site ne suffit pas",
    seoTitle: "Sources citées par les IA · PulseoAI",
    description:
      "Les moteurs IA croisent votre site avec vos fiches, avis, annuaires, médias, comparatifs et contenus externes. Voici comment construire une présence crédible.",
    date: "24 avril 2026",
    readingTime: "8 min",
    category: "Citations IA",
  },
  {
    slug: "seo-classique-vs-geo-acquisition-client",
    title: "SEO classique vs GEO : quelles différences pour votre acquisition client ?",
    seoTitle: "SEO classique vs GEO · PulseoAI",
    description:
      "Le SEO vous positionne dans Google. Le GEO vous positionne dans les réponses générées par ChatGPT, Gemini, Claude, Perplexity et Google AI Overviews.",
    date: "14 avril 2026",
    readingTime: "6 min",
    category: "SEO / GEO",
  },
  {
    slug: "llms-txt-guide-pratique",
    title: "llms.txt : rendre votre site plus lisible pour les moteurs IA",
    description:
      "Le fichier llms.txt devient un signal utile pour guider les modèles IA vers vos contenus importants et vos pages stratégiques.",
    date: "31 mars 2026",
    readingTime: "7 min",
    category: "Technique",
  },
  {
    slug: "hotel-invisible-chatgpt",
    title: "Pourquoi votre hôtel est invisible sur ChatGPT et comment y remédier",
    description:
      "Les causes les plus fréquentes d’absence dans les réponses IA : contenus flous, sources faibles, fiches incomplètes et manque de signaux externes.",
    date: "5 mars 2026",
    readingTime: "6 min",
    category: "Hôtellerie",
  },
  {
    slug: "booking-vs-reservations-directes-geo",
    title: "Booking vs réservations directes : comment le GEO change la donne",
    description:
      "Le GEO peut aider les hôtels à capter une demande plus directe, en apparaissant dans les réponses IA avant les OTA et les concurrents.",
    date: "20 février 2026",
    readingTime: "6 min",
    category: "Hôtellerie",
  },
];

const newArticles: Record<string, BlogArticle> = {
  ...septemberArticles,
  "comment-utiliser-ia-entreprise": {
    "slug": "comment-utiliser-ia-entreprise",
    "title": "Comment utiliser l’IA dans son entreprise : le guide concret pour dirigeants",
    "seoTitle": "Comment utiliser l’IA dans son entreprise · PulseoAI",
    "description": "Comment utiliser l’IA dans son entreprise concrètement : par où commencer, quelles tâches automatiser, quel budget et quels délais prévoir. Guide pour dirigeants de PME.",
    // Description Google sous 160 caractères : spec Semchat du 4 décembre 2026. Le chapô visible garde le texte ci-dessus.
    "metaDescription": "Utiliser l’IA dans son entreprise : par où commencer, quelles tâches confier à un agent et quel budget prévoir. Guide concret pour dirigeants de PME.",
    "date": "20 août 2026",
    "dateModified": "20 août 2026",
    "readingTime": "9 min",
    "category": "Agents IA",
    "articleSection": "Agents IA",
    "keywords": [
      "utiliser l’IA dans son entreprise",
      "IA en entreprise",
      "automatisation PME",
      "agent IA",
      "intégration IA"
    ],
    "intro": "La plupart des dirigeants ont déjà testé l’IA sans que rien ne change dans leur entreprise. Le problème n’est presque jamais l’outil, c’est la façon de l’utiliser. Voici comment passer d’un assistant qu’on consulte à un système qui travaille pendant que vous faites autre chose.",
    "quickAnswer": {
      "question": "Comment utiliser l’IA dans son entreprise ?",
      "answer": "Utiliser l’IA dans son entreprise ne consiste pas à adopter un outil de plus. Cela consiste à identifier les tâches répétitives qui consomment du temps sans créer de valeur, puis à les confier à un système qui travaille dans vos outils existants. On commence par un seul cas, celui qui coûte le plus de temps et présente le moins de risque, et on étend ensuite."
    },
    "contextualLinks": [
      {
        "label": "agent IA sur mesure",
        "href": "/agents-ia"
      },
      {
        "label": "cadrer votre premier cas d’usage",
        "href": "/contact"
      }
    ],
    "bodyCta": {
      "intro": "Vous voyez déjà la tâche qui vous coûte le plus de temps chaque semaine ?",
      "linkLabel": "Parlons de votre premier agent",
      "href": "/contact",
      "outro": " pour cadrer le cas avant de construire quoi que ce soit."
    },
    "relatedSlugs": [
      "outils-ia-pme",
      "geo-local-guide-entreprises",
      "referencement-chatgpt-apparaitre-ia"
    ],
    "faqTitle": "FAQ : utiliser l’IA dans son entreprise",
    "faqItems": [
      {
        "question": "Faut-il être une grande entreprise pour utiliser l’IA ?",
        "answer": "Non. Dans une PME, le dirigeant fait lui-même les relances, les devis et le tri des mails. Chaque tâche retirée se voit immédiatement dans sa semaine, souvent plus que dans une grande structure."
      },
      {
        "question": "Faut-il des compétences techniques ?",
        "answer": "Non. La partie technique est prise en charge. Ce qu’on attend de vous, c’est de décrire votre quotidien et de dire ce qui vous fait perdre du temps."
      },
      {
        "question": "Mes données sont-elles en sécurité ?",
        "answer": "Elles sont hébergées sur des serveurs sécurisés dont vous gardez le contrôle. La confidentialité est un point de cadrage traité dès le départ."
      },
      {
        "question": "L’IA va-t-elle remplacer mes salariés ?",
        "answer": "Non. Elle retire des tâches, pas des personnes. Vos équipes récupèrent le temps qu’elles passaient sur des tâches répétitives."
      },
      {
        "question": "Combien de temps avant de voir un résultat ?",
        "answer": "Environ un mois pour un premier système opérationnel. Le gain de temps se mesure dès les premières semaines d’utilisation."
      }
    ],
    "sections": [
      {
        "title": "Pourquoi la plupart des entreprises n’arrivent à rien avec l’IA",
        "paragraphs": [
          "La plupart des dirigeants ont déjà testé. Ils ont ouvert ChatGPT, posé quelques questions, trouvé ça impressionnant, puis refermé l’onglet. Trois mois plus tard, rien n’a changé dans l’entreprise.",
          "Ce n’est pas un problème d’outil, c’est un problème d’usage. Un assistant conversationnel attend qu’on lui parle. Il ne connaît pas vos clients, il n’a pas accès à votre boîte mail, il ne sait pas qu’une facture est en retard depuis trois semaines. Chaque fois que vous voulez l’utiliser, c’est vous qui devez ouvrir l’outil, expliquer le contexte et copier les informations. Le gain de temps est réel sur une tâche isolée, mais il disparaît dès qu’il faut le refaire chaque jour.",
          "L’IA change vraiment quelque chose quand elle cesse d’être un outil qu’on consulte pour devenir un système qui travaille pendant que vous faites autre chose."
        ]
      },
      {
        "title": "Par où commencer concrètement",
        "paragraphs": [
          "La bonne porte d’entrée n’est jamais la technologie, c’est votre semaine.",
          "Prenez une semaine type et notez ce que vous faites qui n’a rien à voir avec votre métier. Le tri des mails le matin. Les relances de factures que vous repoussez. Les devis que vous préparez le soir. Les mêmes réponses aux mêmes questions clients. La saisie d’informations d’un logiciel vers un autre.",
          "Ces tâches ont trois points communs. Elles reviennent, elles reposent sur de l’information qui existe déjà quelque part, et elles ne demandent aucune expertise particulière. Ce sont exactement celles qu’un système peut prendre en charge.",
          "Le réflexe naturel est de vouloir tout automatiser d’un coup. C’est la meilleure façon d’échouer. On commence par une seule tâche, celle qui pèse le plus lourd et dont l’échec serait le moins grave. Une fois qu’elle tourne, on passe à la suivante."
        ]
      },
      {
        "title": "Les trois niveaux d’utilisation de l’IA en entreprise",
        "paragraphs": [
          "La plupart des entreprises restent bloquées au premier niveau et concluent que l’IA ne sert pas à grand-chose. Elles n’ont simplement jamais dépassé l’assistant."
        ],
        "subsections": [
          {
            "title": "Le niveau assistant",
            "paragraphs": [
              "Vous utilisez ChatGPT, Gemini, Claude ou Perplexity pour rédiger, résumer, reformuler, chercher. C’est utile, c’est gratuit ou peu coûteux, et ça fait gagner du temps ponctuellement. Mais rien n’est automatisé, tout dépend de vous."
            ]
          },
          {
            "title": "Le niveau automatisation",
            "paragraphs": [
              "Vous branchez des outils entre eux pour que certaines actions se déclenchent seules. Une règle fixe, si ceci alors cela. C’est efficace sur des cas simples et parfaitement prévisibles, mais ça casse dès qu’un cas particulier se présente."
            ]
          },
          {
            "title": "Le niveau agent",
            "paragraphs": [
              "Un système se déclenche sur un événement, va chercher l’information dans vos outils, comprend le contexte et prépare ou exécute l’action. Il gère les cas particuliers parce qu’il interprète au lieu de suivre une règle. C’est le seul niveau qui retire réellement une tâche de votre quotidien."
            ]
          }
        ]
      },
      {
        "title": "Ce qu’un agent IA peut prendre en charge dans une PME",
        "paragraphs": [
          "Les cas les plus fréquents, et les plus rentables, sont toujours les mêmes."
        ],
        "bullets": [
          "La relance des factures impayées, où l’agent lit les statuts, adapte le ton selon l’ancienneté du retard et la relation client, et vous soumet ce qu’il a préparé.",
          "La qualification des demandes entrantes, où il lit une demande arrivée par formulaire, mail ou message, retrouve l’historique du contact et prépare le dossier pour que vous arriviez avec le contexte déjà monté.",
          "La préparation de devis, où il transforme des notes prises sur le terrain en brouillon structuré.",
          "Le tri et le résumé de la boîte mail, où il range, résume et sort les points qui demandent une décision.",
          "La réponse de premier niveau aux clients, sur les questions qui reviennent toutes les semaines."
        ]
      },
      {
        "title": "Les erreurs qui font échouer un projet IA",
        "paragraphs": [],
        "subsections": [
          {
            "title": "Vouloir tout automatiser d’un coup",
            "paragraphs": [
              "Un projet trop large ne se termine jamais. Un seul cas qui tourne vaut mieux que dix cas en chantier."
            ]
          },
          {
            "title": "Changer d’outils",
            "paragraphs": [
              "La difficulté n’est jamais la technologie, c’est l’adoption par les équipes. Un système qui oblige à changer d’habitudes est abandonné en trois semaines. L’IA doit venir dans vos outils, pas l’inverse."
            ]
          },
          {
            "title": "Donner trop d’autonomie trop vite",
            "paragraphs": [
              "Sur les actions qui engagent l’entreprise, un envoi client, un devis, un paiement, l’agent prépare et vous validez. L’autonomie totale se gagne progressivement, cas par cas."
            ]
          },
          {
            "title": "Confondre outil et process",
            "paragraphs": [
              "Souscrire à un outil IA ne transforme rien si personne ne change sa façon de travailler. Ce qui compte, c’est le process qu’on retire du quotidien, pas le logiciel qu’on ajoute."
            ]
          }
        ]
      },
      {
        "title": "Combien de temps et quel budget prévoir",
        "paragraphs": [
          "Comptez environ un mois entre le premier échange et un système qui tourne réellement dans vos outils. Ce délai couvre le cadrage du cas, la construction, les tests sur vos données réelles et la mise en production.",
          "Le budget dépend du cas, du nombre d’outils à connecter et du niveau d’autonomie souhaité. Un système qui trie et prépare n’a pas le même coût qu’un système qui exécute des actions dans plusieurs logiciels. C’est l’objet du cadrage initial, chiffrer un besoin réel plutôt qu’une promesse générale."
        ]
      },
      {
        "title": "Par quoi commencer si vous ne savez pas",
        "paragraphs": [
          "Pour choisir votre première tâche, nous avons comparé les relances, les e-mails, les appels et l’administratif avec des critères simples : lisez [par quelle tâche commencer avec un premier agent IA](/blog/premier-agent-ia-quelle-tache-confier)."
        ]
      }
    ]
  },
  "outils-ia-pme": {
    "slug": "outils-ia-pme",
    "title": "Quels outils IA pour une PME : le guide pour choisir sans se tromper",
    "seoTitle": "Quels outils IA pour une PME · PulseoAI",
    "description": "Quels outils IA choisir pour une PME : les usages qui comptent vraiment, comment éviter d’empiler des abonnements inutiles, et ce qui fait réellement gagner du temps.",
    // Description Google sous 160 caractères : spec Semchat du 4 décembre 2026. Le chapô visible garde le texte ci-dessus.
    "metaDescription": "Quels outils IA pour une PME : choisir par usage, éviter les abonnements inutiles et garder ceux qui font vraiment gagner du temps. Guide pratique.",
    "date": "20 août 2026",
    "dateModified": "20 août 2026",
    "readingTime": "8 min",
    "category": "Agents IA",
    "articleSection": "Agents IA",
    "keywords": [
      "outils IA PME",
      "quels outils IA",
      "IA pour PME",
      "agent IA",
      "automatisation entreprise"
    ],
    "intro": "Les listes d’outils IA pour PME ne manquent pas, et pourtant presque personne n’en garde un seul. Le tri se fait par usage, pas par catalogue. Voici les quatre usages qui comptent vraiment, et le moment où un outil ne suffit plus.",
    "quickAnswer": {
      "question": "Quels outils IA pour une PME ?",
      "answer": "Une PME n’a pas besoin de beaucoup d’outils IA, elle a besoin des bons, choisis par usage. Un assistant conversationnel pour rédiger et analyser, un outil de transcription pour les réunions, un outil de recherche pour la veille, et une brique d’automatisation pour connecter le tout. Le vrai gain arrive quand ces outils cessent d’être consultés un par un et commencent à travailler dans vos process."
    },
    "contextualLinks": [
      {
        "label": "agent IA sur mesure",
        "href": "/agents-ia"
      },
      {
        "label": "faire le point sur vos outils",
        "href": "/contact"
      }
    ],
    "bodyCta": {
      "intro": "Vous avez déjà empilé quelques abonnements sans gain visible ?",
      "linkLabel": "Parlons de vos process",
      "href": "/contact",
      "outro": " pour partir de la tâche plutôt que de l’outil."
    },
    "relatedSlugs": [
      "comment-utiliser-ia-entreprise",
      "geo-local-guide-entreprises",
      "seo-ia-ecommerce-recommandation-marketplace"
    ],
    "faqTitle": "FAQ : outils IA pour une PME",
    "faqItems": [
      {
        "question": "Faut-il payer pour utiliser l’IA dans une PME ?",
        "answer": "Les versions gratuites suffisent pour découvrir et pour un usage occasionnel. Les versions payantes se justifient dès que l’usage devient quotidien ou qu’il faut traiter des documents volumineux."
      },
      {
        "question": "Combien d’outils IA faut-il dans une PME ?",
        "answer": "Le moins possible. Deux ou trois outils bien maîtrisés couvrent la majorité des besoins, et un agent connecté à vos process fait le reste."
      },
      {
        "question": "Quelle différence entre un outil IA et un agent IA ?",
        "answer": "Un outil attend que vous l’ouvriez. Un agent se déclenche seul, travaille dans vos logiciels et produit un résultat sans que vous ayez à intervenir."
      },
      {
        "question": "Faut-il des compétences techniques pour utiliser ces outils ?",
        "answer": "Non pour les assistants et la transcription. Oui pour connecter des outils entre eux de façon fiable, c’est là qu’un accompagnement fait la différence."
      },
      {
        "question": "Mes données sont-elles en sécurité avec ces outils ?",
        "answer": "Cela dépend entièrement de l’outil et de son hébergement. C’est un point à vérifier avant tout usage sur des données clients, et un critère de choix à part entière."
      }
    ],
    "sections": [
      {
        "title": "Le piège des listes d’outils",
        "paragraphs": [
          "Cherchez outils IA pour PME et vous trouverez des articles à cinquante entrées. Vous les lirez, vous en testerez trois, vous en garderez zéro.",
          "Le problème n’est pas la qualité de ces outils, c’est qu’un outil ne résout rien tant que personne ne change sa façon de travailler. Souscrire à un abonnement ne retire aucune tâche de votre semaine. Ce qui compte n’est pas combien d’outils vous avez, c’est combien de tâches vous n’avez plus à faire.",
          "Alors partons de l’usage, pas du catalogue."
        ]
      },
      {
        "title": "Pour rédiger, résumer et analyser",
        "paragraphs": [
          "C’est l’usage le plus répandu et le plus immédiat. Rédiger un mail difficile, résumer un document de trente pages, reformuler une proposition commerciale, comprendre un contrat.",
          "Les assistants conversationnels comme ChatGPT, Claude ou Gemini couvrent tous ce besoin, avec des différences de style et de format plutôt que de capacité. Prenez-en un, apprenez à bien lui parler, et n’en changez pas tous les mois. La maîtrise d’un seul outil vaut mieux que la découverte permanente de dix.",
          "La limite arrive vite. L’assistant ne connaît pas votre entreprise. Chaque fois, c’est vous qui ouvrez l’outil, expliquez le contexte et copiez les informations. Le gain existe sur une tâche isolée, il disparaît sur une tâche quotidienne."
        ]
      },
      {
        "title": "Pour la recherche et la veille",
        "paragraphs": [
          "Quand il s’agit de trouver une information à jour, de suivre un marché ou de vérifier ce qui se dit sur un sujet, les moteurs de recherche IA comme Perplexity apportent des réponses sourcées plutôt que des listes de liens.",
          "Usage utile pour un dirigeant, la veille concurrentielle et la préparation de rendez-vous. Usage limité, ça reste une recherche que vous devez lancer vous-même."
        ]
      },
      {
        "title": "Pour les réunions et les comptes rendus",
        "paragraphs": [
          "La transcription automatique de réunions fait partie des usages qui se rentabilisent le plus vite, parce que personne n’aime rédiger un compte rendu et que tout le monde le fait mal.",
          "Un outil de transcription enregistre, transcrit et sort les points d’action. Vous récupérez du temps chaque semaine sans rien changer à vos habitudes. C’est souvent le premier usage à mettre en place dans une PME, parce qu’il ne demande aucune adaptation."
        ]
      },
      {
        "title": "Pour connecter vos outils entre eux",
        "paragraphs": [
          "C’est ici que ça devient intéressant, et c’est ici que la plupart des PME s’arrêtent.",
          "Les plateformes d’automatisation comme Zapier ou Make permettent de relier vos logiciels pour que certaines actions se déclenchent seules. Une demande arrive dans un formulaire, elle atterrit dans votre CRM. Une facture est payée, une notification part.",
          "C’est efficace sur des cas simples et parfaitement prévisibles. Mais une automatisation suit une règle fixe. Elle ne comprend pas le contexte, elle ne gère aucun cas particulier, et elle casse dès que la réalité s’écarte du scénario prévu. Beaucoup de dirigeants ont bricolé des automatisations et se sont retrouvés avec un système fragile qu’ils n’osent plus toucher."
        ]
      },
      {
        "title": "Ce qui change vraiment pour une PME",
        "paragraphs": [
          "Les outils ci-dessus vous font gagner du temps. Ils ne retirent pas la tâche.",
          "Vous ouvrez toujours l’assistant, vous lancez toujours la recherche, vous surveillez toujours l’automatisation. Vous êtes resté au centre du process.",
          "Un agent IA fonctionne différemment. Il se déclenche sur un événement, une demande qui arrive, une échéance, un dossier qui change d’état. Il va chercher l’information là où elle se trouve, dans votre boîte mail, votre CRM, votre base de données ou votre outil de facturation. Il comprend le contexte, interprète les cas particuliers et prépare ou exécute l’action.",
          "La différence n’est pas la puissance du modèle, c’est l’accès à vos données et le droit d’agir. Un agent ne s’ajoute pas à votre pile d’outils, il travaille dedans.",
          "Concrètement, dans une PME, cela veut dire des relances qui partent sans que personne y pense, des demandes clients qualifiées avant que vous ouvriez votre boîte mail, des devis préparés pendant que vous êtes sur le terrain."
        ]
      },
      {
        "title": "Comment choisir sans se tromper",
        "paragraphs": [],
        "subsections": [
          {
            "title": "Partez d’une tâche, pas d’un outil",
            "paragraphs": [
              "La bonne question n’est pas quel outil IA me faut-il, mais quelle tâche me prend du temps chaque semaine sans avoir de rapport avec mon métier."
            ]
          },
          {
            "title": "Ne changez pas d’environnement",
            "paragraphs": [
              "Un outil qui vous oblige à changer vos logiciels sera abandonné. La difficulté n’est jamais la technologie, c’est l’adoption."
            ]
          },
          {
            "title": "Limitez le nombre d’outils",
            "paragraphs": [
              "Trois outils bien utilisés valent mieux que douze abonnements dormants. Chaque outil supplémentaire est une charge mentale de plus."
            ]
          },
          {
            "title": "Gardez le contrôle sur ce qui engage l’entreprise",
            "paragraphs": [
              "Sur un envoi client, un devis ou un paiement, le système prépare et vous validez. L’autonomie se gagne progressivement."
            ]
          },
          {
            "title": "Comptez le temps réellement gagné",
            "paragraphs": [
              "Un outil qui ne retire aucune tâche de votre semaine ne sert à rien, quel que soit son prix."
            ]
          }
        ]
      },
      {
        "title": "Par où commencer",
        "paragraphs": [
          "Si vous débutez, prenez un assistant conversationnel et un outil de transcription de réunions. Deux outils, deux usages, aucun changement d’habitude. Vous verrez rapidement où l’IA vous fait gagner du temps et où elle ne change rien.",
          "Quand vous aurez identifié la tâche qui revient chaque semaine et qui vous coûte le plus, c’est le moment de passer à un agent connecté à vos process. C’est là que le gain devient structurel au lieu d’être ponctuel."
        ]
      }
    ]
  },
  "geo-local-guide-entreprises": {
    slug: "geo-local-guide-entreprises",
    title: "GEO local : rendre votre entreprise visible dans les réponses IA",
    seoTitle: "GEO local : être visible dans les réponses IA",
    description:
      "GEO local : comment rendre votre entreprise visible dans les réponses de ChatGPT, Gemini et Google. Guide pour hôtels, restaurants, commerces et PME.",
    date: "16 juillet 2026",
    dateModified: "16 juillet 2026",
    readingTime: "12 min",
    category: "SEO IA",
    articleSection: "GEO local",
    keywords: [
      "GEO local",
      "référencement IA local",
      "visibilité IA entreprise locale",
      "apparaître sur ChatGPT",
      "GEO hôtels",
      "GEO restaurants",
      "GEO commerces",
      "SEO IA local",
    ],
    faqTitle: "FAQ : GEO local",
    quickAnswer: {
      question: "Comment rendre son entreprise locale visible dans les réponses IA ?",
      answer:
        "Pour apparaître dans les réponses de ChatGPT, Gemini, Perplexity ou Google, une entreprise locale doit être compréhensible et vérifiable en ligne : une fiche Google Business Profile complète, un balisage Schema.org adapté à son activité, des contenus clairs qui répondent aux questions des clients, des avis récents et des citations sur des sources locales fiables.",
    },
    contextualLinks: [
      { label: "Référencement ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
      { label: "Se référencer sur Perplexity", href: "/blog/comment-se-referencer-sur-perplexity" },
      { label: "Référencement Gemini", href: "/blog/comment-se-referencer-sur-gemini" },
      { label: "Agence SEO / GEO à Nantes", href: "/" },
    ],
    bodyCta: {
      intro: "Pour savoir si votre entreprise locale apparaît déjà dans les réponses IA et ce qui vous empêche d'être cité, vous pouvez demander un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "referencement-chatgpt-apparaitre-ia",
      "comment-se-referencer-sur-perplexity",
      "google-ai-overviews-entreprises-comprendre",
      "comment-utiliser-ia-entreprise",
    ],
    intro:
      "Quand un client demande à ChatGPT, Gemini ou Google la meilleure boulangerie de sa ville, un bon hôtel pour un week-end ou un plombier fiable, l'IA ne renvoie pas dix liens. Elle cite deux ou trois noms, avec une justification. Si votre entreprise n'en fait pas partie, elle est invisible pour une clientèle locale qui interroge de plus en plus les moteurs IA. Ce guide explique comment le GEO (Generative Engine Optimization) fonctionne pour les entreprises locales et comment l'appliquer, quel que soit votre secteur.",
    sections: [
      {
        title: "Pourquoi les entreprises locales sont absentes des réponses IA",
        paragraphs: [
          "Le constat est net. La grande majorité des commerces indépendants, des artisans, des restaurants, des hôtels et des PME ne sont jamais cités par ChatGPT, Gemini ou Claude sur une question locale. La raison est simple : un modèle de langage ne peut recommander que ce qu'il connaît, et il ne connaît que ce qui est structuré, documenté et vérifiable en ligne.",
          "Une entreprise qui possède seulement une page Facebook et une fiche Google mal remplie n'envoie presque aucun signal exploitable. L'IA ne dispose ni d'une description factuelle, ni de données structurées, ni de citations sur des sources tierces. Elle n'a donc aucune matière pour vous recommander, même si votre établissement est excellent et apprécié de vos clients. Pour savoir où vous en êtes avant d’agir, notre méthode d’[audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia) relève ce que les IA répondent sur votre ville et quels concurrents elles citent.",
        ],
        bullets: [
          "L'absence de site clair et structuré, avec un contenu factuel sur votre activité.",
          "L'absence de balisage Schema.org, qui prive les IA de vos horaires, votre adresse et vos spécialités.",
          "Le manque de citations tierces : une entreprise vue uniquement sur sa propre fiche paraît moins fiable qu'une entreprise confirmée par plusieurs sources.",
        ],
      },
      {
        title: "Comment les IA choisissent quelle entreprise recommander",
        paragraphs: [
          "Contrairement à Google, qui classe des pages par pertinence, ChatGPT, Gemini et Claude synthétisent des informations issues de plusieurs sources pour formuler une réponse unique. Ils ne répondent pas par une liste de dix résultats, mais par deux ou trois recommandations justifiées.",
        ],
        subsections: [
          {
            title: "La recherche augmentée (RAG)",
            paragraphs: [
              "La plupart des moteurs IA utilisent un système de RAG (Retrieval-Augmented Generation). Quand un utilisateur pose une question locale, l'IA interroge le web, récupère les pages les plus pertinentes, puis synthétise l'information pour générer sa réponse. Votre contenu doit donc être facile à trouver et clairement structuré pour être sélectionné.",
            ],
          },
          {
            title: "La vérification croisée",
            paragraphs: [
              "Les IA privilégient les informations confirmées par plusieurs sources indépendantes. Si votre entreprise est mentionnée sur votre site, sur un blog local, dans un annuaire et sur une fiche Google avec des avis récents, l'information est jugée fiable. Si la seule source est votre propre fiche, le signal est trop faible. Cette logique de sources multiples est le premier des cinq leviers décrits dans notre guide du [référencement ChatGPT](/blog/referencement-chatgpt-apparaitre-ia).",
            ],
          },
          {
            title: "La fraîcheur des données",
            paragraphs: [
              "Les modèles accordent de l'importance à la date des contenus. Un site qui n'a pas bougé depuis deux ans envoie un signal faible. Une entreprise qui met à jour ses informations et publie régulièrement montre qu'elle est active et pertinente.",
            ],
          },
        ],
      },
      {
        title: "Les actions GEO qui comptent",
        paragraphs: [
          "Quel que soit votre secteur, la base est la même : rendre votre entreprise compréhensible par les machines et crédible aux yeux des IA. Voici les leviers à travailler.",
        ],
        subsections: [
          {
            title: "Compléter votre fiche Google Business Profile",
            paragraphs: [
              "La fiche Google Business Profile est le socle de la visibilité locale, y compris pour les IA, qui l'utilisent comme référence pour vérifier vos informations. Renseignez le nom exact, l'adresse, les horaires à jour, le téléphone, les catégories précises, une description factuelle et des photos récentes. Répondez à tous les avis.",
            ],
          },
          {
            title: "Déployer un balisage Schema.org adapté",
            paragraphs: [
              "Le balisage Schema.org en JSON-LD transmet aux IA des données structurées : nom, adresse, téléphone, horaires, zone desservie, gamme de prix, note moyenne. Choisissez le type qui correspond à votre activité (LocalBusiness ou un sous-type précis). C'est souvent l'action au meilleur rapport entre effort et résultat. Notre [guide complet Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) donne un exemple de code prêt à adapter pour un hôtel, un restaurant, un commerce et un cabinet.",
            ],
          },
          {
            title: "Écrire des contenus answer-first",
            paragraphs: [
              "Les IA extraient des blocs d'information. Structurez vos pages en sections claires, avec des titres explicites et une réponse dès les premières lignes. Préférez les faits concrets, comme les prestations proposées, la zone d'intervention ou les spécialités, aux formules marketing vagues. Pensez en questions et réponses que vos clients posent réellement.",
            ],
          },
          {
            title: "Collecter et entretenir les avis",
            paragraphs: [
              "Les avis sont un signal majeur. Les modèles analysent leur contenu, pas seulement la note. Sollicitez des avis récents et détaillés, et répondez à chaque commentaire. Des avis qui décrivent précisément vos points forts se retrouvent souvent dans les recommandations des IA.",
            ],
          },
          {
            title: "Publier un fichier llms.txt",
            paragraphs: [
              "Le fichier llms.txt, placé à la racine de votre site comme le robots.txt, fournit aux IA un résumé structuré de votre activité : qui vous êtes, ce que vous proposez, où vous êtes situé et vos spécialités. Il est rapide à créer et encore peu répandu, ce qui donne un avantage aux premières entreprises qui l'adoptent.",
            ],
          },
          {
            title: "Développer citations et liens locaux",
            paragraphs: [
              "Les IA croisent les sources. Des mentions sur des annuaires professionnels pertinents, des blogs locaux, la presse de votre ville ou des partenaires renforcent votre crédibilité dans votre zone. Cherchez des citations cohérentes plutôt qu'un grand nombre d'inscriptions génériques.",
            ],
          },
        ],
      },
      {
        title: "Le calendrier de déploiement réaliste",
        paragraphs: [
          "Le GEO n'est pas instantané, mais ses effets sont progressifs et cumulatifs. Un mot sur le budget au passage : contrairement à la publicité, dont l'effet s'arrête dès que vous cessez de payer, le GEO construit un actif durable qui continue de nourrir les recommandations IA dans le temps. Voici une trajectoire réaliste.",
        ],
        bullets: [
          "Semaines 1 à 2 : audit et fondations. Testez les questions que vos clients posent aux IA, vérifiez la cohérence de vos informations entre votre site, Google et les plateformes, repérez les concurrents déjà cités.",
          "Semaines 3 à 4 : mise en place technique. Balisage Schema.org, fichier llms.txt, optimisation de la fiche Google Business Profile, restructuration des contenus.",
          "Mois 2 à 3 : contenu et autorité. Pages et FAQ orientées questions locales, citations sur des sources de confiance, collecte régulière d'avis.",
          "Mois 4 à 6 : optimisation continue. Mesurez votre présence dans les réponses IA, ajustez vos contenus et votre llms.txt, maintenez un rythme d'avis et de mises à jour.",
        ],
      },
      {
        title: "Hôtellerie : réservations directes et sources voyage",
        paragraphs: [
          "Pour un hôtel, l'enjeu est de capter des réservations directes plutôt que de dépendre des plateformes. Quand un voyageur demande à une IA un hôtel pour un week-end en amoureux ou un séjour en famille dans une ville, l'IA s'appuie fortement sur les avis et les sources voyage.",
          "Utilisez un balisage Schema.org de type Hotel ou LodgingBusiness, avec vos équipements, votre localisation et votre gamme de prix. Soignez vos avis sur Google, TripAdvisor et Booking, que les IA lisent en priorité. Travaillez aussi vos citations sur les guides de voyage, les offices de tourisme et les médias spécialisés.",
          "Une erreur fréquente consiste à recopier la description de votre fiche Booking sur votre propre site. Ce contenu dupliqué dessert votre site. Rédigez une présentation originale, plus riche et orientée questions voyageurs, comme les services, l'adaptation aux familles ou les restaurants à proximité.",
        ],
      },
      {
        title: "Restauration : une carte structurée et des requêtes par plat",
        paragraphs: [
          "Pour un restaurant, le menu est l'atout numéro un. Quand un client demande où manger un plat précis dans un quartier, avec un budget donné, l'IA cherche des établissements qui proposent explicitement ce plat. Une carte en PDF ou en simple photo est invisible pour ces requêtes.",
          "Publiez votre carte en HTML avec un balisage Schema.org Restaurant, complété par Menu et MenuItem pour chaque plat, avec le nom, une courte description, le prix et les allergènes. Renseignez servesCuisine et priceRange pour que l'IA puisse vous recommander selon le type de cuisine et le budget. Ce niveau de détail, encore rare, fait une vraie différence.",
          "Un cas concret côté client : un bistrot lyonnais, absent des réponses IA sur des requêtes comme meilleur bouchon ou où manger une quenelle à Lyon, partait d'une fiche Google pauvre et d'une carte en PDF illisible par les machines. Après la refonte de son site avec un balisage Restaurant complet, une carte structurée plat par plat, un fichier llms.txt et une collecte d'avis via un QR code sur l'addition, l'établissement a commencé à être cité par ChatGPT sur plusieurs requêtes liées à la cuisine lyonnaise, avec un volume d'avis en nette hausse. Les avis sur Google, TripAdvisor et TheFork nourrissent ces recommandations.",
        ],
      },
      {
        title: "Commerces, artisans et PME : le bon sous-type Schema par métier",
        paragraphs: [
          "Pour les commerces et les services de proximité, la clé est de choisir le sous-type Schema.org qui correspond à votre métier, puis de documenter précisément votre offre. Un sous-type précis aide l'IA à faire correspondre une demande à votre activité.",
        ],
        bullets: [
          "Boulangerie : sous-type Bakery, avec une page détaillant vos spécialités comme les pains au levain ou les viennoiseries, des avis récents et une mention sur un blog local, qui pèsent plus qu'une simple page Facebook.",
          "Salon de coiffure : sous-type HairSalon, avec priceRange, areaServed et le détail de vos techniques et prestations, pour répondre à des demandes précises comme une coloration végétale.",
          "Artisan plombier ou électricien : sous-types Plumber ou Electrician. Ici la confiance prime : affichez vos certifications comme RGE ou Qualibat, votre zone d'intervention, vos tarifs indicatifs et des avis vérifiés.",
          "Professions de santé : sous-types comme Dentist, Physician ou MedicalBusiness, en cohérence avec votre présence sur Doctolib et un site qui détaille vos spécialités.",
        ],
      },
      {
        title: "Un socle commun, des accents par secteur",
        paragraphs: [
          "Pensez aussi aux annuaires pertinents pour votre secteur, comme PagesJaunes ou Doctolib pour la santé, en gardant des informations strictement identiques partout. Cette cohérence renforce la confiance des IA dans votre entreprise.",
          "Au fond, la mécanique est la même pour tous : une entreprise claire, structurée, cohérente et confirmée par plusieurs sources est celle que les IA recommandent. Les spécificités de secteur ne changent pas la méthode, seulement les plateformes, les sous-types Schema et les requêtes à travailler.",
        ],
      },
    ],
    faqItems: [
      {
        question: "Le GEO local, c'est seulement pour les grandes entreprises ?",
        answer:
          "Non. Les commerces de quartier, artisans, restaurants, hôtels et PME ont autant à y gagner, souvent davantage : sur des requêtes locales et de niche, les IA citent volontiers des entreprises bien décrites et cohérentes, même petites.",
      },
      {
        question: "Faut-il un site web pour apparaître dans les réponses IA ?",
        answer:
          "Un site clair et structuré aide beaucoup, car les IA y puisent des informations factuelles. Mais votre visibilité dépend aussi de votre fiche Google Business Profile, de vos données structurées, de vos avis et des sources qui parlent de vous.",
      },
      {
        question: "Quelle différence entre le SEO et le GEO local ?",
        answer:
          "Le SEO vise à bien positionner vos pages dans les résultats Google. Le GEO vise à être cité directement dans les réponses générées par ChatGPT, Gemini, Perplexity ou Google. Les deux se complètent et partagent des bases communes.",
      },
      {
        question: "Combien de temps avant de voir des résultats ?",
        answer:
          "Cela dépend de votre point de départ, de la clarté de votre site et de la concurrence locale. Les premiers signaux peuvent évoluer en quelques semaines, mais une visibilité solide se construit sur plusieurs mois.",
      },
      {
        question: "Le GEO fonctionne-t-il pour tous les moteurs IA ?",
        answer:
          "Les bonnes pratiques, à savoir des contenus clairs, des données structurées, des avis, de la cohérence et des citations, servent votre visibilité sur ChatGPT, Gemini, Perplexity et Claude à la fois, même si chaque moteur a ses sources de prédilection.",
      },
    ],
  },
  "comment-se-referencer-sur-gemini": {
    slug: "comment-se-referencer-sur-gemini",
    title: "Comment se référencer sur Gemini : apparaître dans l'IA de Google",
    seoTitle: "Référencement Gemini : apparaître sur l'IA de Google · PulseoAI",
    description:
      "Référencement Gemini : comment faire apparaître votre entreprise dans les réponses de Gemini, l'IA de Google. Les leviers concrets du référencement IA (GEO).",
    date: "16 juillet 2026",
    dateModified: "16 juillet 2026",
    readingTime: "8 min",
    category: "SEO IA",
    articleSection: "Référencement Gemini",
    keywords: [
      "référencement Gemini",
      "SEO Gemini",
      "apparaître sur Gemini",
      "IA Google",
      "référencement IA",
      "GEO",
    ],
    faqTitle: "FAQ : Référencement Gemini",
    quickAnswer: {
      question: "Comment se référencer sur Gemini ?",
      answer:
        "Gemini étant l'IA de Google, votre visibilité repose d'abord sur un SEO Google solide, puis sur les signaux structurés que Google exploite déjà : données Schema.org, fiche Google Business Profile et contenus clairs que Gemini peut comprendre et citer. Plus votre entreprise est lisible pour Google, plus elle a de chances d'apparaître dans Gemini.",
    },
    contextualLinks: [
      { label: "Référencement ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
      { label: "Se référencer sur Perplexity", href: "/blog/comment-se-referencer-sur-perplexity" },
      { label: "Google AI Overviews", href: "/blog/google-ai-overviews-entreprises-comprendre" },
      { label: "Agence SEO / GEO à Nantes", href: "/" },
    ],
    bodyCta: {
      intro: "Pour savoir si votre entreprise apparaît déjà dans Gemini et dans les autres moteurs IA, vous pouvez demander un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "geo-local-guide-entreprises",
      "comment-se-referencer-sur-perplexity",
      "referencement-chatgpt-apparaitre-ia",
      "google-ai-overviews-entreprises-comprendre",
    ],
    intro:
      "Gemini est l'intelligence artificielle de Google. Elle ne fonctionne pas comme un moteur isolé : elle s'appuie directement sur l'écosystème Google, son index de recherche, ses AI Overviews et ses données structurées. Se référencer sur Gemini, c'est donc capitaliser sur un SEO Google solide et activer les signaux que Google comprend déjà.",
    sections: [
      {
        title: "Qu'est-ce que le référencement Gemini ?",
        paragraphs: [
          "Le référencement Gemini désigne l'ensemble des actions qui permettent à une entreprise d'apparaître dans les réponses générées par Gemini, l'assistant IA de Google. Contrairement au SEO classique qui vise une position dans la liste de résultats, l'objectif est ici d'être cité et recommandé directement dans la réponse.",
          "Gemini est utilisé à la fois dans son application dédiée et, de plus en plus, à l'intérieur des produits Google, notamment via les AI Overviews affichés au-dessus des résultats de recherche. Être visible sur Gemini, c'est donc être présent là où Google génère des réponses plutôt que de simples liens.",
          "Ce travail concerne toutes les entreprises dont les clients posent des questions avant de choisir : commerces, hôtels, restaurants, PME, cabinets et prestataires de services. Si Gemini ne comprend pas clairement votre activité, il ne vous proposera pas.",
        ],
        bullets: [
          "Être cité dans les réponses de Gemini",
          "Apparaître dans les AI Overviews de Google",
          "Être compris comme une entreprise claire et fiable",
        ],
      },
      {
        title: "Pourquoi Gemini est différent des autres IA",
        paragraphs: [
          "La grande spécificité de Gemini, c'est son lien direct avec Google. Là où ChatGPT ou Perplexity construisent leur vision du web à partir de sources variées, Gemini s'appuie sur l'infrastructure de Google : son index de recherche, sa compréhension des entités et ses signaux de confiance déjà établis.",
          "Concrètement, une entreprise bien référencée sur Google part avec une longueur d'avance sur Gemini. Le travail SEO déjà réalisé, à savoir vos contenus, votre structure, votre autorité et vos données structurées, sert aussi de base à votre visibilité dans l'IA de Google.",
          "Cette proximité se retrouve dans les AI Overviews, ces réponses générées que Google affiche en haut de nombreuses recherches. Elles reposent sur la même logique que Gemini : sélectionner des sources fiables et bien structurées pour composer une réponse.",
        ],
        bullets: [
          "Connexion directe à l'index de recherche Google",
          "Réutilisation de vos signaux SEO existants",
          "Proximité avec les AI Overviews de Google",
          "Prise en compte de Google Business Profile et des données structurées",
        ],
      },
      {
        title: "Comment Gemini choisit les entreprises qu'elle recommande",
        paragraphs: [
          "Gemini cherche à répondre de façon utile et fiable. Pour cela, il privilégie les entreprises que Google comprend bien et dont les informations sont cohérentes sur l'ensemble du web.",
          "Plusieurs signaux entrent en jeu : l'autorité de votre site aux yeux de Google, la clarté de vos pages, la présence de données structurées, la cohérence de vos informations et les sources externes qui confirment votre activité.",
          "Une entreprise dont le nom, l'adresse et l'activité varient d'une plateforme à l'autre est plus difficile à recommander. À l'inverse, une entité claire et cohérente est plus facile à citer.",
        ],
        bullets: [
          "Autorité et qualité du site aux yeux de Google",
          "Données structurées Schema.org bien posées",
          "Cohérence des informations : nom, adresse, activité",
          "Sources externes fiables qui confirment votre positionnement",
        ],
      },
      {
        title: "Les leviers pour apparaître sur Gemini",
        paragraphs: [
          "Se rendre visible sur Gemini revient à renforcer votre présence Google, puis à activer les signaux que l'IA sait lire. Voici les leviers concrets sur lesquels travailler.",
        ],
        subsections: [
          {
            title: "1. Construire un SEO Google solide",
            paragraphs: [
              "Gemini s'appuyant sur l'index de Google, un site bien indexé, rapide, clair et pertinent reste la première base. Sans fondations SEO, l'IA de Google a peu de matière pour vous citer.",
            ],
          },
          {
            title: "2. Déployer les données structurées Schema.org",
            paragraphs: [
              "Les balises Schema.org, comme Organization, LocalBusiness, FAQPage ou Service, aident Google, et donc Gemini, à comprendre précisément votre activité, vos services et votre zone d'intervention. Pour choisir le bon type et éviter les erreurs qui annulent l’effet du balisage, suivez notre [guide complet Schema.org pour le GEO](/blog/schema-org-guide-complet-geo).",
            ],
          },
          {
            title: "3. Optimiser votre fiche Google Business Profile",
            paragraphs: [
              "Pour une entreprise locale, la fiche Google Business Profile est un signal fort. Une fiche complète, à jour et cohérente renforce votre présence dans l'écosystème sur lequel Gemini s'appuie.",
            ],
          },
          {
            title: "4. Publier des contenus clairs et structurés",
            paragraphs: [
              "Des pages qui répondent directement aux questions de vos clients, avec des titres nets et une réponse dès les premières lignes, sont plus faciles à comprendre et à reprendre pour l'IA. Si vous publiez aussi un [fichier llms.txt](/blog/llms-txt-guide-pratique), gardez en tête que Google indique ne pas l’utiliser : il complète ces pages, il ne les remplace pas.",
            ],
          },
          {
            title: "5. Assurer la cohérence de vos informations",
            paragraphs: [
              "Votre nom, votre adresse, votre activité et votre description doivent être identiques sur votre site, votre fiche Google, vos annuaires et vos réseaux. Cette cohérence renforce la confiance.",
            ],
          },
          {
            title: "6. Être présent dans des sources que Google indexe",
            paragraphs: [
              "Annuaires, presse, avis et plateformes sectorielles : plus votre marque est confirmée par des sources fiables et indexées, plus Gemini dispose d'éléments pour vous recommander.",
            ],
          },
        ],
      },
      {
        title: "Gemini, ChatGPT, Perplexity : quelles différences pour être visible ?",
        paragraphs: [
          "Chaque moteur IA a sa logique, et une bonne stratégie de référencement IA (GEO) en tient compte plutôt que d'appliquer une recette unique.",
          "Gemini est ancré dans l'écosystème Google : votre SEO, vos données structurées et votre fiche Google Business Profile comptent beaucoup. ChatGPT s'appuie sur un ensemble de sources plus large, où les mentions de marque, les avis et les contenus tiers pèsent fortement. Perplexity fonctionne comme un moteur de réponse qui cite fréquemment ses sources et valorise les contenus clairs et récents. Claude, de son côté, apprécie les contenus longs et bien structurés.",
          "La bonne nouvelle, c'est que ces approches se rejoignent : des contenus clairs, des sources fiables, une entité de marque cohérente et des données structurées servent votre visibilité sur les différents moteurs à la fois.",
        ],
        bullets: [
          "Gemini : écosystème Google, index, AI Overviews et Business Profile",
          "ChatGPT : sources larges, mentions et contenus tiers",
          "Perplexity : citations de sources fréquentes",
          "Point commun : clarté, cohérence et fiabilité",
        ],
      },
      {
        title: "Combien de temps faut-il pour apparaître sur Gemini ?",
        paragraphs: [
          "Il n'existe pas de délai garanti. La vitesse dépend de votre point de départ : l'autorité actuelle de votre site sur Google, la clarté de vos pages, la cohérence de vos informations et la concurrence sur vos requêtes.",
          "Comme Gemini s'appuie sur Google, les entreprises qui ont déjà un bon SEO peuvent voir des signaux évoluer plus rapidement. Pour les autres, le travail de fond, à savoir contenus, données structurées, fiche Google et sources externes, prend un peu plus de temps mais construit une visibilité durable.",
          "Le plus fiable est de tester régulièrement les questions que posent vos clients, puis d'observer si votre marque est citée, comment elle est décrite et quelles sources Gemini utilise.",
        ],
      },
    ],
    faqItems: [
      {
        question: "Gemini et Google, c'est pareil ?",
        answer:
          "Gemini est l'intelligence artificielle de Google, mais ce n'est pas le moteur de recherche classique. Gemini génère des réponses, tandis que la recherche Google affiche surtout des liens. Les deux partagent toutefois le même écosystème et les mêmes signaux de confiance.",
      },
      {
        question: "Faut-il un site pour apparaître sur Gemini ?",
        answer:
          "Un site clair et bien référencé aide beaucoup, car Gemini s'appuie sur l'index de Google. Mais votre visibilité dépend aussi de votre fiche Google Business Profile, de vos données structurées et des sources externes qui parlent de vous.",
      },
      {
        question: "Le SEO Google aide-t-il pour Gemini ?",
        answer:
          "Oui, directement. Comme Gemini est branché sur l'écosystème Google, un bon SEO, avec des contenus, une structure claire, de l'autorité et des données structurées, constitue la meilleure base pour apparaître dans ses réponses.",
      },
      {
        question: "Gemini cite-t-il ses sources ?",
        answer:
          "Gemini et les AI Overviews de Google affichent parfois des liens vers les sources utilisées, mais pas systématiquement. C'est pourquoi être compris comme une entité fiable compte autant qu'un simple lien.",
      },
      {
        question: "Mon entreprise locale peut-elle apparaître sur Gemini ?",
        answer:
          "Oui. Pour une entreprise locale, une fiche Google Business Profile complète, des informations cohérentes et des contenus clairs sur votre zone d'intervention augmentent vos chances d'être recommandée par Gemini.",
      },
    ],
  },
  "referencement-chatgpt-apparaitre-ia": {
    slug: "referencement-chatgpt-apparaitre-ia",
    title: "Référencement ChatGPT : comment apparaître sur ChatGPT et toutes les autres IA",
    seoTitle: "Référencement ChatGPT : apparaître sur ChatGPT et toutes les IA",
    description:
      "Comment faire apparaître votre entreprise sur ChatGPT, Perplexity, Gemini et Claude. Les 5 leviers du référencement IA (GEO) expliqués.",
    date: "4 juin 2026",
    dateModified: "29 octobre 2026",
    readingTime: "16 min",
    category: "ChatGPT",
    articleSection: "Référencement ChatGPT",
    keywords: [
      "référencement ChatGPT",
      "apparaître sur ChatGPT",
      "référencement IA",
      "GEO",
      "visibilité ChatGPT",
      "Perplexity",
      "Gemini",
      "Claude",
      "Google AI Overviews",
      "référencement ChatGPT entreprise",
      "positionnement ChatGPT",
      "SearchGPT",
      "référencement local ChatGPT",
    ],
    faqTitle: "FAQ : Référencement ChatGPT",
    quickAnswer: {
      question: "Qu'est-ce que le référencement ChatGPT ?",
      answer:
        "Le référencement ChatGPT désigne l’ensemble des techniques qui permettent à une entreprise d’être citée dans les réponses de ChatGPT quand un utilisateur pose une question liée à son secteur. Il ne s’agit pas d’obtenir une position dans une liste de liens, mais d’être recommandé dans la réponse elle-même. Cela repose sur cinq leviers : présence sur les sources que les IA consultent, contenu structuré en réponses courtes, données Schema.org, fichier llms.txt et robots IA autorisés. Les mêmes leviers servent pour Perplexity, Gemini, Claude et les aperçus IA de Google.",
    },
    contextualLinks: [
      { label: "notre agence de référencement ChatGPT", href: "/" },
      { label: "Agence GEO à Nantes", href: "/" },
      { label: "Comment se référencer sur ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
      { label: "Parler de mon projet", href: "/contact" },
      { label: "Schema.org pour le GEO", href: "/blog/schema-org-guide-complet-geo" },
      { label: "Guide llms.txt", href: "/blog/llms-txt-guide-pratique" },
      { label: "Sources citées par les IA", href: "/blog/sources-citees-ia-site-ne-suffit-pas" },
      { label: "Référencement Gemini", href: "/blog/comment-se-referencer-sur-gemini" },
      { label: "Suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
      { label: "Référencement SearchGPT", href: "/blog/referencement-searchgpt-chatgpt-search" },
      { label: "Référencement local ChatGPT", href: "/blog/referencement-local-chatgpt-apparaitre-ville" },
      { label: "Choisir une agence de référencement ChatGPT", href: "/blog/agence-referencement-chatgpt-comment-choisir" },
    ],
    bodyCta: {
      intro: "Vous voulez savoir où votre entreprise en est sur ChatGPT et les autres IA ? Demandez un",
      linkLabel: "audit GEO gratuit",
      href: "/contact",
      outro:
        " : on analyse votre visibilité IA en 48h et on vous dit exactement ce qui vous empêche d'être cité.",
    },
    relatedSlugs: [
      "comment-se-referencer-sur-gemini",
      "apparaitre-chatgpt-client-cherche-entreprise",
      "comment-se-referencer-sur-perplexity",
      "sources-citees-ia-site-ne-suffit-pas",
      "comment-utiliser-ia-entreprise",
      "referencement-searchgpt-chatgpt-search",
      "suivre-visibilite-chatgpt-ia",
      "agence-referencement-chatgpt-comment-choisir",
    ],
    intro:
      "En 2026, une part croissante de vos futurs clients ne cherche plus sur Google. Ils posent une question à une IA et obtiennent une réponse directe avec des recommandations de marques et de prestataires. Si votre entreprise n'apparaît pas dans ces réponses, elle n'existe pas pour ces prospects.",
    sections: [
      {
        title: "Qu'est-ce que le référencement ChatGPT ?",
        paragraphs: [
          "Le [référencement ChatGPT](/) désigne l'ensemble des techniques permettant à une entreprise d'apparaître dans les réponses générées par ChatGPT lorsqu'un utilisateur pose une question liée à son secteur. Contrairement au SEO Google, il ne s'agit pas d'obtenir une position dans une liste de liens, mais d'être cité directement dans la réponse, comme une recommandation.",
          "Le terme recouvre deux réalités que vous devez distinguer. ChatGPT peut vous citer de mémoire, à partir de ce que le modèle a appris, ou vous citer après une recherche web, avec un lien vers votre page.",
          "Dans les deux cas, il n’existe pas de classement officiel ni de « position 3 » à viser. On mesure plutôt une fréquence de mention sur un panel de questions, comme expliqué dans notre guide pour [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia).",
        ],
      },
      {
        title: "Pourquoi apparaître sur ChatGPT est devenu indispensable en 2026 ?",
        paragraphs: [
          "Selon [TechCrunch](https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users), OpenAI a annoncé le 27 février 2026 que ChatGPT atteignait 900 millions d’utilisateurs actifs par semaine. Côté Google, Sundar Pichai a indiqué à l’I/O du 19 mai 2026 que [AI Mode dépassait 1 milliard d’utilisateurs mensuels](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/) et les aperçus IA 2,5 milliards. Perplexity, Claude et Gemini suivent la même courbe.",
          "Résultat : une part croissante de vos futurs clients ne cherche plus sur Google. Ils posent une question à une IA et obtiennent une réponse directe avec des recommandations de marques, de prestataires, de produits. Si votre entreprise n'apparaît pas dans ces réponses, elle n'existe pas pour ces prospects.",
          "En France, le mouvement est déjà massif. D’après le [Baromètre du numérique 2026 de l’Arcep](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html), l’IA générative est utilisée par 48 % de la population, soit 15 points de plus en un an.",
          "Ce trafic est aussi plus qualifié. Une étude [Semrush publiée le 21 juillet 2025](https://www.semrush.com/blog/ai-search-seo-traffic-study/) estime qu’une visite issue de la recherche IA vaut 4,4 fois une visite organique classique, sur la base du taux de conversion.",
        ],
      },
      {
        title: "Comment ChatGPT choisit les entreprises qu'il cite ?",
        paragraphs: [
          "ChatGPT ne consulte pas directement votre site web comme Google. Il s'appuie sur plusieurs types de sources pour décider quelles entreprises mentionner.",
        ],
        bullets: [
          "Les sources tierces autoritaires : Wikipedia, Wikidata, forums Reddit, avis Google, annuaires spécialisés, articles de presse. Ces sources représentent environ 80 % du signal utilisé par les IA.",
          "Le contenu de votre site : uniquement s'il est structuré de façon à être compris et extrait par les moteurs IA.",
          "Les données structurées : les balises Schema.org que les IA utilisent comme une carte d'identité de votre entreprise.",
          "Le fichier llms.txt : un fichier texte qui résume en langage naturel qui vous êtes, ce que vous faites et quelles pages consulter en priorité.",
        ],
      },
      {
        title: "ChatGPT utilise-t-il Bing ou Google pour ses réponses ?",
        paragraphs: [
          "Ni l’un ni l’autre directement. D’après la [documentation d’OpenAI sur ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search), ChatGPT lance automatiquement une recherche web quand la question en a besoin, et peut partager des requêtes anonymisées avec des fournisseurs tiers comme Bing.",
          "Les réponses issues d’une recherche contiennent des citations en ligne, et un bouton « Sources » liste toutes les pages utilisées. C’est là que votre site peut apparaître, à condition d’avoir été exploré par le robot de recherche d’OpenAI.",
          "La [page d’OpenAI dédiée à ses robots](https://developers.openai.com/docs/bots) précise que les sites ayant bloqué OAI-SearchBot ne sont pas affichés dans les réponses de recherche de ChatGPT. Être bien positionné sur Bing aide, mais ne suffit pas : ChatGPT reformule, croise plusieurs sources et ne garde que ce qu’il comprend.",
        ],
      },
      {
        title: "Comment se référencer sur ChatGPT ?",
        paragraphs: [
          "Pour une entreprise, le référencement ChatGPT se construit en quatre étapes, toujours dans le même ordre. Chacune prépare la suivante, et sauter la première est l’erreur la plus fréquente que nous voyons en audit.",
        ],
        bullets: [
          "Mesurer : relevez 20 à 30 questions que vos clients posent réellement et notez qui ChatGPT cite aujourd’hui, vous ou vos concurrents.",
          "Exister sur les sources : fiche Google Business Profile complète, annuaires de votre métier, avis clients, presse locale, fiche Wikidata si votre entreprise s’y prête.",
          "Rendre votre site lisible : une réponse directe en tête de chaque page, des données Schema.org cohérentes, des robots IA autorisés.",
          "Suivre et ajuster : refaites le relevé chaque semaine et complétez les pages qui ne répondent pas encore aux questions où vous êtes absent.",
        ],
        subsections: [
          {
            title: "Comment référencer son entreprise quand elle n’a aucune présence IA ?",
            paragraphs: [
              "Commencez par les sources externes, pas par votre site. Une entreprise absente de Google Business Profile, des annuaires de son secteur et des sites d’avis n’a presque aucune chance d’être citée, quelle que soit la qualité de son contenu.",
              "Ensuite seulement, travaillez vos pages de services avec la méthode décrite dans [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise). Notre offre SEO / GEO suit exactement cet ordre.",
            ],
          },
        ],
      },
      {
        title: "Les 5 leviers pour apparaître sur ChatGPT et les autres IA",
        paragraphs: [],
        subsections: [
          {
            title: "1. Créer votre présence sur les sources citées par les IA",
            paragraphs: [
              "ChatGPT cite en priorité les entreprises présentes sur Wikipedia, Wikidata, les annuaires de référence de votre secteur, les forums spécialisés et les sites d'avis. Avant même de toucher à votre site, assurez-vous d'exister sur ces sources externes.",
              "Concrètement : fiche Wikidata complète, profil Google Business Profile enrichi, présence sur les annuaires sectoriels que les IA consultent (Pages Jaunes, annuaires métier, guides spécialisés).",
              "Les avis clients comptent doublement. Ils nourrissent les sources que les IA lisent, et ils donnent au modèle des phrases concrètes sur vos services. Répondez aux avis et demandez-en régulièrement, comme détaillé dans [pourquoi les sources citées par les IA ne se limitent pas à votre site](/blog/sources-citees-ia-site-ne-suffit-pas).",
              "Les contenus publiés sur YouTube ou LinkedIn aident aussi, à condition qu’ils décrivent précisément ce que vous faites et pour qui. Une vidéo intitulée « expert-comptable pour restaurateurs à Lyon » est une source bien plus utile qu’un post d’humeur.",
            ],
          },
          {
            title: "2. Structurer votre contenu en mode « answer-first »",
            paragraphs: [
              "Les IA extraient des passages courts et autonomes, ce qu'on appelle des capsules de réponse. Pour être cité, chaque section de votre site doit répondre directement à une question en 40 à 60 mots, sans avoir besoin du contexte environnant.",
              "Selon l’[étude GEO publiée à KDD 2024 par des chercheurs de Princeton](https://arxiv.org/abs/2311.09735), l’ajout de statistiques et de citations de sources dans un contenu peut augmenter sa visibilité dans les réponses des moteurs IA jusqu’à 40 %. Un contenu structuré en réponses courtes et autonomes, placé dans le premier tiers de la page, reste le format le plus facilement extrait par les IA.",
              "Vous pouvez d’ailleurs utiliser ChatGPT lui-même pour repérer les questions à couvrir et vérifier qu’un paragraphe se comprend hors contexte. Notre guide [utiliser ChatGPT pour le SEO](/blog/utiliser-chatgpt-pour-le-seo) donne les prompts qui fonctionnent.",
            ],
          },
          {
            title: "3. Déployer les données structurées Schema.org",
            paragraphs: [
              "Les données structurées permettent aux IA de comprendre précisément votre activité sans interpréter votre contenu. Pour une entreprise, les types les plus importants sont : Organization, WebSite, Service, FAQPage et LocalBusiness pour les commerces locaux.",
              "Sans ces données, les IA doivent deviner ce que vous faites, et elles se trompent souvent, ou ignorent votre site.",
              "Google précise dans sa [documentation sur les fonctionnalités IA de la recherche](https://developers.google.com/search/docs/appearance/ai-features?hl=fr) qu’aucune donnée structurée particulière n’est requise pour les aperçus IA, mais que vos données structurées doivent correspondre au texte visible. Le guide [Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) et l’article [tester son balisage Schema.org](/blog/tester-balisage-schema-org-validateur) couvrent la mise en place et le contrôle.",
            ],
          },
          {
            title: "4. Créer et optimiser votre fichier llms.txt",
            paragraphs: [
              "Le fichier llms.txt est l'équivalent du robots.txt pour les moteurs IA. Placé à la racine de votre site (votresite.fr/llms.txt), il explique en langage naturel qui vous êtes, quels sont vos services, et quelles pages consulter. ChatGPT, Claude et Perplexity le lisent en priorité lors de l'indexation.",
              "Un fichier llms.txt bien rédigé augmente significativement la probabilité d'être cité directement plutôt que via une source tierce.",
              "Une nuance s’impose. La [documentation d’OpenAI sur ses robots](https://developers.openai.com/docs/bots) décrit GPTBot, OAI-SearchBot et ChatGPT-User et ne mentionne que le robots.txt comme moyen de contrôle, et la [page d’Anthropic sur ses robots](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) ne cite pas le llms.txt. Traitez-le comme un complément peu coûteux, jamais comme le levier principal. Notre [guide llms.txt](/blog/llms-txt-guide-pratique) explique comment le rédiger en vingt minutes.",
            ],
          },
          {
            title: "5. Autoriser explicitement les robots IA dans votre robots.txt",
            paragraphs: [
              "Par défaut, certains sites bloquent les robots IA sans le savoir. GPTBot (OpenAI), ClaudeBot (Anthropic), PerplexityBot et OAI-SearchBot doivent être explicitement autorisés dans votre fichier robots.txt. Sans cette autorisation, les IA ne peuvent pas indexer votre site, et ne peuvent pas vous citer.",
              "Chaque éditeur distingue en réalité plusieurs robots, avec des rôles différents. Voici ceux à vérifier dans votre robots.txt, d’après les documentations officielles.",
            ],
            bullets: [
              "OpenAI : d’après la [documentation des robots d’OpenAI](https://developers.openai.com/docs/bots), OAI-SearchBot sert à afficher les sites dans les résultats de recherche de ChatGPT, ChatGPT-User récupère une page à la demande d’un utilisateur, et GPTBot collecte du contenu pour l’entraînement des modèles.",
              "Anthropic : selon la [page d’aide d’Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), ClaudeBot collecte du contenu pour l’entraînement, Claude-User répond aux requêtes des utilisateurs et Claude-SearchBot améliore la qualité des résultats de recherche.",
              "Perplexity : la [documentation de Perplexity](https://docs.perplexity.ai/guides/bots) indique que PerplexityBot sert à faire remonter et lier les sites dans ses résultats, et que Perplexity-User visite une page quand un utilisateur pose une question.",
              "Vous pouvez bloquer les robots d’entraînement (GPTBot, ClaudeBot) tout en autorisant les robots de recherche (OAI-SearchBot, Claude-SearchBot, PerplexityBot). C’est le réglage que nous recommandons aux entreprises qui veulent être citées sans nourrir les modèles.",
            ],
          },
        ],
      },
      {
        title: "ChatGPT, Perplexity, Gemini, Claude : sont-ils tous pareils ?",
        paragraphs: [
          "Non. Chaque moteur IA a ses propres sources de prédilection et ses propres signaux de confiance.",
        ],
        bullets: [
          "ChatGPT s'appuie fortement sur Bing Search (via OAI-SearchBot) et sur Wikipedia. Il cite en priorité les entreprises ayant une forte présence éditoriale et des sources tierces nombreuses.",
          "Perplexity est le moteur le plus transparent : il cite ses sources directement. Il crawle le web en temps réel via PerplexityBot et valorise particulièrement Reddit, les forums et les contenus récents.",
          "Gemini est directement connecté à l'index Google. Être bien positionné sur Google reste un signal fort. Il valorise aussi les données structurées Schema.org et les fiches Google Business Profile.",
          "Claude d'Anthropic s'appuie sur ClaudeBot et Claude-SearchBot. Il valorise les contenus longs, bien structurés et factuellement denses.",
        ],
      },
      {
        title: "Comment se faire référencer sur l'IA ?",
        paragraphs: [
          "La bonne nouvelle, c’est que l’essentiel du travail est commun à toutes les IA. Sources externes cohérentes, pages qui répondent directement, données structurées justes et robots autorisés servent ChatGPT, Perplexity, Gemini et Claude en même temps.",
          "Le reste dépend du moteur. Nous avons un guide dédié pour chacun : [se référencer sur Gemini](/blog/comment-se-referencer-sur-gemini), [se référencer sur Perplexity](/blog/comment-se-referencer-sur-perplexity) et [être visible dans les aperçus IA de Google](/blog/etre-visible-google-ai-overviews).",
          "Si vous devez choisir un ordre, commencez par ChatGPT et Google. Ce sont les deux moteurs que vos clients utilisent le plus, et les signaux construits pour eux profitent ensuite aux autres.",
        ],
      },
      {
        title: "Comment être référencé sur SearchGPT (ChatGPT Search) ?",
        paragraphs: [
          "SearchGPT est le nom donné au mode recherche de ChatGPT, aujourd’hui intégré à l’application. C’est lui qui affiche des liens et des citations dans les réponses, et donc lui qui peut envoyer du trafic vers votre site.",
          "Trois conditions sont indispensables : OAI-SearchBot autorisé dans votre robots.txt, des pages qui se chargent vite sans dépendre de JavaScript pour afficher le texte, et un titre de page qui reprend la question de l’utilisateur.",
          "Le détail des optimisations, des cas où ChatGPT préfère les sources récentes et des erreurs qui font disparaître un site se trouve dans notre article [référencement SearchGPT : comment être cité dans ChatGPT Search](/blog/referencement-searchgpt-chatgpt-search).",
        ],
      },
      {
        title: "Comment connaître son positionnement sur ChatGPT ?",
        paragraphs: [
          "Il n’existe aucun outil officiel d’OpenAI équivalent à la Search Console. Le positionnement sur ChatGPT se mesure donc à la main ou avec un outil tiers, toujours sur un panel de questions fixes.",
          "La méthode la plus simple tient en trois gestes. Listez 20 à 30 questions que vos clients posent, posez chacune plusieurs fois dans une session vierge, et notez si votre entreprise est citée, en quelle position et avec quel lien.",
          "Refaites l’exercice chaque semaine et suivez le taux de mention plutôt qu’une position. Les outils, les tableaux de suivi et les pièges à éviter sont détaillés dans [suivre sa visibilité dans ChatGPT, Perplexity et Gemini](/blog/suivre-visibilite-chatgpt-ia).",
        ],
        subsections: [
          {
            title: "Comment être mentionné par ChatGPT plutôt qu’un concurrent ?",
            paragraphs: [
              "Quand ChatGPT recommande un concurrent, c’est presque toujours parce qu’il est mieux décrit que vous sur les sources que l’IA consulte, pas parce qu’il est meilleur. Comparez vos fiches, vos avis et vos pages de services aux siennes.",
              "Reprenez ensuite une à une les questions où il est cité et vous non, et publiez une réponse plus précise. Notre analyse [pourquoi ChatGPT recommande un concurrent](/blog/chatgpt-recommande-concurrent-pourquoi) détaille les causes les plus fréquentes.",
            ],
          },
        ],
      },
      {
        title: "Référencement ChatGPT à Toulouse, Strasbourg ou Nantes : comment être cité localement ?",
        paragraphs: [
          "Les requêtes locales sont celles où une PME a le plus de chances d’être citée rapidement. ChatGPT croise la ville mentionnée dans la question, ou la localisation approximative de l’utilisateur, avec les sources locales qu’il connaît.",
          "D’après la [documentation d’OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search), ChatGPT collecte en effet une localisation générale à partir de l’adresse IP pour améliorer la pertinence des résultats. Une question posée depuis Toulouse n’obtient donc pas la même réponse qu’à Strasbourg.",
          "Les leviers sont les mêmes partout en France : une fiche Google Business Profile complète avec la ville dans la description, des avis récents, une page par ville ou par zone sur votre site, et des mentions dans la presse ou les annuaires locaux.",
          "Nous avons détaillé la méthode ville par ville dans [référencement local ChatGPT : apparaître dans sa ville](/blog/referencement-local-chatgpt-apparaitre-ville). Pour un accompagnement de proximité, notre [agence GEO à Nantes](/) travaille avec des entreprises de toute la France.",
        ],
      },
      {
        title: "Quels sont les 3 piliers du référencement ?",
        paragraphs: [
          "En SEO classique, on parle de trois piliers : la technique, le contenu et l’autorité. Ils restent valables pour ChatGPT, mais chacun change de nature quand c’est une IA, et non un algorithme de classement, qui lit votre site.",
        ],
        bullets: [
          "Technique : robots IA autorisés, texte accessible sans JavaScript, données structurées cohérentes avec le contenu visible, temps de chargement maîtrisé.",
          "Contenu : des réponses courtes et autonomes à des questions réelles, des chiffres sourcés, des pages de services qui disent précisément pour qui vous travaillez.",
          "Autorité : des sources externes qui parlent de vous de façon cohérente, des avis, des mentions dans la presse et les annuaires, une fiche Wikidata si votre notoriété le permet.",
        ],
      },
      {
        title: "Combien de temps pour apparaître sur ChatGPT ?",
        paragraphs: [
          "Les premiers résultats apparaissent généralement entre 6 et 12 semaines après la mise en place des optimisations techniques et des sources externes. La vitesse dépend de trois facteurs : l'autorité actuelle de votre domaine, la concurrence dans votre secteur, et la richesse de votre écosystème de sources.",
          "Contrairement au SEO Google qui peut prendre 6 à 12 mois, le GEO produit des résultats plus rapides sur les requêtes de niche, notamment les secteurs où peu de concurrents ont déjà optimisé leur présence IA.",
        ],
      },
      {
        title: "Scénario illustratif : 8 semaines pour un cabinet de conseil de 12 personnes",
        paragraphs: [
          "Ce scénario est illustratif : il reprend un déroulé type, pas un cas client nommé. Un cabinet de conseil en gestion de 12 personnes, basé à Toulouse, veut être cité quand un dirigeant demande à ChatGPT un conseil pour restructurer sa trésorerie.",
          "Semaines 1 et 2 : relevé de 25 questions, résultat de départ de 2 mentions sur 25. Fiche Google Business Profile complétée, inscription sur deux annuaires professionnels, dix avis clients demandés.",
          "Semaines 3 à 5 : réécriture de quatre pages de services en mode réponse directe, ajout des données Schema.org Organization et Service, robots de recherche IA autorisés, fichier llms.txt publié.",
          "Semaines 6 à 8 : publication de deux articles qui répondent aux questions les plus fréquentes du relevé, puis nouveau relevé. Résultat plausible : 7 à 9 mentions sur 25, concentrées sur les questions locales et de niche.",
          "Ce n’est pas un miracle, et les questions génériques restent dominées par de grandes marques. Mais sur son marché réel, le cabinet est désormais cité, ce qui n’était pas le cas huit semaines plus tôt.",
        ],
      },
      {
        title: "Le référencement ChatGPT remplace-t-il le SEO Google ?",
        paragraphs: [
          "Non, les deux sont complémentaires. Le SEO Google reste essentiel pour capter le trafic des utilisateurs qui cherchent encore sur Google. Le GEO (Generative Engine Optimization) s'occupe du canal IA, en forte croissance.",
          "Selon BrightEdge, les AI Overviews de Google se déclenchent sur 48 % des requêtes en 2026. Même sur Google, une partie de la visibilité se joue désormais dans les réponses IA, pas dans les liens classiques. La question n'est donc plus « SEO ou GEO » mais « quand commencez-vous votre stratégie GEO ? »",
        ],
      },
      {
        title: "Faut-il un référenceur ChatGPT ou une agence pour y arriver ?",
        paragraphs: [
          "Pas forcément. Une PME avec une personne disponible une demi-journée par semaine peut faire seule le relevé, les fiches et les avis. Ce sont les leviers les plus rentables et les moins techniques.",
          "Un référenceur ChatGPT ou une agence GEO devient utile pour les données structurées, la réécriture des pages, le suivi outillé et l’arbitrage des priorités. Les critères pour choisir sans se tromper sont dans [comment choisir une agence de référencement ChatGPT](/blog/agence-referencement-chatgpt-comment-choisir).",
          "Méfiez-vous de toute promesse de « position garantie » dans ChatGPT. Il n’existe ni position, ni garantie, ni placement payant : un prestataire sérieux parle de taux de mention, de sources et de délais.",
        ],
      },
      {
        title: "Combien coûte un référencement ChatGPT ?",
        paragraphs: [
          "Il n'existe pas de prix standard pour un référencement ChatGPT. Le budget dépend entièrement de votre point de départ : votre visibilité actuelle dans les IA, votre secteur, vos concurrents déjà cités et l'ampleur du travail sur vos contenus et vos sources externes. La seule façon d'obtenir un chiffre fiable est de mesurer d'abord votre situation.",
          "Une chose est certaine : le référencement ChatGPT ne s'achète pas. Il n'existe aucune publicité ni placement payant dans les réponses de ChatGPT, Perplexity ou Gemini. L'investissement sert à construire ce que les IA recherchent réellement : un site lisible, des contenus qui répondent aux questions, des sources externes qui citent votre marque et un suivi de votre visibilité. Ce suivi se construit avec un jeu de prompts relevé chaque semaine, comme expliqué dans [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia).",
          "Méfiez-vous des grilles tarifaires standardisées : deux entreprises du même secteur peuvent avoir des besoins radicalement différents selon ce que les IA disent déjà d'elles. Le bon réflexe est de commencer par un audit de visibilité IA : il révèle où vous apparaissez, quels concurrents sont cités à votre place et quels leviers auront le plus d'impact. C'est sur cette base qu'un accompagnement sérieux se construit.",
        ],
      },
      {
        title: "Ce qu’il faut retenir",
        paragraphs: [],
        bullets: [
          "Le référencement ChatGPT ne donne pas une position mais une fréquence de mention, mesurée sur un panel de questions.",
          "Les sources externes (fiches, avis, annuaires, presse) pèsent plus que votre site : commencez par elles.",
          "Vos pages doivent répondre en 40 à 60 mots à des questions réelles, avec des données Schema.org fidèles au texte visible.",
          "Autorisez les robots de recherche IA (OAI-SearchBot, Claude-SearchBot, PerplexityBot) ; les robots d’entraînement sont un choix séparé.",
          "Les requêtes locales et de niche sont les plus accessibles : comptez 6 à 12 semaines pour les premiers résultats.",
          "Aucun placement payant n’existe : méfiez-vous des positions garanties et demandez un [audit GEO gratuit](/contact) pour partir d’une mesure réelle.",
        ],
      },
    ],
    faqItems: [
      {
        question: "Comment savoir si mon entreprise apparaît sur ChatGPT ?",
        answer:
          "Tapez dans ChatGPT des requêtes que vos clients posent réellement, par exemple « meilleure agence [votre secteur] [votre ville] » ou « comment choisir un [votre métier] ». Si votre entreprise n'est pas citée dans les 3 premières recommandations, vous avez un problème de visibilité IA.",
      },
      {
        question: "Est-ce qu'on peut payer pour apparaître dans ChatGPT ?",
        answer:
          "Non. ChatGPT, Perplexity et Claude ne proposent pas de publicité dans leurs réponses. La visibilité s'obtient uniquement par l'optimisation organique : c'est pourquoi le GEO est une opportunité stratégique majeure avant que la publicité IA n'existe.",
      },
      {
        question: "Le référencement ChatGPT fonctionne pour tout type d'entreprise ?",
        answer:
          "Oui, hôtels, e-commerce, PME, cabinets, agences, commerces locaux, professions libérales. Toute entreprise dont les clients posent des questions à une IA avant d'acheter ou de contacter un prestataire peut bénéficier du GEO.",
      },
      {
        question: "Quelle différence entre SEO et GEO ?",
        answer:
          "Le SEO optimise votre visibilité dans les listes de liens Google. Le GEO optimise votre visibilité dans les réponses directes des moteurs IA. Les deux disciplines partagent certaines bases (contenu de qualité, données structurées) mais divergent sur les signaux clés : le GEO valorise les sources tierces, les capsules de réponse et la lisibilité machine.",
      },
      {
        question: "Le référencement ChatGPT fonctionne-t-il pour une petite entreprise ?",
        answer:
          "Oui, et souvent mieux que pour les grandes marques. Sur des requêtes locales ou de niche, les IA citent volontiers des entreprises bien décrites et cohérentes sur leurs sources, même petites. Les places sont encore largement à prendre.",
      },
      {
        question: "Mon site est déjà bien référencé sur Google, est-ce suffisant pour ChatGPT ?",
        answer:
          "C’est un bon point de départ, mais pas une garantie. ChatGPT s’appuie sur des sources tierces et sur des passages courts qu’il peut extraire, pas sur votre position Google. Un site premier sur Google avec des pages longues et sans réponse directe peut rester absent des réponses de ChatGPT.",
      },
      {
        question: "Comment référencer son entreprise sur ChatGPT sans site web ?",
        answer:
          "C’est possible pour les requêtes locales grâce aux sources externes : fiche Google Business Profile complète, avis clients réguliers, annuaires de votre métier et mentions dans la presse locale. Un site reste toutefois nécessaire pour être cité avec un lien et pour répondre aux questions précises de vos clients.",
      },
    ],
  },
  "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini": {
    slug: "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini",
    title: "SEO / GEO : comment rendre votre entreprise visible dans Google, ChatGPT et Gemini",
    seoTitle: "SEO / GEO : être visible sur Google et ChatGPT",
    description:
      "Un guide clair pour comprendre comment le SEO et le GEO se complètent, pourquoi les moteurs IA changent la recherche, et quelles actions prioriser pour être cité dans les réponses.",
    date: "14 mai 2026",
    readingTime: "8 min",
    category: "Guide SEO / GEO",
    articleSection: "SEO / GEO",
    keywords: [
      "SEO / GEO",
      "référencement IA",
      "visibilité Google",
      "visibilité ChatGPT",
      "Google AI Overviews",
      "Gemini",
      "Claude",
      "Perplexity",
      "audit SEO / GEO",
    ],
    quickAnswer: {
      question: "Quelle est la différence entre SEO et GEO ?",
      answer:
        "Le SEO aide votre entreprise à être trouvée sur Google. Le GEO aide votre marque à être citée dans les réponses générées par ChatGPT, Gemini, Claude, Perplexity et Google AI Overviews. Les deux se complètent pour améliorer votre visibilité organique.",
    },
    contextualLinks: [
      { label: "Référencement ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
      { label: "Audit SEO / GEO", href: "/contact" },
      { label: "Google AI Overviews", href: "/blog/google-ai-overviews-entreprises-comprendre" },
      { label: "Référencement Gemini", href: "/blog/comment-se-referencer-sur-gemini" },
    ],
    bodyCta: {
      intro: "Pour savoir si votre marque apparaît déjà dans Google et dans les moteurs IA, vous pouvez demander un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "geo-local-guide-entreprises",
      "comment-se-referencer-sur-gemini",
      "referencement-chatgpt-apparaitre-ia",
      "audit-seo-geo-visibilite-ia",
      "seo-classique-vs-geo-acquisition-client",
      "apparaitre-chatgpt-client-cherche-entreprise",
    ],
    intro:
      "Les prospects ne découvrent plus une entreprise de la même façon. Certains passent encore par Google. D’autres demandent directement à ChatGPT, Gemini, Claude, Perplexity ou Google AI Overviews quelle marque choisir. Une stratégie SEO / GEO permet de couvrir ces deux usages sans opposer visibilité Google et visibilité IA.",
    sections: [
      {
        title: "Pourquoi SEO et GEO doivent être pensés ensemble",
        paragraphs: [
          "Le SEO aide votre entreprise à être trouvée sur Google. Il travaille la structure du site, les pages importantes, le maillage interne, la clarté de l’offre et la capacité à capter une recherche organique qualifiée.",
          "Le GEO aide votre marque à être comprise, citée et recommandée dans les réponses générées par les moteurs IA. Il travaille vos contenus, vos sources citées, vos avis, vos signaux de confiance et la cohérence de votre présence sur le web.",
        ],
        bullets: [
          "SEO : visibilité Google, pages clés, maillage interne, trafic organique",
          "GEO : prompts clients, citations IA, sources citées, concurrents recommandés",
          "Objectif commun : capter des demandes qualifiées plus tôt dans le parcours",
        ],
        subsections: [
          {
            title: "Pourquoi le SEO reste une base solide",
            paragraphs: [
              "Le SEO reste indispensable parce qu’il structure votre présence sur Google autour d’intentions de recherche claires. Une entreprise qui répond bien aux requêtes clés dispose d’une base plus robuste pour toute sa visibilité organique.",
            ],
            bullets: [
              "Pages services alignées avec la demande",
              "Maillage interne utile pour Google et les visiteurs",
            ],
          },
          {
            title: "Pourquoi le GEO ajoute une couche stratégique",
            paragraphs: [
              "Le GEO devient stratégique dès qu’un prospect demande directement à une IA quelle marque choisir. Il complète le SEO en travaillant la capacité de votre entreprise à être reprise comme source, recommandée dans une comparaison ou citée dans une réponse directe.",
            ],
            bullets: [
              "Présence dans ChatGPT, Gemini, Claude et Perplexity",
              "Meilleure lecture des sources et concurrents cités",
            ],
          },
        ],
      },
      {
        title: "Ce que les moteurs IA regardent vraiment",
        paragraphs: [
          "Une réponse IA ne se construit pas uniquement depuis votre site. Les modèles croisent plusieurs signaux : pages services, FAQ, guides, Google Business Profile, avis, annuaires, mentions externes et sources jugées fiables.",
          "Si votre entreprise est floue, peu citée ou mal structurée, un concurrent plus lisible prendra la place dans la réponse même s’il n’est pas toujours meilleur sur le fond.",
        ],
        bullets: [
          "Clarté de l’offre et des pages services",
          "Sources externes cohérentes et crédibles",
          "Avis, profils locaux et citations de marque",
          "Contenus optimisés pour les questions réelles des prospects",
        ],
        subsections: [
          {
            title: "Quels signaux renforcent la compréhension de votre marque",
            paragraphs: [
              "Les moteurs IA privilégient les informations qu’ils peuvent recouper facilement. Plus votre offre, votre zone d’intervention et vos preuves de confiance sont cohérentes, plus votre marque devient facile à comprendre et à citer.",
            ],
          },
        ],
      },
      {
        title: "Les premières actions à prioriser",
        paragraphs: [
          "Commencez par auditer les prompts clients réellement posés, identifier les concurrents recommandés et repérer les sources citées par les IA. C’est la base d’un audit SEO / GEO utile. Nous détaillons les six étapes, les outils et le contenu du rapport dans notre méthode d’[audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia).",
          "Ensuite, améliorez vos pages prioritaires, clarifiez votre positionnement, enrichissez vos contenus optimisés pour les IA et renforcez les sources externes qui aident Google, ChatGPT et Gemini à vous comprendre.",
        ],
        bullets: [
          "Lister les requêtes commerciales et informationnelles prioritaires",
          "Mesurer votre présence dans Google, ChatGPT et Gemini",
          "Renforcer les pages utiles, FAQ et comparatifs",
          "Suivre les sources et les concurrents cités chaque mois",
        ],
        subsections: [
          {
            title: "Quelles requêtes tester en premier",
            paragraphs: [
              "Les premières requêtes à tester sont celles qui traduisent une intention commerciale ou une comparaison active. Elles montrent rapidement si votre marque est visible au moment où un prospect cherche déjà une solution.",
            ],
          },
          {
            title: "Comment prioriser le plan d’action",
            paragraphs: [
              "Le plan d’action doit commencer par les pages et sources qui peuvent améliorer le plus vite votre lisibilité. Cette priorisation évite de disperser les efforts entre SEO, citations IA et contenus sans impact direct.",
            ],
          },
        ],
      },
      {
        title: "Le bon indicateur n’est pas seulement le trafic",
        paragraphs: [
          "Une stratégie SEO / GEO ne se juge pas uniquement au nombre de visites. Il faut suivre les requêtes couvertes, les citations IA, les concurrents cités, les sources utilisées et la progression de votre visibilité Google et IA.",
          "C’est ce qui permet de relier la visibilité organique à un vrai enjeu business : des demandes qualifiées, une meilleure acquisition organique et moins de dépendance à l’acquisition payante.",
        ],
        bullets: [
          "Requêtes couvertes",
          "Citations IA et ton des réponses",
          "Sources citées par les IA",
          "Concurrents recommandés à votre place",
        ],
      },
    ],
  },
  "audit-seo-geo-visibilite-ia": {
    slug: "audit-seo-geo-visibilite-ia",
    title: "Audit SEO / GEO : la méthode pour mesurer votre visibilité IA",
    seoTitle: "Audit SEO / GEO : mesurer sa visibilité IA",
    description:
      "Comment analyser vos positions sur Google, vos citations dans ChatGPT, les concurrents recommandés et les sources utilisées par les moteurs IA.",
    date: "6 mai 2026",
    dateModified: "19 novembre 2026",
    readingTime: "13 min",
    category: "Audit SEO / GEO",
    articleSection: "Audit SEO / GEO",
    keywords: [
      "audit SEO / GEO",
      "audit visibilité IA",
      "prompts clients",
      "concurrents cités",
      "sources citées par les IA",
      "monitoring IA",
      "audit GEO",
      "audit visibilité ChatGPT",
      "comment faire un audit GEO",
      "outil audit GEO",
      "tarif audit GEO",
      "audit GEO local",
    ],
    quickAnswer: {
      question: "À quoi sert un audit SEO / GEO ?",
      answer:
        "Un audit SEO / GEO mesure votre visibilité sur Google et dans les moteurs IA comme ChatGPT, Gemini, Perplexity et les Aperçus IA. Il part d’un jeu de 20 à 30 questions que vos clients posent réellement, relève si votre entreprise est citée, quels concurrents apparaissent à votre place et quelles sources les IA utilisent, puis vérifie votre site : contenus, données structurées, accès des robots IA. Il se conclut par des actions classées par impact, et sert de point de départ au suivi mensuel.",
    },
    contextualLinks: [
      { label: "Parler de mon projet", href: "/contact" },
      { label: "Comprendre le SEO / GEO", href: "/blog/seo-classique-vs-geo-acquisition-client" },
      { label: "Apparaître dans ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
      { label: "Le rôle d’un consultant GEO", href: "/blog/consultant-geo-role-missions-choisir" },
      { label: "Choisir un outil GEO", href: "/blog/outil-geo-suite-seo-ou-plateforme-dediee" },
      { label: "Suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
    ],
    relatedSlugs: [
      "referencement-chatgpt-apparaitre-ia",
      "apparaitre-chatgpt-client-cherche-entreprise",
      "seo-classique-vs-geo-acquisition-client",
      "sources-citees-ia-site-ne-suffit-pas",
      "consultant-geo-role-missions-choisir",
      "outil-geo-suite-seo-ou-plateforme-dediee",
      "suivre-visibilite-chatgpt-ia",
    ],
    faqTitle: "FAQ : audit SEO / GEO",
    faqItems: [
      {
        question: "Combien de temps dure un audit SEO / GEO ?",
        answer:
          "Comptez une à trois semaines selon le nombre de moteurs, de villes et de concurrents suivis. Le relevé des prompts se fait sur plusieurs jours pour lisser les variations des réponses, puis l’analyse du site et des sources prend quelques jours de plus.",
      },
      {
        question: "Peut-on faire un audit GEO soi-même ?",
        answer:
          "Oui, pour un premier état des lieux : une liste de questions clients, trois ou quatre moteurs, un tableur. Un prestataire apporte le volume, la régularité, la lecture des sources citées et un plan d’action priorisé. Les deux approches se complètent.",
      },
      {
        question: "Quelle différence entre un audit GEO et un suivi de visibilité IA ?",
        answer:
          "L’audit est une photographie complète à un instant donné, avec diagnostic du site et des sources. Le suivi est la mesure répétée du même jeu de prompts, chaque semaine ou chaque mois, pour voir si les actions produisent un effet.",
      },
      {
        question: "L’audit couvre-t-il aussi Google et le SEO classique ?",
        answer:
          "Oui, c’est le sens du double intitulé. Les positions Google, la Search Console et l’état technique du site font partie de l’audit, parce que les moteurs IA s’appuient largement sur les mêmes pages et les mêmes signaux.",
      },
      {
        question: "Un audit GEO garantit-il d’être cité par ChatGPT ?",
        answer:
          "Non. Il mesure et explique, puis hiérarchise les actions. Aucune méthode ne garantit une citation, parce que les réponses des IA varient d’une session à l’autre et dépendent de sources que vous ne contrôlez pas toutes.",
      },
      {
        question: "À quelle fréquence refaire un audit SEO / GEO ?",
        answer:
          "Un audit complet une fois par an, ou après un changement important : refonte du site, nouvelle offre, nouveau marché. Entre deux audits, le suivi mensuel des prompts suffit à détecter les évolutions.",
      },
    ],
    intro:
      "Un audit SEO / GEO sert à transformer un sujet flou en lecture exploitable. L’objectif n’est pas seulement de savoir si votre marque est visible. Il s’agit de comprendre sur quelles requêtes elle apparaît, qui prend la place, quelles sources sont citées et quelles actions donneront le plus d’impact.",
    sections: [
      {
        title: "Qu’est-ce qu’un audit GEO ?",
        paragraphs: [
          "Un audit GEO, pour Generative Engine Optimization, est l’état des lieux de la présence d’une entreprise dans les réponses des moteurs IA : ChatGPT, Gemini, Perplexity, Claude et les Aperçus IA de Google. Il mesure, explique et hiérarchise.",
          "Il répond à quatre questions : sur quelles demandes clients votre entreprise est-elle citée, quels concurrents apparaissent à votre place, quelles sources les IA utilisent pour répondre, et que faut-il changer sur votre site et autour de lui.",
          "L’enjeu grandit vite. [D’après France Num, près d’un Français sur deux utilise désormais l’IA générative, 48 % selon le Baromètre du numérique 2026, et 40 % des Français déclarent avoir utilisé une IA générative pour préparer un projet d’achat au cours des douze derniers mois, contre 28 % en septembre 2025](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia).",
          "Les entreprises suivent le mouvement. [Le Baromètre France Num 2026 indique que 40 % des TPE et PME utilisent désormais des solutions d’IA, 14 points de plus en un an, et 53 % chez les PME](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence). Vos clients comme vos concurrents interrogent donc ces moteurs : l’audit dit ce qu’ils y trouvent.",
        ],
        bullets: [
          "Mesure : présence, part de voix, sources citées, par moteur",
          "Diagnostic : contenus, données structurées, accès des robots IA, cohérence des informations",
          "Priorités : actions classées par impact, avec un point de départ chiffré",
        ],
        subsections: [
          {
            title: "Quelle différence entre un audit SEO et un audit GEO ?",
            paragraphs: [
              "L’audit SEO mesure des positions sur des mots-clés dans Google et analyse la technique, le contenu et les liens. L’audit GEO mesure des citations dans des réponses générées, à partir de questions complètes, et analyse en plus les sources tierces que les IA reprennent.",
              "Les deux se recoupent largement : une page bien construite pour Google est souvent celle que les IA citent. [Google rappelle que les bonnes pratiques SEO restent pertinentes pour les Aperçus IA et le Mode IA, et qu’aucune optimisation spéciale n’est requise pour y apparaître](https://developers.google.com/search/docs/appearance/ai-features?hl=fr). D’où notre choix de les auditer ensemble, comme nous l’expliquons dans [SEO classique vs GEO](/blog/seo-classique-vs-geo-acquisition-client).",
            ],
          },
        ],
      },
      {
        title: "Mesurer Google et les moteurs IA",
        paragraphs: [
          "L’audit commence par un constat double : visibilité Google et visibilité IA. Il faut savoir comment votre site ressort dans les recherches classiques, mais aussi comment ChatGPT, Gemini, Claude, Perplexity ou Google AI Overviews parlent de votre entreprise.",
          "Cette double lecture permet de voir si votre problème vient d’un manque de référencement naturel, d’un manque de clarté pour les IA, ou des deux.",
          "Côté Google, la Search Console donne désormais une partie de la réponse. [Google précise que les sites qui apparaissent dans les Aperçus IA et le Mode IA sont inclus dans le trafic de recherche global de la Search Console, dans le rapport sur les performances, type de recherche Web](https://developers.google.com/search/docs/appearance/ai-features?hl=fr). [France Num ajoute que, depuis le 31 août 2026, la Search Console propose un rapport consacré aux performances d’un site dans les fonctionnalités d’IA générative de Google Search](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia).",
        ],
        bullets: [
          "Positions Google sur les requêtes clés",
          "Présence dans ChatGPT, Gemini, Claude et Perplexity",
          "Google AI Overviews et réponses enrichies",
        ],
      },
      {
        title: "Les signaux que nous analysons",
        paragraphs: [
          "Un audit de visibilité IA regarde les prompts clients, les concurrents cités, le ton des réponses, les sources mentionnées, vos contenus importants, vos fiches locales, vos avis et les éléments qui construisent votre crédibilité.",
          "Il permet aussi d’identifier les pages qui peuvent être renforcées en priorité pour améliorer votre capacité à être cité par les IA.",
          "Les sources tierces pèsent autant que votre site. [Google indique s’appuyer sur les données structurées trouvées sur le web pour recueillir des informations sur le monde en général, par exemple les entreprises incluses dans le balisage](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=fr). Nous détaillons ce point dans [les sources citées par les IA](/blog/sources-citees-ia-site-ne-suffit-pas) et dans le guide du [balisage Schema.org Organization](/blog/schema-org-organization-baliser-entreprise).",
        ],
        bullets: [
          "Prompts clients réellement posés",
          "Concurrents cités à votre place",
          "Sources utilisées par les IA",
          "Pages, avis et profils qui renforcent votre crédibilité",
        ],
      },
      {
        title: "Comment faire un audit géo ?",
        paragraphs: [
          "Un audit GEO se fait en six étapes : construire le jeu de questions, relever les réponses de chaque moteur, classer les sources citées, auditer le site, comparer aux concurrents, puis hiérarchiser les actions. Chaque étape produit un livrable précis.",
          "[France Num propose un test en dix minutes pour un premier état des lieux : l’objectif n’est pas d’obtenir un classement, mais de voir ce que perçoivent vos prospects quand ils interrogent une IA, avec un corpus de questions à réutiliser à intervalles réguliers](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia). L’audit complet reprend cette logique avec plus de questions, plus de moteurs et une analyse des causes.",
        ],
        bullets: [
          "1. Lister 20 à 30 questions clients : découverte, comparaison, prix, local, marque",
          "2. Les poser sur ChatGPT, Gemini, Perplexity et le Mode IA de Google, sur plusieurs jours, sans compte connecté",
          "3. Noter pour chaque réponse : mention de votre entreprise, concurrents cités, sources liées",
          "4. Auditer le site : pages réponses, données structurées, robots IA autorisés, cohérence des coordonnées",
          "5. Comparer avec deux ou trois concurrents : contenus, profils, avis, présence dans les comparatifs",
          "6. Classer les actions par impact et par effort, avec un indicateur de départ",
        ],
        subsections: [
          {
            title: "Comment auditer sa visibilité dans ChatGPT ?",
            paragraphs: [
              "Un audit de visibilité ChatGPT isole ce moteur : mêmes questions, posées avec la recherche web activée et sans historique, en notant si votre entreprise est nommée, si votre site est cité comme source et quels concurrents reviennent. Le relevé se répète trois fois pour lisser les variations.",
              "[OpenAI indique que Business Hub fournit aux entreprises des statistiques agrégées sur la façon dont les utilisateurs interagissent avec elles dans ChatGPT, dont le nombre de mentions et de clics vers leur site, ainsi que les sujets de découverte](https://openai.com/index/introducing-businesses-chatgpt/). Ce tableau de bord complète l’audit manuel ; il ne le remplace pas, puisqu’il ne montre ni les concurrents cités ni les sources. Notre guide pour [se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise) détaille la marche à suivre.",
            ],
          },
          {
            title: "Qu’est-ce qu’un audit de prompts GEO ?",
            paragraphs: [
              "L’audit de prompts est le cœur de la méthode : un jeu fixe de questions, formulées comme vos clients les posent, réparties entre découverte, comparaison, prix, local et marque. Il sert de thermomètre, puis de base au suivi, décrit dans [suivre sa visibilité dans ChatGPT, Perplexity et Gemini](/blog/suivre-visibilite-chatgpt-ia).",
            ],
          },
          {
            title: "Comment faire un audit GEO local ?",
            paragraphs: [
              "Un audit GEO local ajoute la ville à chaque question et vérifie trois choses : la fiche d’établissement Google, la cohérence des coordonnées sur le web et les sources locales reprises par les IA, annuaires, avis, presse régionale. Notre guide [GEO local](/blog/geo-local-guide-entreprises) détaille ces leviers, et [l’audit de la SERP locale](/blog/serp-locale-definition-apparaitre) complète le volet Google.",
            ],
          },
        ],
      },
      {
        title: "Quel est le meilleur outil GEO ?",
        paragraphs: [
          "Il n’y a pas de meilleur outil GEO dans l’absolu : il y a le bon outil pour votre volume. Un tableur suffit pour un audit ponctuel sur un marché local ; une plateforme devient utile dès qu’on suit plusieurs moteurs, plusieurs villes et des concurrents chaque semaine.",
          "Les outils gratuits couvrent le socle : la Search Console pour Google et ses fonctionnalités d’IA, le [test des résultats enrichis](https://search.google.com/test/rich-results) pour les données structurées, le Business Hub de ChatGPT pour les mentions. Les plateformes payantes automatisent le relevé des prompts et les rapports.",
          "Avant de choisir, lisez notre comparatif [module IA de sa suite SEO ou plateforme GEO dédiée](/blog/outil-geo-suite-seo-ou-plateforme-dediee), et nos méthodes de suivi pour [ChatGPT](/blog/suivre-visibilite-chatgpt-ia) et pour [le Mode IA de Google](/blog/suivre-visibilite-ai-mode-google). L’outil mesure ; l’audit interprète.",
        ],
        bullets: [
          "Audit ponctuel, marché local : tableur et relevé manuel",
          "Suivi régulier, plusieurs villes ou moteurs : plateforme de suivi des prompts",
          "Dans tous les cas : Search Console, test des résultats enrichis, fiche d’établissement",
        ],
      },
      {
        title: "Quel est le tarif d’un audit GEO ?",
        paragraphs: [
          "Le tarif d’un audit GEO dépend de quatre paramètres : le nombre de questions et de moteurs relevés, le nombre de villes, le nombre de concurrents analysés et la profondeur de l’audit du site. Un audit pour une PME sur un marché local coûte moins cher qu’un audit multi-pays.",
          "Demandez toujours ce qui est livré : relevé brut des prompts, liste des sources citées, diagnostic technique, plan d’action priorisé, et si un premier mois de suivi est inclus. Deux devis au même prix peuvent couvrir des périmètres très différents.",
          "Notre article sur le [consultant GEO](/blog/consultant-geo-role-missions-choisir) donne des repères de tarifs et les questions à poser avant de signer. Pour notre part, chaque mission de stratégie SEO / GEO commence par cet audit.",
        ],
        subsections: [
          {
            title: "Qui peut réaliser un audit GEO ?",
            paragraphs: [
              "Un consultant SEO formé au GEO, une agence de référencement IA ou une équipe interne outillée. Le critère n’est pas le titre mais la méthode : un jeu de prompts explicite, des relevés datés, des sources citées et un plan d’action mesurable.",
              "[France Num liste dix questions à poser à un prestataire en référencement pour les moteurs IA afin de décrypter ses promesses, et signale comme alerte les pourcentages spectaculaires dont la méthode ou le point de départ ne sont pas expliqués](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia). Nos guides pour choisir une [agence de référencement ChatGPT](/blog/agence-referencement-chatgpt-comment-choisir) et notre [agence SEO / GEO à Nantes](/) reprennent ces critères.",
            ],
          },
        ],
      },
      {
        title: "Que contient le rapport d’un audit SEO / GEO ?",
        paragraphs: [
          "Un rapport d’audit SEO / GEO contient cinq blocs : la part de présence par moteur et par famille de questions, les concurrents cités avec leur fréquence, les sources utilisées par les IA classées par type, le diagnostic du site, et le plan d’action classé par impact.",
          "Le rapport doit permettre de refaire la mesure. Les prompts, les dates et les captures sont fournis, pour que le relevé suivant soit comparable. Sans cela, impossible de dire si la visibilité a progressé ou si la réponse a simplement varié.",
        ],
        bullets: [
          "Part de présence par moteur : ChatGPT, Gemini, Perplexity, Mode IA",
          "Concurrents cités et fréquence, par famille de questions",
          "Sources citées par type : site, avis, annuaires, presse, comparatifs",
          "Diagnostic du site : contenus, Schema.org, robots IA, cohérence",
          "Plan d’action priorisé et indicateur de départ",
        ],
      },
      {
        title: "Pourquoi cette méthode aide à décider",
        paragraphs: [
          "Un bon audit SEO / GEO ne livre pas seulement un constat. Il hiérarchise les priorités. Quelles pages revoir, quels contenus créer, quelles sources renforcer et quels concurrents surveiller.",
          "Pour un dirigeant ou un responsable marketing, c’est ce qui rend la visibilité IA mesurable, pilotable et plus utile au business. Une fois l’audit livré, la mesure se poursuit chaque semaine avec un jeu de prompts fixe : nous décrivons cette routine dans [suivre sa visibilité dans ChatGPT, Perplexity et Gemini](/blog/suivre-visibilite-chatgpt-ia).",
          "Quand l’audit révèle qu’un concurrent est systématiquement cité à votre place, la cause se lit dans les sources : il est souvent mieux documenté par des tiers. Notre article [ChatGPT recommande votre concurrent : pourquoi et que faire](/blog/chatgpt-recommande-concurrent-pourquoi) détaille cette lecture.",
        ],
        bullets: [
          "Actions à lancer en premier",
          "Contenus à produire ou à reprendre",
          "Sources à renforcer pour gagner des citations IA",
        ],
      },
      {
        title: "Scénario illustratif : un cabinet d’expertise comptable de 20 personnes",
        paragraphs: [
          "Le scénario suivant est illustratif : il montre une progression plausible sur huit semaines, pas un résultat garanti. Un cabinet d’expertise comptable de 20 personnes, bien placé sur Google dans sa ville, n’apparaît presque jamais quand un dirigeant demande à ChatGPT ou à Perplexity un cabinet pour sa création d’entreprise.",
          "Semaines 1 et 2 : audit. Jeu de 25 questions, relevé sur quatre moteurs et trois jours, lecture des sources : deux annuaires professionnels et un comparatif reviennent dans la majorité des réponses, le site du cabinet n’est jamais cité, deux confrères le sont régulièrement.",
          "Semaines 3 à 5 : actions issues du plan. Réécriture de trois pages de services en réponse directe, ajout du balisage Organization et FAQPage, mise à jour des deux annuaires, demande d’avis clients, publication d’une page par type de client.",
          "Semaines 6 à 8 : second relevé avec le même jeu de questions. Le cabinet apparaît sur une partie des questions locales et de comparaison, son site est cité comme source sur plusieurs réponses, les deux confrères restent présents. Le suivi mensuel prend le relais, avec l’indicateur de départ fixé par l’audit.",
        ],
        bullets: [
          "L’audit a désigné les sources à travailler avant tout changement sur le site",
          "Le second relevé est comparable parce que le jeu de questions n’a pas bougé",
          "Les gains viennent d’abord des questions locales et de comparaison",
        ],
      },
      {
        title: "Ce qu’il faut retenir",
        paragraphs: [
          "Un audit SEO / GEO est une mesure, un diagnostic et un plan d’action, dans cet ordre. Voici l’essentiel avant de lancer le vôtre.",
        ],
        bullets: [
          "Il mesure la présence de votre entreprise dans Google et dans les réponses des IA, à partir de questions clients réelles",
          "Il explique les écarts par les sources citées et par l’état du site, puis classe les actions par impact",
          "Un test de dix minutes donne un premier repère ; l’audit complet ajoute le volume, les concurrents et les causes",
          "Le bon outil dépend du volume à suivre ; la Search Console et le Business Hub de ChatGPT couvrent le socle gratuit",
          "Le tarif dépend du périmètre : questions, moteurs, villes, concurrents, profondeur technique",
          "Le rapport doit permettre de refaire la mesure à l’identique ; [demandez un audit SEO / GEO](/contact) pour fixer votre point de départ",
        ],
      },
    ],
  },
  "comment-se-referencer-sur-perplexity": {
    slug: "comment-se-referencer-sur-perplexity",
    // Title, meta, H1 et intro : brief Semchat du 5 décembre 2026 (guide gardé, sans vendre le GEO).
    title: "Comment être référencé sur Perplexity ?",
    seoTitle: "Être référencé sur Perplexity : 6 leviers concrets",
    titleWithoutBrand: true,
    description:
      "Comment être référencé sur Perplexity : contenus qui répondent aux questions, sources fiables, données structurées et suivi des requêtes, étape par étape.",
    date: "13 mai 2026",
    dateModified: "5 décembre 2026",
    readingTime: "8 min",
    category: "SEO IA",
    articleSection: "Référencement Perplexity",
    keywords: [
      "comment se référencer sur Perplexity",
      "référencement Perplexity",
      "apparaître sur Perplexity",
      "être cité par Perplexity",
      "visibilité Perplexity",
      "SEO IA Perplexity",
      "GEO Perplexity",
    ],
    faqTitle: "FAQ sur le référencement Perplexity",
    quickAnswer: {
      question: "Comment se référencer sur Perplexity ?",
      answer:
        "Pour se référencer sur Perplexity, il faut publier des contenus qui répondent directement aux questions, structurer vos pages clairement, renforcer vos sources externes, travailler votre entité de marque et suivre les requêtes où Perplexity cite vos concurrents.",
    },
    contextualLinks: [
      { label: "Référencement ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
      { label: "Comment se référencer sur ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
      { label: "Sources citées par les IA", href: "/blog/sources-citees-ia-site-ne-suffit-pas" },
      { label: "Schema.org pour les moteurs IA", href: "/blog/schema-org-guide-complet-geo" },
      { label: "Guide llms.txt", href: "/blog/llms-txt-guide-pratique" },
      { label: "Référencement Gemini", href: "/blog/comment-se-referencer-sur-gemini" },
    ],
    relatedSlugs: [
      "comment-se-referencer-sur-gemini",
      "referencement-chatgpt-apparaitre-ia",
      "apparaitre-chatgpt-client-cherche-entreprise",
      "sources-citees-ia-site-ne-suffit-pas",
      "veille-concurrentielle-seo-ia-serp-locales",
    ],
    intro:
      "Pour être référencé sur Perplexity, votre site doit répondre clairement aux questions de vos clients, être confirmé par des sources fiables et présenter des informations faciles à vérifier. Perplexity affiche souvent ses sources : une page claire, bien titrée et cohérente avec vos profils en ligne a plus de chances d’être reprise. Voici les six leviers, puis comment suivre les questions de vos clients sur Perplexity.",
    sections: [
      {
        title: "Pourquoi Perplexity est important pour le référencement IA",
        paragraphs: [
          "Perplexity compte déjà dans les nouveaux parcours de recherche parce qu’il répond directement aux questions et affiche souvent les sources utilisées. Cette logique rapproche la visibilité de la recommandation, pas seulement du clic.",
          "Pour une entreprise, cela signifie qu’il faut penser référencement IA comme une extension du SEO. Vous ne travaillez plus seulement vos pages pour Google. Vous travaillez aussi votre capacité à être repris comme source utile dans un moteur de réponse.",
        ],
        bullets: [
          "Réponses directes orientées besoin",
          "Sources affichées dans l’interface",
          "Comparaison rapide entre plusieurs marques",
        ],
      },
      {
        title: "Comment Perplexity sélectionne ses sources",
        paragraphs: [
          "Perplexity privilégie les contenus clairs, bien structurés et assez crédibles pour répondre à une question sans ambiguïté. Les pages floues ou trop génériques ont moins de chances d’être reprises.",
          "Le moteur ne s’appuie pas seulement sur votre site officiel. Il peut aussi croiser des médias, annuaires, plateformes, profils, comparatifs et contenus tiers qui confirment votre positionnement.",
        ],
        bullets: [
          "Clarté éditoriale de la page",
          "Qualité des sources externes",
          "Cohérence des signaux de marque",
          "Réponse explicite à une question concrète",
        ],
      },
      {
        title: "Les 6 leviers pour apparaître sur Perplexity",
        paragraphs: [
          "Perplexity favorise les contenus et les sources qui l’aident à répondre vite, clairement et de manière fiable. Il faut donc travailler vos pages et votre écosystème comme un ensemble.",
        ],
        subsections: [
          {
            title: "1. Créer des contenus qui répondent directement aux questions",
            paragraphs: [
              "Les pages qui répondent clairement aux questions des prospects ont plus de chances d’être citées. Un contenu qui répond dès la première phrase réduit l’effort d’interprétation du moteur.",
            ],
          },
          {
            title: "2. Structurer les pages avec des titres clairs",
            paragraphs: [
              "Une hiérarchie de titres nette aide Perplexity à comprendre le sujet, la promesse de la page et les réponses qu’elle contient.",
            ],
          },
          {
            title: "3. Renforcer les sources externes fiables",
            paragraphs: [
              "Les profils, annuaires, médias, comparatifs et contenus tiers peuvent renforcer votre crédibilité et fournir des confirmations utiles à la marque.",
            ],
          },
          {
            title: "4. Travailler les entités de marque",
            paragraphs: [
              "Perplexity doit comprendre qui vous êtes, ce que vous faites, pour qui et dans quelle zone. Une marque lisible est plus facile à citer.",
            ],
          },
          {
            title: "5. Ajouter des données structurées utiles",
            paragraphs: [
              "Schema.org n’est pas une garantie, mais il aide Google et les moteurs IA à interpréter plus proprement vos services, vos FAQ et votre organisation.",
            ],
          },
          {
            title: "6. Suivre les requêtes et les sources citées",
            paragraphs: [
              "Tester les questions réelles de vos prospects permet de voir si Perplexity vous cite, qui prend votre place et quelles sources sont utilisées.",
            ],
          },
        ],
      },
      {
        title: "Pourquoi votre site seul ne suffit pas",
        paragraphs: [
          "Un bon site reste indispensable, mais il ne suffit pas toujours pour apparaître dans Perplexity. Le moteur compare souvent plusieurs sources avant de construire une réponse.",
          "C’est pour cela que les mentions de marque, les profils d’entreprise, les annuaires, les plateformes sectorielles et les contenus externes jouent un rôle complémentaire au SEO classique.",
        ],
        bullets: [
          "Votre site officiel",
          "Vos profils et fiches",
          "Les médias et comparatifs",
          "Les plateformes utiles à votre secteur",
        ],
      },
      {
        title: "Comment suivre votre visibilité sur Perplexity",
        paragraphs: [
          "Le plus simple est de partir des requêtes clients concrètes. Testez des formulations commerciales, comparatives et locales pour observer si votre marque est citée et comment elle est décrite. Suivre ces questions chaque semaine, puis répondre aux demandes qui en découlent, prend du temps. Si votre équipe traite déjà des demandes répétitives (questions clients, e-mails, devis), un agent IA peut prendre une partie de ce travail en charge. Découvrez [nos agents IA pour PME](/agents-ia).",
          "Ce suivi doit être rapproché de votre stratégie globale. Une marque plus visible dans Perplexity l’est souvent aussi grâce à un meilleur travail de contenu, de sources et de structure sur Google et les autres moteurs IA.",
        ],
        bullets: [
          "Questions business prioritaires",
          "Comparaisons entre concurrents",
          "Requêtes locales ou sectorielles",
          "Sources citées dans les réponses",
        ],
      },
    ],
    faqItems: [
      {
        question: "Comment se référencer sur Perplexity ?",
        answer:
          "Il faut travailler des contenus qui répondent directement aux questions, des titres clairs, des sources externes cohérentes, des données structurées utiles et un suivi régulier des requêtes où vos clients cherchent une solution.",
      },
      {
        question: "Quelle différence entre Google et Perplexity ?",
        answer:
          "Google renvoie surtout une liste de résultats. Perplexity répond directement à la question et met en avant les sources qu’il juge pertinentes pour construire cette réponse.",
      },
      {
        question: "Perplexity cite-t-il toujours ses sources ?",
        answer:
          "Perplexity affiche souvent ses sources, mais cela ne signifie pas qu’il reprendra toujours votre site officiel. Il peut s’appuyer sur plusieurs contenus et plateformes.",
      },
      {
        question: "Est-ce que Schema.org aide pour Perplexity ?",
        answer:
          "Schema.org peut aider à mieux structurer vos pages et à clarifier vos entités, mais il doit s’inscrire dans un ensemble plus large avec contenus, sources et cohérence de marque.",
      },
      {
        question: "Combien de temps faut-il pour apparaître sur Perplexity ?",
        answer:
          "Cela dépend de la clarté de votre site, de vos sources externes et de la concurrence sur vos requêtes. Les premiers signaux peuvent évoluer en quelques semaines, mais le travail se construit dans la durée.",
      },
    ],
  },
  "apparaitre-chatgpt-client-cherche-entreprise": {
    slug: "apparaitre-chatgpt-client-cherche-entreprise",
    title: "Comment se référencer sur ChatGPT ?",
    seoTitle: "Comment se référencer sur ChatGPT ? Guide SEO IA",
    description:
      "Découvrez comment se référencer sur ChatGPT : SEO, GEO, contenus answer-first, Schema.org, citations, sources de confiance et suivi des requêtes IA.",
    date: "10 mai 2026",
    dateModified: "12 novembre 2026",
    readingTime: "17 min",
    category: "ChatGPT",
    articleSection: "Référencement ChatGPT",
    keywords: [
      "comment se référencer sur ChatGPT",
      "référencement ChatGPT",
      "apparaître dans ChatGPT",
      "référencement IA ChatGPT",
      "visibilité ChatGPT",
      "être cité par ChatGPT",
      "sources citées par les IA",
      "stratégie SEO / GEO",
      "ChatGPT search",
      "OAI-SearchBot",
      "suivre la présence de marque dans ChatGPT",
      "référencement sur l’IA",
      "Business Hub ChatGPT",
      "connaître son positionnement sur ChatGPT",
      "agence de référencement ChatGPT",
    ],
    faqTitle: "FAQ sur le référencement ChatGPT",
    quickAnswer: {
      question: "Comment se référencer sur ChatGPT ?",
      answer:
        "Se référencer sur ChatGPT consiste à rendre votre entreprise compréhensible, crédible et citable par l’IA : un site ouvert au robot OAI-SearchBot, des pages qui répondent directement aux questions de vos clients, des données Schema.org cohérentes et des sources externes qui confirment votre expertise. Depuis novembre 2026, vous pouvez aussi réclamer votre fiche entreprise dans Business Hub pour corriger vos informations et suivre vos mentions. Cette fiche ne garantit aucune recommandation : votre visibilité se construit toujours sur Google, sur votre site et sur le reste du web.",
    },
    contextualLinks: [
      { label: "notre agence de référencement ChatGPT", href: "/" },
      { label: "Référencement ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
      { label: "Agence SEO / GEO à Nantes", href: "/" },
      { label: "Audit SEO / GEO", href: "/blog/audit-seo-geo-visibilite-ia" },
      { label: "Schema.org pour le GEO", href: "/blog/schema-org-guide-complet-geo" },
      { label: "Sources citées par les IA", href: "/blog/sources-citees-ia-site-ne-suffit-pas" },
      { label: "Guide llms.txt", href: "/blog/llms-txt-guide-pratique" },
      { label: "Suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
      { label: "Référencement SearchGPT", href: "/blog/referencement-searchgpt-chatgpt-search" },
      { label: "ChatGPT recommande votre concurrent", href: "/blog/chatgpt-recommande-concurrent-pourquoi" },
      { label: "Référencement local ChatGPT", href: "/blog/referencement-local-chatgpt-apparaitre-ville" },
      { label: "Choisir une agence de référencement ChatGPT", href: "/blog/agence-referencement-chatgpt-comment-choisir" },
      { label: "Consultant GEO : rôle et missions", href: "/blog/consultant-geo-role-missions-choisir" },
      { label: "Utiliser ChatGPT pour le SEO", href: "/blog/utiliser-chatgpt-pour-le-seo" },
    ],
    bodyCta: {
      intro: "Pour savoir si votre entreprise apparaît déjà dans les réponses IA, vous pouvez demander un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "geo-local-guide-entreprises",
      "referencement-chatgpt-apparaitre-ia",
      "comment-se-referencer-sur-perplexity",
      "veille-concurrentielle-seo-ia-serp-locales",
      "sources-citees-ia-site-ne-suffit-pas",
      "suivre-visibilite-chatgpt-ia",
      "chatgpt-recommande-concurrent-pourquoi",
      "agence-referencement-chatgpt-comment-choisir",
      "consultant-geo-role-missions-choisir",
    ],
    intro:
      "Quand un prospect demande à ChatGPT quelle entreprise choisir, la réponse ne sort pas de nulle part. Elle repose sur des signaux que votre marque peut renforcer. Se référencer sur ChatGPT demande donc un travail de clarté, de structure, de sources et de suivi des requêtes.",
    sections: [
      {
        title: "Pourquoi le référencement ChatGPT devient important",
        paragraphs: [
          "Le [référencement ChatGPT](/) devient important parce que certains prospects demandent déjà directement à une IA quelle agence choisir, quel prestataire contacter ou quelle solution comparer. Si votre marque n’apparaît pas dans ces réponses, un concurrent peut capter la demande avant même la visite de votre site.",
          "Cette évolution ne remplace pas Google. Elle ajoute un nouveau moment de décision dans lequel la visibilité dépend autant de la clarté de votre marque que de sa capacité à être citée.",
          "Les chiffres confirment ce basculement. D’après le [Baromètre du numérique 2026 publié par l’Arcep](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html), 48 % de la population utilise l’IA générative, et 73 % des utilisateurs s’en servent pour chercher une information.",
          "La confiance suit le même mouvement. Selon l’étude Havas Market relayée par [CB News](https://www.cbnews.fr/node/101763), 34 % des utilisateurs jugent les IA génératives plus fiables que les moteurs de recherche et les médias traditionnels.",
          "À l’échelle mondiale, OpenAI annonçait déjà plus de 900 millions d’utilisateurs actifs chaque semaine pour ChatGPT, d’après [KultureGeek](https://kulturegeek.fr/news-347951/chatgpt-rapproche-milliard-dutilisateurs-hebdomadaires). Dans [son annonce de Businesses in ChatGPT du 10 novembre 2026](https://openai.com/index/introducing-businesses-chatgpt/), OpenAI parle désormais de 1,2 milliard de personnes qui utilisent ChatGPT chaque semaine. Une partie de ces conversations porte sur le choix d’un prestataire, d’un hôtel ou d’un cabinet.",
          "L’achat se prépare aussi dans ces conversations. Selon [la fiche pratique de France Num sur la visibilité dans les réponses des IA](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia), 40 % des Français déclarent avoir utilisé une IA générative pour préparer un projet d’achat sur douze mois, contre 28 % en septembre 2025.",
        ],
        bullets: [
          "Nouveaux parcours de recherche conversationnelle",
          "Réponses directes avant le clic",
          "Comparaison de plusieurs marques dans la même réponse",
        ],
      },
      {
        title: "Qu’est-ce que le référencement sur l’IA ?",
        paragraphs: [
          "Le référencement sur l’IA, aussi appelé GEO pour Generative Engine Optimization, désigne le travail qui augmente la probabilité qu’un contenu soit utilisé, cité ou repris dans une réponse générée. Il s’applique à ChatGPT, au Mode IA de Google, à Perplexity ou à Mistral.",
          "Cette discipline ne repart pas de zéro. [France Num](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia) rappelle que les critères du référencement classique restent pertinents, car beaucoup de moteurs IA s’appuient au moins en partie sur les index des moteurs de recherche existants.",
          "La différence tient à la forme du résultat. Une réponse rédigée remplace une liste de liens, la formulation de la question change le résultat, et la visibilité devient plus difficile à mesurer qu’une position Google.",
          "France Num insiste sur une distinction utile : visibilité, trafic et résultats commerciaux sont trois choses différentes. Une mention ne génère pas forcément une visite, et une visite ne produit pas automatiquement un devis.",
        ],
        bullets: [
          "Le SEO vise une position dans une liste de résultats",
          "Le référencement sur l’IA vise une mention, une citation ou un lien dans une réponse rédigée",
          "Les deux partagent la même base : contenu utile, site accessible, sources externes cohérentes",
        ],
        subsections: [
          {
            title: "Quels sont les 3 piliers du référencement ?",
            paragraphs: [
              "Les trois piliers du référencement sont la technique, le contenu et la popularité. La technique rend vos pages accessibles, le contenu répond aux questions, et la popularité se construit par les liens et les mentions obtenus ailleurs.",
              "Google les résume dans son [guide de démarrage SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) : le robot doit accéder aux mêmes ressources que le navigateur, il découvre les pages surtout par des liens, et un contenu utile pèse plus que tout le reste.",
              "Pour ChatGPT, ces piliers se transposent sans changer de nature. La technique inclut l’accès de OAI-SearchBot, le contenu devient answer-first, et la popularité se mesure en sources tierces qui décrivent votre entreprise de façon cohérente.",
            ],
          },
          {
            title: "Comment faire le référencement ?",
            paragraphs: [
              "Faire son référencement commence par un état des lieux : quelles questions posent vos clients, sur quelles réponses vous apparaissez déjà, et qui est cité à votre place. Cet audit fixe les priorités avant toute production de contenu.",
              "Ensuite, corrigez la technique, réécrivez les pages de services en commençant par la réponse, puis travaillez les sources externes : fiche Google, avis, annuaires, presse locale. Notre [audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia) suit exactement cet ordre.",
            ],
            bullets: [
              "Semaine 1 : audit technique, robots.txt et relevé de 20 questions clients",
              "Semaines 2 à 4 : pages answer-first et données structurées",
              "Ensuite, en continu : sources externes, avis et suivi hebdomadaire des mentions",
            ],
          },
        ],
      },
      {
        title: "Comment ChatGPT choisit les entreprises qu’il cite",
        paragraphs: [
          "ChatGPT ne choisit pas une marque au hasard. Il s’appuie sur la qualité du site, la clarté des pages, la cohérence du positionnement, les sources externes disponibles et les preuves que la marque apporte.",
          "Quand une entreprise est lisible, bien décrite et confirmée par plusieurs sources crédibles, elle a plus de chances d’être comprise puis citée dans une réponse.",
        ],
        bullets: [
          "Contenus clairs et answer-first",
          "Structure du site et données utiles",
          "Sources externes cohérentes",
          "Mentions de marque et signaux de confiance",
        ],
        subsections: [
          {
            title: "Comment fonctionne ChatGPT pour vous citer ?",
            paragraphs: [
              "ChatGPT vous cite en trois temps. Il reformule la question du client, lance une recherche web quand la réponse demande des informations récentes, puis rédige une réponse à partir des pages qu’il a lues, en nommant les entreprises que ces pages décrivent le mieux.",
              "Il n’y a donc pas de classement caché à conquérir. Chaque réponse est reconstruite à partir des sources disponibles au moment de la question, ce qui explique les variations d’un jour ou d’un compte à l’autre.",
              "Pour une entreprise, le levier est simple à formuler : être présent dans les pages que ChatGPT lit, avec une description claire, des preuves et une cohérence entre toutes les sources. Nous détaillons ce mécanisme dans [pourquoi ChatGPT recommande votre concurrent](/blog/chatgpt-recommande-concurrent-pourquoi).",
            ],
          },
        ],
      },
      {
        title: "Comment fonctionne la recherche dans ChatGPT et d’où viennent ses sources ?",
        paragraphs: [
          "Quand ChatGPT a besoin d’informations récentes, il lance une recherche web. Selon [l’annonce officielle d’OpenAI](https://openai.com/index/introducing-chatgpt-search/), ChatGPT search s’appuie sur des fournisseurs de recherche tiers et sur les contenus fournis directement par ses partenaires.",
          "La même annonce précise que tout site ou éditeur peut choisir d’apparaître dans ChatGPT search. Il n’existe donc pas de formulaire d’inscription : l’accès se joue dans votre fichier robots.txt et dans la qualité de vos pages.",
          "Le robot concerné s’appelle OAI-SearchBot. D’après la [documentation des robots d’OpenAI](https://developers.openai.com/docs/bots), il sert à faire apparaître les sites dans les résultats de recherche de ChatGPT, et une modification du robots.txt est prise en compte en 24 heures environ.",
          "Les réponses issues d’une recherche web affichent des citations et un bouton Sources. Le [centre d’aide d’OpenAI](https://help.openai.com/en/articles/9237897-chatgpt-search) prévient que ces citations peuvent être incomplètes ou obsolètes, ce qui explique pourquoi votre présence varie d’une réponse à l’autre.",
        ],
        bullets: [
          "GPTBot sert à l’entraînement des modèles, OAI-SearchBot à la recherche : bloquer le premier n’empêche pas d’apparaître dans ChatGPT search",
          "ChatGPT-User intervient quand un utilisateur demande la lecture d’une page précise",
          "Une page absente de Google et de Bing a peu de chances d’être trouvée par ChatGPT",
        ],
      },
      {
        title: "Faut-il réclamer sa fiche entreprise dans ChatGPT (Business Hub) ?",
        paragraphs: [
          "Oui, dès que votre entreprise y est éligible, car la fiche vous permet de corriger ce que ChatGPT affiche à votre sujet. Le 10 novembre 2026, OpenAI a lancé en bêta [Businesses in ChatGPT](https://openai.com/index/introducing-businesses-chatgpt/) : via Business Hub, une entreprise réclame sa fiche, met à jour ses informations et consulte des statistiques d’engagement.",
          "La réclamation se fait depuis la barre latérale de ChatGPT. D’après [le centre d’aide d’OpenAI](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt), la vérification passe par le téléphone de l’entreprise, son e-mail professionnel, un enregistrement DNS sur le domaine ou une boutique Shopify, puis par une vérification d’identité avec Persona avant toute publication.",
          "Une fois vérifiée, la fiche accepte un site, une description, une catégorie, un logo, des politiques de livraison et de retour, et un flux produits avec prix et disponibilités. OpenAI relit chaque modification avant publication et précise que ChatGPT peut continuer à utiliser d’autres sources.",
          "Ne confondez pas cette fiche avec un levier de classement. La FAQ officielle indique que réclamer sa fiche ne garantit aucune visibilité supplémentaire et ne donne aucun contrôle direct sur les recommandations indépendantes de ChatGPT. La publicité n’influence pas non plus ces réponses.",
        ],
        bullets: [
          "Réclamer la fiche ne coûte rien et ne demande ni compte publicitaire ni contrat Enterprise",
          "Les Business Agents, ces agents de conversation sponsorisables, restent réservés à l’e-commerce et aux services en ligne aux États-Unis",
          "La fiche complète vos pages, vos sources externes et votre suivi : elle ne les remplace pas",
        ],
        subsections: [
          {
            title: "Que mesurent les statistiques de mentions et de clics de Business Hub ?",
            paragraphs: [
              "L’onglet Insights affiche une activité agrégée sur les 28 derniers jours : nombre de mentions, clics vers le site et sujets de découverte, c’est-à-dire les thèmes des réponses qui ont cité votre entreprise, selon [la documentation d’OpenAI](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt).",
              "La définition d’une mention compte. Pour une entreprise en ligne, ChatGPT doit référencer votre site web, le nom seul ne suffit pas. Pour un commerce local, la mention est comptée dès que votre établissement apparaît dans un résultat.",
              "Un chiffre vide ne signifie pas zéro activité : OpenAI n’affiche les données qu’au-dessus d’un seuil de conversations. Les entreprises ne reçoivent jamais les prompts individuels ni les conversations des utilisateurs.",
            ],
          },
          {
            title: "Une PME française peut-elle déjà créer sa fiche ?",
            paragraphs: [
              "Une entreprise en ligne peut réclamer ou ajouter sa fiche partout où ChatGPT est disponible et où la vérification est prise en charge, selon [le centre d’aide d’OpenAI](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt). Les commerces et restaurants, eux, ne peuvent pour l’instant réclamer qu’une fiche existante aux États-Unis.",
              "Pour un restaurant ou un artisan en France, le levier reste donc la fiche Google, les avis et les sources locales, décrits dans notre guide [référencement local ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville). OpenAI annonce une extension progressive à d’autres marchés, sans calendrier.",
            ],
          },
        ],
      },
      {
        title: "Les 6 bases pour se référencer sur ChatGPT",
        paragraphs: [
          "Se référencer sur ChatGPT repose sur des bases concrètes. Elles relient votre site, vos contenus, votre écosystème de sources et votre manière de suivre les requêtes conversationnelles.",
        ],
        subsections: [
          {
            title: "1. Clarifier votre entité",
            paragraphs: [
              "ChatGPT doit comprendre qui vous êtes, ce que vous faites, pour qui, où et avec quelles preuves. Une entité floue est difficile à recommander.",
              "Concrètement, décrivez la même activité, la même zone et les mêmes coordonnées sur votre site, votre fiche Google, vos annuaires et vos réseaux. Une page À propos détaillée et une page par service facilitent ce travail.",
            ],
          },
          {
            title: "2. Créer des contenus answer-first",
            paragraphs: [
              "Vos pages doivent répondre clairement aux questions que vos clients posent : quelle agence choisir, quel hôtel réserver, quel prestataire contacter, quelle solution comparer.",
              "Commencez chaque page par la réponse, puis développez. Une question en titre, une réponse de deux ou trois phrases, puis les détails : c’est le format que les IA reprennent le plus facilement. Notre guide pour [apparaître sur ChatGPT et les autres IA](/blog/referencement-chatgpt-apparaitre-ia) détaille cette structure.",
            ],
          },
          {
            title: "3. Structurer votre site avec Schema.org",
            paragraphs: [
              "Les données structurées aident Google et les moteurs IA à comprendre vos pages, vos services, vos FAQ et votre organisation.",
              "Google rappelle dans sa [documentation sur les fonctionnalités IA](https://developers.google.com/search/docs/appearance/ai-features) qu’aucun balisage spécial n’est requis, mais que les données structurées doivent correspondre au texte visible. Notre [guide Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) liste les types utiles par métier, et notre article sur [le test du balisage Schema.org](/blog/tester-balisage-schema-org-validateur) explique comment vérifier chaque page avant publication.",
            ],
          },
          {
            title: "4. Renforcer les sources externes",
            paragraphs: [
              "ChatGPT ne lit pas seulement votre site. Il peut s’appuyer sur des sources externes : annuaires, profils, médias, plateformes, avis, mentions et contenus tiers.",
              "Les IA croisent plusieurs sources avant de citer une entreprise. Nous expliquons pourquoi [votre site seul ne suffit pas](/blog/sources-citees-ia-site-ne-suffit-pas) et quelles mentions externes travailler en priorité.",
            ],
          },
          {
            title: "5. Travailler les requêtes conversationnelles",
            paragraphs: [
              "Les clients ne tapent pas seulement des mots-clés. Ils posent des questions longues, comparatives et très orientées besoin.",
              "Listez vingt questions réelles de vos clients, avec le contexte, la ville et la contrainte. Chaque question devient un titre de section ou une entrée de FAQ sur la page concernée.",
            ],
          },
          {
            title: "6. Suivre les prompts et les concurrents cités",
            paragraphs: [
              "Il faut tester régulièrement les requêtes où vos clients cherchent une solution et observer qui est cité à votre place.",
              "Un relevé hebdomadaire sur un jeu fixe de questions suffit pour démarrer. Notre méthode pour [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia) détaille les indicateurs à noter et les outils disponibles.",
            ],
          },
        ],
      },
      {
        title: "Comment apparaître dans ChatGPT ?",
        paragraphs: [
          "Apparaître dans ChatGPT demande trois conditions réunies : être trouvable par ses robots, être compréhensible dans vos pages, et être confirmé par des sources que l’IA considère comme fiables. Les questions ci-dessous couvrent les blocages les plus fréquents.",
        ],
        subsections: [
          {
            title: "Est-il possible de se référencer directement dans ChatGPT ?",
            paragraphs: [
              "Non pour les réponses elles-mêmes : il n’existe ni soumission d’URL ni inscription payante qui ferait apparaître votre site dans ChatGPT search. OpenAI précise que tout site peut y apparaître, à condition de ne pas bloquer OAI-SearchBot dans son robots.txt.",
              "La seule inscription possible concerne votre fiche entreprise dans Business Hub, lancée le 10 novembre 2026. Elle corrige vos informations et affiche vos mentions, mais [OpenAI](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt) indique qu’elle ne garantit aucune visibilité supplémentaire dans les réponses.",
              "Le levier direct est donc technique et éditorial : un site accessible, rapide, indexé par Google et Bing, avec des pages qui répondent clairement. Le reste se construit par vos sources externes et vos mentions.",
            ],
          },
          {
            title: "Pourquoi mon entreprise n’apparaît pas sur ChatGPT ?",
            paragraphs: [
              "Dans la plupart des cas, l’entreprise est invisible parce que l’IA ne trouve pas assez d’informations cohérentes à son sujet, ou parce qu’un concurrent est mieux décrit par des sources tierces.",
            ],
            bullets: [
              "Robots d’OpenAI bloqués par le robots.txt, un pare-feu ou le CDN",
              "Pages de services trop courtes ou sans réponse explicite aux questions clients",
              "Informations contradictoires entre le site, la fiche Google et les annuaires",
              "Aucune mention externe récente : avis, presse locale, annuaires professionnels",
              "Une requête trop générique sur laquelle des acteurs nationaux dominent",
            ],
          },
          {
            title: "Comment être référencé localement sur ChatGPT ?",
            paragraphs: [
              "Sur une question locale, ChatGPT nomme les entreprises dont la ville, la zone d’intervention et les avis sont clairement visibles. Une fiche Google à jour, une page par ville ou par zone et des avis récents pèsent plus qu’un long texte générique.",
              "La méthode est la même à Toulouse, à Nantes, à Pau ou à Strasbourg : ce qui change, c’est la concurrence locale et les sources que ChatGPT trouve pour chaque ville. Les blocs locaux de Google qu’il réutilise sont décrits dans notre article sur la [SERP locale](/blog/serp-locale-definition-apparaitre).",
              "Notre guide sur le [référencement local ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville) décrit la méthode pour apparaître dans sa ville. La partie ChatGPT search, l’ancien SearchGPT, est traitée dans [notre article sur le référencement SearchGPT](/blog/referencement-searchgpt-chatgpt-search).",
              "Si un concurrent est déjà recommandé à votre place, lisez [ChatGPT recommande votre concurrent : pourquoi et que faire](/blog/chatgpt-recommande-concurrent-pourquoi) pour poser le diagnostic.",
            ],
          },
          {
            title: "Comment être recommandé par ChatGPT ?",
            paragraphs: [
              "Être recommandé va plus loin qu’être mentionné : ChatGPT vous propose comme réponse à un besoin précis. Cela demande des pages qui disent clairement pour qui vous travaillez, dans quelle zone, à quelles conditions et avec quelles preuves.",
              "Les recommandations s’appuient sur un faisceau de sources concordantes. Des avis récents, une fiche Google complète, des annuaires professionnels et un ou deux articles de presse locale qui décrivent la même activité renforcent la confiance de l’IA.",
              "Évitez les pages qui promettent tout à tout le monde. Une page « expert-comptable pour restaurateurs à Lyon » a plus de chances d’être recommandée sur cette question qu’une page générique sur la comptabilité.",
            ],
          },
          {
            title: "Un petit site peut-il passer devant un gros concurrent sur ChatGPT ?",
            paragraphs: [
              "Oui sur les questions précises et locales, rarement sur les requêtes nationales génériques. ChatGPT reconstruit chaque réponse à partir des pages disponibles : une PME qui répond mieux à une question ciblée peut être nommée avant un acteur national.",
              "Le scénario illustratif plus bas montre cette dynamique. Les premiers signaux arrivent sur les questions locales, parce qu’un grand groupe décrit rarement ses services ville par ville avec des avis et des preuves locales.",
            ],
          },
        ],
      },
      {
        title: "Ce que le SEO classique ne suffit plus à couvrir",
        paragraphs: [
          "Le SEO classique reste essentiel pour Google, mais il ne couvre pas à lui seul les réponses générées par les IA. Une page bien positionnée n’est pas automatiquement une page citée.",
          "Le référencement ChatGPT demande donc une couche supplémentaire : travail de l’entité, des sources, des contenus orientés réponse et de la surveillance des prompts clients.",
          "La bonne nouvelle : la base reste commune. Google indique dans [sa documentation](https://developers.google.com/search/docs/appearance/ai-features) qu’aucune optimisation spécifique n’est nécessaire pour ses fonctionnalités IA. Les mêmes fondamentaux de crawl, de clarté et de structure servent aussi ChatGPT, comme l’explique notre comparatif [SEO classique vs GEO](/blog/seo-classique-vs-geo-acquisition-client).",
        ],
        bullets: [
          "Le SEO travaille le classement",
          "Le GEO travaille la citation",
          "Les deux se complètent dans une même stratégie",
        ],
      },
      {
        title: "Comment mesurer votre visibilité dans ChatGPT",
        paragraphs: [
          "La mesure commence par des prompts concrets. Posez à ChatGPT les questions qu’un prospect formulerait pour comparer des entreprises, des hôtels ou des solutions. Notez si votre marque est citée, comment elle est décrite et quelles sources semblent mobilisées.",
          "Ce suivi gagne à être rapproché d’un audit de visibilité plus large. Vous reliez ainsi ChatGPT, Google, les sources citées et les concurrents visibles dans une même lecture stratégique.",
        ],
        bullets: [
          "Prompts à forte intention commerciale",
          "Concurrents recommandés",
          "Sources citées et ton des réponses",
          "Évolution mensuelle de la présence IA",
        ],
        subsections: [
          {
            title: "Comment suivre la présence de marque dans ChatGPT ?",
            paragraphs: [
              "Suivre la présence de marque consiste à poser chaque semaine le même jeu de questions. Notez trois choses : votre entreprise est-elle nommée, votre site est-il cité en source, et qui apparaît à votre place.",
              "Les réponses varient d’un compte et d’un jour à l’autre. Mesurez donc une fréquence de mention sur vingt à trente questions, jamais un résultat isolé. La méthode complète est dans notre article pour [suivre sa visibilité dans ChatGPT, Perplexity et Gemini](/blog/suivre-visibilite-chatgpt-ia).",
            ],
          },
          {
            title: "Quels outils pour suivre ses mentions dans ChatGPT ?",
            paragraphs: [
              "Un tableur suffit pour une PME locale. Au-delà de trois moteurs ou de plusieurs villes, un outil de suivi automatise les relevés. Nous comparons les options dans [outil GEO : module de suite SEO ou plateforme dédiée](/blog/outil-geo-suite-seo-ou-plateforme-dediee).",
            ],
            bullets: [
              "Fréquence de mention de votre marque sur le jeu de questions",
              "Part des réponses où votre site est cité comme source",
              "Concurrents nommés à votre place et sources qu’ils obtiennent",
              "Évolution mensuelle après chaque publication ou action",
            ],
          },
          {
            title: "Comment connaître son positionnement sur ChatGPT ?",
            paragraphs: [
              "Il n’existe pas de position sur ChatGPT comme sur Google. Votre positionnement se lit en fréquence : sur combien de questions clients vous êtes mentionné, cité en source ou lié, et comment l’IA vous décrit par rapport aux concurrents.",
              "[France Num](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia) propose un test de dix minutes : notez cinq questions qu’un prospect poserait sans citer votre nom, posez-les à ChatGPT, au Mode IA de Google et à Mistral, puis notez la mention, la citation et le lien dans un tableau.",
              "Deux sources officielles complètent ce relevé. Depuis le 31 août 2026, la Google Search Console propose un rapport sur les fonctionnalités IA de Google Search, toujours selon France Num, et Business Hub affiche vos mentions dans ChatGPT sur 28 jours.",
            ],
            bullets: [
              "Taux de mention sur un corpus fixe de 20 à 30 questions",
              "Part des réponses où votre site est cité en source ou lié",
              "Mentions et clics Business Hub sur 28 jours, une fois la fiche vérifiée",
              "Impressions du rapport IA de la Search Console pour la partie Google",
            ],
          },
        ],
      },
      {
        title: "Peut-on utiliser ChatGPT comme outil SEO ?",
        paragraphs: [
          "Oui, à condition de garder la main. ChatGPT aide à lister les questions clients, à structurer un plan de page, à reformuler une réponse en langage clair ou à préparer une FAQ. Il ne remplace ni les données de la Search Console ni la vérification des faits.",
        ],
        bullets: [
          "Générer des variantes de questions à partir d’une requête cible",
          "Vérifier qu’une page répond bien à la question posée, en lui demandant de la résumer",
          "Repérer les entreprises qu’il cite sur vos requêtes pour analyser leurs sources",
          "Ne jamais publier un chiffre ou une affirmation sans source vérifiée",
        ],
        subsections: [
          {
            title: "Peut-on connecter ChatGPT à ses outils SEO (MCP, Ahrefs, Copilot) ?",
            paragraphs: [
              "Oui, par le protocole MCP (Model Context Protocol), qui permet à un assistant IA d’interroger un outil tiers. [Ahrefs documente](https://docs.ahrefs.com/mcp/docs/introduction) un serveur MCP hébergé, disponible à partir du forfait Lite, qui se connecte à ChatGPT, à Claude, à Copilot Studio ou au Chat de Mistral.",
              "Concrètement, vous demandez à ChatGPT la liste des pages d’un concurrent citées par les IA ou les mots-clés d’une page, et il interroge l’outil pour répondre avec des données réelles. Chaque appel consomme des unités d’API de votre forfait.",
              "Pour une PME, ce branchement est utile si quelqu’un exploite déjà un outil SEO payant. Sinon, la Search Console et un relevé manuel suffisent, comme le montre notre guide pour [utiliser ChatGPT pour le SEO](/blog/utiliser-chatgpt-pour-le-seo).",
            ],
          },
          {
            title: "Comment organiser sa veille autour de ChatGPT ?",
            paragraphs: [
              "Les moteurs IA changent vite : nouveaux robots, nouvelles fonctions de recherche, nouvelles règles d’usage. Notre méthode de [veille SEO](/blog/veille-seo-methode-outils) liste les sources officielles et les outils à suivre pour ne pas optimiser sur des informations dépassées.",
            ],
          },
        ],
      },
      {
        title: "Faut-il passer par une agence de référencement ChatGPT ?",
        paragraphs: [
          "Pas forcément. [France Num](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia) rappelle qu’une TPE ou une PME peut agir seule sur les leviers de base : relevé de questions, fiche Google, avis, pages de services. Une agence devient utile quand le temps manque ou quand la concurrence impose des leviers plus techniques.",
          "Avant de signer, posez les dix questions listées par France Num : quel résultat concret attendre, sur quels moteurs et quelles questions, comment la visibilité est mesurée avant de commencer, quelles preuves de résultats passés et quels résultats ne peuvent pas être garantis.",
          "Méfiez-vous des promesses de position ou de présence systématique dans les réponses. Aucun prestataire ne contrôle les modèles, leurs mises à jour ni les contenus de vos concurrents. Notre guide pour [choisir une agence de référencement ChatGPT](/blog/agence-referencement-chatgpt-comment-choisir) détaille les critères et les signaux d’alerte.",
          "Entre faire seul et déléguer, un [consultant GEO](/blog/consultant-geo-role-missions-choisir) peut aussi cadrer la méthode, former l’équipe et auditer la situation de départ. Notre offre couvre l’audit, les pages, les sources et le suivi.",
        ],
        bullets: [
          "Exigez un relevé initial daté sur un corpus de questions validé avec vous",
          "Demandez la part de SEO déjà en place pour ne pas payer deux fois les mêmes actions",
          "Refusez toute garantie de position ou de résultat chiffré sans méthode",
        ],
      },
      {
        title: "Scénario illustratif : une PME de services qui veut être citée par ChatGPT",
        paragraphs: [
          "Le scénario suivant est illustratif : il montre une progression plausible, pas un résultat garanti. Une entreprise de rénovation énergétique de 12 salariés n’apparaît sur aucune des 25 questions testées, alors que deux concurrents régionaux sont nommés régulièrement.",
          "Semaines 1 et 2 : audit, déblocage des robots d’OpenAI dans le robots.txt, réécriture answer-first des quatre pages de services, ajout des données Schema.org LocalBusiness et FAQ.",
          "Semaines 3 à 5 : création de trois pages de zone, collecte de 15 avis clients, inscription cohérente sur quatre annuaires professionnels, et un article de fond sur les aides à la rénovation.",
          "Semaines 6 à 8 : l’entreprise est nommée sur 6 des 25 questions, surtout les questions locales, et son site est cité en source sur 3 d’entre elles. Les requêtes nationales restent dominées par les grands acteurs.",
        ],
        bullets: [
          "Les premiers signaux arrivent sur les questions locales et précises",
          "Les questions génériques demandent plusieurs mois de sources externes",
          "Le suivi hebdomadaire permet de relier chaque action à un résultat",
        ],
      },
      {
        title: "Ce qu’il faut retenir",
        paragraphs: [
          "Se référencer sur ChatGPT ne demande pas d’outil miracle, mais une méthode suivie dans la durée. Voici l’essentiel à garder en tête avant de vous lancer.",
        ],
        bullets: [
          "ChatGPT s’appuie sur des moteurs de recherche tiers et sur les sites qu’il peut lire : vérifiez que OAI-SearchBot n’est pas bloqué",
          "Aucune inscription ne fait apparaître votre site dans les réponses : la visibilité se construit par des pages answer-first, des données structurées et des sources externes cohérentes",
          "Depuis le 10 novembre 2026, Business Hub permet de réclamer sa fiche entreprise, de corriger ses informations et de lire ses mentions sur 28 jours, sans garantie de recommandation",
          "Votre positionnement sur ChatGPT se lit en fréquence de mention, complétée par le rapport IA de la Search Console et les statistiques de Business Hub",
          "Le SEO reste la base, le GEO ajoute l’entité, les sources et le suivi des questions clients",
          "Mesurez une fréquence de mention sur un jeu fixe de questions, chaque semaine, jamais une réponse isolée",
          "Les résultats arrivent d’abord sur les questions locales et précises, en quelques semaines, puis s’élargissent avec les sources",
          "Un [audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia) fixe le point de départ et les priorités, et notre offre couvre la mise en place",
        ],
      },
    ],
    faqItems: [
      {
        question: "Comment se référencer sur ChatGPT ?",
        answer:
          "Il faut rendre votre entreprise claire, crédible et citable grâce à des pages structurées, des contenus answer-first, des données Schema.org, des sources externes cohérentes et un suivi régulier des prompts clients.",
      },
      {
        question: "Peut-on garantir d’apparaître dans ChatGPT ?",
        answer:
          "Non. On peut améliorer fortement les signaux qui aident ChatGPT à comprendre et citer votre marque, mais aucune apparition ne peut être garantie sur toutes les requêtes.",
      },
      {
        question: "Le SEO aide-t-il à être cité dans ChatGPT ?",
        answer:
          "Oui. Un bon SEO améliore la structure, la clarté et la qualité de vos pages. Le GEO prolonge ensuite ce travail vers la citation dans les moteurs IA.",
      },
      {
        question: "Combien de temps faut-il pour être visible dans ChatGPT ?",
        answer:
          "Cela dépend de l’état de votre site, de la clarté de votre marque, de vos sources externes et de la concurrence. Les premiers signaux peuvent évoluer en quelques semaines, mais le travail se construit dans la durée.",
      },
      {
        question: "ChatGPT utilise-t-il uniquement le site officiel d’une entreprise ?",
        answer:
          "Non. ChatGPT peut s’appuyer sur plusieurs sources : site officiel, annuaires, profils, médias, avis, plateformes et contenus tiers.",
      },
      {
        question: "Quelle différence entre référencement ChatGPT, SEO IA et GEO ?",
        answer:
          "Le référencement ChatGPT cible la visibilité dans ChatGPT. Le SEO IA élargit le sujet aux moteurs de réponse. Le GEO désigne plus largement le travail qui aide une marque à être comprise, citée et recommandée par les IA.",
      },
      {
        question: "Faut-il autoriser les robots d’OpenAI pour apparaître dans ChatGPT ?",
        answer:
          "Oui pour OAI-SearchBot, le robot utilisé par la recherche dans ChatGPT. Vous pouvez bloquer GPTBot, lié à l’entraînement des modèles, sans perdre votre visibilité dans ChatGPT search : les deux réglages sont indépendants et une modification est prise en compte en une journée environ.",
      },
    ],
  },
  "veille-concurrentielle-seo-ia-serp-locales": {
    slug: "veille-concurrentielle-seo-ia-serp-locales",
    title: "Veille concurrentielle SEO & IA : suivre vos concurrents",
    seoTitle: "Veille concurrentielle SEO & IA : suivre vos concurrents",
    description:
      "Découvrez comment suivre vos concurrents sur Google, ChatGPT, Gemini, Perplexity et les SERP locales pour identifier qui capte la demande avant vous.",
    date: "11 mai 2026",
    dateModified: "12 juin 2026",
    readingTime: "11 min",
    category: "SEO / GEO",
    articleSection: "Veille concurrentielle SEO et IA",
    keywords: [
      "veille concurrentielle SEO",
      "veille concurrentielle IA",
      "analyse concurrents SEO",
      "SERP locales",
      "concurrents visibles ChatGPT",
      "concurrents visibles Google",
      "monitoring SEO GEO",
    ],
    faqTitle: "FAQ sur la veille concurrentielle SEO et IA",
    quickAnswer: {
      question: "Pourquoi suivre aussi vos concurrents dans les IA ?",
      answer:
        "Vos concurrents ne gagnent plus seulement dans Google. Ils peuvent aussi être cités dans ChatGPT, Gemini, Perplexity, Google AI Overviews et les SERP locales. Une veille SEO / GEO permet d’identifier qui capte la demande avant vous et pourquoi.",
    },
    contextualLinks: [
      { label: "Agence SEO / GEO à Nantes", href: "/" },
      { label: "Référencement ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
      { label: "Google AI Overviews", href: "/blog/google-ai-overviews-entreprises-comprendre" },
      { label: "Comment se référencer sur ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
      { label: "Audit SEO / GEO", href: "/blog/audit-seo-geo-visibilite-ia" },
    ],
    bodyCta: {
      intro: "Si vous voulez savoir qui prend votre place dans Google, ChatGPT, Gemini ou les SERP locales, vous pouvez demander un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "comment-se-referencer-sur-perplexity",
      "google-ai-overviews-entreprises-comprendre",
      "apparaitre-chatgpt-client-cherche-entreprise",
    ],
    intro:
      "Vos concurrents ne se surveillent plus seulement dans Google. Il faut aussi regarder qui apparaît dans ChatGPT, Gemini, Perplexity, Google AI Overviews et les résultats locaux. Sans cette lecture élargie, vous risquez de manquer les marques qui captent déjà la demande avant vous.",
    sections: [
      {
        title: "Pourquoi la veille SEO classique ne suffit plus",
        paragraphs: [
          "La veille SEO classique suit surtout les positions Google. Elle reste utile, mais elle ne montre pas qui est cité dans les moteurs IA ni comment la recommandation évolue avant le clic.",
          "Aujourd’hui, un concurrent peut être peu visible dans Google tout en étant souvent cité dans ChatGPT, Gemini ou Perplexity sur des requêtes comparatives. C’est pour cela qu’une veille SEO / GEO est devenue plus pertinente qu’une veille uniquement centrée sur les SERP classiques.",
        ],
        bullets: [
          "Positions Google",
          "Présence dans les AI Overviews",
          "Citations dans les moteurs IA",
        ],
      },
      {
        title: "Comment savoir si vos concurrents sont mentionnés dans les réponses IA ?",
        paragraphs: [
          "Pour savoir si vos concurrents sont mentionnés dans les réponses IA, posez à ChatGPT, Perplexity et Gemini les questions que vos clients posent réellement, en navigation privée. Relevez les marques citées, leur ordre d’apparition et les sources utilisées. Répétez le test chaque mois pour suivre l’évolution de votre visibilité. La méthode détaillée, avec les indicateurs à noter et les outils qui automatisent le relevé, est dans [suivre sa visibilité dans ChatGPT, Perplexity et Gemini](/blog/suivre-visibilite-chatgpt-ia).",
          "La méthode la plus fiable reste le test manuel. Ouvrez ChatGPT, Perplexity et Gemini sans être connecté à un compte, ou en navigation privée, pour limiter l’influence de votre historique. Posez ensuite les questions qu’un client poserait avant d’acheter.",
          "Quelques exemples de prompts à tester : « quel est le meilleur [votre service] à [votre ville] ? », « quelle entreprise recommandes-tu pour [le problème que vous résolvez] ? », « compare [votre marque] et [votre concurrent] ». Adaptez les formulations à votre secteur : un hôtel testera « où dormir à [ville] », un e-commerçant « quel [produit] choisir ».",
          "Notez chaque résultat dans un tableau de suivi : la requête testée, l’IA interrogée, les marques citées, votre présence ou absence, et les sources mentionnées dans la réponse. Les réponses des IA varient d’une session à l’autre : testez chaque prompt deux ou trois fois avant de tirer une conclusion.",
          "Ce relevé mensuel suffit pour détecter les tendances : un concurrent qui apparaît de plus en plus souvent, une source qui revient systématiquement, ou une question sur laquelle aucune marque locale n’est encore citée, c’est-à-dire une opportunité.",
        ],
      },
      {
        title: "Pourquoi vos concurrents apparaissent plus que vous dans les réponses IA ?",
        paragraphs: [
          "Vos concurrents apparaissent plus dans les réponses IA parce qu’ils sont présents dans les sources que ChatGPT, Perplexity et Gemini consultent : avis, annuaires, comparatifs, médias et fiches locales. Un site seul ne suffit pas. Les IA citent les marques décrites clairement et de façon cohérente sur plusieurs sources externes.",
          "Quatre raisons expliquent la plupart des écarts de visibilité IA. La première : la présence dans les sources externes. Les moteurs IA construisent leurs réponses à partir d’avis clients, d’annuaires, d’articles comparatifs et de fiches locales. Un concurrent bien couvert par ces sources sera cité, même avec un site moins bon que le vôtre.",
          "La deuxième : la structure du contenu. Les pages qui répondent directement aux questions, avec une réponse claire dès les premières lignes, sont plus facilement reprises par les IA que les pages purement commerciales.",
          "La troisième : la cohérence de l’entité. Nom, adresse, description et activité doivent être identiques partout : site, Google Business Profile, annuaires, réseaux. Une entité floue ou contradictoire est moins citée.",
          "La quatrième : le volume d’avis et de mentions. Les IA s’appuient sur ce que les autres disent de vous. Une marque dont personne ne parle en dehors de son propre site reste invisible dans les réponses générées.",
        ],
      },
      {
        title: "Ce qu’il faut surveiller sur Google",
        paragraphs: [
          "Sur Google, il faut suivre les requêtes business prioritaires, les pages qui remontent, les concurrents présents dans les résultats organiques et les signaux locaux qui influencent la demande.",
          "La présence dans le local pack, Google Maps ou une AI Overview peut changer la répartition de la visibilité, même si vos positions traditionnelles restent stables.",
        ],
        bullets: [
          "Positions sur les requêtes cœur de business",
          "Présence dans les AI Overviews",
          "Concurrents visibles dans le local pack",
          "Pages concurrentes qui répondent mieux",
        ],
      },
      {
        title: "Ce qu’il faut surveiller dans ChatGPT, Gemini et Perplexity",
        paragraphs: [
          "Dans les moteurs IA, le sujet n’est plus seulement le classement, mais la citation. Il faut observer quelles marques sont nommées, comment elles sont décrites et quelles sources semblent utilisées pour construire la réponse.",
          "Cette lecture permet d’identifier les concurrents cités à votre place, mais aussi les thèmes sur lesquels votre marque manque encore de clarté ou de crédibilité.",
        ],
        bullets: [
          "Prompts clients réels",
          "Marques citées dans les réponses",
          "Sources et plateformes mentionnées",
          "Comparatifs ou formulations récurrentes",
        ],
      },
      {
        title: "Pourquoi les SERP locales changent la donne",
        paragraphs: [
          "Les SERP locales restent décisives pour les PME, commerces, hôtels et services de proximité. Une requête comme “meilleur cabinet + ville” ou “agence SEO + ville” fait souvent remonter des cartes, avis, fiches et résultats locaux avant même un contenu éditorial.",
          "Cela oblige à surveiller Google Business Profile, Google Maps, les avis, les annuaires et la cohérence de votre présence locale dans une même logique de veille.",
        ],
        bullets: [
          "Google Business Profile",
          "Google Maps",
          "Local pack et avis",
          "Requêtes “meilleur + service + ville”",
        ],
      },
      {
        title: "Une méthode simple de veille concurrentielle SEO / GEO",
        paragraphs: [
          "Une bonne veille commence par les requêtes qui comptent pour votre acquisition. Ensuite, elle élargit le suivi aux variantes locales, aux prompts IA et aux sources qui reviennent le plus souvent.",
        ],
        subsections: [
          {
            title: "1. Lister les requêtes business",
            paragraphs: [
              "Commencez par les requêtes qui traduisent une intention commerciale ou comparative forte.",
            ],
          },
          {
            title: "2. Ajouter les variantes locales",
            paragraphs: [
              "Ajoutez les villes, quartiers ou zones de chalandise qui influencent réellement votre marché.",
            ],
          },
          {
            title: "3. Tester les prompts IA",
            paragraphs: [
              "Posez les mêmes questions à ChatGPT, Gemini et Perplexity pour voir si les réponses convergent ou diffèrent.",
            ],
          },
          {
            title: "4. Noter les marques citées",
            paragraphs: [
              "Identifiez les concurrents qui reviennent le plus souvent et ceux qui sont absents malgré une présence Google correcte.",
            ],
          },
          {
            title: "5. Identifier les sources utilisées",
            paragraphs: [
              "Relevez les annuaires, profils, médias, plateformes et pages qui semblent servir de base aux réponses générées.",
            ],
          },
          {
            title: "6. Comparer les contenus concurrents",
            paragraphs: [
              "Analysez les pages qui répondent mieux, plus directement ou avec plus de preuves aux mêmes questions.",
            ],
          },
          {
            title: "7. Prioriser les actions",
            paragraphs: [
              "Transformez la veille en plan d’action mensuel pour améliorer vos contenus, vos sources et votre lisibilité locale.",
            ],
          },
        ],
      },
    ],
    faqItems: [
      {
        question: "Qu’est-ce qu’une veille concurrentielle SEO ?",
        answer:
          "C’est le suivi des requêtes, positions, pages et concurrents qui captent la visibilité organique sur Google sur vos sujets business.",
      },
      {
        question: "Pourquoi surveiller aussi ChatGPT, Gemini et Perplexity ?",
        answer:
          "Parce que ces moteurs peuvent recommander des concurrents avant même le clic. Une veille SEO classique ne montre pas toujours cette couche de recommandation.",
      },
      {
        question: "Qu’est-ce qu’une SERP locale ?",
        answer:
          "Une SERP locale est une page de résultats Google influencée par la localisation, avec souvent des cartes, des fiches Google Business Profile, des avis et des résultats proches.",
      },
      {
        question: "Comment savoir quels concurrents sont cités par les IA ?",
        answer:
          "Il faut tester les prompts que vos clients posent réellement, relever les marques mentionnées et analyser les sources qui reviennent le plus souvent.",
      },
      {
        question: "À quelle fréquence faire une veille SEO / GEO ?",
        answer:
          "Un suivi mensuel est une bonne base. Certaines requêtes stratégiques ou locales peuvent aussi mériter un contrôle plus fréquent selon votre marché.",
      },
      {
        question: "Quels outils utiliser pour surveiller sa visibilité ?",
        answer:
          "Google Search Console, Google Maps, les résultats Google, les prompts manuels dans ChatGPT, Gemini et Perplexity, ainsi qu’un tableau de suivi interne, suffisent déjà à construire une veille utile.",
      },
      {
        question: "Pourquoi un concurrent invisible sur Google peut-il être cité par ChatGPT ?",
        answer:
          "Parce que les moteurs IA ne s’appuient pas uniquement sur le classement Google. Un concurrent présent dans les avis, annuaires et comparatifs peut être cité par ChatGPT, Perplexity ou Gemini même avec un site mal positionné.",
      },
    ],
  },
  "seo-ia-ecommerce-recommandation-marketplace": {
    slug: "seo-ia-ecommerce-recommandation-marketplace",
    title: "SEO IA pour e-commerce : être recommandé avant la marketplace",
    seoTitle: "SEO IA e-commerce · PulseoAI",
    description:
      "Pourquoi les marques e-commerce doivent travailler leur visibilité IA pour apparaître dans les recommandations produits, guides d’achat et comparatifs générés.",
    date: "30 avril 2026",
    readingTime: "7 min",
    category: "E-commerce",
    articleSection: "E-commerce",
    keywords: [
      "SEO IA e-commerce",
      "référencement IA e-commerce",
      "visibilité IA e-commerce",
      "ChatGPT e-commerce",
      "Google AI Overviews",
      "sources citées par les IA",
      "acquisition organique",
    ],
    quickAnswer: {
      question: "Pourquoi le SEO IA devient-il important pour l’e-commerce ?",
      answer:
        "Les clients utilisent les moteurs IA pour comparer des produits, découvrir des marques et préparer leurs achats. Le SEO IA aide une marque e-commerce à être présente dans ces recommandations avant que le client passe par Google, une marketplace ou un comparateur.",
    },
    contextualLinks: [
      { label: "Sources citées par les IA", href: "/blog/sources-citees-ia-site-ne-suffit-pas" },
      { label: "Google AI Overviews", href: "/blog/google-ai-overviews-entreprises-comprendre" },
    ],
    bodyCta: {
      intro: "Pour savoir si vos fiches, catégories et contenus apparaissent dans les recommandations IA, vous pouvez demander un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "sources-citees-ia-site-ne-suffit-pas",
      "google-ai-overviews-entreprises-comprendre",
      "seo-classique-vs-geo-acquisition-client",
      "outils-ia-pme",
    ],
    intro:
      "Les moteurs IA influencent déjà les comparatifs et les décisions d’achat. Quand un client demande quel produit choisir, quelle marque privilégier ou quel site inspire le plus confiance, les réponses IA peuvent orienter le trafic avant même qu’une marketplace n’entre dans la boucle.",
    sections: [
      {
        title: "Pourquoi l’e-commerce est directement concerné",
        paragraphs: [
          "Les comparatifs générés par les IA simplifient le choix pour l’utilisateur. Cela favorise les marques dont les produits, avis, fiches et contenus sont les plus faciles à comprendre et à citer.",
          "Une boutique peut donc perdre en visibilité sans forcément perdre ses positions Google si elle n’est jamais reprise dans les réponses IA.",
        ],
        bullets: [
          "Comparatifs générés dans ChatGPT ou Gemini",
          "Recommandations produits et guides d’achat",
          "Parcours de découverte avant la marketplace",
        ],
      },
      {
        title: "Les bons actifs à renforcer",
        paragraphs: [
          "Les fiches produits, guides d’achat, pages catégories, avis, preuves de réassurance et contenus comparatifs sont des briques majeures d’un SEO IA e-commerce.",
          "L’objectif est de faire apparaître une offre claire, crédible et utile pour les moteurs IA comme pour les clients.",
        ],
        bullets: [
          "Fiches produits claires",
          "Pages catégories orientées intention",
          "Avis et preuves de confiance",
          "Contenus comparatifs et conseils d’achat",
        ],
      },
      {
        title: "Un enjeu d’acquisition plus large que le référencement produit",
        paragraphs: [
          "Le SEO IA ne vise pas seulement à mieux classer une fiche. Il sert aussi à être recommandé dans les recherches conversationnelles, les comparatifs générés et les parcours de découverte orientés conseil.",
          "Pour une marque e-commerce, cela permet de capter une demande plus qualifiée avant que la marketplace prenne toute l’attention.",
        ],
        bullets: [
          "Moins de dépendance à la marketplace",
          "Plus de visibilité organique en amont du clic",
          "Meilleure présence dans les moteurs IA et sur Google",
        ],
      },
    ],
  },
  "sources-citees-ia-site-ne-suffit-pas": {
    slug: "sources-citees-ia-site-ne-suffit-pas",
    title: "Sources citées par les IA : pourquoi votre site ne suffit pas",
    seoTitle: "Sources citées par les IA · PulseoAI",
    description:
      "Les moteurs IA croisent votre site avec vos fiches, avis, annuaires, médias, comparatifs et contenus externes. Voici comment construire une présence crédible.",
    date: "24 avril 2026",
    readingTime: "8 min",
    category: "Citations IA",
    articleSection: "Citations IA",
    keywords: [
      "sources citées par les IA",
      "citations IA",
      "référencement IA",
      "ChatGPT",
      "Gemini",
      "Perplexity",
      "sources externes",
    ],
    quickAnswer: {
      question: "Pourquoi les sources citées sont-elles importantes en GEO ?",
      answer:
        "Les moteurs IA ne s’appuient pas seulement sur votre site. Ils croisent vos contenus avec des avis, annuaires, médias, fiches locales, comparatifs et mentions externes pour décider quelles marques citer.",
    },
    contextualLinks: [
      { label: "Schema.org pour le GEO", href: "/blog/schema-org-guide-complet-geo" },
      { label: "Le guide llms.txt", href: "/blog/llms-txt-guide-pratique" },
      { label: "Audit SEO / GEO", href: "/contact" },
    ],
    bodyCta: {
      intro: "Si vous voulez identifier les sources qui renforcent déjà votre marque et celles qui manquent encore, vous pouvez lancer un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "referencement-chatgpt-apparaitre-ia",
      "schema-org-guide-complet-geo",
      "llms-txt-guide-pratique",
      "audit-seo-geo-visibilite-ia",
    ],
    intro:
      "Beaucoup d’entreprises pensent qu’un bon site suffit pour apparaître dans les réponses IA. En pratique, les moteurs croisent plusieurs sources avant de recommander une marque. Si l’écosystème externe est faible, incohérent ou absent, la visibilité IA reste limitée.",
    sections: [
      {
        title: "Les IA cherchent de la convergence",
        paragraphs: [
          "Une réponse générée s’appuie sur ce que les moteurs peuvent recouper. Si votre site dit une chose, mais que les fiches locales, les avis et les mentions externes ne la confirment pas, votre crédibilité diminue.",
          "Les sources citées par les IA servent à valider votre existence, votre positionnement et votre pertinence sur une requête.",
        ],
        bullets: [
          "Votre site et vos pages services",
          "Profils locaux et avis",
          "Mentions externes cohérentes",
          "Comparatifs et médias sectoriels",
        ],
      },
      {
        title: "Les sources qui comptent le plus souvent",
        paragraphs: [
          "Selon les secteurs, les IA utilisent des annuaires, des avis, des plateformes locales, des médias, des comparatifs, des profils d’entreprise et des contenus spécialisés.",
          "Pour un hôtel, cela peut inclure Google Business Profile, Booking, TripAdvisor ou Foursquare. Pour une PME, cela peut être un annuaire professionnel, un média de niche ou un comparatif sectoriel.",
        ],
        bullets: [
          "Google Business Profile",
          "TripAdvisor, Booking, Foursquare",
          "Annuaires professionnels",
          "Médias, blogs et comparatifs",
        ],
      },
      {
        title: "Comment renforcer cette couche externe",
        paragraphs: [
          "Il faut identifier les sources déjà visibles, repérer les trous, harmoniser les informations clés et renforcer les mentions qui peuvent servir de preuve.",
          "Cette logique complète le travail sur le site. C’est précisément ce lien entre contenus internes et sources externes qui rend une stratégie GEO plus solide.",
        ],
        bullets: [
          "Lister les sources déjà citées",
          "Corriger les incohérences de marque",
          "Renforcer les plateformes utiles à votre secteur",
        ],
      },
    ],
  },
  "seo-classique-vs-geo-acquisition-client": {
    slug: "seo-classique-vs-geo-acquisition-client",
    title: "SEO classique vs GEO : quelles différences pour votre acquisition client ?",
    seoTitle: "SEO classique vs GEO · PulseoAI",
    description:
      "Le SEO vous positionne dans Google. Le GEO vous positionne dans les réponses générées par ChatGPT, Gemini, Claude, Perplexity et Google AI Overviews.",
    date: "14 avril 2026",
    readingTime: "6 min",
    category: "SEO / GEO",
    articleSection: "SEO / GEO",
    keywords: [
      "SEO classique vs GEO",
      "SEO / GEO",
      "référencement IA",
      "Google AI Overviews",
      "ChatGPT",
      "visibilité IA",
      "acquisition organique",
    ],
    quickAnswer: {
      question: "Quelle est la différence entre SEO classique et GEO ?",
      answer:
        "Le SEO classique vise à positionner votre site dans les résultats Google. Le GEO vise à faire citer votre marque dans les réponses générées par ChatGPT, Gemini, Claude, Perplexity et Google AI Overviews. Les deux approches se complètent.",
    },
    contextualLinks: [
      { label: "Audit SEO / GEO", href: "/contact" },
      { label: "Apparaître dans ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
    ],
    bodyCta: {
      intro: "Pour relier vos positions Google, vos citations IA et vos concurrents recommandés, vous pouvez demander un",
      linkLabel: "audit SEO / GEO",
      href: "/contact",
      outro: ".",
    },
    relatedSlugs: [
      "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini",
      "audit-seo-geo-visibilite-ia",
      "google-ai-overviews-entreprises-comprendre",
    ],
    intro:
      "Le SEO classique et le GEO répondent à la même ambition : capter une demande qualifiée. Mais ils ne travaillent pas exactement la même étape du parcours. Comprendre cette différence aide à mieux répartir ses efforts d’acquisition organique.",
    sections: [
      {
        title: "Le SEO capte la recherche classique",
        paragraphs: [
          "Le SEO vise à faire apparaître votre site dans Google quand un prospect formule une requête. Il travaille les mots clés, les pages, la structure, la qualité du contenu et la capacité à générer un clic vers votre site.",
          "C’est encore une base essentielle pour la visibilité organique de la plupart des entreprises.",
        ],
        bullets: [
          "Positions Google",
          "Pages services et contenus",
          "Maillage interne",
          "Trafic organique",
        ],
      },
      {
        title: "Le GEO intervient au niveau de la recommandation",
        paragraphs: [
          "Le GEO cherche à faire citer votre marque dans une réponse déjà formulée par une IA. Ici, le sujet n’est plus seulement d’être trouvé. Il s’agit d’être recommandé, comparé favorablement ou choisi comme option crédible.",
          "Cela implique un travail sur les prompts clients, les citations IA, les sources utilisées et la compréhension globale de votre entité. Les leviers concrets sont détaillés dans notre guide [référencement ChatGPT : comment apparaître sur toutes les IA](/blog/referencement-chatgpt-apparaitre-ia).",
        ],
        bullets: [
          "Prompts clients",
          "Citations de marque",
          "Sources citées par les IA",
          "Concurrents recommandés",
        ],
      },
      {
        title: "Pourquoi l’acquisition devient plus complète",
        paragraphs: [
          "En combinant SEO et GEO, une entreprise couvre davantage de moments de recherche. Elle peut être visible sur Google, mais aussi présente dans les réponses de ChatGPT, Gemini, Claude, Perplexity et Google AI Overviews.",
          "Cette complémentarité aide à générer une acquisition organique plus robuste et moins dépendante d’un seul canal. Le point de départ reste la mesure : un [audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia) dit où vous êtes visible, sur Google comme dans les réponses des IA, avant de choisir les actions.",
        ],
        bullets: [
          "Plus de visibilité sur Google",
          "Plus de présence dans les moteurs IA",
          "Moins de dépendance à un canal unique",
        ],
      },
    ],
  },
  "google-ai-overviews-entreprises-comprendre": {
    slug: "google-ai-overviews-entreprises-comprendre",
    title: "Google AI Overviews : ce que les entreprises doivent comprendre",
    seoTitle: "Google AI Overviews : guide entreprises",
    description:
      "Pourquoi les réponses générées de Google changent la visibilité organique, et comment adapter votre stratégie SEO.",
    date: "2 mai 2026",
    readingTime: "6 min",
    category: "Google AI",
    articleSection: "Google AI",
    keywords: [
      "Google AI Overviews",
      "SEO",
      "SEO / GEO",
      "visibilité Google",
      "visibilité IA",
      "référencement IA",
      "Google AI",
    ],
    quickAnswer: {
      question: "Pourquoi Google AI Overviews change-t-il le SEO ?",
      answer:
        "Google AI Overviews affiche des réponses générées directement dans les résultats de recherche. Pour les entreprises, cela signifie que la visibilité ne dépend plus seulement d’un classement classique, mais aussi de la capacité à être compris, cité et utilisé comme source.",
    },
    contextualLinks: [
      { label: "SEO / GEO", href: "/blog/seo-geo-rendre-entreprise-visible-google-chatgpt-gemini" },
      { label: "Audit SEO / GEO", href: "/blog/audit-seo-geo-visibilite-ia" },
      { label: "Apparaître dans ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
      { label: "Référencement Gemini", href: "/blog/comment-se-referencer-sur-gemini" },
    ],
    relatedSlugs: [
      "geo-local-guide-entreprises",
      "comment-se-referencer-sur-gemini",
      "referencement-chatgpt-apparaitre-ia",
      "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini",
      "audit-seo-geo-visibilite-ia",
      "apparaitre-chatgpt-client-cherche-entreprise",
    ],
    intro:
      "Google AI Overviews modifie la façon dont un prospect découvre une marque. Avant même le clic, Google peut synthétiser une réponse, citer quelques sources et orienter une décision. Pour une entreprise, cela change la logique du référencement naturel classique.",
    sections: [
      {
        title: "Une nouvelle étape avant la visite du site",
        paragraphs: [
          "Avec AI Overviews, l’utilisateur lit une réponse générée avant d’explorer les résultats classiques. Cela veut dire qu’une marque peut être visible sur Google mais absente de la synthèse qui influence la première impression.",
          "Le sujet n’est donc plus seulement de se positionner. Il devient aussi essentiel d’être compris comme une source pertinente dans le résumé affiché par Google.",
        ],
        bullets: [
          "Réponse synthétique avant le clic",
          "Moins de dépendance au seul classement organique",
          "Plus d’importance pour les sources citées",
        ],
      },
      {
        title: "Quels contenus remontent plus facilement",
        paragraphs: [
          "Google valorise les pages claires, utiles, bien structurées et alignées avec l’intention de recherche. Les FAQ, comparatifs, guides et pages services solides deviennent des supports importants pour apparaître dans AI Overviews.",
          "Les données structurées, la cohérence éditoriale et les sources externes crédibles renforcent aussi la probabilité d’être cité dans une réponse générée.",
        ],
        bullets: [
          "Pages services explicites",
          "FAQ et comparatifs utiles",
          "Données structurées propres",
          "Sources externes cohérentes",
        ],
      },
      {
        title: "Ce que cela implique pour votre stratégie SEO",
        paragraphs: [
          "Il faut travailler un SEO plus lisible, plus explicite et plus orienté réponse. Cela veut dire des contenus qui répondent directement aux questions, une hiérarchie éditoriale nette et une entité bien comprise.",
          "Chez PulseoAI, nous intégrons AI Overviews dans une stratégie SEO / GEO globale pour améliorer à la fois la visibilité Google et la capacité à être cité par les moteurs IA.",
        ],
        bullets: [
          "Répondre directement aux requêtes",
          "Structurer les pages pour Google et les IA",
          "Suivre les sources et les concurrents cités",
        ],
      },
    ],
  },
};

/**
 * Ordre de la page /blog, tâche Semchat du 4 décembre 2026 : les articles sur les
 * agents IA d'abord (blocs A, B, C), puis les ressources visibilité Google et IA (bloc D).
 * Un slug introuvable fait échouer le build, pour ne jamais publier de lien cassé.
 */
const blogSectionPlan: Array<{
  id: string;
  title: string;
  /** Libellé court dans la navigation entre blocs, si différent du titre. */
  navLabel?: string;
  mark: string;
  /** Phrase sous le titre du bloc. */
  intro?: string;
  slugs: string[];
}> = [
  {
    id: "par-ou-commencer",
    title: "Par où commencer",
    mark: "commencer",
    slugs: [
      "agent-ia-sur-mesure-pme",
      "agence-agents-ia-comment-choisir-prestataire",
      "agent-ia-vs-chatbot-difference-pme",
      "combien-coute-agent-ia-pme",
      "premier-agent-ia-quelle-tache-confier",
      "agent-ia-ou-embauche-pme",
    ],
  },
  {
    id: "un-agent-par-fonction",
    title: "Un agent par fonction",
    mark: "fonction",
    slugs: [
      "agent-ia-prospection-commerciale-pme",
      "agent-ia-service-client-pme",
      "agent-ia-telephonique-pme",
      "agent-vocal-ia-transfert-conseiller-humain-comparer",
      "agent-ia-outlook-gestion-emails-pme",
      "agent-ia-comptabilite-pme",
      "agent-ia-recrutement-pme-trier-candidatures",
      "agent-ia-artisan-devis-relances",
    ],
  },
  {
    id: "secteurs-cadre-budget",
    title: "Secteurs, cadre et budget",
    mark: "budget",
    slugs: [
      "agent-ia-restaurant-reservations-avis",
      "agent-ia-agence-immobiliere-contacts-visites",
      "agent-ia-rgpd-ai-act-pme",
      "cout-integration-ia-pme-budget",
      "agent-ia-whatsapp-business-pme",
      "comment-utiliser-ia-entreprise",
      "outils-ia-pme",
      "dots-openai-agents-ia-pme",
    ],
  },
  {
    id: "ressources",
    title: "Ressources : visibilité Google et IA",
    navLabel: "Ressources",
    mark: "Google et IA",
    intro:
      "Des guides techniques pour suivre la place de votre entreprise dans les réponses des IA et rendre votre site plus lisible par les moteurs : outils de mesure, balisage Schema.org, fichier llms.txt.",
    slugs: [
      "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini",
      "referencement-chatgpt-apparaitre-ia",
      "apparaitre-chatgpt-client-cherche-entreprise",
      "google-ai-overviews-entreprises-comprendre",
      "suivre-visibilite-chatgpt-ia",
      "veille-seo-methode-outils",
      "agence-referencement-chatgpt-comment-choisir",
      "referencement-local-chatgpt-apparaitre-ville",
      "suivre-visibilite-ai-mode-google",
      "outil-geo-suite-seo-ou-plateforme-dediee",
      "referencement-searchgpt-chatgpt-search",
      "chatgpt-recommande-concurrent-pourquoi",
      "etre-visible-google-ai-overviews",
      "tester-balisage-schema-org-validateur",
      "utiliser-chatgpt-pour-le-seo",
      "consultant-geo-role-missions-choisir",
      "serp-locale-definition-apparaitre",
      "schema-org-organization-baliser-entreprise",
      "etre-cite-par-chatgpt-devenir-source",
      "comment-se-referencer-sur-gemini",
      "comment-se-referencer-sur-perplexity",
      "geo-2026-pourquoi-votre-entreprise-ne-peut-plus-ignorer-les-moteurs-ia",
      "veille-concurrentielle-seo-ia-serp-locales",
      "audit-seo-geo-visibilite-ia",
      "seo-ia-ecommerce-recommandation-marketplace",
      "schema-org-guide-complet-geo",
      "sources-citees-ia-site-ne-suffit-pas",
      "seo-classique-vs-geo-acquisition-client",
      "llms-txt-guide-pratique",
      "hotel-invisible-chatgpt",
      "booking-vs-reservations-directes-geo",
      "geo-local-guide-entreprises",
    ],
  },
];

export const blogSections = blogSectionPlan.map(({ slugs, ...section }) => ({
  ...section,
  posts: slugs.filter((slug) => !isNoindexedBlogSlug(slug)).map((slug) => {
    const post = blogPosts.find((item) => item.slug === slug);
    if (!post) throw new Error(`Page /blog : article introuvable (${slug})`);
    return post;
  }),
}));

export function getNewBlogArticleBySlug(slug: string) {
  return newArticles[slug];
}

export function parseFrenchDate(date: string) {
  const [day, month, year] = date.trim().split(" ");
  return new Date(Number(year), monthMap[month], Number(day));
}

export function buildBlogArticleMetadata(article: BlogArticle) {
  // La marque est apposee par le template de titre du layout ("%s · PulseoAI").
  // On la retire donc du titre de la page pour ne pas l'afficher deux fois.
  const seoTitle = (article.seoTitle ?? article.title)
    .replace(/\s*[·|]\s*PulseoAI\s*$/u, "")
    .trim();
  const metaDescription = article.metaDescription ?? article.description;

  return {
    title: article.titleWithoutBrand ? { absolute: seoTitle } : seoTitle,
    description: metaDescription,
    openGraph: {
      title: seoTitle,
      description: metaDescription,
      url: `https://www.pulseoai.fr/blog/${article.slug}`,
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: metaDescription,
      images: ["/og-image.png"],
    },
    keywords: article.keywords,
    alternates: { canonical: `/blog/${article.slug}` },
    ...(isNoindexedBlogSlug(article.slug) && { robots: NOINDEX_ROBOTS }),
  };
}

export function getRelatedBlogPosts(currentSlug: string, explicitSlugs: string[] = [], limit = 3) {
  const currentPost = blogPosts.find((post) => post.slug === currentSlug);
  // Les articles sortis de l'index ne sont jamais proposés en lecture.
  const indexable = blogPosts.filter((post) => !isNoindexedBlogSlug(post.slug));
  const explicit = explicitSlugs
    .map((slug) => indexable.find((post) => post.slug === slug))
    .filter((post): post is BlogPostMeta => Boolean(post));

  const sameCategory = indexable.filter(
    (post) =>
      post.slug !== currentSlug &&
      post.category === currentPost?.category &&
      !explicit.some((explicitPost) => explicitPost.slug === post.slug),
  );

  const recent = [...indexable]
    .filter(
      (post) =>
        post.slug !== currentSlug &&
        !explicit.some((explicitPost) => explicitPost.slug === post.slug) &&
        !sameCategory.some((sameCategoryPost) => sameCategoryPost.slug === post.slug),
    )
    .sort((a, b) => parseFrenchDate(b.date).getTime() - parseFrenchDate(a.date).getTime());

  return [...explicit, ...sameCategory, ...recent].slice(0, limit);
}
