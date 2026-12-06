import type { BlogArticle, BlogPostMeta } from "@/lib/blog-posts";

/** Tableau simple rendu dans le corps d’un article. */
export type BlogTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

type SectionWithTable = BlogArticle["sections"][number] & {
  table?: BlogTable;
  subsections?: Array<NonNullable<BlogArticle["sections"][number]["subsections"]>[number] & { table?: BlogTable }>;
};

type ArticleWithTables = Omit<BlogArticle, "sections"> & { sections: SectionWithTable[] };

/**
 * Articles publies en septembre 2026.
 * Liens dans le texte : syntaxe [libelle](url). Un lien interne commence par /.
 * Regle de la maison : aucun chiffre sans source liee dans la meme phrase ou le meme paragraphe.
 */

const suivreVisibilite: ArticleWithTables = {
  slug: "suivre-visibilite-chatgpt-ia",
  title: "Suivre sa visibilité dans ChatGPT, Perplexity et Gemini : méthode et outils",
  seoTitle: "Suivre sa visibilité dans ChatGPT : méthode et outils",
  description:
    "Méthode avec un jeu de prompts, indicateurs, comparatif des outils 2026, suivi multi-villes et agences, GA4 et ce que mesure la Search Console.",
  date: "12 septembre 2026",
  dateModified: "22 octobre 2026",
  readingTime: "17 min",
  category: "Visibilité IA",
  articleSection: "Visibilité IA",
  keywords: [
    "suivre visibilité ChatGPT",
    "visibilité IA",
    "positionnement ChatGPT",
    "mesurer visibilité IA",
    "outil suivi ChatGPT",
    "Share of Model",
    "AI Overviews",
    "suivre présence de marque ChatGPT",
    "outil visibilité IA",
    "comparer visibilité concurrents ChatGPT",
  ],
  intro:
    "Vous avez tapé le nom de votre entreprise dans ChatGPT, vous avez vu une réponse, et vous ne savez toujours pas si vous êtes visible. C’est normal : une réponse d’IA n’est ni une position ni un classement. Elle change d’un jour à l’autre, d’un compte à l’autre, d’un moteur à l’autre. Voici comment la mesurer proprement, à la main puis avec un outil.",
  quickAnswer: {
    question: "Comment suivre sa visibilité dans ChatGPT ?",
    answer:
      "Suivre sa visibilité dans ChatGPT consiste à poser chaque semaine le même jeu de 20 à 30 questions, celles que vos clients posent réellement, puis à noter si votre entreprise est mentionnée, si votre site est cité comme source et quels concurrents apparaissent à votre place. On obtient une part de présence, comparable dans le temps et face aux concurrents, sur ChatGPT, Perplexity et Gemini. Un outil de suivi automatise le relevé, les rapports et le multi-villes ; un tableur suffit pour démarrer.",
  },
  contextualLinks: [
    { label: "suivre sa visibilité dans l’AI Mode de Google", href: "/blog/suivre-visibilite-ai-mode-google" },
    { label: "choisir entre suite SEO et plateforme GEO dédiée", href: "/blog/outil-geo-suite-seo-ou-plateforme-dediee" },
    { label: "comprendre pourquoi ChatGPT recommande un concurrent", href: "/blog/chatgpt-recommande-concurrent-pourquoi" },
  ],
  relatedSlugs: [
    "sources-citees-ia-site-ne-suffit-pas",
    "google-ai-overviews-entreprises-comprendre",
    "suivre-visibilite-ai-mode-google",
    "outil-geo-suite-seo-ou-plateforme-dediee",
  ],
  faqTitle: "FAQ : suivre sa visibilité dans les IA",
  faqItems: [
    {
      question: "Peut-on suivre sa visibilité ChatGPT gratuitement ?",
      answer:
        "Oui, avec un tableur et un jeu fixe de 20 à 30 prompts testés chaque semaine à la main. C’est suffisant pour une PME sur un marché local. La limite est le temps : dès qu’on multiplie les moteurs, les villes et les concurrents, un outil devient rentable.",
    },
    {
      question: "À quelle fréquence faut-il mesurer ?",
      answer:
        "Une fois par semaine, le même jour, avec les mêmes prompts. Une mesure isolée est un diagnostic, pas un suivi. C’est la répétition qui fait apparaître une tendance et qui permet de relier une action à un résultat.",
    },
    {
      question: "Faut-il suivre Claude, Mistral et Copilot en plus de ChatGPT ?",
      answer:
        "Commencez par ChatGPT, Perplexity et Gemini, qui couvrent l’essentiel des usages grand public en France. Ajoutez Copilot si vos clients sont en entreprise, et Mistral si votre secteur y est sensible. Chaque moteur en plus multiplie le temps de relevé.",
    },
    {
      question: "Existe-t-il une position dans ChatGPT comme sur Google ?",
      answer:
        "Non. ChatGPT ne classe pas dix résultats, il rédige une réponse dans laquelle il nomme ou non des entreprises. On mesure donc une fréquence de mention sur un jeu de prompts, pas un rang. Un outil qui vous annonce « position 3 dans ChatGPT » simplifie à l’excès.",
    },
    {
      question: "La Search Console suffit-elle pour mesurer sa visibilité IA ?",
      answer:
        "Non. Elle mesure uniquement les impressions de vos pages dans les fonctionnalités IA de Google (AI Overviews et AI Mode), sans les clics ni les requêtes. Elle ne dit rien de ChatGPT, Perplexity ou Gemini. C’est une brique du suivi, pas le suivi.",
    },
    {
      question: "Un outil peut-il mesurer la visibilité de plusieurs villes ou établissements séparément ?",
      answer:
        "Oui, à condition de construire un jeu de prompts par ville ou par établissement, avec le nom de la ville dans chaque question. Les plateformes de suivi permettent de choisir le pays et souvent la localisation simulée, puis de comparer les résultats établissement par établissement. En manuel, un onglet de tableur par ville suffit.",
    },
    {
      question: "Mon site est sur WordPress : faut-il un outil de suivi particulier ?",
      answer:
        "Non. Les outils de suivi de visibilité IA interrogent les moteurs, pas votre site, donc votre CMS n’a aucune importance. WordPress compte seulement pour la partie action : vérifier que le fichier robots.txt n’exclut pas les robots des IA, publier des pages qui répondent aux prompts et ajouter un balisage Schema.org via une extension.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce que la visibilité IA et pourquoi elle ne se mesure pas comme une position Google ?",
      paragraphs: [
        "La visibilité IA désigne la fréquence à laquelle une entreprise est nommée, recommandée ou citée comme source dans les réponses générées par un assistant comme ChatGPT, Perplexity ou Gemini. Elle se mesure sur un ensemble de questions, pas sur une requête isolée.",
        "Sur Google, une page occupe une position stable et mesurable dans une liste de dix liens. Dans une IA, il n’y a pas de liste. L’assistant rédige un texte et décide, à chaque réponse, de nommer ou non votre entreprise. La même question posée deux fois peut donner deux réponses différentes, avec des marques différentes.",
        "Trois différences rendent la mesure classique inutilisable : la réponse varie d’un compte à l’autre selon l’historique de conversation, elle varie dans le temps parce que les moteurs se mettent à jour en continu, et elle varie selon le moteur parce que chacun puise dans des sources différentes. C’est pour cela que la visibilité IA se lit comme une fréquence sur un échantillon, jamais comme un rang.",
        "Si vous n’avez jamais fait ce relevé, commencez par les vingt questions de l’étape 1 : elles donnent le point de départ. Le suivi décrit ici se fait ensuite chaque semaine, sur les mêmes questions.",
      ],
    },
    {
      title: "Comment savoir si mon entreprise apparaît dans ChatGPT ?",
      paragraphs: [
        "La méthode manuelle tient en trois étapes et fonctionne sans aucun outil payant. Elle demande une heure la première semaine, puis vingt minutes par semaine.",
      ],
      subsections: [
        {
          title: "Étape 1 : construire un jeu de 20 prompts qui ressemblent aux questions de vos clients",
          paragraphs: [
            "Le piège est de tester votre nom. Vos clients ne tapent pas votre nom, ils décrivent un besoin. Un hôtelier ne teste pas « hôtel Dupont Nantes », il teste « où dormir à Nantes près de la gare pour un week-end en famille ». Le jeu de prompts doit couvrir trois familles.",
          ],
          bullets: [
            "Les prompts de découverte : le client ne connaît personne et cherche une solution. « Quel cabinet de recrutement pour un cadre industriel à Quimper ? »",
            "Les prompts de comparaison : le client hésite entre plusieurs options. « Quelle différence entre un hôtel hybride et une auberge de jeunesse à Bordeaux ? »",
            "Les prompts de marque : le client vous connaît et vérifie. « Que vaut l’hôtel X ? Quels sont ses points faibles ? »",
          ],
        },
        {
          title: "Étape 2 : poser les mêmes prompts chaque semaine, sur trois moteurs",
          paragraphs: [
            "Ouvrez une session sans historique (fenêtre privée ou nouvelle conversation), posez chaque prompt tel quel, et notez la réponse. Faites-le sur ChatGPT, Perplexity et Gemini. Le même jour de la semaine, à la même heure, pour limiter le bruit.",
            "Un seul relevé ne vaut rien. C’est la répétition qui transforme un test en mesure. Comptez quatre relevés avant de tirer une première conclusion.",
          ],
        },
        {
          title: "Étape 3 : noter trois choses par prompt, pas une",
          paragraphs: [
            "Pour chaque prompt et chaque moteur, votre tableur contient trois colonnes : votre entreprise est-elle mentionnée (oui/non), votre site est-il cité comme source (oui/non), et quels concurrents sont nommés. La troisième colonne est souvent la plus utile : elle vous dit qui prend votre place.",
          ],
        },
      ],
    },
    {
      title: "Mention, citation, source : les trois choses à mesurer séparément",
      paragraphs: [
        "Ces trois mots sont souvent confondus, et la confusion fausse toute la lecture. Une mention, c’est votre nom dans le texte de la réponse. Une citation, c’est votre site affiché comme source cliquable à côté de la réponse. Être source, c’est fournir l’information que l’IA a utilisée pour rédiger, même sans vous nommer.",
        "Une entreprise peut être mentionnée sans être citée : l’IA la connaît de réputation mais n’a pas consulté son site. Elle peut être citée sans être mentionnée : son article sert de source à une réponse générale. Les deux situations demandent des actions différentes. La première se travaille par la notoriété et les avis, la seconde par le contenu et sa structure. Nous détaillons ce second point dans [pourquoi votre site ne suffit pas à être cité](/blog/sources-citees-ia-site-ne-suffit-pas).",
      ],
      bullets: [
        "Mention : votre nom apparaît dans la réponse. Indicateur de notoriété.",
        "Citation : votre URL apparaît dans les sources. Indicateur de confiance dans votre contenu.",
        "Source silencieuse : votre contenu est utilisé sans lien. Se repère quand la réponse reprend vos formulations ou vos chiffres.",
      ],
    },
    {
      title: "Comment connaître son positionnement sur ChatGPT ?",
      paragraphs: [
        "Le positionnement sur ChatGPT n’existe pas au sens de Google. Ce qui existe, c’est une part de présence : sur vos 20 prompts, combien de fois votre entreprise est-elle nommée ? Certains outils appellent cela le Share of Model ou la part de voix IA. Si vous êtes mentionné sur 6 prompts sur 20, votre part de présence est de 30 %.",
        "Cet indicateur se compare dans le temps et face aux concurrents, jamais dans l’absolu. Passer de 3 à 7 mentions sur 20 en deux mois est un résultat. Être à 7 sur 20 quand votre concurrent principal est à 15 est un problème. Le chiffre seul ne dit rien.",
        "Deuxième nuance : l’ordre dans lequel les entreprises sont citées dans une réponse a un sens, mais il est instable. Être cité en premier trois semaines de suite est un signal. Être cité en premier une fois ne veut rien dire.",
      ],
    },
    {
      title: "Comment suivre la présence de marque dans ChatGPT ?",
      paragraphs: [
        "La présence de marque regroupe tout ce que ChatGPT dit de vous quand il vous nomme : à quelle fréquence, dans quel ordre, avec quelles informations et à partir de quelles sources. Elle se suit avec les mêmes prompts que la visibilité, mais on y ajoute une lecture qualitative.",
        "Depuis l’arrivée de la recherche intégrée, [ChatGPT lance une recherche web dès qu’une question peut en bénéficier](https://help.openai.com/en/articles/9237897-chatgpt-search) et affiche des citations dans sa réponse. Ces citations sont la matière première du suivi de marque : elles disent d’où vient ce que l’IA raconte sur vous.",
      ],
      subsections: [
        {
          title: "Comment mesurer la visibilité de la marque sur ChatGPT ?",
          paragraphs: [
            "Cinq indicateurs suffisent pour une PME. Ils se calculent chaque semaine à partir du tableur, ou se lisent directement dans un outil de suivi. Le premier est le seul indispensable, les quatre autres expliquent ses variations.",
          ],
          bullets: [
            "Part de présence : nombre de prompts où vous êtes nommé, divisé par le nombre total de prompts testés.",
            "Taux de citation : nombre de prompts où votre site apparaît comme source cliquable, sur le total des prompts.",
            "Rang moyen de mention : quand plusieurs entreprises sont citées, à quelle place vous apparaissez en moyenne.",
            "Exactitude : les informations données sur vous (adresse, horaires, services, tarifs) sont-elles justes et à jour ?",
            "Sources dominantes : les trois pages tierces que l’IA cite le plus souvent sur vos prompts, à travailler en priorité.",
          ],
        },
        {
          title: "Comment suivre les mentions de marque par ChatGPT ?",
          paragraphs: [
            "Les prompts de marque (« que vaut l’entreprise X ? », « avis sur X », « X ou Y ? ») se traitent à part. On note la réponse complète, pas seulement oui ou non, car c’est ici que les erreurs factuelles et les comparaisons défavorables apparaissent.",
            "Relisez ces réponses une fois par mois. Une adresse obsolète, un service que vous ne proposez plus ou un concurrent présenté comme « plus abordable » sont des signaux d’action : corriger la fiche Google, la page concernée du site et les annuaires qui servent de sources.",
          ],
        },
        {
          title: "Pourquoi ChatGPT donne des réponses différentes à la même question, et comment mesurer malgré tout ?",
          paragraphs: [
            "ChatGPT génère chaque réponse à la volée. Deux personnes qui posent la même question au même moment n’obtiennent pas le même texte, et la liste des entreprises citées change d’une génération à l’autre. Ce n’est pas un bug, c’est le fonctionnement d’un modèle de langage.",
            "La parade est statistique : un prompt se relance plusieurs fois, et l’on compte la proportion de réponses qui vous citent. Les outils de suivi relancent chaque prompt quotidiennement et moyennent les résultats sur la période. En manuel, trois relances par prompt et par semaine donnent déjà un chiffre lisible.",
            "La localisation ajoute une seconde source de variation : [ChatGPT collecte une localisation générale à partir de l’adresse IP](https://help.openai.com/en/articles/9237897-chatgpt-search) et peut la transmettre aux moteurs de recherche qu’il interroge. Un prompt local testé depuis Nantes et depuis Paris peut donc donner deux réponses différentes, d’où l’intérêt de nommer la ville dans la question.",
          ],
        },
      ],
    },
    {
      title: "Comment analyser la visibilité IA de ses concurrents ?",
      paragraphs: [
        "C’est la partie la plus rentable du suivi, et la plus négligée. Votre tableur contient déjà l’information : la colonne « concurrents nommés ». Au bout de quatre semaines, comptez les occurrences. Vous obtenez la liste des trois ou quatre entreprises que les IA recommandent à votre place, et sur quels types de prompts.",
        "Ensuite, regardez pourquoi. Ouvrez les sources citées par l’IA sur ces prompts. Dans la grande majorité des cas, ce ne sont pas les sites des concurrents mais des pages tierces : annuaires, comparatifs, articles de presse locale, fiches Google, avis. Le concurrent est visible parce que des tiers parlent de lui. C’est là que se joue l’écart, et c’est exactement ce que nous décrivons dans notre méthode pour [apparaître sur ChatGPT](/blog/referencement-chatgpt-apparaitre-ia). Les six bases à vérifier avant d’agir sont résumées dans [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise).",
      ],
      subsections: [
        {
          title: "Comment comparer sa visibilité à celle de ses concurrents dans ChatGPT ?",
          paragraphs: [
            "La comparaison se fait sur le même jeu de prompts, le même moteur et la même période, sinon elle ne vaut rien. Choisissez trois concurrents au maximum : ceux que l’IA nomme le plus souvent sur vos prompts de découverte, pas ceux que vous considérez comme vos rivaux historiques.",
            "Le tableau ci-dessous montre le format minimal d’une comparaison hebdomadaire. Les chiffres sont fictifs et servent uniquement à illustrer la lecture : l’écart sur les prompts de découverte est le plus important, car ce sont ceux qui apportent de nouveaux clients.",
          ],
          table: {
            caption: "Exemple de comparaison sur 20 prompts, un moteur, une semaine (chiffres fictifs)",
            headers: ["Entreprise", "Découverte (10 prompts)", "Comparaison (6 prompts)", "Marque (4 prompts)", "Part de présence"],
            rows: [
              ["Vous", "2", "3", "4", "45 %"],
              ["Concurrent A", "7", "5", "1", "65 %"],
              ["Concurrent B", "4", "2", "0", "30 %"],
              ["Concurrent C", "1", "1", "0", "10 %"],
            ],
          },
        },
        {
          title: "Que faire quand ChatGPT recommande un concurrent à votre place ?",
          paragraphs: [
            "Ouvrez les sources citées sur ces prompts et classez-les : avis, annuaires, presse, comparatifs, site du concurrent. Chaque catégorie désigne une action différente, et dans la plupart des cas le concurrent ne fait rien de spécial, il est simplement mieux documenté par des tiers.",
            "Nous détaillons les causes les plus fréquentes et la façon d’y répondre dans [pourquoi ChatGPT recommande un concurrent](/blog/chatgpt-recommande-concurrent-pourquoi). Le suivi sert ensuite à vérifier, semaine après semaine, que l’écart se réduit.",
          ],
        },
      ],
    },
    {
      title: "Quel outil pour suivre sa visibilité dans ChatGPT, Gemini et Perplexity au même endroit ?",
      paragraphs: [
        "Dès que le jeu de prompts dépasse une trentaine de questions, ou que vous suivez plusieurs villes, la méthode manuelle prend trop de temps. Les outils ci-dessous automatisent le relevé : ils posent vos prompts chaque jour, détectent les mentions, listent les sources citées et tracent l’évolution. Les caractéristiques indiquées viennent des pages officielles des éditeurs, relues en octobre 2026 ; les tarifs changent souvent, vérifiez-les sur leur site.",
        "Le choix dépend moins du prix que de trois questions : combien de prompts et de moteurs vous suivez, combien de marques ou de villes vous gérez, et qui lira les rapports. Nous développons l’arbitrage entre suite SEO et plateforme spécialisée dans [outil GEO : suite SEO ou plateforme dédiée](/blog/outil-geo-suite-seo-ou-plateforme-dediee).",
      ],
      table: {
        caption: "Comparatif des principaux outils de suivi de visibilité IA (relu en octobre 2026)",
        headers: ["Outil", "Ce que dit la page officielle", "Pour qui"],
        rows: [
          [
            "[Qwairy](https://www.qwairy.co/pricing)",
            "Outil français. Plan Starter à 79 € HT par mois, ou 790 € HT par an, 2 500 crédits par mois (1 crédit par prompt, par moteur et par relevé), prompts illimités, 1 espace de travail. Plan Growth à 199 € par mois avec 2 espaces et 10 000 crédits.",
            "PME française qui veut un outil en français et un budget annuel connu d’avance.",
          ],
          [
            "[Peec AI](https://peec.ai/pricing)",
            "Éditeur allemand. Plan Starter : 50 prompts, 3 modèles au choix, utilisateurs illimités, relevé quotidien, 1 projet. Plan Pro : 150 prompts et 2 projets. Plan Advanced : 350 prompts, 5 projets, multi-pays et connexion Looker Studio.",
            "Équipe marketing qui suit une marque sur plusieurs moteurs avec un relevé quotidien.",
          ],
          [
            "[Profound](https://www.tryprofound.com/pricing)",
            "Essai gratuit : 50 prompts relevés chaque jour pendant 7 jours sur ChatGPT, Gemini et AI Overviews. Ensuite offre Enterprise sur devis, jusqu’à 9 moteurs suivis, et offre agence avec 400 crédits par mois et par espace client.",
            "Grands comptes et agences qui gèrent plusieurs marques et pays.",
          ],
          [
            "[Semrush](https://www.semrush.com/pricing/)",
            "Plan Starter « SEO + AI Search » à 199 $ par mois, ou 165,17 $ par mois en annuel : 50 prompts suivis chaque jour et 1 domaine pour la performance de marque dans les IA. Plan Pro+ à 299 $ par mois avec 100 prompts.",
            "Entreprise déjà équipée Semrush qui ne veut pas ajouter un outil.",
          ],
          [
            "Tableur maison",
            "Gratuit. 20 à 30 prompts, 3 moteurs, un relevé hebdomadaire, trois colonnes par ligne.",
            "TPE et PME sur un marché local, ou toute entreprise qui démarre.",
          ],
        ],
      },
      subsections: [
        {
          title: "L’outil interroge-t-il l’API d’OpenAI ou l’application que voient vos clients ?",
          paragraphs: [
            "C’est la question technique à poser avant de signer. Certains outils passent par l’API des modèles, d’autres pilotent l’interface grand public. Les deux ne donnent pas toujours les mêmes réponses, car l’application ajoute la recherche web, la localisation et des réglages propres.",
            "Pour une PME, l’enjeu est simple : ce qui compte est ce que voit un client dans l’application. Demandez à l’éditeur quelle méthode il utilise, dans quel pays les prompts sont lancés et s’il active la recherche web. Un outil honnête répond précisément.",
          ],
        },
        {
          title: "Comment recevoir des rapports automatiques sur sa visibilité IA sans interroger ChatGPT chaque semaine ?",
          paragraphs: [
            "Tous les outils du tableau relancent vos prompts sans intervention et envoient un rapport périodique par e-mail ou dans un tableau de bord. Le travail se concentre donc sur la configuration initiale : choix des prompts, des concurrents, des moteurs et des villes.",
            "Comptez une demi-journée pour configurer correctement un compte, puis une heure par mois pour lire le rapport et décider des actions. Un outil qui demande plus de temps que cela après sa mise en place est mal paramétré, en général parce que le jeu de prompts est trop large ou trop vague.",
          ],
        },
      ],
    },
    {
      title: "Comment mesurer sa visibilité IA pour plusieurs villes ou plusieurs établissements ?",
      paragraphs: [
        "Une entreprise qui possède plusieurs agences, cabinets ou magasins ne peut pas se contenter d’un jeu de prompts national. Les IA répondent localement : la question « quel plombier à Rennes ? » et la question « quel plombier à Brest ? » mobilisent des sources différentes et citent des entreprises différentes.",
        "La méthode consiste à dupliquer le jeu de prompts de découverte pour chaque ville, en nommant la ville dans la question, et à tenir une part de présence par établissement. Dix prompts par ville suffisent au départ. Un onglet de tableur par ville, ou un projet par établissement dans l’outil.",
        "Les plateformes du comparatif gèrent cette dimension différemment : Qwairy annonce une couverture de plus de 240 pays et 45 langues sur sa [page tarifaire](https://www.qwairy.co/pricing), Peec AI réserve le multi-pays à son plan Advanced selon sa [grille](https://peec.ai/pricing). Vérifiez que la localisation simulée descend bien à la ville, pas seulement au pays.",
        "La lecture par établissement révèle souvent un déséquilibre : un site visible dans la ville du siège et invisible ailleurs. La cause est presque toujours la même, une fiche Google et des pages locales incomplètes pour les établissements secondaires. Notre guide sur le [référencement local dans ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville) et le [GEO local](/blog/geo-local-guide-entreprises) détaillent les actions.",
      ],
    },
    {
      title: "Quelle plateforme pour une agence qui suit la visibilité de plusieurs clients ?",
      paragraphs: [
        "Une agence a trois besoins qu’une PME n’a pas : suivre des centaines de prompts répartis sur plusieurs marques, isoler les données de chaque client, et montrer l’évolution dans un rapport que le client comprend sans explication. Le critère déterminant devient donc le nombre d’espaces de travail et la qualité de l’export.",
        "Sur ce point, les pages tarifaires sont explicites. Qwairy propose 2 espaces de travail en plan Growth et 5 en plan Business d’après sa [grille](https://www.qwairy.co/pricing), Peec AI va jusqu’à 5 projets avec connexion Looker Studio en plan Advanced selon sa [page de prix](https://peec.ai/pricing), et Profound affiche une offre agence à 400 crédits par mois et par espace client sur sa [page tarifaire](https://www.tryprofound.com/pricing).",
        "Le rapport client idéal tient sur une page : part de présence par moteur, évolution sur huit semaines, trois concurrents, trois sources à travailler et les actions du mois. C’est ce qu’il faut exiger d’une [agence de référencement ChatGPT](/blog/agence-referencement-chatgpt-comment-choisir) avant de signer.",
      ],
      bullets: [
        "Un espace ou un projet par client, jamais plusieurs marques mélangées dans le même jeu de prompts.",
        "Des prompts validés avec le client, dans ses mots, et figés pour au moins huit semaines.",
        "Un export ou un tableau de bord partageable, pour que le client voie la tendance sans se connecter à l’outil.",
        "Une relecture humaine des réponses de marque chaque mois, que l’outil ne fait pas à votre place.",
      ],
    },
    {
      title: "Comment relier la visibilité IA au trafic réel dans Google Analytics 4 ?",
      paragraphs: [
        "La mesure de présence dit si l’IA parle de vous. Elle ne dit pas si des clients cliquent. Pour cela, Google Analytics 4 dispose désormais d’un canal dédié : d’après la [documentation du groupe de canaux par défaut](https://support.google.com/analytics/answer/9756891), le canal « AI Assistant » regroupe les visiteurs venus de sources comme ChatGPT, Gemini, Deepseek, Copilot ou Grok, et exclut les AI Overviews et l’AI Mode de Google.",
        "Concrètement, ouvrez le rapport d’acquisition de trafic, filtrez sur ce canal et regardez les pages d’atterrissage. Vous obtenez la liste des pages que les IA font cliquer, à rapprocher des pages citées dans vos relevés. Quand une page est citée sans générer de visites, c’est souvent que la réponse de l’IA suffit au client, ou que le lien est mal positionné.",
        "Ce trafic mérite d’être suivi à part, car il ne se comporte pas comme le trafic Google classique. Dans son [étude sur le trafic issu de la recherche IA](https://www.semrush.com/blog/ai-search-seo-traffic-study/) publiée le 21 juillet 2025, Semrush estime qu’un visiteur venu d’un moteur IA hors Google vaut en moyenne 4,4 fois un visiteur organique classique. Côté Google, la [documentation sur les fonctionnalités IA](https://developers.google.com/search/docs/appearance/ai-features) indique que les clics issus de pages avec AI Overviews sont de meilleure qualité, avec un temps passé plus long sur le site.",
        "Le tableau de bord complet d’une PME tient donc en trois lignes par semaine : part de présence sur les prompts, impressions IA dans la Search Console, visites du canal AI Assistant dans GA4. Les trois ne bougent pas en même temps, et c’est normal : la présence précède les impressions, qui précèdent les visites.",
      ],
    },
    {
      title: "Que mesure la Search Console sur AI Overviews et AI Mode ?",
      paragraphs: [
        "Depuis le 3 juin 2026, Google propose dans la Search Console un rapport dédié aux performances dans l’IA générative, d’abord réservé à un sous-ensemble de sites puis [déployé à tous les sites le 31 août 2026](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports). Il isole les apparitions de vos pages dans les AI Overviews, l’AI Mode et les fonctionnalités génératives de Discover.",
        "Ce rapport donne cinq dimensions : les impressions, les pages concernées, les pays, les appareils et les dates, avec une granularité qui descend à l’heure, comme l’indique la [documentation officielle du rapport](https://support.google.com/webmasters/answer/16984139). Il ne donne ni les clics, ni les requêtes qui ont déclenché l’apparition. Vous savez qu’une page a nourri une réponse IA, vous ne savez pas laquelle ni si quelqu’un a cliqué.",
        "Pour un site français, ce rapport a pris du sens le 22 juillet 2026, date à laquelle [Google a déployé les AI Overviews et l’AI Mode en France](https://www.abondance.com/20260722-2640402-lancement-officielle-ai-overviews-france.html), deux ans après les États-Unis. Nous expliquons ce que cela change dans notre article sur [Google AI Overviews pour les entreprises](/blog/google-ai-overviews-entreprises-comprendre).",
        "Retenez la limite : la Search Console mesure Google, et seulement Google. Pour ChatGPT, Perplexity et Gemini, il n’existe aucun rapport officiel. C’est précisément pour cela que le jeu de prompts reste indispensable.",
        "Pour l’AI Mode, le mode conversationnel de Google, la lecture demande une méthode à part : dans le rapport Performances classique, ces apparitions sont comptées dans le type de recherche « Web », mélangées à la recherche traditionnelle, comme l’indique la [documentation de Google sur les fonctionnalités IA](https://developers.google.com/search/docs/appearance/ai-features). Nous l’avons détaillée dans [suivre sa visibilité dans l’AI Mode de Google](/blog/suivre-visibilite-ai-mode-google). La même documentation précise qu’aucune exigence supplémentaire ni fichier spécifique n’est nécessaire pour y apparaître.",
      ],
    },
    {
      title: "Comment être visible sur ChatGPT une fois la mesure en place ?",
      paragraphs: [
        "Le suivi n’a d’intérêt que s’il déclenche des actions. Après quatre relevés, vous savez sur quels prompts vous êtes absent, qui apparaît à votre place et quelles sources le portent. La suite consiste à travailler ces sources, puis à vérifier l’effet dans les relevés suivants.",
        "L’enjeu n’est plus marginal : d’après le [Baromètre du numérique 2026 de l’Arcep](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html), 48 % de la population utilise l’IA générative, soit 15 points de plus en un an. Une part croissante de vos prospects pose donc ses questions à une IA avant de taper quoi que ce soit dans Google.",
      ],
      subsections: [
        {
          title: "Comment améliorer votre présence si vous n’apparaissez pas ?",
          paragraphs: [
            "Commencez par la base technique : OpenAI indique sur sa [page consacrée à ses robots](https://developers.openai.com/docs/bots) que les sites qui bloquent OAI-SearchBot ne sont pas affichés dans les réponses de recherche de ChatGPT, et recommande de l’autoriser dans le fichier robots.txt. Un site bloqué ne peut pas être cité, quelle que soit la qualité de son contenu.",
            "Ensuite, répondez aux prompts de découverte sur votre site avec des pages claires, une question par page, et renforcez les tiers qui servent de sources : fiche Google, avis, annuaires de référence, presse locale. Les six bases sont détaillées dans [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise) et les leviers avancés dans [apparaître sur ChatGPT et toutes les IA](/blog/referencement-chatgpt-apparaitre-ia).",
          ],
          bullets: [
            "Autoriser OAI-SearchBot et les robots des autres moteurs IA dans robots.txt, puis vérifier que les pages clés répondent en 200.",
            "Publier une page par prompt de découverte, avec une réponse directe dans les 60 premiers mots.",
            "Compléter la fiche Google et obtenir des avis récents, car ce sont les sources locales les plus citées.",
            "Obtenir une mention dans un annuaire ou un média que l’IA cite déjà sur vos prompts.",
            "Refaire le relevé quatre semaines plus tard, sans changer les prompts, pour mesurer l’effet.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : un hôtel suit sa visibilité pendant huit semaines",
      paragraphs: [
        "Le cas ci-dessous est un scénario type, construit pour montrer ce qu’un suivi produit concrètement. Les chiffres ne proviennent pas d’un client réel.",
        "Un hôtel indépendant de 40 chambres, en centre-ville, construit un jeu de 20 prompts : 10 de découverte (« hôtel calme près de la gare pour un déplacement pro », « où dormir avec des enfants à proximité du centre »), 6 de comparaison (« hôtel X ou hôtel Y pour un séjour de deux nuits ») et 4 de marque. Il relève chaque lundi sur ChatGPT, Perplexity et Gemini.",
        "Semaine 1 : l’hôtel est mentionné sur 3 prompts sur 20 dans ChatGPT, 4 dans Perplexity, 2 dans Gemini. Son site n’est cité comme source nulle part. Deux concurrents reviennent sur plus de la moitié des prompts de découverte. Les sources citées sont des pages d’avis et un article de presse locale qui parle des deux concurrents.",
        "Semaines 2 à 4 : l’hôtel complète sa fiche Google, répond aux avis en retard, ajoute sur son site une page qui répond aux questions des prompts de découverte (accès depuis la gare, chambres familiales, parking). Aucun changement mesurable sur les trois premiers relevés, ce qui est attendu.",
        "Semaines 5 à 8 : la page dédiée commence à apparaître comme source dans Perplexity sur 3 prompts. Les mentions passent à 6 sur 20 dans ChatGPT, 8 dans Perplexity, 4 dans Gemini. Un des deux concurrents reste devant sur les prompts de comparaison. Le suivi montre la prochaine action : obtenir une mention dans un média local ou un comparatif, puisque c’est ce qui porte le concurrent.",
        "Ce qui compte dans ce scénario n’est pas le niveau atteint, c’est la lecture : sans relevé hebdomadaire, l’hôtel n’aurait vu ni le délai de quatre semaines avant le premier effet, ni la source exacte de l’avance du concurrent.",
      ],
    },
    {
      title: "Les erreurs qui faussent la mesure",
      paragraphs: [
        "La plupart des suivis échouent sur des détails de méthode, pas sur l’outil.",
      ],
      bullets: [
        "Tester avec son compte habituel : l’historique de conversation oriente les réponses. Utilisez une session vierge.",
        "Tester son nom au lieu du besoin du client : vous mesurez votre notoriété, pas votre capacité à être recommandé.",
        "Conclure sur un seul relevé : la variabilité entre deux réponses identiques est trop forte. Quatre relevés minimum.",
        "Ne suivre que ChatGPT : Perplexity cite beaucoup plus de sources, Gemini s’appuie sur l’index Google. Les trois se comportent différemment.",
        "Changer les prompts en cours de route : un prompt modifié casse la série. Ajoutez, ne remplacez pas.",
        "Lire les impressions IA de la Search Console comme du trafic : ce sont des apparitions, pas des visites.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "La visibilité IA se mesure en fréquence de mention sur un jeu de prompts, jamais en position.",
        "Trois indicateurs distincts : mention, citation, source. Trois actions différentes.",
        "Un tableur, 20 prompts, 3 moteurs, un relevé par semaine suffisent pour démarrer.",
        "La colonne « concurrents nommés » est la plus utile : elle désigne la prochaine action.",
        "La Search Console mesure Google uniquement, en impressions, sans clics ni requêtes.",
        "Comptez quatre à huit semaines entre une action et son effet mesurable dans les réponses.",
        "Multi-villes et agences : un jeu de prompts par ville ou par client, un espace de travail par marque, jamais de mélange.",
        "Le canal « AI Assistant » de GA4 complète le suivi : il montre quelles pages les IA font réellement cliquer.",
        "Un site qui bloque OAI-SearchBot ne peut pas être cité dans ChatGPT : vérifiez le robots.txt avant tout le reste.",
      ],
    },
  ],
};

const agentIaSurMesure: ArticleWithTables = {
  slug: "agent-ia-sur-mesure-pme",
  title: "Agent IA sur mesure pour PME : ce qu’il fait vraiment, exemples et mise en place",
  seoTitle: "Agent IA sur mesure pour PME : exemples et mise en place",
  description:
    "Ce qu’un agent IA sur mesure fait concrètement dans une PME : relances, rendez-vous, prospection, reporting. Mise en place, outils connectés et facteurs de coût.",
  // Description Google sous 160 caractères : spec Semchat du 4 décembre 2026. Le chapô visible garde le texte ci-dessus.
  metaDescription:
    "Agent IA sur mesure pour PME : relances, rendez-vous, prospection et reporting. Voyez ce qu’il fait concrètement et comment le mettre en place.",
  date: "12 septembre 2026",
  dateModified: "12 septembre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA sur mesure",
    "agent IA pour PME",
    "agence agent IA",
    "création d’agent IA",
    "automatisation PME",
    "relances automatiques",
  ],
  intro:
    "Un agent IA sur mesure, ce n’est pas un chatbot de plus sur votre site. C’est un système qui lit vos mails, consulte votre agenda, relance vos contacts et prépare vos rendez-vous, dans vos outils actuels, sans que vous ayez à l’ouvrir. Voici ce qu’il fait réellement dans une PME, avec des cas concrets, et comment il se met en place.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA sur mesure ?",
    answer:
      "Un agent IA sur mesure est un programme construit pour une entreprise précise, connecté à ses outils (messagerie, agenda, CRM, site web), qui exécute de bout en bout une tâche répétitive : relancer une base de contacts, qualifier une demande entrante, prendre un rendez-vous, produire un reporting. Contrairement à un chatbot, il n’attend pas qu’on lui parle : il se déclenche sur un événement, comprend le contexte et agit, avec ou sans validation humaine selon le niveau de risque.",
  },
  contextualLinks: [
    { label: "notre service d’agents IA", href: "/agents-ia" },
    { label: "utiliser l’IA dans son entreprise", href: "/blog/comment-utiliser-ia-entreprise" },
    { label: "choisir ses outils IA", href: "/blog/outils-ia-pme" },
  ],
  bodyCta: {
    intro: "Vous avez une tâche répétitive en tête ?",
    linkLabel: "Décrivez-la nous en dix lignes",
    href: "/contact",
    outro: " et on vous dit en 48 heures si un agent peut la prendre.",
  },
  relatedSlugs: ["comment-utiliser-ia-entreprise", "outils-ia-pme", "hotel-invisible-chatgpt"],
  faqTitle: "FAQ : agent IA sur mesure",
  faqItems: [
    {
      question: "Combien de temps faut-il pour mettre en place un agent IA ?",
      answer:
        "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils : une semaine de cadrage, deux semaines de construction et de tests sur vos données réelles, une semaine de mise en production avec validation humaine.",
    },
    {
      question: "Faut-il des compétences techniques en interne ?",
      answer:
        "Non. Ce qu’on attend de vous, c’est de décrire la tâche telle que vous la faites aujourd’hui et de valider les premières actions de l’agent. La connexion aux outils et la maintenance sont prises en charge.",
    },
    {
      question: "Un agent IA peut-il remplacer un salarié ?",
      answer:
        "Il retire des tâches, pas des personnes. Un agent prend les relances, le tri et la préparation ; le salarié garde la relation, la décision et les cas particuliers. Dans une PME, le temps récupéré va d’abord au dirigeant.",
    },
    {
      question: "Mes données sont-elles en sécurité ?",
      answer:
        "L’agent accède uniquement aux outils et aux données nécessaires à sa tâche, avec des droits limités. L’hébergement, les accès et la conservation des données sont fixés au cadrage, avant toute construction.",
    },
    {
      question: "Quelle est la différence avec un outil IA prêt à l’emploi ?",
      answer:
        "Un outil prêt à l’emploi fait une tâche générique de la même façon pour tous ses clients. Un agent sur mesure suit votre processus, vos règles et vos outils. Le premier convient quand votre besoin est standard, le second quand votre façon de travailler fait la différence.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA sur mesure ?",
      paragraphs: [
        "Un agent IA sur mesure est un programme qui combine un modèle de langage, comme ceux de ChatGPT, Claude ou Mistral, avec des connexions à vos outils et des règles propres à votre entreprise, pour exécuter une tâche complète sans intervention à chaque étape. Le mot important est « complète » : l’agent ne rédige pas seulement un brouillon de mail, il lit la demande, retrouve l’historique du contact, décide de la réponse, l’envoie ou la soumet, et note ce qu’il a fait.",
        "Anthropic, l’éditeur de Claude, décrit un agent comme un système où le modèle [dirige lui-même son processus et l’usage de ses outils](https://www.anthropic.com/research/building-effective-agents), par opposition aux workflows où chaque étape est codée à l’avance. C’est cette capacité à décider de la prochaine action qui distingue un agent d’une automatisation classique.",
        "« Sur mesure » signifie que l’agent est construit pour votre processus : vos outils, vos règles de relance, votre ton, vos exceptions. C’est ce que nous proposons avec notre [service d’agents IA](/agents-ia), et c’est ce qui fait la différence avec un outil générique qui applique le même comportement à tous ses clients.",
      ],
    },
    {
      title: "Agent IA, chatbot, automatisation : quelle différence ?",
      paragraphs: [
        "Ces trois mots sont utilisés pour vendre des choses très différentes. La confusion coûte cher, parce qu’on achète un chatbot en croyant acheter un agent.",
      ],
      bullets: [
        "Un chatbot répond quand on lui parle. Il attend une question, produit une réponse, et s’arrête. Il ne se déclenche jamais seul et n’agit pas dans vos outils.",
        "Une automatisation exécute une règle fixe : si un formulaire est rempli, alors envoyer un mail. Elle est fiable sur les cas prévus et casse dès qu’un cas particulier se présente, parce qu’elle ne comprend pas le contenu.",
        "Un agent se déclenche sur un événement, lit le contenu, comprend le contexte et choisit l’action. Il gère les exceptions parce qu’il interprète au lieu de suivre une règle. C’est le seul des trois qui retire réellement une tâche de votre quotidien.",
      ],
    },
    {
      title: "À quoi sert un agent IA dans une PME ?",
      paragraphs: [
        "Les cas rentables sont toujours les mêmes, parce qu’ils réunissent trois conditions : la tâche revient souvent, l’information existe déjà quelque part, et l’erreur coûte peu. Voici les cinq que nous rencontrons le plus.",
      ],
      subsections: [
        {
          title: "Relancer une base de contacts existante",
          paragraphs: [
            "Vous avez une base de clients ou de prospects, souvent des centaines d’adresses, que personne ne relance parce que ça prend des heures. L’agent segmente la base, rédige une relance adaptée à chaque situation (ancien client, devis sans suite, contact inactif), l’envoie ou vous la soumet, et traite les réponses : il classe les intéressés, propose un créneau, écarte les refus.",
          ],
        },
        {
          title: "Prendre et confirmer des rendez-vous",
          paragraphs: [
            "Une demande arrive par mail, formulaire ou message. L’agent lit la demande, consulte l’agenda, propose des créneaux, confirme, envoie le rappel la veille et déplace le rendez-vous si le client répond qu’il a un empêchement. La tâche entière disparaît de votre journée.",
          ],
        },
        {
          title: "Qualifier les demandes entrantes",
          paragraphs: [
            "Avant que vous ouvriez un mail, l’agent a déjà retrouvé l’historique du contact, résumé la demande, estimé son urgence et préparé une réponse. Vous arrivez avec le dossier monté au lieu de le monter vous-même.",
          ],
        },
        {
          title: "Prospecter sur une cible définie",
          paragraphs: [
            "Vous décrivez la cible (secteur, zone, taille). L’agent constitue la liste, personnalise chaque message à partir du site ou de l’actualité de l’entreprise visée, envoie, et relance selon un calendrier. Vous n’intervenez que sur les réponses positives.",
          ],
        },
        {
          title: "Produire le reporting hebdomadaire",
          paragraphs: [
            "Chaque lundi, l’agent va chercher les chiffres dans vos outils (réservations, ventes, demandes, avis), les met en forme, signale ce qui sort de l’ordinaire et vous envoie une synthèse. Fini le tableur du dimanche soir.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : deux hôtels, une base email, un agent",
      paragraphs: [
        "Le cas ci-dessous est un scénario type, construit pour montrer ce qu’un agent change dans une semaine réelle. Les chiffres sont illustratifs et ne proviennent pas d’un client.",
        "Un dirigeant possède deux hôtels dans deux villes différentes. Il dispose d’une base d’environ 3 000 adresses email de clients passés et de contacts professionnels, jamais exploitée faute de temps. Chaque jour, il traite lui-même les demandes de réservation de groupe et de séminaire, entre une heure et deux heures selon la saison.",
        "L’agent est branché sur la messagerie, l’agenda et le logiciel de réservation. Il relance la base par vagues de 150 adresses par semaine, avec un message différent pour les anciens clients et pour les entreprises de la zone. Il lit les réponses, écarte les refus, et propose un créneau d’appel ou de visite aux intéressés. En parallèle, il qualifie chaque demande de groupe entrante et prépare un devis type que le dirigeant valide en deux minutes.",
        "Après quatre semaines, dans ce scénario, la base a été relancée à hauteur de 600 adresses, une trentaine de réponses ont été traitées, une dizaine de rendez-vous ont été pris sans intervention du dirigeant, et le traitement quotidien des demandes est passé d’une heure et demie à un quart d’heure de validation. L’agent n’a pas vendu une seule chambre : il a créé les conditions pour que le dirigeant vende, avec le temps qu’il n’avait plus.",
        "Ce qui compte dans ce scénario, c’est la nature du gain : ce n’est pas une prouesse technique, c’est du temps de dirigeant récupéré sur des tâches que personne ne faisait.",
      ],
    },
    {
      title: "De quoi dépend le coût d’un agent IA sur mesure ?",
      paragraphs: [
        "Le coût n’est pas lié à l’intelligence de l’agent, il est lié à la complexité de ce qu’il touche. Quatre facteurs le font varier.",
      ],
      bullets: [
        "Le nombre d’outils à connecter : une messagerie seule, ou une messagerie plus un agenda, un CRM et un logiciel métier.",
        "Le niveau d’autonomie : un agent qui prépare et soumet coûte moins qu’un agent qui exécute seul, parce que le second demande plus de garde-fous et de tests.",
        "La qualité des données de départ : une base propre s’exploite tout de suite, une base à nettoyer ajoute une étape.",
        "Le volume : relancer 300 contacts et en relancer 30 000 ne demandent pas la même infrastructure.",
      ],
    },
    {
      title: "Comment se passe la mise en place d’un agent IA ?",
      paragraphs: [
        "La mise en place suit toujours la même séquence. La durée totale se compte en semaines, pas en mois, à condition de ne traiter qu’un cas à la fois.",
      ],
      bullets: [
        "Cadrage (une semaine) : vous décrivez la tâche telle que vous la faites aujourd’hui, avec ses exceptions. On décide de ce que l’agent fait seul et de ce qu’il soumet à validation.",
        "Connexion aux outils : accès à la messagerie, à l’agenda, au CRM ou au logiciel métier, avec des droits limités à ce qui est nécessaire.",
        "Construction et tests sur vos données réelles (deux semaines) : l’agent tourne sur des cas passés, on compare ce qu’il aurait fait avec ce qui a été fait.",
        "Mise en production avec validation humaine : pendant les premières semaines, chaque action qui engage l’entreprise passe par vous avant envoi.",
        "Extension de l’autonomie : quand le taux de correction devient faible, l’agent gagne le droit d’agir seul sur les cas simples. On passe ensuite au cas suivant.",
      ],
    },
    {
      title: "À quels outils un agent IA se connecte-t-il ?",
      paragraphs: [
        "Un agent n’a de valeur que dans vos outils. La règle est simple : l’agent vient à vous, pas l’inverse. Si un projet vous demande de changer de messagerie ou de CRM pour fonctionner, ce n’est pas un agent sur mesure.",
        "Dans une PME, les connexions les plus fréquentes sont la messagerie (Gmail, Outlook), l’agenda (Google Calendar, Outlook), le CRM ou le fichier client (HubSpot, un tableur partagé), la messagerie instantanée (WhatsApp Business), le formulaire du site web et le logiciel métier : réservation pour un hôtel, devis pour un artisan, planning pour un cabinet. Nous avons détaillé comment [choisir ses outils IA sans les empiler](/blog/outils-ia-pme) : le même principe vaut pour un agent.",
      ],
    },
    {
      title: "Quels sont les principaux agents IA prêts à l’emploi, et quand préférer le sur mesure ?",
      paragraphs: [
        "Les grands éditeurs proposent des agents génériques : ChatGPT peut naviguer et exécuter des tâches, Gemini s’intègre aux outils Google, Copilot aux outils Microsoft, Claude se connecte à des services via des connecteurs. Ils sont utiles pour un usage individuel : résumer, rédiger, chercher, remplir un formulaire.",
        "Ils atteignent leur limite dès que la tâche touche votre processus : vos règles de relance, votre ton, vos exceptions, votre logiciel métier. Un agent générique ne sait pas qu’un client qui a annulé deux fois ne doit plus être relancé, ni qu’une demande de séminaire de plus de 30 personnes passe par le directeur. C’est là que le sur mesure devient nécessaire, et c’est aussi la question centrale de notre guide pour [utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise).",
      ],
    },
    {
      title: "Ce qu’un agent IA ne fait pas",
      paragraphs: [
        "La limite est aussi importante que la promesse, parce que c’est elle qui fait tenir le projet.",
      ],
      bullets: [
        "Il ne décide pas à votre place sur ce qui engage l’entreprise : un devis, un remboursement, un litige. Il prépare, vous tranchez.",
        "Il ne remplace pas une relation : un client mécontent veut une personne, pas une réponse bien tournée.",
        "Il ne corrige pas un processus mal défini : automatiser le désordre produit du désordre plus vite.",
        "Il ne fonctionne pas sans supervision les premières semaines : le taux de correction se mesure avant de lâcher la main.",
      ],
    },
    {
      title: "Où en sont les PME françaises avec les agents IA ?",
      paragraphs: [
        "Fin 2025, 55 % des TPE et PME françaises déclaraient utiliser l’IA générative, contre 31 % un an plus tôt, mais seulement 17 % en faisaient un usage régulier, selon l’étude de conjoncture de Bpifrance Le Lab publiée en janvier 2026, [relayée par IT Social](https://itsocial.fr/contenus/actualites/intelligence-artificielle-actualites-contenus/bpifrance-constate-un-basculement-des-usages-avec-55-des-tpe-pme-utilisatrices-dia-generative-fin-2025/). Dans une étude précédente auprès de 1 209 dirigeants de PME et ETI, [Bpifrance Le Lab notait que 58 % d’entre eux considèrent l’IA comme un enjeu de survie à moyen terme](https://lelab.bpifrance.fr/les-entreprises-francaises-et-l-ia-l-aube-d-une-revolution/), alors qu’une majorité n’avait pas de stratégie établie.",
        "À l’échelle mondiale, l’écart entre grandes et petites structures est net. Dans son enquête [The State of AI 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), McKinsey rapporte que 40 % des grandes entreprises (plus d’un milliard de dollars de chiffre d’affaires) déploient des agents IA à l’échelle, contre 27 % l’année précédente, et qu’un tiers seulement des organisations plus petites déploient l’IA à l’échelle de l’entreprise.",
        "Lecture pour un dirigeant de PME : l’usage individuel de ChatGPT est acquis, le passage à un système qui travaille seul reste rare. C’est exactement l’espace où un agent sur mesure crée un avantage, parce que peu de concurrents de votre taille l’ont fait.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un agent IA sur mesure exécute une tâche complète dans vos outils, il ne se contente pas de répondre.",
        "Chatbot, automatisation et agent sont trois choses différentes ; seul l’agent gère les exceptions.",
        "Les cas rentables dans une PME : relances, rendez-vous, qualification, prospection, reporting.",
        "Le coût dépend des outils connectés, de l’autonomie, des données et du volume, pas de l’intelligence du modèle.",
        "Un cas à la fois, un mois de mise en place, validation humaine au départ, autonomie gagnée ensuite.",
        "L’agent vient dans vos outils. Si on vous demande d’en changer, ce n’est pas du sur mesure.",
      ],
    },
  ],
};

const veilleSeo: ArticleWithTables = {
  slug: "veille-seo-methode-outils",
  title: "Veille SEO : méthode, sources et outils pour rester à jour",
  seoTitle: "Comment faire sa veille SEO en 2026 : méthode et outils",
  description:
    "Méthode de veille SEO en quatre temps, sources officielles, outils gratuits, et pourquoi la veille doit couvrir ChatGPT et les AI Overviews.",
  date: "16 septembre 2026",
  dateModified: "16 septembre 2026",
  readingTime: "9 min",
  category: "SEO / GEO",
  articleSection: "Veille SEO",
  keywords: [
    "veille SEO",
    "veille référencement",
    "comment faire sa veille SEO",
    "outil de veille SEO",
    "sources veille SEO",
    "veille SEO IA",
    "mises à jour Google",
  ],
  intro:
    "Une veille SEO consiste à suivre, chaque semaine, ce qui change chez Google et dans les moteurs IA, puis à vérifier l’effet sur votre propre site. La plupart des dirigeants la font mal : ils lisent trop d’articles et ne regardent jamais leur Search Console. Voici une méthode en quatre temps, des sources fiables et des outils gratuits pour tenir une veille référencement utile en moins d’une heure par semaine.",
  quickAnswer: {
    question: "Comment faire sa veille SEO ?",
    answer:
      "Faire sa veille SEO consiste à suivre quatre choses chaque semaine : les annonces officielles de Google, les mises à jour de son algorithme, les données de votre Search Console, et la visibilité de votre site dans les moteurs IA comme ChatGPT ou les AI Overviews. La méthode tient en une heure par semaine avec des outils gratuits : tableau de bord d’état de Google, Search Console, Google Alerts et lecteur RSS. L’essentiel est de relier chaque changement observé à un effet mesuré sur vos pages.",
  },
  contextualLinks: [
    { label: "suivre ses concurrents dans Google et les IA", href: "/blog/veille-concurrentielle-seo-ia-serp-locales" },
    { label: "suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
  ],
  relatedSlugs: [
    "veille-concurrentielle-seo-ia-serp-locales",
    "suivre-visibilite-chatgpt-ia",
    "google-ai-overviews-entreprises-comprendre",
  ],
  faqTitle: "FAQ : la veille SEO",
  faqItems: [
    {
      question: "Combien de temps faut-il consacrer à sa veille SEO ?",
      answer:
        "Une heure par semaine suffit pour une PME : quinze minutes sur les annonces officielles de Google, vingt minutes dans la Search Console, et le reste pour noter ce qui a changé et décider d’une action. Au-delà, vous lisez plus que vous n’agissez.",
    },
    {
      question: "Quels sont les meilleurs outils de veille SEO gratuits ?",
      answer:
        "Le tableau de bord d’état de la recherche Google pour les mises à jour, la Search Console pour vos propres données, Google Alerts pour les mentions de votre marque, et un lecteur RSS pour les blogs officiels. Ces quatre outils couvrent l’essentiel sans abonnement.",
    },
    {
      question: "Faut-il réagir à chaque mise à jour de Google ?",
      answer:
        "Non. Google recommande d’attendre au moins une semaine complète après la fin d’une mise à jour majeure avant d’analyser son site. Une baisse pendant le déploiement peut se corriger seule. On note la date, on compare quinze jours plus tard, on agit seulement si l’écart persiste.",
    },
    {
      question: "La veille SEO doit-elle inclure ChatGPT et Perplexity ?",
      answer:
        "Oui, depuis que les réponses générées apparaissent dans Google en France et que vos clients posent leurs questions à ChatGPT. Il faut ajouter à la veille un relevé régulier de vos mentions dans ces moteurs, avec un jeu fixe de questions, en plus des positions Google.",
    },
    {
      question: "Quelle différence entre veille SEO et veille concurrentielle SEO ?",
      answer:
        "La veille SEO suit les changements de l’environnement : moteurs, algorithmes, vos propres données. La veille concurrentielle SEO suit les autres acteurs : qui monte sur vos requêtes, qui est cité par les IA à votre place. Les deux se complètent et partagent les mêmes outils.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’une veille SEO ?",
      paragraphs: [
        "Une veille SEO est une routine régulière qui consiste à observer les changements des moteurs, à mesurer leur effet sur votre site, et à en tirer une action, ce qui la distingue de la lecture d’actualités.",
        "Le besoin est réel parce que Google change en permanence : en 2023, la firme indique avoir mené [plus de 700 000 expériences ayant abouti à plus de 4 000 améliorations de la recherche](https://www.google.com/search/howsearchworks/how-search-works/rigorous-testing/), soit plus de dix changements par jour.",
        "Aucune entreprise ne peut suivre ce rythme article par article, donc la veille référencement utile ne cherche pas à tout lire, elle cherche à repérer les quelques changements qui touchent réellement vos pages et vos clients.",
        "Elle est aussi la suite naturelle d’un [audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia) : l’audit donne l’état à un instant donné, la veille dit ensuite si cet état s’améliore ou se dégrade, et pourquoi.",
      ],
    },
    {
      title: "Qu’est-ce que ça veut dire SEO ?",
      paragraphs: [
        "SEO signifie Search Engine Optimization, en français optimisation pour les moteurs de recherche, c’est-à-dire l’ensemble des actions qui permettent à un site d’apparaître dans les résultats non payants de Google, Bing et des moteurs IA.",
        "Avant de suivre l’actualité du SEO, il faut savoir ce que l’on surveille, et les deux questions ci-dessous reviennent le plus souvent chez les dirigeants qui démarrent, parce qu’elles structurent la veille qui suit.",
      ],
      subsections: [
        {
          title: "Quels sont les 3 types de SEO ?",
          paragraphs: [
            "On distingue le SEO on-page, qui concerne le contenu et les balises de vos pages, le SEO off-page, qui regroupe les liens obtenus ailleurs, et le SEO technique, qui traite la vitesse et l’indexation.",
            "Une bonne veille SEO couvre les trois, parce qu’une mise à jour de Google peut toucher l’un sans toucher les autres, et qu’une baisse après une mise à jour de spam n’appelle pas la même réponse.",
          ],
        },
        {
          title: "Quels sont les 4 piliers du SEO ?",
          paragraphs: [
            "Les quatre piliers retenus par la plupart des praticiens sont la technique, le contenu, la popularité et, depuis peu, la visibilité dans les réponses IA, le pilier qui bouge le plus vite en 2026.",
            "C’est pour cela que nous traitons ensemble le SEO et le GEO dans notre offre SEO / GEO : les signaux qui font remonter une page dans Google sont ceux qui la font citer par ChatGPT.",
          ],
        },
      ],
    },
    {
      title: "C’est quoi la veille en marketing ?",
      paragraphs: [
        "En marketing, la veille désigne la collecte organisée d’informations sur un marché, ses acteurs et ses évolutions, pour prendre de meilleures décisions sur les concurrents, les clients, les technologies et la réglementation.",
        "La veille SEO en est un sous-ensemble centré sur les moteurs, avec deux branches : la veille sur l’environnement, que décrit cet article, et la veille sur les concurrents, détaillée dans notre guide de [veille concurrentielle SEO et IA](/blog/veille-concurrentielle-seo-ia-serp-locales).",
      ],
    },
    {
      title: "Comment faire sa veille SEO en pratique ?",
      paragraphs: [
        "La méthode ci-dessous tient en une heure par semaine, le même jour, dans le même ordre. Elle repose sur quatre temps qui s’enchaînent, du plus général au plus proche de votre site.",
      ],
      subsections: [
        {
          title: "Temps 1 : lire les annonces officielles, pas les commentaires",
          paragraphs: [
            "Commencez par le tableau de bord d’état de Google, qui liste chaque mise à jour de classement avec sa date : la [mise à jour majeure de mai 2026 a débuté le 21 mai et s’est déployée sur 11 jours et 21 heures](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history).",
            "Ajoutez le blog Google Search Central et sa documentation : ces deux sources suffisent pour la partie officielle, et elles évitent les interprétations hâtives publiées pendant qu’une mise à jour est encore en cours.",
          ],
        },
        {
          title: "Temps 2 : ouvrir la Search Console sur 28 jours",
          paragraphs: [
            "Comparez vos clics, impressions et position moyenne sur les 28 derniers jours face aux 28 précédents, jamais sur 7 jours : les données [sont normalement disponibles sous 2 à 3 jours](https://support.google.com/webmasters/answer/96568), et une semaine isolée ne montre que du bruit.",
            "Notez les requêtes qui perdent ou gagnent le plus d’impressions, et les pages concernées, puis élargissez : le [rapport Performances affiche par défaut les trois derniers mois](https://support.google.com/webmasters/answer/7576553), ce qui permet de repérer une tendance de fond.",
          ],
        },
        {
          title: "Temps 3 : relier chaque variation à un événement daté",
          paragraphs: [
            "Reportez sur un même calendrier les mises à jour Google, vos propres publications et les variations vues dans la Search Console : une baisse qui commence le jour d’une mise à jour majeure n’a pas la même cause qu’une baisse après une refonte.",
            "Google [recommande d’attendre au moins une semaine complète après la fin d’une mise à jour majeure](https://developers.google.com/search/updates/core-updates) avant d’analyser son site, donc la veille consiste à noter, puis à vérifier quinze jours plus tard.",
          ],
        },
        {
          title: "Temps 4 : décider d’une seule action",
          paragraphs: [
            "Terminez chaque séance par une action, une seule : réécrire une page qui décroche, corriger une erreur d’indexation, publier un contenu sur une requête qui monte, parce qu’une veille sans décision n’est que de la lecture.",
          ],
        },
      ],
    },
    {
      title: "Quelles sources suivre pour une veille SEO fiable ?",
      paragraphs: [
        "Le tableau ci-dessous classe les sources par rôle : les sources officielles disent ce qui change, les médias spécialisés disent comment le secteur le comprend, et vos propres données disent ce que cela change pour vous.",
      ],
      table: {
        caption: "Sources de veille SEO par rôle et fréquence de consultation",
        headers: ["Source", "Ce qu’on y suit", "Fréquence"],
        rows: [
          [
            "[Tableau de bord d’état Google](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)",
            "Mises à jour de classement, dates de début et de fin, durée de déploiement.",
            "Chaque semaine",
          ],
          [
            "[Documentation Google Search Central](https://developers.google.com/search/updates/core-updates)",
            "Règles officielles, recommandations après une mise à jour majeure.",
            "À chaque mise à jour",
          ],
          [
            "[Search Console](https://support.google.com/webmasters/answer/7576553)",
            "Clics, impressions, position moyenne, pages et requêtes de votre site.",
            "Chaque semaine, sur 28 jours",
          ],
          [
            "[Google Alerts](https://support.google.com/websearch/answer/4815696)",
            "Nouvelles pages qui citent votre marque, vos concurrents ou vos requêtes clés.",
            "Alerte par e-mail",
          ],
          [
            "Médias SEO francophones (Abondance, blogs d’agences)",
            "Analyse des mises à jour, cas pratiques, actualité des moteurs IA en France.",
            "Un lecteur RSS, quinze minutes par semaine",
          ],
          [
            "ChatGPT, Perplexity, Gemini",
            "Vos mentions et citations sur un jeu fixe de questions clients.",
            "Chaque semaine",
          ],
        ],
      },
    },
    {
      title: "Quels outils de veille SEO utiliser ?",
      paragraphs: [
        "Les meilleurs outils de veille SEO pour une PME sont gratuits et déjà à portée de main. Les outils payants deviennent utiles quand vous suivez plusieurs sites, plusieurs villes ou plusieurs concurrents en même temps.",
      ],
      bullets: [
        "La Search Console : la seule source qui décrit votre site tel que Google le voit. C’est l’outil de veille SEO numéro un, avant tout abonnement.",
        "Google Alerts : vous recevez un e-mail quand de nouveaux résultats apparaissent pour un sujet, avec un réglage de [la fréquence, des sources, de la langue et de la région](https://support.google.com/websearch/answer/4815696).",
        "Un lecteur de flux RSS : il regroupe les blogs officiels et les médias SEO en un seul endroit, à lire d’un bloc plutôt que dispersé dans la journée.",
        "Un outil de suivi de positions : utile dès que vous suivez plus de cinquante requêtes ou plusieurs zones géographiques.",
        "Un outil de suivi de visibilité IA, ou un simple tableur : nous comparons les deux approches dans notre méthode pour [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia).",
      ],
    },
    {
      title: "Pourquoi la veille SEO doit maintenant inclure les moteurs IA ?",
      paragraphs: [
        "Depuis le [22 juillet 2026, Google affiche les AI Overviews et le Mode IA en France](https://www.abondance.com/20260722-2640402-lancement-officielle-ai-overviews-france.html), et une partie des requêtes reçoit désormais une réponse rédigée avant les dix liens classiques.",
        "La Search Console a suivi : [depuis le 31 août 2026, le rapport dédié aux performances dans l’IA générative est déployé pour tous les sites](https://support.google.com/webmasters/answer/16984139), avec les impressions par page, pays, date et appareil, sans les clics ni les requêtes.",
        "Votre veille SEO IA doit donc ajouter deux relevés : ce rapport, et un jeu fixe de questions posées chaque semaine à ChatGPT, Perplexity et Gemini, comme nous l’expliquons dans notre guide sur [Google AI Overviews](/blog/google-ai-overviews-entreprises-comprendre).",
        "Pour une entreprise locale, cette veille IA se double d’un suivi de la fiche Google et des avis, comme nous le faisons pour nos clients de la [métropole nantaise](/).",
      ],
    },
    {
      title: "Scénario illustratif : une PME structure sa veille SEO en six semaines",
      paragraphs: [
        "Le cas ci-dessous est un scénario type, construit pour montrer ce que produit une veille tenue avec méthode, et ses chiffres sont illustratifs : ils ne proviennent pas d’un client réel.",
        "Une entreprise de services de vingt salariés reçoit l’essentiel de ses demandes par son site, et son dirigeant lit des newsletters SEO depuis deux ans sans avoir jamais ouvert la Search Console. Il bloque désormais une heure le lundi.",
        "Semaines 1 et 2 : il installe un lecteur RSS avec quatre sources, crée trois alertes Google, et relève ses 28 derniers jours. Il découvre qu’une page de service perd des impressions depuis six semaines, sans qu’il l’ait vu.",
        "Semaines 3 et 4 : le calendrier montre que la baisse a commencé la veille de la mise à jour majeure de mai. Il attend la fin du déploiement, constate que l’écart persiste, et réécrit la page en répondant directement aux questions de ses clients.",
        "Semaines 5 et 6 : les impressions de la page remontent sans revenir au niveau initial, et son relevé hebdomadaire montre que son entreprise n’est citée par aucune IA sur ses questions clients, contre deux fois sur dix pour un concurrent.",
        "Ce qui compte dans ce scénario n’est pas le rebond, qui reste modeste : six semaines de veille ont remplacé deux ans de lecture par deux décisions datées et mesurables, dont une qu’aucune newsletter n’aurait révélée.",
      ],
    },
    {
      title: "Quelles sont les limites de la veille SEO ?",
      paragraphs: [
        "La veille ne remplace ni le travail de contenu ni la technique, elle dit où regarder, pas quoi écrire, et une entreprise qui suit chaque mise à jour sans rien publier de nouveau n’avance pas.",
      ],
      bullets: [
        "Le bruit : la plupart des articles publiés pendant une mise à jour spéculent. Attendez la fin du déploiement avant de conclure.",
        "Les mises à jour silencieuses : Google indique procéder à des [mises à jour plus petites, non annoncées parce que peu perceptibles](https://developers.google.com/search/updates/core-updates). Toutes les variations n’ont pas de cause identifiable.",
        "Le délai : les données de la Search Console arrivent avec deux à trois jours de retard, et un effet de contenu se mesure sur des semaines, pas des jours.",
        "L’angle mort IA : aucun rapport officiel n’existe pour ChatGPT ou Perplexity. Le relevé manuel reste indispensable.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "La veille SEO suit quatre choses : annonces officielles, mises à jour, données de votre Search Console, visibilité dans les moteurs IA.",
        "Une heure par semaine, le même jour, avec quatre outils gratuits, suffit pour une PME.",
        "Lisez la Search Console sur 28 jours, jamais sur 24 heures ni sur 7 jours.",
        "Attendez au moins une semaine après la fin d’une mise à jour majeure avant d’analyser une variation.",
        "Depuis l’été 2026, la veille inclut les AI Overviews en France et un relevé hebdomadaire dans ChatGPT, Perplexity et Gemini.",
        "Chaque séance de veille se termine par une décision, sinon ce n’est que de la lecture.",
      ],
    },
  ],
};

const agenceReferencementChatgpt: ArticleWithTables = {
  slug: "agence-referencement-chatgpt-comment-choisir",
  title: "Agence de référencement ChatGPT : comment choisir en 2026",
  seoTitle: "Agence référencement ChatGPT : critères et questions à poser",
  description:
    "Ce qu’une agence de référencement ChatGPT fait vraiment, les critères pour la choisir, les questions à poser, les signaux d’alerte et les délais.",
  date: "16 septembre 2026",
  dateModified: "16 septembre 2026",
  readingTime: "13 min",
  category: "Visibilité IA",
  articleSection: "Visibilité IA",
  keywords: [
    "agence de référencement ChatGPT",
    "référenceur ChatGPT",
    "agence SEO ChatGPT",
    "agence GEO",
    "référencement ChatGPT",
    "consultant visibilité ChatGPT",
    "apparaître sur ChatGPT",
  ],
  intro:
    "Une agence de référencement ChatGPT promet de faire citer votre entreprise dans les réponses des assistants IA, là où vos clients posent désormais leurs questions. Le marché est jeune, les offres se ressemblent et les garanties sont parfois fantaisistes. Voici ce qu’une telle agence fait réellement, comment la choisir, quelles questions lui poser et quels délais attendre.",
  quickAnswer: {
    question: "Comment choisir une agence de référencement ChatGPT ?",
    answer:
      "Une agence de référencement ChatGPT se choisit sur quatre critères : une méthode de mesure explicite fondée sur un jeu de questions clients, un travail visible sur les sources tierces que les IA citent, un socle SEO classique solide, et l’absence de toute garantie de position. Elle doit expliquer comment ChatGPT, Perplexity et Gemini choisissent leurs sources, montrer un premier relevé avant de signer, et annoncer des résultats mesurables entre quatre et douze semaines, jamais en quelques jours.",
  },
  contextualLinks: [
    { label: "notre agence de référencement ChatGPT", href: "/" },
    { label: "apparaître sur ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
    { label: "auditer sa visibilité IA", href: "/blog/audit-seo-geo-visibilite-ia" },
  ],
  bodyCta: {
    intro: "Vous voulez comparer avec un relevé réel avant de choisir ?",
    linkLabel: "Demandez un audit de visibilité IA",
    href: "/contact",
    outro: ", vous repartez avec vos mentions actuelles et celles de vos concurrents.",
  },
  relatedSlugs: [
    "referencement-chatgpt-apparaitre-ia",
    "audit-seo-geo-visibilite-ia",
    "seo-classique-vs-geo-acquisition-client",
  ],
  faqTitle: "FAQ : agence de référencement ChatGPT",
  faqItems: [
    {
      question: "Une agence peut-elle garantir une position dans ChatGPT ?",
      answer:
        "Non. ChatGPT ne classe pas dix résultats, il rédige une réponse qui change d’une session à l’autre. Une agence sérieuse mesure une fréquence de mention sur un jeu de questions et s’engage sur une méthode et des livrables, jamais sur une position garantie.",
    },
    {
      question: "Faut-il une agence spécialisée ou une agence SEO classique ?",
      answer:
        "Les deux compétences sont nécessaires. Le socle SEO reste la base, parce que les IA s’appuient sur des index de recherche. La spécialisation apporte le travail sur les sources tierces, la structure answer-first et la mesure dans les réponses IA. Une agence qui ne maîtrise qu’un des deux vous laissera à mi-chemin.",
    },
    {
      question: "Combien de temps avant de voir des résultats ?",
      answer:
        "Comptez quatre à huit semaines pour les premières mentions sur des questions précises, et trois à six mois pour une présence stable face à des concurrents établis. Une agence qui promet des résultats en quelques jours vend autre chose que du référencement.",
    },
    {
      question: "Que doit contenir le premier livrable d’une agence ?",
      answer:
        "Un relevé de vos mentions actuelles sur un jeu de questions clients dans ChatGPT, Perplexity et Gemini, la liste des concurrents cités à votre place, les sources tierces utilisées par les IA, et un plan d’actions priorisé. Sans ce relevé initial, aucun résultat ne pourra être prouvé ensuite.",
    },
    {
      question: "Le référencement ChatGPT remplace-t-il le SEO Google ?",
      answer:
        "Non, il s’y ajoute. Google reste la première source de trafic et ses propres réponses IA sont actives en France depuis l’été 2026. Une agence de référencement ChatGPT doit traiter les deux ensemble, sinon vous gagnez d’un côté ce que vous perdez de l’autre.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’une agence de référencement ChatGPT ?",
      paragraphs: [
        "Une [agence de référencement ChatGPT](/) travaille la visibilité d’une entreprise dans les réponses des assistants IA : ChatGPT, mais aussi Perplexity, Gemini, Copilot et les réponses générées de Google. On parle aussi d’agence GEO, pour Generative Engine Optimization.",
        "L’enjeu est simple à mesurer. Le [27 février 2026, OpenAI annonçait 900 millions d’utilisateurs hebdomadaires pour ChatGPT](https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users), soit 100 millions de plus qu’en octobre 2025, selon TechCrunch.",
        "Une partie de ces utilisateurs demande à ChatGPT quel prestataire choisir, quel hôtel réserver ou quel logiciel comparer. Si votre entreprise n’est jamais nommée dans ces réponses, elle est absente d’un canal que vos concurrents commencent à occuper.",
        "Le référenceur ChatGPT ne manipule pas le modèle : il agit sur ce que le modèle lit, votre site, les sources tierces qui parlent de vous, vos données structurées et la cohérence de vos informations, périmètre de notre offre de référencement IA.",
      ],
    },
    {
      title: "Comment se faire référencer sur ChatGPT ?",
      paragraphs: [
        "Avant de choisir une agence, il faut comprendre ce qu’elle va faire, sinon vous ne pourrez ni juger sa méthode ni contrôler ses livrables. Le référencement ChatGPT repose sur trois mécanismes documentés par les éditeurs eux-mêmes.",
      ],
      subsections: [
        {
          title: "Être accessible aux robots d’OpenAI",
          paragraphs: [
            "OpenAI documente trois robots distincts : [OAI-SearchBot, utilisé pour faire apparaître des sites dans les fonctions de recherche de ChatGPT, ChatGPT-User, qui visite une page quand un utilisateur pose une question, et GPTBot, dédié à l’entraînement des modèles](https://developers.openai.com/api/docs/bots).",
            "Un site qui bloque OAI-SearchBot dans son robots.txt ne peut pas être cité dans ChatGPT. C’est la première vérification qu’une agence doit faire, et elle prend cinq minutes. Le fonctionnement complet du moteur est décrit dans notre guide du [référencement SearchGPT](/blog/referencement-searchgpt-chatgpt-search).",
          ],
        },
        {
          title: "Être présent dans les sources que les IA consultent",
          paragraphs: [
            "Perplexity explique [rechercher sur Internet des sources faisant autorité, articles, sites et revues, puis afficher des citations numérotées vers les sources d’origine](https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work). ChatGPT fonctionne de façon comparable quand il navigue.",
            "Ces sources sont rarement votre site seul : annuaires, comparatifs, presse locale, avis, fiches Google. Nous détaillons ce mécanisme dans [pourquoi votre site ne suffit pas](/blog/sources-citees-ia-site-ne-suffit-pas), et c’est ce qui distingue une vraie agence GEO d’une agence de contenu.",
          ],
        },
        {
          title: "Structurer son contenu pour être repris",
          paragraphs: [
            "Google indique qu’il [n’existe aucune exigence supplémentaire ni optimisation spéciale pour apparaître dans les AI Overviews ou l’AI Mode](https://developers.google.com/search/docs/appearance/ai-features) : les bonnes pratiques SEO restent la base.",
            "Le travail consiste donc à répondre directement aux questions, à baliser les pages en Schema.org et à rendre les informations cohérentes partout. Notre guide pour [apparaître sur ChatGPT](/blog/referencement-chatgpt-apparaitre-ia) détaille ces cinq leviers, et notre article [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise) explique ce qu’une agence doit vérifier en premier. Pour contrôler vous-même le balisage livré, notre [guide Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) liste les types utiles et les erreurs à éviter.",
          ],
        },
      ],
    },
    {
      title: "Que fait concrètement une agence de référencement ChatGPT ?",
      paragraphs: [
        "Le tableau ci-dessous liste les prestations qu’une agence de référencement ChatGPT doit être capable de décrire, avec le livrable attendu pour chacune. Une offre qui ne couvre que la première ligne est une offre SEO classique renommée.",
      ],
      table: {
        caption: "Prestations d’une agence de référencement ChatGPT et livrables attendus",
        headers: ["Prestation", "Ce qu’elle contient", "Livrable à exiger"],
        rows: [
          [
            "Audit de visibilité IA",
            "Relevé des mentions et citations sur un jeu de questions clients, dans ChatGPT, Perplexity et Gemini, face aux concurrents.",
            "Tableau de relevé daté, liste des concurrents cités, sources utilisées par les IA.",
          ],
          [
            "Socle SEO et technique",
            "Indexation, vitesse, robots.txt ouvert aux robots IA, canonical, maillage interne.",
            "Rapport de corrections avec avant et après.",
          ],
          [
            "Contenus answer-first",
            "Pages qui répondent directement aux questions que posent les clients, avec définitions, FAQ et chiffres sourcés.",
            "Pages publiées, requêtes visées, sources citées.",
          ],
          [
            "Entités et données structurées",
            "Balisage Schema.org (Organization, Service, FAQPage, LocalBusiness), cohérence nom, adresse, téléphone partout.",
            "JSON-LD validé, fiche d’identité unique de l’entreprise.",
          ],
          [
            "Sources tierces et citations",
            "Présence dans les annuaires, comparatifs, médias et fiches que les IA consultent réellement sur votre marché.",
            "Liste des sources visées, mentions obtenues, dates.",
          ],
          [
            "Suivi mensuel",
            "Relevé répété du même jeu de questions, évolution des mentions, part de présence face aux concurrents.",
            "Rapport mensuel comparable d’un mois sur l’autre.",
          ],
        ],
      },
    },
    {
      title: "Agence SEO ChatGPT, agence GEO, référenceur ChatGPT : quelle différence ?",
      paragraphs: [
        "Ces trois appellations désignent le même métier avec des accents différents, et une quatrième s’y ajoute : le consultant visibilité ChatGPT, souvent indépendant. La différence utile n’est pas dans le nom, elle est dans le périmètre couvert.",
      ],
      bullets: [
        "Agence SEO ChatGPT : une agence SEO classique qui a ajouté les moteurs IA à son offre. Solide sur la technique et les positions Google, parfois légère sur les sources tierces et la mesure IA.",
        "Agence GEO : une agence centrée sur les réponses génératives. Forte sur la mesure et les sources, à vérifier sur le socle SEO, sans lequel les IA ne trouvent rien.",
        "Référenceur ChatGPT ou consultant visibilité ChatGPT : un indépendant, souvent plus réactif et moins cher, limité par le temps disponible. Bon choix pour une PME sur un marché local.",
        "Agence SEO et GEO : la combinaison des deux, que nous pratiquons à Nantes et partout en France. Nous expliquons pourquoi les deux vont ensemble dans [SEO classique vs GEO](/blog/seo-classique-vs-geo-acquisition-client).",
      ],
    },
    {
      title: "Quelles sont les 10 meilleures agences SEO en France ?",
      paragraphs: [
        "Il n’existe aucun classement officiel des agences SEO ou GEO en France. Les listes « top 10 » publiées en ligne sont le plus souvent rédigées par une agence qui s’y place, ou par un annuaire rémunéré à l’inscription.",
        "Lisez-les comme une liste de candidats, pas comme un verdict. Un classement utile précise ses critères, la date de son relevé et sa méthode ; quand ces trois éléments manquent, la position dans la liste ne vous apprend rien.",
        "La bonne question n’est pas « quelle est la meilleure agence », mais « quelle agence prouve ses résultats sur mon marché ». Les critères ci-dessous permettent d’y répondre en un rendez-vous.",
      ],
    },
    {
      title: "Quels critères pour choisir son agence de référencement ChatGPT ?",
      paragraphs: [
        "Six critères suffisent pour écarter les offres creuses. Ils tiennent en un seul rendez-vous de découverte, à condition de poser les questions dans cet ordre.",
      ],
      bullets: [
        "Une méthode de mesure explicite : un jeu de questions clients, des relevés répétés, trois indicateurs distincts (mention, citation, source). Sans cela, aucun résultat ne pourra être prouvé.",
        "Un premier relevé avant signature : l’agence doit pouvoir montrer où vous en êtes aujourd’hui, et qui est cité à votre place. C’est ce que nous faisons dans notre [audit de visibilité IA](/blog/audit-seo-geo-visibilite-ia).",
        "Un travail sur les sources tierces : l’agence explique quelles sources les IA consultent sur votre marché et comment elle compte y faire figurer votre entreprise.",
        "Un socle SEO assumé : elle vérifie l’indexation, la technique et les positions Google avant de parler d’IA, parce que les moteurs IA lisent les mêmes index.",
        "Aucune garantie de position : une promesse de « top 3 dans ChatGPT » est un signal d’alerte, pas un argument.",
        "Des délais réalistes annoncés par écrit : premières mentions entre quatre et huit semaines, présence stable en plusieurs mois.",
      ],
      subsections: [
        {
          title: "Les questions à poser avant de signer",
          paragraphs: [
            "Posez-les telles quelles, et notez les réponses. Une agence compétente y répond sans détour ; une agence qui vend un mot à la mode change de sujet.",
          ],
          bullets: [
            "Comment mesurez-vous ma visibilité dans ChatGPT aujourd’hui, et pouvez-vous me montrer le relevé ?",
            "Quelles sources les IA citent-elles sur mon marché, et lesquelles visez-vous pour moi ?",
            "Que se passe-t-il sur mon SEO Google pendant que vous travaillez l’IA ?",
            "Quel est le premier livrable, à quelle date, et à quoi ressemble le rapport mensuel ?",
            "Qui rédige les contenus, et comment vérifiez-vous les chiffres qu’ils contiennent ?",
            "Que se passe-t-il si, au bout de trois mois, les mentions n’ont pas bougé ?",
          ],
        },
        {
          title: "Les signaux d’alerte",
          paragraphs: [
            "Certains arguments de vente reviennent souvent chez les agences SEO ChatGPT improvisées et trahissent une méconnaissance du sujet. En voici quatre qui doivent faire arrêter la discussion.",
          ],
          bullets: [
            "Une garantie de position ou de citation dans ChatGPT : personne ne contrôle une réponse générée.",
            "Un « partenariat » ou un « accès privilégié » à OpenAI ou à Google : il n’existe aucun programme de référencement payant dans ChatGPT.",
            "Un devis sans audit préalable : l’agence ne sait pas où vous en êtes et vend le même lot à tout le monde.",
            "Des contenus produits en masse par IA sans relecture ni source : c’est précisément ce que les moteurs apprennent à écarter.",
          ],
        },
      ],
    },
    {
      title: "Quel est le tarif d’une agence SEO ?",
      paragraphs: [
        "Les prix du référencement ChatGPT s’alignent sur ceux du SEO, parce que le travail est de même nature : audit, contenus, technique, sources, suivi. Le marché français dispose d’un repère chiffré à lire comme un ordre de grandeur.",
        "Sur [683 budgets de projets SEO réels analysés par La Fabrique du Net, le prix médian d’un projet est de 5 000 €, et un abonnement mensuel se situe le plus souvent entre 800 et 2 000 € HT par mois](https://www.lafabriquedunet.fr/agences/pages/agences-seo/tarifs).",
        "Trois modèles coexistent : l’audit au forfait, l’accompagnement mensuel et la journée de consultant. Une agence GEO facture en général l’audit à part, parce qu’il dimensionne la suite, puis un mensuel qui inclut le suivi.",
        "Ce qui fait varier le prix, ce n’est pas la taille du site, c’est le nombre de questions clients à couvrir, le nombre de villes ou de marchés, et l’écart avec les concurrents déjà cités. Un premier relevé permet de le chiffrer sérieusement.",
      ],
    },
    {
      title: "Quelle entreprise detient ChatGPT ?",
      paragraphs: [
        "ChatGPT appartient à OpenAI, qui l’a [lancé le 30 novembre 2022 sous forme de version de recherche](https://openai.com/index/chatgpt/). Gemini appartient à Google, Copilot à Microsoft, Claude à Anthropic, Perplexity à la société du même nom.",
        "Cette question compte pour choisir une agence : chaque moteur puise dans des sources différentes. Une agence de référencement ChatGPT qui ne parle que de ChatGPT ignore Gemini, qui s’appuie sur l’index Google, et Perplexity, qui cite beaucoup plus de sources.",
        "Elle compte aussi pour Google lui-même. Depuis le [22 juillet 2026, les AI Overviews et le Mode IA sont déployés en France](https://www.abondance.com/20260722-2640402-lancement-officielle-ai-overviews-france.html), et une agence doit désormais suivre ces réponses au même titre que ChatGPT.",
      ],
    },
    {
      title: "Combien de temps avant de voir des résultats avec une agence ChatGPT ?",
      paragraphs: [
        "Les délais dépendent du point de départ. Une entreprise déjà bien positionnée sur Google, avec une fiche complète et des avis, obtient ses premières mentions plus vite qu’une entreprise invisible partout.",
        "Comptez quatre à huit semaines pour apparaître sur ChatGPT sur des questions précises et locales, trois à six mois pour une présence régulière face à des concurrents établis. Ces ordres de grandeur viennent de nos suivis hebdomadaires, ils ne sont pas garantis.",
        "La mesure côté Google est aujourd’hui possible : [depuis le 31 août 2026, la Search Console propose à tous les sites un rapport dédié aux performances dans l’IA générative](https://support.google.com/webmasters/answer/16984139), avec les impressions par page, pays, date et appareil.",
        "Pour ChatGPT, Perplexity et Gemini, aucun rapport officiel n’existe. L’agence doit donc tenir un relevé manuel ou outillé, selon la méthode décrite dans [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia), et vous en remettre le tableau.",
      ],
    },
    {
      title: "Scénario illustratif : une PME de services choisit une agence et suit huit semaines",
      paragraphs: [
        "Le cas ci-dessous est un scénario type, construit pour montrer ce qu’un accompagnement produit dans un délai réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel.",
        "Un cabinet d’expertise comptable de quinze personnes reçoit deux propositions. La première garantit une présence dans ChatGPT sous quinze jours, sans audit. La seconde commence par un relevé de vingt questions clients sur trois moteurs, rendu avant tout devis.",
        "Le relevé initial montre que le cabinet est mentionné sur 1 question sur 20 dans ChatGPT, 2 dans Perplexity, 0 dans Gemini. Deux concurrents reviennent sur la moitié des questions, portés par un annuaire professionnel et la presse régionale.",
        "Semaines 1 à 4 : l’agence ouvre le robots.txt aux robots IA, corrige la fiche Google, balise le site en Schema.org et publie trois pages qui répondent aux questions fréquentes. Les relevés hebdomadaires ne bougent pas, ce qui est attendu.",
        "Semaines 5 à 8 : le cabinet obtient une fiche dans l’annuaire cité par les IA et une mention dans la presse régionale. Les mentions passent à 5 sur 20 dans ChatGPT, 7 dans Perplexity, 3 dans Gemini ; un concurrent reste devant sur la comparaison.",
        "Ce qui compte dans ce scénario, c’est que chaque progression est datée, reliée à une action et comparée aux concurrents. L’autre proposition aurait produit un rapport de positions Google et une promesse invérifiable d’apparaître sur ChatGPT.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Une agence de référencement ChatGPT agit sur ce que les IA lisent : votre site, les sources tierces, vos données structurées, votre cohérence.",
        "Exigez un relevé de vos mentions avant de signer, puis un rapport mensuel comparable.",
        "Le socle SEO reste indispensable : les moteurs IA lisent les mêmes index que Google.",
        "Aucune garantie de position n’est possible ; une promesse de ce type disqualifie l’offre.",
        "Les prix s’alignent sur ceux du SEO, avec un audit à part qui dimensionne la suite.",
        "Premières mentions entre quatre et huit semaines, présence stable en plusieurs mois, jamais en quelques jours.",
      ],
    },
  ],
};

const referencementLocalChatgpt: ArticleWithTables = {
  slug: "referencement-local-chatgpt-apparaitre-ville",
  title: "Référencement local ChatGPT : apparaître dans sa ville",
  seoTitle: "Référencement local ChatGPT : être recommandé près de chez vous",
  description:
    "Comment ChatGPT choisit les entreprises locales qu’il recommande, les sources qu’il cite, six leviers à activer et un scénario sur huit semaines.",
  date: "23 septembre 2026",
  dateModified: "23 septembre 2026",
  readingTime: "12 min",
  category: "SEO IA",
  articleSection: "SEO IA",
  keywords: [
    "référencement local ChatGPT",
    "être référencé localement sur ChatGPT",
    "SearchGPT référencement local",
    "apparaître sur ChatGPT",
    "GEO local",
    "Google Business Profile",
    "avis clients",
    "entreprise locale",
  ],
  intro:
    "Le référencement local ChatGPT consiste à faire recommander votre entreprise quand un client demande à l’assistant un restaurant, un artisan ou un cabinet près de chez lui. ChatGPT ne classe pas dix résultats, il rédige une réponse et nomme deux ou trois établissements. Voici comment il les choisit, quelles sources il lit et comment y entrer sans promesse miracle.",
  quickAnswer: {
    question: "Comment être référencé localement sur ChatGPT ?",
    answer:
      "Le référencement local ChatGPT repose sur ce que l’assistant lit quand il cherche une entreprise près d’un utilisateur. Il faut une fiche Google Business Profile complète, des avis récents et un site avec une page par ville balisée en LocalBusiness. Il faut aussi une présence dans les annuaires et médias locaux que ChatGPT cite, et des informations identiques partout. Le robot OAI-SearchBot doit être autorisé. Les premières mentions arrivent en général entre quatre et huit semaines, jamais en quelques jours.",
  },
  contextualLinks: [
    { label: "notre agence de référencement ChatGPT", href: "/" },
    { label: "le guide du GEO local", href: "/blog/geo-local-guide-entreprises" },
    { label: "apparaître sur ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
    { label: "notre agence SEO et GEO à Nantes", href: "/" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir si ChatGPT vous recommande déjà dans votre ville ?",
    linkLabel: "Demandez un audit de visibilité IA",
    href: "/contact",
    outro: ", on relève vos mentions et celles de vos concurrents locaux.",
  },
  relatedSlugs: [
    "geo-local-guide-entreprises",
    "referencement-chatgpt-apparaitre-ia",
    "hotel-invisible-chatgpt",
  ],
  faqTitle: "FAQ : référencement local ChatGPT",
  faqItems: [
    {
      question: "Faut-il une fiche Google Business Profile pour être recommandé par ChatGPT ?",
      answer:
        "Ce n’est pas une obligation technique, mais c’est le socle le plus efficace. La fiche alimente Google Maps, les annuaires et les comparateurs que ChatGPT lit quand il cherche une entreprise locale. Une fiche incomplète ou dupliquée envoie des informations contradictoires aux IA.",
    },
    {
      question: "Les avis clients influencent-ils les recommandations locales de ChatGPT ?",
      answer:
        "Oui, parce que ChatGPT lit les pages où figurent vos avis et reprend souvent leur tonalité dans sa réponse. Les avis récents comptent davantage que le volume historique. Répondre à chaque avis, positif ou négatif, renforce la cohérence de votre présence.",
    },
    {
      question: "Combien de temps pour apparaître dans ChatGPT sur une requête locale ?",
      answer:
        "Comptez quatre à huit semaines pour des premières mentions sur des questions précises, et plusieurs mois pour une présence stable face à des concurrents déjà cités. Une offre qui promet un résultat en quelques jours vend autre chose que du référencement.",
    },
    {
      question: "Le référencement local ChatGPT fonctionne-t-il dans toutes les villes ?",
      answer:
        "La méthode est la même à Strasbourg, Toulouse, Nantes ou dans une commune de 5 000 habitants. Ce qui change, c’est la densité des concurrents et des sources locales. Dans une petite ville, une fiche complète et dix avis récents suffisent parfois à être nommé.",
    },
    {
      question: "SearchGPT et ChatGPT, est-ce la même chose ?",
      answer:
        "SearchGPT était le prototype de recherche d’OpenAI. Ses fonctions ont été intégrées à ChatGPT sous le nom de ChatGPT search, ouvert à tous depuis février 2025. Être référencé localement sur SearchGPT revient donc à être référencé dans la recherche de ChatGPT.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce que le référencement local ChatGPT ?",
      paragraphs: [
        "Le [référencement local ChatGPT](/) désigne l’ensemble des actions qui augmentent la probabilité que ChatGPT nomme votre entreprise quand un utilisateur cherche un prestataire dans une ville ou un quartier. C’est la déclinaison locale du GEO, l’optimisation pour les moteurs génératifs.",
        "La différence avec Google est la forme de la réponse. Google affiche une carte et une liste, ChatGPT écrit un paragraphe qui recommande deux ou trois établissements avec une phrase de justification.",
        "Cette recommandation vient de sources que l’assistant consulte en temps réel. Nous détaillons la logique générale dans notre guide pour [apparaître sur ChatGPT](/blog/referencement-chatgpt-apparaitre-ia) ; cet article se concentre sur les requêtes locales. Les bases communes à toutes les requêtes, de l’accès des robots à la fiche entreprise Business Hub, sont dans [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise).",
        "L’enjeu est mesurable côté consommateurs. Selon [l’enquête Local Consumer Review Survey 2026 de BrightLocal, menée auprès de 1 002 consommateurs américains, l’usage de ChatGPT et des IA génératives pour trouver une entreprise locale est passé de 6 % à 45 %](https://www.brightlocal.com/research/local-consumer-review-survey/).",
      ],
    },
    {
      title: "Comment fonctionne le référencement local sur l’IA ?",
      paragraphs: [
        "ChatGPT ne mémorise pas la liste des plombiers de Strasbourg. Quand la question porte sur un lieu, il déclenche une recherche web, lit quelques pages et rédige sa réponse à partir de ce qu’il vient de trouver.",
      ],
      subsections: [
        {
          title: "Une recherche en temps réel, guidée par la position de l’utilisateur",
          paragraphs: [
            "OpenAI a [lancé ChatGPT search le 31 octobre 2024, puis l’a ouvert à tous les utilisateurs le 5 février 2025, avec des affichages dédiés à la météo, aux actualités et aux cartes](https://openai.com/index/introducing-chatgpt-search/).",
            "Le même éditeur précise que [ChatGPT peut utiliser une localisation approximative déduite de l’adresse IP pour fournir des résultats locaux pertinents](https://help.openai.com/en/articles/9237897-chatgpt-search). Une requête « bon restaurant ce soir » posée à Toulouse renvoie donc des adresses toulousaines.",
            "OpenAI indique aussi que [la recherche s’appuie sur des fournisseurs de recherche tiers et sur des contenus fournis directement par ses partenaires](https://openai.com/index/introducing-chatgpt-search/). ChatGPT lit donc un index existant, il ne construit pas le sien à partir de zéro.",
          ],
        },
        {
          title: "Un robot à autoriser avant toute autre action",
          paragraphs: [
            "OpenAI documente un robot spécifique pour la recherche. [OAI-SearchBot sert à faire apparaître les sites dans les résultats de recherche de ChatGPT, et un site qui le bloque n’est pas affiché dans les réponses](https://developers.openai.com/api/docs/bots).",
            "La même page précise qu’[après une modification du robots.txt, il faut compter environ 24 heures pour que les systèmes d’OpenAI en tiennent compte](https://developers.openai.com/api/docs/bots). Vérifier ce fichier prend cinq minutes et évite des semaines de travail inutile.",
          ],
        },
      ],
    },
    {
      title: "Quelles sources ChatGPT cite-t-il sur une requête locale ?",
      paragraphs: [
        "Une étude française apporte un ordre de grandeur utile. [Localranker a réalisé 600 recherches manuelles de commerces locaux en français sur ChatGPT entre mai et juillet 2025, en relevant toutes les sources affichées](https://www.localranker.fr/blog/apparaitre-recherches-locales-chatgpt).",
        "Selon cette étude, [les sites web officiels et store locators représentent plus de 40 % des sources locales identifiées, devant les annuaires spécialisés à 25 % et les comparateurs à 12 %](https://www.localranker.fr/blog/apparaitre-recherches-locales-chatgpt). [Reddit pèse 5 % et Wikipédia 2 %](https://www.localranker.fr/blog/apparaitre-recherches-locales-chatgpt).",
        "Le tableau ci-dessous reprend cette répartition et précise ce que chaque famille de sources implique pour une entreprise locale. La lecture est simple : votre site compte, mais il ne suffit pas, comme nous l’expliquons dans [pourquoi votre site ne suffit pas](/blog/sources-citees-ia-site-ne-suffit-pas).",
      ],
      table: {
        caption: "Sources citées par ChatGPT sur des requêtes locales, d’après l’étude Localranker (600 recherches, mai à juillet 2025)",
        headers: ["Famille de sources", "Part des sources locales", "Ce que cela implique pour vous"],
        rows: [
          ["Sites web officiels et store locators", "Plus de 40 %", "Une page par ville ou par établissement, avec adresse, horaires et balisage LocalBusiness."],
          ["Annuaires spécialisés", "25 %", "Une fiche complète et identique dans les annuaires de votre métier, pas dans tous les annuaires."],
          ["Comparateurs", "12 %", "Une présence sur les comparateurs consultés par vos clients, avec des avis récents."],
          ["Reddit", "5 %", "Des mentions naturelles dans les discussions locales, jamais de faux avis."],
          ["Wikipédia", "2 %", "Rarement accessible à une PME ; utile pour les institutions et les lieux notables."],
        ],
      },
    },
    {
      title: "Comment être référencé localement sur ChatGPT ?",
      paragraphs: [
        "Six leviers couvrent l’essentiel du référencement local ChatGPT. Ils reprennent les fondamentaux du SEO local et y ajoutent la cohérence des sources tierces, que les IA lisent plus que les internautes.",
      ],
      subsections: [
        {
          title: "1. Compléter la fiche Google Business Profile",
          paragraphs: [
            "Google explique que [le classement local repose sur trois facteurs : la pertinence, la distance et la proéminence, et que des informations complètes et exactes ont plus de chances d’apparaître](https://support.google.com/business/answer/7091?hl=fr). Ces mêmes informations alimentent les cartes et annuaires que ChatGPT consulte.",
            "Google rappelle aussi qu’[il n’existe aucun moyen d’obtenir une meilleure place au classement local sur demande ou contre rémunération](https://support.google.com/business/answer/7091?hl=fr). Méfiez-vous des offres qui promettent l’inverse pour ChatGPT.",
          ],
        },
        {
          title: "2. Obtenir des avis récents et y répondre",
          paragraphs: [
            "Les avis pèsent doublement : ils rassurent le client et ils nourrissent les pages que l’IA lit. D’après [BrightLocal, 74 % des consommateurs recherchent des avis rédigés au cours des trois derniers mois, et 31 % n’utilisent qu’une entreprise notée 4,5 étoiles ou plus](https://www.brightlocal.com/research/local-consumer-review-survey/).",
            "La même enquête indique que [42 % des consommateurs font autant confiance aux recommandations des IA qu’aux avis traditionnels](https://www.brightlocal.com/research/local-consumer-review-survey/). Un flux régulier d’avis, avec une réponse à chacun, est donc un investissement local à double effet.",
          ],
        },
        {
          title: "3. Publier une page locale par ville et la baliser",
          paragraphs: [
            "Votre site reste la première famille de sources citées. Chaque implantation mérite une page avec adresse, téléphone, horaires, prestations et une réponse directe aux questions que posent les clients de cette ville.",
            "Google précise que [les données structurées d’établissement local permettent d’indiquer les horaires, les services et les avis, avec le nom et l’adresse comme propriétés obligatoires](https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=fr). Le vocabulaire [LocalBusiness de Schema.org](https://schema.org/LocalBusiness) couvre restaurants, agences bancaires, cabinets médicaux ou clubs.",
            "Notre [guide Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) donne le balisage complet à copier, sous-type par métier.",
          ],
        },
        {
          title: "4. Être présent dans les annuaires et médias que ChatGPT cite",
          paragraphs: [
            "Inutile de s’inscrire partout. Posez vingt questions locales à ChatGPT, notez les sources qu’il affiche, puis obtenez une fiche ou une mention sur celles qui reviennent. Sur un marché donné, il s’agit souvent de cinq à dix sites.",
            "Les sources institutionnelles comptent aussi. [L’étude Localranker relève une présence fréquente des sites de chambres de commerce et de mairies parmi les sources locales](https://www.localranker.fr/blog/apparaitre-recherches-locales-chatgpt). Une inscription à l’annuaire économique de votre ville est gratuite et durable.",
          ],
        },
        {
          title: "5. Rendre vos informations identiques partout",
          paragraphs: [
            "Un nom écrit de trois façons, deux numéros de téléphone et une ancienne adresse encore en ligne suffisent à faire douter un modèle de langage. Il choisira alors le concurrent dont les informations concordent.",
            "Listez chaque endroit où votre entreprise apparaît, corrigez les écarts, supprimez les doublons. C’est le travail le moins visible et le plus rentable du référencement local ChatGPT.",
          ],
        },
        {
          title: "6. Répondre aux questions locales dans vos contenus",
          paragraphs: [
            "ChatGPT reprend volontiers une phrase qui répond exactement à la question posée. Une page qui commence par « Oui, nous ouvrons le dimanche matin à Saint-Herblain » a plus de chances d’être citée qu’une page de présentation générale.",
            "Ce format answer-first est détaillé dans [le guide du GEO local](/blog/geo-local-guide-entreprises), avec des exemples par secteur : hôtellerie, restauration, commerces et artisans.",
          ],
        },
      ],
    },
    {
      title: "Comment être référencé localement sur SearchGPT ?",
      paragraphs: [
        "SearchGPT désignait le prototype de moteur de recherche présenté par OpenAI en 2024. Ses fonctions ont été intégrées à ChatGPT, et [OpenAI parle désormais de ChatGPT search, disponible pour tous sans inscription depuis le 5 février 2025](https://openai.com/index/introducing-chatgpt-search/).",
        "Être référencé localement sur SearchGPT revient donc à être visible dans la recherche de ChatGPT. Les leviers sont identiques : robot OAI-SearchBot autorisé, page locale balisée, avis récents, sources tierces cohérentes. Le circuit complet, de la requête réécrite à la citation, est décrit dans notre guide du [référencement SearchGPT](/blog/referencement-searchgpt-chatgpt-search).",
        "Une nuance compte pour les requêtes locales : la recherche affiche des cartes et des liens vers les sources. Un site lent, une page sans adresse ou un menu en PDF ne fournissent rien de citable, quelle que soit la qualité de la cuisine ou du service.",
      ],
    },
    {
      title: "Quels sont les 3 piliers du référencement ?",
      paragraphs: [
        "Le référencement classique repose sur trois piliers : la technique, le contenu et la popularité. Le référencement local ChatGPT ne les remplace pas, il les traduit dans le vocabulaire des moteurs génératifs.",
      ],
      bullets: [
        "Technique : un site rapide, indexable, ouvert aux robots d’OpenAI et de Google, avec un balisage LocalBusiness valide sur chaque page d’établissement.",
        "Contenu : des pages locales qui répondent directement aux questions des clients, avec adresse, horaires, prestations et tarifs quand ils sont publics.",
        "Popularité : des avis récents, des mentions dans les annuaires et médias locaux, et des informations identiques partout, plutôt que des liens achetés.",
      ],
    },
    {
      title: "Comment utiliser ChatGPT pour le référencement ?",
      paragraphs: [
        "ChatGPT est aussi un outil de travail pour le référencement local. Trois usages font gagner du temps sans risque, à condition de vérifier chaque information qu’il produit avant de la publier.",
      ],
      bullets: [
        "Auditer sa visibilité : poser les vingt questions que vos clients posent réellement, noter qui est cité, quelles sources apparaissent, puis répéter le relevé chaque semaine.",
        "Trouver les questions locales : demander quelles questions un habitant de votre ville pose avant de choisir votre type d’établissement, puis en faire des titres de pages ou de FAQ.",
        "Préparer les fiches : générer une première version des descriptions d’annuaires, puis les relire, les corriger et les rendre identiques d’un site à l’autre.",
      ],
    },
    {
      title: "Référencement ChatGPT à Strasbourg, Toulouse ou Nantes : la ville change-t-elle la méthode ?",
      paragraphs: [
        "Non, la méthode est la même partout. Ce qui change d’une ville à l’autre, c’est la concurrence sur chaque question et la liste des sources locales que ChatGPT consulte : presse régionale, annuaires de la métropole, guides de sortie.",
        "Dans une grande ville comme Toulouse ou Strasbourg, une entreprise doit souvent être présente dans trois ou quatre sources locales pour être nommée face à des concurrents installés. Dans une commune de 5 000 habitants, une fiche complète et dix avis récents suffisent parfois.",
        "À Nantes et dans la métropole, nous accompagnons ce travail depuis notre [agence SEO et GEO à Nantes](/). La méthode s’applique à toute ville de France, le relevé initial des sources locales fait la différence.",
      ],
    },
    {
      title: "Scénario illustratif : un restaurant nantais sur huit semaines",
      paragraphs: [
        "Le cas ci-dessous est un scénario type construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel.",
        "Un restaurant de 40 couverts à Nantes n’est jamais nommé par ChatGPT sur vingt questions locales du type « où manger un bon poisson près de la place Graslin ». Deux concurrents reviennent sur douze questions, portés par un guide de sortie et un annuaire de restaurants.",
        "Semaines 1 à 3 : le robots.txt est ouvert à OAI-SearchBot et la fiche Google est complétée avec horaires, photos et carte. Une page « Restaurant à Nantes » est publiée avec un balisage Restaurant complet et la carte en texte.",
        "Semaines 4 à 6 : le restaurant obtient une fiche sur le guide de sortie et l’annuaire cités par ChatGPT, et lance une collecte d’avis par QR code sur l’addition. Les relevés hebdomadaires ne bougent pas encore, ce qui est normal.",
        "Semaines 7 et 8 : le restaurant est nommé sur 4 des 20 questions dans ChatGPT, avec sa page locale citée deux fois en source. Les concurrents restent devant sur les questions de réservation, ce qui fixe le chantier suivant.",
        "Ce scénario illustre le point important : chaque progression est datée et reliée à une action précise. Sans relevé initial, aucun résultat ne pourrait être prouvé ni attribué.",
      ],
    },
    {
      title: "Comment savoir si ChatGPT recommande mon entreprise ?",
      paragraphs: [
        "La seule méthode fiable consiste à poser un jeu fixe de questions locales, chaque semaine, et à noter trois choses. Votre entreprise est-elle nommée, votre site est-il cité en source, et qui apparaît à votre place ?",
        "Nous décrivons cette méthode pas à pas, avec et sans outil, dans [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia). Elle s’applique telle quelle aux requêtes locales, en ajoutant le nom de la ville ou du quartier à chaque question.",
        "Si vous préférez déléguer le relevé et le plan d’actions, notre offre de référencement IA commence par cet audit, avec vos mentions actuelles et celles de vos concurrents locaux.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Le référencement local ChatGPT agit sur ce que l’assistant lit en temps réel : fiche Google, avis, site local balisé, annuaires et médias de votre ville.",
        "Le robot OAI-SearchBot doit être autorisé dans le robots.txt, sinon aucune page du site ne peut être citée.",
        "Sur les requêtes locales, les sites officiels sont la première famille de sources, devant les annuaires et les comparateurs, selon l’étude Localranker.",
        "Les avis récents comptent plus que le volume historique, et des informations identiques partout évitent d’être écarté au profit d’un concurrent.",
        "SearchGPT est devenu ChatGPT search : une seule méthode couvre les deux.",
        "Premières mentions entre quatre et huit semaines, présence stable en plusieurs mois, jamais en quelques jours.",
      ],
    },
  ],
};

const agenceAgentsIa: ArticleWithTables = {
  slug: "agence-agents-ia-comment-choisir-prestataire",
  title: "Agence agents IA : comment choisir son prestataire en 2026",
  seoTitle: "Agence agents IA sur mesure : critères et questions à poser",
  description:
    "Ce qu’une agence agents IA fait vraiment pour une PME, les critères pour la choisir, les questions à poser, les obligations RGPD et AI Act.",
  date: "23 septembre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "13 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agence agents IA",
    "agence IA sur mesure",
    "agence création agents IA",
    "agent IA sur mesure",
    "automatisation PME",
    "intégration agent IA",
    "prestataire agent IA",
  ],
  intro:
    "Une agence d’agents IA pour PME conçoit, connecte et fait vivre des assistants logiciels qui exécutent des tâches réelles dans vos outils : relances, rendez-vous, qualification, reporting. Le marché est jeune et beaucoup d’offres renomment un simple chatbot. Voici ce qu’une telle agence fait réellement, comment la choisir et à quoi ressemble un projet mené proprement.",
  quickAnswer: {
    question: "Comment choisir une agence agents IA ?",
    answer:
      "Une agence agents IA se choisit sur cinq critères. Un cas d’usage mesurable défini avant tout devis, une intégration réelle à vos outils (CRM, messagerie, agenda, facturation) et une gouvernance des données conforme au RGPD et à l’AI Act. S’y ajoutent un contrôle humain conservé sur les actions sensibles et un suivi après la mise en production. L’agence commence par un atelier de cadrage, livre un périmètre écrit, puis un premier agent sur un seul processus. Les premiers gains se mesurent en quatre à huit semaines.",
  },
  contextualLinks: [
    { label: "notre offre d’agents IA", href: "/agents-ia" },
    { label: "agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "utiliser l’IA dans son entreprise", href: "/blog/comment-utiliser-ia-entreprise" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir si votre processus se prête à un agent IA ?",
    linkLabel: "Demandez un atelier de cadrage",
    href: "/contact",
    outro: ", vous repartez avec un périmètre écrit et une réponse franche.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "outils-ia-pme",
    "comment-utiliser-ia-entreprise",
  ],
  faqTitle: "FAQ : agence agents IA",
  faqItems: [
    {
      question: "Une agence agents IA et une agence IA classique, est-ce la même chose ?",
      answer:
        "Non. Une agence IA au sens large produit des contenus, des visuels ou des modèles de données. Une agence agents IA construit des assistants qui agissent dans vos outils, avec des droits d’accès, des règles et un suivi. Le second métier exige une compétence d’intégration et de sécurité que le premier n’a pas toujours.",
    },
    {
      question: "Faut-il un agent IA sur mesure ou un outil prêt à l’emploi ?",
      answer:
        "Commencez par l’outil prêt à l’emploi quand il couvre le besoin. Le sur mesure se justifie quand le processus est propre à votre entreprise, quand il traverse plusieurs outils, ou quand les données ne doivent pas sortir d’un périmètre défini. Une bonne agence vous dit lequel convient, même si c’est le moins rentable pour elle.",
    },
    {
      question: "Combien de temps dure un projet d’agent IA avec une agence ?",
      answer:
        "Comptez deux à trois semaines de cadrage et de connexion aux outils, puis quatre à huit semaines pour un premier agent en production sur un seul processus, avec des relevés hebdomadaires. Une extension à d’autres processus vient ensuite, jamais en même temps.",
    },
    {
      question: "Un agent IA peut-il agir sans validation humaine ?",
      answer:
        "Il peut, mais il ne devrait pas sur les actions sensibles : envoi à un client, engagement financier, modification d’un dossier. Une agence sérieuse propose une validation humaine au départ, puis élargit l’autonomie action par action, une fois le taux d’erreur mesuré et accepté.",
    },
    {
      question: "Les données de mon entreprise servent-elles à entraîner les modèles ?",
      answer:
        "Cela dépend du fournisseur de modèle et du contrat signé. L’agence doit vous indiquer par écrit où sont hébergées les données, si elles sont conservées, pour combien de temps, et si elles servent à l’entraînement. Sans cette réponse écrite, ne signez pas.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’une agence agents IA ?",
      paragraphs: [
        "Une agence agents IA conçoit des agents logiciels fondés sur un modèle de langage, les connecte aux outils d’une entreprise et les maintient dans le temps. On parle aussi d’agence IA sur mesure ou d’agence de création d’agents IA.",
        "La définition de l’agent compte, parce que beaucoup d’offres l’utilisent à tort. Anthropic distingue [les workflows, où les modèles et les outils sont orchestrés par des chemins de code prédéfinis, des agents, où le modèle dirige lui-même son processus et l’usage de ses outils](https://www.anthropic.com/research/building-effective-agents).",
        "Pour une PME, la nuance est pratique. Un workflow enchaîne des étapes fixes, un agent décide de l’étape suivante selon la situation. Les deux ont leur place, et une agence agents IA doit savoir dire lequel convient à votre processus.",
        "Nous décrivons ce qu’un tel assistant fait dans [agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme) ; cet article se concentre sur le choix du prestataire.",
      ],
    },
    {
      title: "Où en sont les PME françaises avec les agents IA ?",
      paragraphs: [
        "Les chiffres officiels montrent une adoption rapide mais encore minoritaire. Selon [l’Insee, 18 % des entreprises implantées en France déclarent utiliser au moins une technologie d’IA en 2025, soit 8 points de plus qu’en 2024](https://www.insee.fr/fr/statistiques/9025878).",
        "L’écart selon la taille est net. [Le taux est de 15 % pour les entreprises de 10 à 49 salariés, 31 % de 50 à 249 salariés et 58 % à partir de 250 salariés](https://www.insee.fr/fr/statistiques/9025878), toujours selon l’Insee.",
        "Côté IA générative, [Bpifrance Le Lab relève que 31 % des TPE et PME y ont recours fin 2024, dont 8 % de façon régulière](https://lelab.bpifrance.fr/31-des-tpe-et-pme-utilisent-l-ia-generative/). [Plus des deux tiers des dirigeants ont du mal à identifier des cas d’usage pour leur activité](https://lelab.bpifrance.fr/31-des-tpe-et-pme-utilisent-l-ia-generative/), selon la même source.",
        "C’est là qu’une agence agents IA apporte de la valeur : trouver le processus où l’agent fera gagner du temps sans créer de risque. Notre guide pour [utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise) donne une méthode pour repérer ces processus.",
      ],
    },
    {
      title: "Que fait concrètement une agence agents IA ?",
      paragraphs: [
        "Le tableau ci-dessous liste les prestations qu’une agence agents IA doit savoir décrire, avec le livrable attendu. Une offre qui ne couvre que la troisième ligne est un chatbot renommé.",
      ],
      table: {
        caption: "Prestations d’une agence agents IA et livrables attendus",
        headers: ["Prestation", "Ce qu’elle contient", "Livrable à exiger"],
        rows: [
          [
            "Atelier de cadrage",
            "Cartographie des processus, choix d’un seul cas d’usage, définition de l’indicateur de succès et du niveau d’autonomie.",
            "Périmètre écrit, indicateur chiffré, liste des outils à connecter.",
          ],
          [
            "Gouvernance des données",
            "Inventaire des données traitées, finalité, base légale, durée de conservation, hébergement du modèle.",
            "Registre de traitement mis à jour, choix du fournisseur documenté.",
          ],
          [
            "Conception de l’agent",
            "Instructions, outils accessibles, règles d’arrêt, cas où l’agent demande une validation humaine.",
            "Spécification lisible par un non-technicien, jeu de tests.",
          ],
          [
            "Intégration aux outils",
            "Connexion au CRM, à la messagerie, à l’agenda, à la facturation ou à l’outil métier, avec des droits limités.",
            "Comptes techniques dédiés, journal des actions consultable.",
          ],
          [
            "Mise en production progressive",
            "Démarrage sur un échantillon, validation humaine, mesure du taux d’erreur, extension par paliers.",
            "Relevé hebdomadaire de l’indicateur et des erreurs.",
          ],
          [
            "Maintenance et évolution",
            "Suivi des changements de modèles et d’API, ajustement des instructions, ajout de processus.",
            "Contrat de maintenance avec délai d’intervention.",
          ],
        ],
      },
    },
    {
      title: "Agence agents IA, agence IA sur mesure, agence d’automatisation : quelle différence ?",
      paragraphs: [
        "Ces appellations se recoupent et le marché les mélange. La différence utile est dans le périmètre technique couvert et dans le niveau d’autonomie confié au logiciel.",
      ],
      bullets: [
        "Agence d’automatisation : elle enchaîne des règles fixes entre vos outils, sans décision du modèle. Solide, prévisible, limitée aux cas où chaque étape est connue à l’avance.",
        "Agence IA sur mesure : elle développe des applications qui utilisent un modèle, par exemple un assistant de rédaction ou un outil d’analyse. L’agent n’est qu’un de ses produits possibles.",
        "Agence agents IA ou agence de création d’agents IA : elle se concentre sur des assistants qui agissent dans vos outils, avec des droits, des règles et un journal des actions. C’est le périmètre de notre [offre d’agents IA](/agents-ia).",
        "Éditeur d’agents prêts à l’emploi : un produit standard, souvent suffisant pour un besoin courant. Notre guide des [outils IA pour PME](/blog/outils-ia-pme) aide à trancher entre produit et sur mesure.",
      ],
    },
    {
      title: "Quelle est la meilleure agence IA en France ?",
      paragraphs: [
        "Il n’existe aucun classement officiel des agences IA ou des agences agents IA en France. Les « top 10 » publiés en ligne sont le plus souvent rédigés par une agence qui s’y place en premier, ou par un annuaire rémunéré à l’inscription.",
        "La prudence est de mise sur tout le marché. [Gartner estime que seuls environ 130 des milliers de fournisseurs d’IA agentique sont réels, et décrit une pratique d’« agent washing » consistant à renommer des assistants, des RPA ou des chatbots sans capacité agentique réelle](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027).",
        "La bonne question n’est donc pas « quelle est la meilleure agence », mais « quelle agence prouve un résultat sur un processus comparable au mien ». Les critères ci-dessous permettent d’y répondre en un rendez-vous.",
      ],
    },
    {
      title: "Quels critères pour choisir une agence agents IA ?",
      paragraphs: [
        "Six critères suffisent pour écarter les offres creuses. Ils tiennent en un rendez-vous de découverte.",
      ],
      bullets: [
        "Un cas d’usage unique et mesurable avant tout devis : nombre de relances envoyées, de rendez-vous pris, d’heures libérées. Sans indicateur, aucun résultat ne pourra être prouvé.",
        "Une intégration réelle à vos outils existants : l’agence montre comment l’agent lit et écrit dans votre CRM ou votre messagerie, avec quels droits, et où sont journalisées ses actions.",
        "Une gouvernance des données écrite : hébergement du modèle, conservation, usage pour l’entraînement, conformité au RGPD. Une réponse orale ne suffit pas.",
        "Un contrôle humain conservé au départ : l’agent propose, un humain valide, puis l’autonomie s’élargit action par action, une fois le taux d’erreur mesuré.",
        "Une préférence pour la simplicité : Anthropic recommande de [commencer par des prompts simples, de les optimiser avec une évaluation complète, et de n’ajouter des systèmes agentiques multi-étapes que lorsque les solutions plus simples échouent](https://www.anthropic.com/research/building-effective-agents). Une agence qui vend un agent avant d’avoir testé plus simple vend un mot à la mode.",
        "Un engagement de maintenance : les modèles et les API changent, un agent sans suivi se dégrade en quelques mois.",
      ],
      subsections: [
        {
          title: "Les questions à poser avant de signer",
          paragraphs: [
            "Posez-les telles quelles. Une agence compétente y répond sans détour ; une agence improvisée change de sujet.",
          ],
          bullets: [
            "Quel processus précis l’agent va-t-il prendre en charge, et quel indicateur mesurera le résultat ?",
            "À quels outils l’agent se connecte-t-il, avec quels droits, et puis-je consulter le journal de ses actions ?",
            "Où sont hébergées mes données, sont-elles conservées, servent-elles à l’entraînement d’un modèle ?",
            "Quelles actions exigent une validation humaine au démarrage, et comment décide-t-on de l’élargir ?",
            "Que se passe-t-il quand le fournisseur de modèle change de version ou de tarif ?",
            "Pouvez-vous me montrer un agent en production chez un client, avec son relevé de résultats ?",
            "Quel délai annoncez-vous pour le premier agent, et l’écrivez-vous dans le devis ?",
            "Que se passe-t-il si l’indicateur ne progresse pas après le premier mois ?",
          ],
        },
        {
          title: "Les signaux d’alerte",
          paragraphs: [
            "Six arguments doivent faire arrêter la discussion.",
          ],
          bullets: [
            "Une promesse d’autonomie totale dès le premier jour, sans validation humaine ni période de test.",
            "Un devis sans atelier de cadrage : l’agence ne connaît pas votre processus et vend le même lot à tout le monde.",
            "Aucune réponse écrite sur l’hébergement et la conservation des données.",
            "Un « agent » qui se révèle être un chatbot de site web ou une automatisation à règles fixes.",
            "Une garantie chiffrée de résultat : personne ne contrôle entièrement une réponse générée par un modèle d’IA.",
            "Un « partenariat officiel » avec un éditeur de modèle (OpenAI, Google, Anthropic) présenté comme une preuve de compétence : il ne dit rien de la qualité de l’agent livré chez vous.",
          ],
        },
      ],
    },
    {
      title: "Quels sont les 4 principaux agents d’IA ?",
      paragraphs: [
        "La question revient souvent et mélange deux choses : les assistants grand public et les types d’agents déployés en entreprise. Les grands assistants sont ChatGPT d’OpenAI, Claude d’Anthropic, Gemini de Google et Copilot de Microsoft ; ils servent souvent de moteur aux agents sur mesure.",
        "Côté entreprise, quatre familles d’agents reviennent dans les projets de PME. L’agent de relance commerciale, l’agent de prise de rendez-vous, l’agent de qualification des demandes entrantes et l’agent de reporting hebdomadaire.",
        "Une agence sérieuse commence par une seule de ces familles, la plus répétitive et la moins risquée.",
      ],
    },
    {
      title: "Quel est le tarif d’un agent IA ?",
      paragraphs: [
        "Le prix d’un agent IA dépend moins de la technologie que du processus à couvrir. Quatre facteurs font varier le devis : outils à connecter, sensibilité des actions, volume de cas et maintenance attendue.",
        "Trois modèles coexistent chez les agences agents IA : l’atelier de cadrage au forfait, le premier agent au forfait, puis un abonnement mensuel pour l’hébergement et la maintenance.",
        "Le coût des appels au modèle est une ligne à part, facturée par le fournisseur d’IA selon l’usage. L’agence doit l’estimer à partir de votre volume réel, puis le mesurer en production.",
      ],
      subsections: [
        {
          title: "Quel est le salaire d’un agent IA ?",
          paragraphs: [
            "Un agent IA n’est pas un salarié, il n’a pas de salaire. Son coût est celui de sa conception, de son hébergement, de ses appels au modèle et de sa maintenance.",
          ],
        },
      ],
    },
    {
      title: "Quelles obligations RGPD et AI Act pour un agent IA en PME ?",
      paragraphs: [
        "Un agent qui lit vos e-mails ou votre CRM traite des données personnelles. La CNIL rappelle qu’[un système d’IA reposant sur des données personnelles doit toujours être développé, entraîné et déployé avec une finalité bien définie](https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd). [Les données collectées doivent être adéquates, pertinentes et limitées à ce qui est nécessaire](https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd).",
        "La même page précise que [les données personnelles ne peuvent être conservées indéfiniment et qu’une durée de suppression doit être définie](https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd). L’agence doit traduire ces règles dans les droits de l’agent et dans le contrat avec le fournisseur de modèle.",
        "Le cadre européen s’applique désormais. [Le règlement sur l’IA est entré en vigueur le 1er août 2024 et est devenu applicable le 2 août 2026](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). [Les pratiques interdites le sont depuis le 2 février 2025 et les obligations des modèles à usage général depuis le 2 août 2025](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).",
        "La plupart des agents de PME relèvent d’un risque minimal ou d’obligations de transparence, comme informer un client qu’il échange avec un agent. [Les règles pour les systèmes à haut risque, dans l’emploi ou l’éducation par exemple, s’appliqueront à partir du 2 décembre 2027](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Un agent qui trie des candidatures entre dans cette catégorie.",
      ],
    },
    {
      title: "Comment se passe un projet avec une agence agents IA ?",
      paragraphs: [
        "Un projet bien mené suit quatre temps, chacun avec un livrable. Le calendrier ci-dessous est celui que nous pratiquons depuis [Nantes](/), pour des clients partout en France.",
      ],
      bullets: [
        "Semaine 1 : atelier de cadrage, choix du processus, indicateur de succès, inventaire des données et des outils. Livrable : périmètre écrit.",
        "Semaines 2 et 3 : comptes techniques, connexion aux outils avec droits limités, spécification de l’agent et jeu de tests. Livrable : agent testable sur des cas fictifs.",
        "Semaines 4 à 6 : mise en production sur un échantillon avec validation humaine, relevé hebdomadaire des erreurs et de l’indicateur. Livrable : tableau de suivi.",
        "Semaines 7 et 8 : élargissement de l’autonomie sur les actions fiables, décision d’extension ou d’arrêt. Livrable : bilan chiffré et plan de maintenance.",
      ],
    },
    {
      title: "Scénario illustratif : une PME de services et son premier agent sur huit semaines",
      paragraphs: [
        "Le cas ci-dessous est un scénario type, construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel.",
        "Un cabinet de courtage en assurance de douze personnes reçoit deux propositions. La première promet un agent autonome qui gère toute la relation client sous quinze jours. La seconde commence par un atelier d’une demi-journée et propose un seul processus : la relance des devis sans réponse.",
        "L’atelier mesure le point de départ : 60 devis par mois sans réponse, relancés à la main une fois sur trois, environ six heures hebdomadaires passées à ce suivi par deux conseillers.",
        "Semaines 1 à 3 : l’agence connecte l’agent au CRM et à la messagerie avec un compte dédié, rédige les règles de relance, et impose une validation humaine sur chaque e-mail sortant. Rien n’est envoyé sans clic d’un conseiller.",
        "Semaines 4 à 6 : l’agent prépare les relances, un conseiller valide en quelques secondes. Le taux de devis relancés passe de un sur trois à la totalité, avec deux erreurs de ton corrigées dans les instructions.",
        "Semaines 7 et 8 : la première relance part sans validation, la seconde reste validée. Le suivi mesure un temps hebdomadaire ramené à moins de deux heures et un indicateur nouveau, le taux de réponse aux relances, qui devient l’objectif du trimestre suivant.",
        "Ce qui compte dans ce scénario, c’est la progression mesurée et la validation humaine maintenue sur ce qui engage le cabinet. L’autre proposition aurait livré un agent invérifiable.",
      ],
    },
    {
      title: "Pourquoi tant de projets d’agents IA échouent-ils ?",
      paragraphs: [
        "L’enthousiasme se heurte à des chiffres. [Gartner prévoit que plus de 40 % des projets d’IA agentique seront abandonnés d’ici fin 2027, en raison de coûts croissants, d’une valeur métier floue ou de contrôles de risque insuffisants](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027).",
        "Ces trois causes correspondent aux critères de choix d’une agence agents IA : un indicateur défini avant le devis, une gouvernance des données écrite, une validation humaine conservée.",
        "Le même cabinet anticipe une diffusion réelle : [au moins 15 % des décisions quotidiennes de travail seront prises de façon autonome par une IA agentique d’ici 2028](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027). L’enjeu est d’y aller processus par processus.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Une agence agents IA construit des assistants qui agissent dans vos outils, avec des droits, des règles et un journal des actions.",
        "Exigez un atelier de cadrage, un seul processus au départ et un indicateur chiffré avant tout devis.",
        "L’intégration réelle au CRM, à la messagerie et à l’agenda, avec des comptes dédiés, est le cœur du travail.",
        "La gouvernance des données doit être écrite : hébergement, conservation, entraînement, finalité, conformément au RGPD et à l’AI Act.",
        "La validation humaine se conserve au départ puis se réduit action par action, une fois le taux d’erreur mesuré.",
        "Premiers gains mesurables entre quatre et huit semaines sur un processus, extension ensuite, jamais tout en même temps.",
      ],
    },
  ],
};

const suiviAiMode: ArticleWithTables = {
  slug: "suivre-visibilite-ai-mode-google",
  title: "Suivre sa visibilité dans AI Mode : méthode et indicateurs",
  seoTitle: "Visibilité dans le Mode IA de Google : comment la suivre",
  description:
    "Suivre sa visibilité dans AI Mode : ce que mesure la Search Console, le relevé des questions clients, les bons indicateurs et les concurrents.",
  date: "30 septembre 2026",
  dateModified: "30 septembre 2026",
  readingTime: "11 min",
  category: "Visibilité IA",
  articleSection: "Visibilité IA",
  keywords: [
    "suivre visibilité AI Mode",
    "Mode IA Google",
    "positionnement AI Mode",
    "mentions de marque AI Mode",
    "Search Console IA générative",
    "Aperçus IA",
    "suivi de visibilité IA",
  ],
  intro:
    "Le Mode IA de Google est disponible en France depuis juillet 2026, et beaucoup de dirigeants se demandent si leur entreprise y apparaît vraiment. La Search Console donne une première réponse, mais elle compte des impressions sans dire sur quelles questions ni face à qui. Voici comment suivre sa visibilité dans AI Mode avec une méthode simple, des indicateurs clairs et une comparaison honnête aux concurrents.",
  quickAnswer: {
    question: "Comment suivre sa visibilité dans AI Mode ?",
    answer:
      "Suivre sa visibilité dans AI Mode consiste à croiser deux mesures. La première est le rapport de la Search Console sur l’IA générative, qui compte les impressions de vos pages dans le Mode IA et les Aperçus IA, par page, pays, appareil et date. La seconde est un jeu fixe de questions clients testé chaque semaine dans le Mode IA, où l’on note si votre marque est mentionnée, si votre site est cité et quels concurrents apparaissent.",
  },
  contextualLinks: [
    { label: "suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
    { label: "comprendre les AI Overviews", href: "/blog/google-ai-overviews-entreprises-comprendre" },
  ],
  relatedSlugs: [
    "suivre-visibilite-chatgpt-ia",
    "google-ai-overviews-entreprises-comprendre",
  ],
  faqTitle: "FAQ : suivre sa visibilité dans AI Mode",
  faqItems: [
    {
      question: "La Search Console montre-t-elle les requêtes du Mode IA ?",
      answer:
        "Non. Le rapport sur les performances dans l’IA générative propose les dimensions pages, pays, appareils et dates, sans dimension requêtes. Pour savoir sur quelles questions vous apparaissez, il faut tester vous-même un jeu de questions clients, à la main ou avec un outil.",
    },
    {
      question: "AI Mode et Aperçus IA, faut-il les suivre séparément ?",
      answer:
        "Oui, dans la mesure du possible. Les Aperçus IA s’affichent en haut des résultats classiques, alors que le Mode IA est un onglet conversationnel pensé pour les questions complexes. Les mêmes pages peuvent être citées dans l’un et absentes de l’autre.",
    },
    {
      question: "À quelle fréquence mesurer sa visibilité dans le Mode IA ?",
      answer:
        "Une fois par semaine, le même jour, avec les mêmes questions et le même navigateur en navigation privée. Une mesure isolée est un simple constat. C’est la série de relevés qui montre une tendance et relie une action à un résultat.",
    },
    {
      question: "Faut-il des données structurées pour apparaître dans AI Mode ?",
      answer:
        "Google indique qu’aucune donnée structurée schema.org particulière n’est requise. Les données structurées restent utiles pour décrire clairement votre entreprise, vos offres et vos avis, ce qui aide les moteurs à comprendre qui vous êtes.",
    },
    {
      question: "Un outil de suivi AI Mode est-il indispensable ?",
      answer:
        "Non pour démarrer. Un tableur et vingt questions suffisent à une PME sur un marché local. L’outil devient utile quand vous suivez plusieurs villes, plusieurs gammes ou plus de cinq concurrents chaque semaine.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce que suivre sa visibilité dans AI Mode ?",
      paragraphs: [
        "Suivre sa visibilité dans AI Mode, c’est mesurer régulièrement si le Mode IA de Google mentionne votre entreprise, cite vos pages comme sources, et sur quelles questions de vos clients cela se produit.",
        "Le Mode IA n’affiche pas un classement de dix liens. Il rédige une réponse et l’accompagne de liens de soutien, qui varient selon la formulation, le lieu et l’historique de l’internaute.",
        "La position moyenne d’une page ne suffit donc plus. Il faut suivre trois choses distinctes : la mention de votre marque dans le texte, la citation de votre site en lien, et les concurrents cités à votre place.",
        "La logique est la même que pour les assistants conversationnels, détaillée dans notre méthode pour [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia). Le Mode IA ajoute une particularité : Google fournit une partie des données.",
      ],
      bullets: [
        "Mention : votre nom d’entreprise apparaît dans la réponse rédigée, avec ou sans lien vers votre site.",
        "Citation : une de vos pages figure parmi les liens de soutien, ce qui peut générer une visite qualifiée.",
        "Présence concurrente : les entreprises nommées à votre place, qui révèlent les sources que Google juge plus fiables sur votre sujet.",
      ],
    },
    {
      title: "Où se trouve le Mode IA sur Google ?",
      paragraphs: [
        "Le Mode IA apparaît comme un onglet dans la barre des filtres de la recherche Google, à côté de Tous, Images et Actualités. Il est aussi proposé en bas de certains Aperçus IA pour approfondir une question.",
        "En France, son arrivée est récente. [Google a déployé les AI Overviews et le Mode IA en France le 22 juillet 2026, deux ans après leur lancement aux États-Unis](https://www.abondance.com/20260722-2640402-lancement-officielle-ai-overviews-france.html), selon Abondance.",
        "Nous détaillons ce que ce lancement change pour les entreprises dans notre article sur les [AI Overviews de Google](/blog/google-ai-overviews-entreprises-comprendre).",
      ],
      subsections: [
        {
          title: "Comment accéder directement au Mode IA ?",
          paragraphs: [
            "Le plus simple est de cliquer sur l’onglet Mode IA depuis une page de résultats Google. Vous pouvez aussi utiliser le lien proposé sous un Aperçu IA pour poursuivre la conversation avec des questions de suivi.",
            "Pour un suivi de visibilité, travaillez toujours depuis une fenêtre de navigation privée. Vous limitez ainsi l’effet de votre historique de recherche et de votre compte Google sur les réponses obtenues.",
          ],
        },
        {
          title: "Pourquoi je ne vois pas le Mode IA ?",
          paragraphs: [
            "Plusieurs raisons expliquent son absence : un déploiement encore progressif selon les comptes, une langue d’interface non prise en charge, un compte professionnel dont l’administrateur a restreint certaines fonctions, ou un navigateur ancien.",
            "Vérifiez d’abord la langue et le pays de votre compte Google, puis testez dans un autre navigateur. Si l’onglet reste absent, les tests peuvent être faits depuis un autre poste ou un autre compte.",
          ],
        },
      ],
    },
    {
      title: "Comment AI Mode choisit-il les sites qu’il cite ?",
      paragraphs: [
        "Google décrit une mécanique précise. [Les Aperçus IA et le Mode IA peuvent utiliser une distribution ramifiée de requêtes, qui consiste à effectuer plusieurs recherches associées sur des sous-thèmes et des sources de données](https://developers.google.com/search/docs/appearance/ai-features?hl=fr).",
        "Concrètement, une question comme « quel cabinet comptable choisir pour une SCI à Nantes » devient plusieurs recherches : fiscalité des SCI, cabinets locaux, avis clients, tarifs publics. Chaque sous-recherche peut faire remonter une page différente.",
        "Les conditions d’éligibilité restent celles du SEO. [Pour s’afficher comme lien de soutien dans les Aperçus IA ou le Mode IA, une page doit être indexée et affichable dans la recherche Google avec un extrait](https://developers.google.com/search/docs/appearance/ai-features?hl=fr).",
        "Google ajoute qu’[aucune exigence supplémentaire ni optimisation spéciale ne sont requises pour apparaître dans les Aperçus IA ou le Mode IA](https://developers.google.com/search/docs/appearance/ai-features?hl=fr). Autrement dit, un bon référencement classique reste la porte d’entrée.",
      ],
    },
    {
      title: "Que mesure la Search Console sur le Mode IA ?",
      paragraphs: [
        "Google a ajouté un rapport dédié. [Le 3 juin 2026, Google a lancé des rapports sur les performances dans l’IA générative, déployés sur tous les sites depuis le 31 août 2026](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports?hl=fr), selon le blog Search Central.",
        "Selon l’aide de la Search Console, [ce rapport inclut les impressions des Aperçus IA et du Mode IA, une impression correspondant à chaque fois qu’un utilisateur a vu un lien vers votre site dans une fonctionnalité d’IA générative](https://support.google.com/webmasters/answer/16984139?hl=fr).",
        "Le tableau ci-dessous résume ce que ce rapport vous apprend et ce qu’il laisse dans l’ombre. Il sert de base au suivi, mais il ne suffit pas pour connaître votre positionnement sur AI Mode.",
      ],
      table: {
        caption: "Rapport IA générative de la Search Console : ce qu’il mesure et ce qu’il ne mesure pas",
        headers: ["Donnée", "Disponible dans le rapport", "Comment compléter"],
        rows: [
          ["Impressions dans le Mode IA et les Aperçus IA", "Oui, en total et par page", "Suivre la courbe chaque semaine"],
          ["Pages vues dans les réponses IA", "Oui, dimension Pages", "Repérer les contenus qui portent votre visibilité"],
          ["Pays et appareils", "Oui, dimensions Pays et Appareils", "Isoler la France et le mobile"],
          ["Questions posées par les internautes", "Non, aucune dimension requêtes", "Jeu fixe de questions testé à la main ou avec un outil"],
          ["Mention de la marque sans lien", "Non", "Relevé manuel de la réponse rédigée"],
          ["Concurrents cités à votre place", "Non", "Relevé manuel ou outil de suivi"],
        ],
      },
    },
    {
      title: "Comment connaître son positionnement sur AI Mode ?",
      paragraphs: [
        "Puisque le rapport ne donne pas les questions, il faut les poser soi-même. La méthode tient en quatre étapes et une heure par semaine pour une PME sur un marché local.",
      ],
      bullets: [
        "Écrire 20 questions telles que vos clients les formulent : questions de découverte, de comparaison, et questions qui citent votre ville ou votre métier.",
        "Tester chaque question dans le Mode IA, en navigation privée, le même jour chaque semaine, et copier la réponse dans un tableur.",
        "Noter pour chaque question : marque mentionnée ou non, site cité ou non, page citée, concurrents nommés.",
        "Rapprocher ces relevés des impressions de la Search Console pour vérifier que la tendance manuelle et la tendance mesurée vont dans le même sens.",
      ],
      subsections: [
        {
          title: "Quels indicateurs suivre chaque semaine ?",
          paragraphs: [
            "Quatre indicateurs suffisent pour piloter votre suivi de visibilité IA sans vous noyer dans les chiffres. Ils se calculent directement dans le tableur de relevés.",
          ],
          bullets: [
            "Taux de mention : part des questions où votre marque apparaît dans la réponse rédigée.",
            "Taux de citation : part des questions où une de vos pages figure parmi les liens de soutien.",
            "Part de voix : vos mentions rapportées au total des mentions de vous et de vos concurrents suivis.",
            "Impressions IA générative : la courbe hebdomadaire du rapport de la Search Console, page par page.",
          ],
        },
      ],
    },
    {
      title: "Comment comparer sa visibilité à celle de ses concurrents dans AI Mode ?",
      paragraphs: [
        "Choisissez trois à cinq concurrents réels, ceux que vos clients comparent vraiment avec vous, et relevez leurs mentions sur les mêmes questions. La comparaison n’a de sens que sur un jeu de questions identique.",
        "Regardez surtout les pages qui leur valent d’être cités. Un comparatif détaillé, une page de tarifs publics ou une fiche d’établissement complète expliquent souvent leur présence mieux que la taille de l’entreprise.",
        "Cette lecture rejoint la [veille concurrentielle sur les SERP locales et les moteurs IA](/blog/veille-concurrentielle-seo-ia-serp-locales) : on ne copie pas le concurrent, on comble l’information qui vous manque.",
      ],
    },
    {
      title: "Faut-il un outil de suivi AI Mode ?",
      paragraphs: [
        "Plusieurs éditeurs SEO proposent désormais un module de suivi du Mode IA, avec mentions, liens et comparaison aux concurrents. Ces outils automatisent la répétition des questions, pas la réflexion sur ce qu’il faut mesurer.",
        "Le choix dépend du volume. Le tableau suivant aide à décider sans surinvestir au départ.",
      ],
      table: {
        caption: "Trois façons de suivre sa visibilité dans le Mode IA",
        headers: ["Approche", "Pour qui", "Limite principale"],
        rows: [
          ["Search Console seule", "Toute entreprise, dès aujourd’hui", "Ni questions ni concurrents"],
          ["Search Console et relevé manuel de 20 questions", "PME sur un marché local ou une niche", "Temps de relevé, une heure par semaine"],
          ["Outil de suivi dédié", "Plusieurs villes, gammes ou plus de cinq concurrents", "Jeu de questions à construire avec soin, sinon mesure trompeuse"],
        ],
      },
      subsections: [
        {
          title: "Pourquoi le trafic ne suffit-il plus comme indicateur ?",
          paragraphs: [
            "Une réponse d’IA peut vous citer sans générer de visite. [Pew Research a mesuré que les utilisateurs exposés à un résumé IA de Google cliquent sur un lien classique dans 8 % des visites, contre 15 % sans résumé](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/).",
            "La même étude note qu’[un clic sur un lien situé dans le résumé lui-même ne se produit que dans 1 % des visites](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/). La mention de marque devient donc un indicateur à part entière, à côté du trafic.",
          ],
        },
      ],
    },
    {
      title: "Comment booster sa visibilité sur Google ?",
      paragraphs: [
        "Les leviers qui améliorent la visibilité dans le Mode IA sont ceux du SEO, appliqués aux questions précises de vos clients. Nous les priorisons dans cet ordre pour une PME.",
      ],
      bullets: [
        "Répondre directement : une page par question importante, avec une réponse claire dès le premier paragraphe, que l’IA peut reprendre telle quelle.",
        "Rendre l’entreprise lisible : nom, adresse, zone d’intervention, offres et avis cohérents sur le site et la fiche Google, avec des [données structurées Schema.org](/blog/schema-org-guide-complet-geo).",
        "Être cité ailleurs : annuaires sectoriels, presse locale, comparatifs, car [les sources citées par les IA dépassent largement votre propre site](/blog/sources-citees-ia-site-ne-suffit-pas).",
        "Mesurer avant et après : chaque action se relie à une évolution du taux de mention ou des impressions IA, sinon elle reste une intuition.",
      ],
      subsections: [
        {
          title: "Premier pas : établir un point de départ",
          paragraphs: [
            "Commencez par un état des lieux : le relevé des vingt questions et le rapport de la Search Console donnent le point de départ, puis vous fixez les questions prioritaires à travailler.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : un cabinet d’expertise comptable suit AI Mode pendant six semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel.",
        "Un cabinet d’expertise comptable de huit personnes à Angers construit 20 questions clients, comme « expert-comptable pour une SCI à Angers » ou « comptable pour artisan du bâtiment en Maine-et-Loire ».",
        "Semaine 1 : le cabinet est mentionné sur 2 questions sur 20 et cité en lien sur une seule. Trois confrères reviennent sur la moitié des réponses, grâce à des pages dédiées à chaque type de client.",
        "Semaines 2 à 4 : le cabinet publie trois pages répondant aux questions les plus fréquentes, complète sa fiche Google et corrige des informations incohérentes dans deux annuaires professionnels.",
        "Semaines 5 et 6 : le cabinet apparaît sur 5 questions sur 20, les impressions IA de la Search Console progressent sur les trois nouvelles pages, et un concurrent disparaît de deux réponses.",
        "Le gain reste modeste et c’est normal. Ce qui compte, c’est la tendance mesurée et la preuve que chaque page publiée répond à une question réellement posée.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Le Mode IA est disponible en France depuis le 22 juillet 2026, et il cite des sites comme liens de soutien d’une réponse rédigée.",
        "La Search Console mesure les impressions dans le Mode IA et les Aperçus IA, par page, pays, appareil et date, sans les questions.",
        "Un jeu fixe de 20 questions clients testé chaque semaine complète le rapport et révèle mentions, citations et concurrents.",
        "Quatre indicateurs suffisent : taux de mention, taux de citation, part de voix et impressions IA générative.",
        "Les leviers restent ceux du SEO : réponses directes, entreprise lisible, citations externes, mesure avant et après.",
        "Comptez quatre à huit semaines pour voir une tendance fiable, jamais un bond immédiat.",
      ],
    },
  ],
};

const outilGeoSuiteSeo: ArticleWithTables = {
  slug: "outil-geo-suite-seo-ou-plateforme-dediee",
  title: "Outil GEO : module IA de sa suite SEO ou plateforme dédiée ?",
  seoTitle: "Plateforme GEO ou outil SEO : comment choisir en 2026",
  description:
    "Outil GEO ou suite SEO : ce que mesurent les outils gratuits, quand une plateforme GEO dédiée se justifie et les critères pour bien choisir.",
  date: "30 septembre 2026",
  dateModified: "30 septembre 2026",
  readingTime: "12 min",
  category: "SEO IA",
  articleSection: "SEO IA",
  keywords: [
    "outil GEO",
    "plateforme GEO",
    "suite SEO",
    "module IA outil SEO",
    "prestation GEO",
    "suivi de visibilité IA",
    "Bing Webmaster Tools AI Performance",
  ],
  intro:
    "Votre équipe utilise déjà une suite SEO, et chaque éditeur annonce désormais un module IA ou une plateforme GEO capable de suivre ChatGPT, Perplexity et Google. La question devient simple à poser et difficile à trancher : faut-il un outil de plus, ou celui que vous payez déjà suffit-il ? Voici une grille pour décider selon votre taille, vos marchés et ce que vous comptez faire des données.",
  quickAnswer: {
    question: "Faut-il une plateforme GEO dédiée si l’on a déjà un outil SEO ?",
    answer:
      "Pas forcément. Une PME sur un marché local peut commencer avec les rapports gratuits de Google Search Console et de Bing Webmaster Tools, complétés par un relevé manuel de 20 questions clients. Le module IA d’une suite SEO suffit quand il permet de choisir ses propres questions et de voir les sources citées. Une plateforme GEO dédiée se justifie avec plusieurs marchés, plusieurs moteurs suivis chaque semaine et une équipe capable d’agir sur les résultats.",
  },
  contextualLinks: [
    { label: "SEO classique ou GEO", href: "/blog/seo-classique-vs-geo-acquisition-client" },
    { label: "suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
  ],
  bodyCta: {
    intro: "Vous hésitez entre un outil de plus et un accompagnement ?",
    linkLabel: "Demandez un audit de visibilité IA",
    href: "/contact",
    outro: ", on vous dit franchement ce dont vous avez besoin.",
  },
  relatedSlugs: [
    "suivre-visibilite-ai-mode-google",
    "suivre-visibilite-chatgpt-ia",
    "seo-classique-vs-geo-acquisition-client",
  ],
  faqTitle: "FAQ : outil GEO et suite SEO",
  faqItems: [
    {
      question: "Existe-t-il un outil GEO gratuit ?",
      answer:
        "Oui, deux rapports officiels sont gratuits : le rapport sur l’IA générative de Google Search Console et le rapport AI Performance de Bing Webmaster Tools. Ils mesurent vos apparitions dans les réponses IA de Google et de Microsoft, sans couvrir ChatGPT ni Perplexity.",
    },
    {
      question: "Un outil GEO peut-il améliorer ma visibilité à lui seul ?",
      answer:
        "Non. Un outil GEO mesure, il n’agit pas. La visibilité progresse quand vous publiez des réponses claires, corrigez les informations incohérentes et obtenez des citations sur des sites de confiance. L’outil sert à vérifier que ces actions produisent un effet.",
    },
    {
      question: "Combien de questions faut-il suivre dans un outil GEO ?",
      answer:
        "Une vingtaine suffit pour une PME sur un marché local, à condition qu’elles soient formulées comme vos clients les posent. Au-delà de 50 questions, le suivi manuel devient lourd et un outil dédié commence à se justifier.",
    },
    {
      question: "Un module IA inclus dans une suite SEO remplace-t-il une plateforme GEO ?",
      answer:
        "Pour beaucoup d’équipes, oui, s’il permet de choisir ses questions, de suivre les moteurs utiles à votre marché et de voir les sources citées. Vérifiez ces trois points pendant l’essai avant de souscrire un abonnement supplémentaire.",
    },
    {
      question: "Faut-il un outil GEO avant de travailler son contenu ?",
      answer:
        "Non. Un relevé manuel de départ suffit pour prioriser les premières pages à créer ou à corriger. L’outil devient utile ensuite, pour mesurer la tendance sur plusieurs semaines et comparer votre présence à celle des concurrents.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un outil GEO ?",
      paragraphs: [
        "Un outil GEO mesure la présence d’une marque dans les réponses des moteurs d’IA générative : mentions, pages citées comme sources, concurrents nommés, évolution dans le temps. Il complète les outils SEO, qui mesurent des positions dans une liste de liens.",
        "Le GEO lui-même est défini sans ambiguïté. Selon France Num, [le GEO désigne l’ensemble des pratiques visant à améliorer la probabilité qu’un contenu soit utilisé, cité ou repris par un moteur de recherche fondé sur l’IA générative](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs).",
        "Un outil GEO ne fait donc que la moitié du travail. Il indique où vous en êtes ; la visibilité, elle, se gagne avec des contenus, des citations externes et une entreprise facile à comprendre pour les moteurs.",
        "Sans outil, la mesure reste possible : notre méthode pour [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia) décrit le relevé manuel, question par question, que tout outil GEO cherche à automatiser.",
      ],
      subsections: [
        {
          title: "Qu’est-ce que l’IA GEO ?",
          paragraphs: [
            "L’expression « IA GEO » désigne l’optimisation pour les moteurs génératifs appliquée aux assistants comme ChatGPT, Gemini, Perplexity ou Copilot, et aux réponses IA intégrées à Google et Bing.",
            "Le terme vient de la recherche universitaire. [L’article fondateur « GEO: Generative Engine Optimization » montre que ces techniques peuvent augmenter la visibilité d’un contenu jusqu’à 40 % dans les réponses des moteurs génératifs](https://arxiv.org/abs/2311.09735).",
          ],
        },
      ],
    },
    {
      title: "Quelle est la différence entre le SEO et le GEO ?",
      paragraphs: [
        "Le SEO vise un classement dans une page de résultats, le GEO vise une place dans une réponse rédigée par une IA. France Num précise que [le GEO relève davantage d’une extension du référencement traditionnel que d’une rupture](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs).",
        "Google va dans le même sens : [les bonnes pratiques SEO restent pertinentes pour les Aperçus IA et le Mode IA, sans exigence supplémentaire ni optimisation spéciale](https://developers.google.com/search/docs/appearance/ai-features?hl=fr).",
        "Les deux disciplines partagent donc la même base, et c’est pour cela que les éditeurs SEO ajoutent des modules IA à leurs suites. Nous comparons les deux approches en détail dans [SEO classique ou GEO](/blog/seo-classique-vs-geo-acquisition-client).",
      ],
      subsections: [
        {
          title: "C’est quoi les outils SEO ?",
          paragraphs: [
            "Les outils SEO analysent un site et sa concurrence dans les moteurs classiques : positions sur des mots-clés, volumes de recherche, liens entrants, erreurs techniques et performances des pages.",
            "Les suites SEO regroupent ces fonctions dans un seul abonnement. Beaucoup y ajoutent désormais un module de suivi IA, ce qui explique la question de départ : ce module suffit-il, ou faut-il une plateforme GEO séparée ?",
            "Notre guide de [veille SEO](/blog/veille-seo-methode-outils) présente les outils de suivi les plus utilisés et la façon de les intégrer à une routine hebdomadaire.",
          ],
        },
        {
          title: "Quels sont les 3 types de SEO ?",
          paragraphs: [
            "On distingue classiquement trois familles, qui restent toutes utiles pour le GEO :",
          ],
          bullets: [
            "Le SEO technique : exploration, indexation, vitesse, affichage mobile, données structurées.",
            "Le SEO de contenu : pages qui répondent aux questions réelles des clients, structure claire, informations à jour.",
            "Le SEO hors site : liens entrants, mentions dans la presse, annuaires et avis, qui deviennent des sources pour les moteurs d’IA.",
          ],
        },
      ],
    },
    {
      title: "Que mesurent les outils GEO gratuits de Google et Bing ?",
      paragraphs: [
        "Avant de payer un outil GEO, regardez ce que les moteurs donnent gratuitement. Deux rapports officiels couvrent une partie du besoin, et ils sont souvent ignorés par les équipes déjà équipées d’une suite SEO.",
        "Chez Google, [des rapports sur les performances dans l’IA générative ont été lancés le 3 juin 2026 dans la Search Console, puis déployés sur tous les sites le 31 août 2026](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports?hl=fr). Ils comptent les impressions de vos pages dans les Aperçus IA et le Mode IA.",
        "Chez Microsoft, [Bing Webmaster Tools a introduit le 10 février 2026 un rapport AI Performance qui montre la fréquence de citation de vos contenus dans Microsoft Copilot et les résumés IA de Bing](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/).",
        "Le rapport de Bing ajoute une donnée rare : [les grounding queries, c’est-à-dire les expressions utilisées par l’IA pour retrouver les contenus cités dans ses réponses](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/). C’est une piste directe pour choisir vos prochaines pages.",
      ],
      table: {
        caption: "Outils GEO gratuits : ce qu’ils couvrent et ce qu’ils laissent de côté",
        headers: ["Outil", "Moteurs couverts", "Ce qu’il mesure", "Ce qui manque"],
        rows: [
          ["Google Search Console, rapport IA générative", "Aperçus IA et Mode IA de Google", "Impressions par page, pays, appareil et date", "Questions posées, mentions sans lien, concurrents"],
          ["Bing Webmaster Tools, AI Performance", "Microsoft Copilot, résumés IA de Bing", "Citations, pages citées, grounding queries", "ChatGPT, Perplexity, concurrents"],
          ["Relevé manuel de 20 questions", "Tous les moteurs testés", "Mentions, citations, concurrents nommés", "Temps passé, variabilité des réponses"],
        ],
      },
    },
    {
      title: "Le module IA de ma suite SEO suffit-il ou faut-il une plateforme GEO dédiée ?",
      paragraphs: [
        "La réponse dépend moins de l’outil que de votre usage. Le tableau ci-dessous compare les deux options sur les critères qui comptent pour une équipe marketing de PME ou d’ETI.",
      ],
      table: {
        caption: "Module IA d’une suite SEO ou plateforme GEO dédiée : comparaison",
        headers: ["Critère", "Module IA d’une suite SEO", "Plateforme GEO dédiée"],
        rows: [
          ["Mise en route", "Immédiate, dans l’outil déjà utilisé", "Nouveau compte, nouveau paramétrage"],
          ["Choix des questions suivies", "Variable, parfois limité aux mots-clés existants", "Généralement libre, questions longues possibles"],
          ["Moteurs couverts", "Souvent centré sur Google, extension progressive", "Plusieurs assistants suivis en parallèle"],
          ["Lien avec les données SEO", "Fort : positions, pages et liens au même endroit", "Faible, export nécessaire"],
          ["Analyse des sources citées", "Inégale selon les éditeurs", "Souvent plus détaillée"],
          ["Coût marginal", "Inclus ou en option", "Abonnement supplémentaire"],
        ],
      },
      subsections: [
        {
          title: "Quand le module IA de la suite SEO suffit",
          paragraphs: [
            "Il suffit quand vous suivez un seul marché, quelques dizaines de questions, et que Google reste votre première source de clients. C’est le cas de la plupart des PME et des entreprises locales.",
          ],
        },
        {
          title: "Quand une plateforme GEO dédiée se justifie",
          paragraphs: [
            "Elle se justifie avec plusieurs pays ou gammes, des questions longues propres à votre secteur, et un besoin de suivre ChatGPT, Perplexity et Copilot chaque semaine. Il faut aussi quelqu’un qui exploite les résultats.",
          ],
        },
      ],
    },
    {
      title: "Quelle solution de GEO s’adapte le mieux à une équipe déjà équipée d’un outil SEO ?",
      paragraphs: [
        "Pour une équipe déjà équipée, la meilleure solution est souvent celle qui ne crée pas un tableau de bord de plus. Nous recommandons un ordre simple, qui évite d’acheter avant de savoir ce que l’on cherche.",
      ],
      bullets: [
        "Étape 1 : activer et lire les rapports gratuits de la Search Console et de Bing Webmaster Tools, pendant quatre semaines.",
        "Étape 2 : tester le module IA de la suite SEO déjà payée, avec vos 20 questions clients prioritaires.",
        "Étape 3 : comparer ses résultats à un relevé manuel sur deux semaines. Si les écarts sont forts, le module mesure mal votre marché.",
        "Étape 4 : n’envisager une plateforme GEO dédiée que si un besoin précis reste sans réponse : un moteur non couvert, des questions trop longues, plusieurs marchés.",
      ],
      subsections: [
        {
          title: "Le cas des entreprises locales",
          paragraphs: [
            "Une entreprise locale a rarement besoin d’une plateforme GEO. Ses clients posent des questions liées à une ville, et un relevé manuel ciblé, comme décrit dans notre méthode pour [suivre sa visibilité dans AI Mode](/blog/suivre-visibilite-ai-mode-google), reste plus fidèle.",
          ],
        },
      ],
    },
    {
      title: "Quels critères pour choisir un outil GEO ?",
      paragraphs: [
        "Qu’il s’agisse d’un module ou d’une plateforme, six critères permettent de juger un outil GEO pendant la période d’essai. Testez-les sur vos propres questions, jamais sur la démonstration de l’éditeur.",
      ],
      bullets: [
        "Questions libres : vous choisissez les formulations exactes, y compris des questions longues comme celles que vos clients tapent dans ChatGPT.",
        "Moteurs utiles à votre marché : Google, ChatGPT, Perplexity, Copilot ou Gemini, selon l’endroit où vos clients cherchent vraiment.",
        "Sources citées : l’outil montre les pages et les sites repris dans chaque réponse, pas seulement un score global.",
        "Répétition des mesures : les réponses d’IA varient, un bon outil pose la même question plusieurs fois et affiche une tendance.",
        "Localisation et langue : réponses mesurées en français, depuis la France, et si besoin depuis une ville précise.",
        "Export des données : vos relevés vous appartiennent et doivent sortir dans un tableur, pour être reliés au reste du reporting.",
      ],
      subsections: [
        {
          title: "Les pièges à éviter",
          paragraphs: [
            "Trois arguments commerciaux doivent éveiller la méfiance, car ils promettent une précision que les moteurs d’IA ne permettent pas.",
          ],
          bullets: [
            "Une « position » unique dans ChatGPT : une réponse d’IA n’est pas un classement stable, seule une fréquence sur plusieurs mesures a du sens.",
            "Un score de visibilité opaque, sans accès aux réponses ni aux sources qui le composent.",
            "Un volume de questions imposé par l’éditeur, sans rapport avec ce que vos clients demandent réellement.",
          ],
        },
      ],
    },
    {
      title: "Faut-il payer une prestation GEO ?",
      paragraphs: [
        "Un outil GEO mesure, une prestation GEO agit. La recherche montre que le levier est dans le contenu : [les auteurs de l’étude GEO démontrent que l’efficacité des stratégies d’optimisation varie selon les domaines](https://arxiv.org/abs/2311.09735), d’où l’intérêt d’un travail adapté à votre secteur.",
        "France Num le formule simplement : [il n’est ni nécessaire ni réaliste de transformer immédiatement l’ensemble de sa stratégie digitale, une démarche progressive est recommandée](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs).",
        "Une prestation se justifie quand personne en interne n’a le temps de lire les relevés et d’en tirer des actions. Elle doit couvrir un [audit de visibilité IA](/blog/audit-seo-geo-visibilite-ia) de départ, les pages à créer, les sources externes à obtenir et le suivi mensuel.",
        "Pour comparer les offres, notre guide pour [choisir une agence de référencement ChatGPT](/blog/agence-referencement-chatgpt-comment-choisir) liste les questions à poser. Le détail de notre accompagnement figure sur la page offre GEO.",
      ],
    },
    {
      title: "Scénario illustratif : une ETI industrielle arbitre entre sa suite SEO et une plateforme GEO",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un arbitrage réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel.",
        "Un fabricant de matériel de levage, 150 salariés, vend en France et en Belgique. Son équipe marketing de trois personnes utilise une suite SEO depuis cinq ans et reçoit deux offres de plateformes GEO.",
        "Semaines 1 à 4 : l’équipe active le rapport IA générative de la Search Console et AI Performance dans Bing Webmaster Tools. Elle découvre que deux fiches techniques concentrent la plupart des citations Copilot.",
        "Semaines 5 et 6 : elle teste le module IA de sa suite SEO sur 30 questions d’acheteurs. Les résultats Google sont cohérents avec son relevé manuel, mais ChatGPT n’est pas couvert.",
        "Semaines 7 et 8 : elle souscrit une plateforme GEO pour ChatGPT et Perplexity seulement, sur les 30 mêmes questions. Le budget reste limité, et chaque outil a un rôle clair.",
        "L’intérêt du scénario tient dans la méthode : partir des données gratuites, tester l’existant, puis acheter uniquement ce qui manque.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un outil GEO mesure mentions, citations et concurrents dans les réponses d’IA ; il ne rend pas une entreprise visible à lui seul.",
        "Deux rapports officiels gratuits existent : l’IA générative dans la Search Console et AI Performance dans Bing Webmaster Tools.",
        "Le module IA d’une suite SEO suffit à la plupart des PME s’il accepte vos questions et montre les sources citées.",
        "Une plateforme GEO dédiée se justifie avec plusieurs marchés, plusieurs moteurs suivis et une équipe qui exploite les données.",
        "Testez tout outil sur vos propres questions et comparez-le à un relevé manuel avant de souscrire.",
        "Une prestation GEO se justifie quand personne en interne ne transforme les relevés en actions ; comptez quatre à huit semaines pour une première tendance.",
      ],
    },
  ],
};

const dotsOpenai: ArticleWithTables = {
  slug: "dots-openai-agents-ia-pme",
  title: "Dots OpenAI : ce que ces agents IA changent pour une PME",
  seoTitle: "Dots d’OpenAI : fonctionnement, disponibilité et limites",
  description:
    "Les dots d’OpenAI expliqués aux dirigeants de PME : fonctionnement, accès en France, sécurité des données et alternative d’un agent sur mesure.",
  date: "30 septembre 2026",
  dateModified: "30 septembre 2026",
  readingTime: "11 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "dots OpenAI",
    "OpenAI dots",
    "dots ChatGPT",
    "agent dots OpenAI",
    "agent IA PME",
    "agent IA sur mesure",
    "GPT-6 Astra",
  ],
  intro:
    "OpenAI a présenté le 29 septembre 2026 les dots, des agents IA qui travaillent en continu dans ChatGPT et se connectent aux applications de l’entreprise. Pour un dirigeant de PME, la question n’est pas de savoir si c’est impressionnant, mais si c’est disponible, sûr et utile pour ses propres processus. Voici ce que dit réellement l’annonce, ce qu’elle change et les cas où un agent IA sur mesure reste le meilleur choix.",
  quickAnswer: {
    question: "Que sont les dots d’OpenAI ?",
    answer:
      "Les dots sont des agents IA d’OpenAI, présentés le 29 septembre 2026, propulsés par GPT-6 Astra et dotés de leur propre ordinateur dans le cloud. Ils travaillent 24 h/24 et 7 j/7, apprennent les préférences de leur utilisateur et se connectent à plus de 4 000 applications. On leur parle dans ChatGPT, par SMS, Slack ou Teams. Le premier dot est inclus dans les forfaits Pro et Business Premium, avec des règles d’approbation pour les actions sensibles.",
  },
  contextualLinks: [
    { label: "notre offre d’agents IA", href: "/agents-ia" },
    { label: "agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "choisir une agence agents IA", href: "/blog/agence-agents-ia-comment-choisir-prestataire" },
  ],
  bodyCta: {
    intro: "Vous vous demandez si un dot suffit ou s’il vous faut un agent connecté à vos outils ?",
    linkLabel: "Demandez un atelier de cadrage",
    href: "/contact",
    outro: ", on compare les deux options sur votre processus.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agence-agents-ia-comment-choisir-prestataire",
    "outils-ia-pme",
  ],
  faqTitle: "FAQ : les dots d’OpenAI en entreprise",
  faqItems: [
    {
      question: "Les dots sont-ils disponibles pour une entreprise française ?",
      answer:
        "Oui avec un forfait ChatGPT Business Premium, qu’OpenAI annonce disponible dans toutes les régions ChatGPT prises en charge. Le forfait Pro exclut au lancement l’Espace économique européen, la Suisse et le Royaume-Uni. Les forfaits Enterprise accèdent à une bêta activée par l’administrateur.",
    },
    {
      question: "Combien coûte un dot ?",
      answer:
        "Selon OpenAI, le premier dot est inclus sans frais supplémentaires dans les forfaits Pro et Business Premium. OpenAI annonce qu’il sera possible, à l’avenir, de payer un montant mensuel fixe pour ajouter des dots ou augmenter leur capacité de travail.",
    },
    {
      question: "Un dot peut-il agir sans validation humaine ?",
      answer:
        "Oui pour certaines actions, selon des règles intégrées et des règles personnalisées. Vous pouvez autoriser, soumettre à approbation ou bloquer des actions. Certaines tâches sensibles, comme changer un mot de passe, restent toujours réservées à l’utilisateur.",
    },
    {
      question: "Les données de l’entreprise servent-elles à entraîner les modèles ?",
      answer:
        "OpenAI indique ne pas utiliser par défaut le contenu des espaces de travail Business, Enterprise ou Edu pour améliorer ses modèles. Avec les forfaits personnels, c’est un réglage que l’utilisateur choisit. Vérifiez ce paramètre avant de connecter vos applications.",
    },
    {
      question: "Un dot remplace-t-il un agent IA sur mesure ?",
      answer:
        "Pas quand le processus dépend d’un logiciel métier absent des plugins, de données qui doivent rester dans un périmètre défini, ou de règles propres à votre entreprise. Le dot convient aux tâches personnelles d’organisation ; l’agent sur mesure aux processus partagés et critiques.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce que les dots d’OpenAI ?",
      paragraphs: [
        "Les dots sont des agents IA qu’OpenAI a présentés le 29 septembre 2026 dans ChatGPT. Selon l’annonce, [ils sont propulsés par GPT-6 Astra et disposent de leur propre ordinateur dans le cloud](https://openai.com/fr-FR/index/introducing-dots/).",
        "Leur promesse tient en trois points. [Ils peuvent œuvrer aux objectifs de leur utilisateur 24 h/24 et 7 j/7 et se connectent à plus de 4 000 applications grâce à l’écosystème de plugins](https://openai.com/fr-FR/index/introducing-dots/).",
        "Chaque dot a aussi [sa propre identité pour les accès et les autorisations](https://openai.com/fr-FR/index/introducing-dots/), ce qui le distingue d’un simple assistant conversationnel qui attend une question.",
      ],
      subsections: [
        {
          title: "Qu’est-ce qu’un dot en IA ?",
          paragraphs: [
            "Dans le vocabulaire d’OpenAI, un dot est un agent personnel : il prend en charge un projet, le fait avancer seul, et revient vers vous quand une décision vous appartient.",
            "C’est la définition même d’un agent IA, que nous détaillons dans notre guide de l’[agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme) : un logiciel qui agit dans vos outils, pas seulement un logiciel qui répond.",
          ],
        },
      ],
    },
    {
      title: "Que peuvent faire les dots au quotidien ?",
      paragraphs: [
        "OpenAI illustre l’annonce avec des usages professionnels : transformer des retours clients en correctifs testés, adapter un lancement de produit, relancer une analyse quand de nouvelles données arrivent, mettre à jour une proposition commerciale.",
        "Le dot apprend en travaillant. Selon OpenAI, [plus vous travaillez ensemble, mieux votre dot connaît vos préférences et votre façon de penser](https://openai.com/fr-FR/index/introducing-dots/).",
        "Il agit aussi sans qu’on le sollicite. OpenAI décrit une [recherche proactive, menée avec des outils restreints qui ne peuvent ni envoyer de messages, ni modifier le contenu des applications, ni contrôler le navigateur ou l’ordinateur](https://openai.com/fr-FR/index/introducing-dots/).",
      ],
      bullets: [
        "Suivi de projet : le dot garde un dossier en mouvement même lorsqu’il travaille déjà sur plusieurs autres.",
        "Préparation de documents : propositions, synthèses, comptes rendus à partir des applications connectées.",
        "Veille et relances : repérage des sujets qui demandent votre attention dans la messagerie ou l’agenda.",
        "Délégation de tâches plus lourdes à Codex ou ChatGPT Work, comptées dans les limites d’usage habituelles.",
      ],
    },
    {
      title: "Comment utiliser les dots de ChatGPT ?",
      paragraphs: [
        "Le démarrage se fait sur ordinateur. OpenAI indique qu’il faut [ouvrir les dots dans l’application de bureau ChatGPT ou dans le navigateur sur ordinateur, connecter ses applications, puis laisser le dot se mettre au travail](https://openai.com/fr-FR/index/introducing-dots/).",
        "Une fois le dot configuré, il reste accessible dans l’application mobile. Les applications auxquelles il accède se choisissent depuis les paramètres existants des applications dans ChatGPT.",
      ],
      subsections: [
        {
          title: "Sur quels canaux parler à son dot ?",
          paragraphs: [
            "On écrit ou on appelle son dot dans ChatGPT, sur le Web, le mobile et l’ordinateur. Selon OpenAI, [votre dot peut également utiliser les SMS, Slack et Teams](https://openai.com/fr-FR/index/introducing-dots/), et il conserve le contexte d’un canal à l’autre.",
          ],
        },
      ],
    },
    {
      title: "Les dots sont-ils disponibles en France ?",
      paragraphs: [
        "C’est le point à vérifier avant tout. Le centre d’aide d’OpenAI précise que [les dots sont déployés pour les utilisateurs Pro dans les marchés hors Espace économique européen, Suisse et Royaume-Uni](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot).",
        "Les entreprises ne sont pas exclues pour autant. Le même article indique que [les dots sont aussi disponibles pour les utilisateurs Business Premium dans toutes les régions ChatGPT prises en charge](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot).",
        "Côté coût, [le premier dot est inclus dans le forfait Pro ou Business Premium sans frais supplémentaires](https://openai.com/fr-FR/index/introducing-dots/), et OpenAI annonce un futur montant mensuel fixe pour ajouter des dots.",
      ],
      table: {
        caption: "Accès aux dots selon le forfait ChatGPT, d’après OpenAI",
        headers: ["Forfait", "Accès aux dots", "Point d’attention pour une entreprise française"],
        rows: [
          ["Pro", "Premier dot inclus", "Déploiement hors EEE, Suisse et Royaume-Uni au lancement"],
          ["Business Premium", "Premier dot inclus", "Disponible dans toutes les régions ChatGPT prises en charge"],
          ["Enterprise, Edu", "Bêta", "Désactivée par défaut, activation par l’administrateur"],
        ],
      },
    },
    {
      title: "Les données de l’entreprise sont-elles protégées avec les dots ?",
      paragraphs: [
        "OpenAI détaille ses protections dans une page dédiée. Elle reconnaît qu’[une page Web, un e-mail ou un document peut contenir des instructions malveillantes visant à détourner un dot, un problème appelé injection de prompt](https://openai.com/index/how-we-build-safety-security-and-privacy-into-dots/).",
        "Les règles d’action sont paramétrables. [Les règles personnalisées permettent d’autoriser certaines actions, d’exiger une approbation ou de les bloquer](https://openai.com/fr-FR/index/introducing-dots/), et certaines tâches sensibles, comme changer un mot de passe, restent réservées à l’utilisateur.",
        "Sur l’entraînement, OpenAI indique que [par défaut, le contenu des espaces de travail ChatGPT Business, Enterprise ou Edu n’est pas utilisé pour améliorer ses modèles](https://openai.com/fr-FR/index/introducing-dots/). C’est un réglage à contrôler dès l’ouverture.",
      ],
      subsections: [
        {
          title: "Ce que le RGPD et l’AI Act imposent quand même",
          paragraphs: [
            "Connecter un dot à la messagerie ou au CRM reste un traitement de données personnelles. La CNIL rappelle qu’[un système d’IA reposant sur des données personnelles doit toujours être déployé avec une finalité bien définie](https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd).",
            "La même page précise que [les données collectées doivent être adéquates, pertinentes et limitées à ce qui est nécessaire](https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd). Ne connectez donc que les applications utiles à la tâche confiée.",
            "Enfin, [le règlement européen sur l’IA est devenu applicable le 2 août 2026](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Il impose notamment d’informer une personne qu’elle échange avec une machine, par exemple un client qui reçoit un message d’un dot.",
          ],
        },
      ],
    },
    {
      title: "Que changent les dots pour une PME ?",
      paragraphs: [
        "Les dots rendent l’agent IA accessible sans projet technique : un dirigeant peut déléguer une partie de son suivi quotidien dans l’outil qu’il utilise déjà, sans développement ni hébergement à gérer.",
        "Ils arrivent dans un marché encore jeune. Selon l’Insee, [18 % des entreprises implantées en France déclarent utiliser au moins une technologie d’IA en 2025](https://www.insee.fr/fr/statistiques/9025878). Un agent inclus dans un abonnement peut accélérer cette adoption.",
        "Pour démarrer, notre guide pour [utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise) aide à repérer les tâches répétitives qui se prêtent à la délégation, avant même de choisir un outil.",
      ],
    },
    {
      title: "Quelles sont les limites des dots pour une entreprise ?",
      paragraphs: [
        "OpenAI le dit lui-même : [les dots peuvent toujours commettre des erreurs, il faut donc vérifier systématiquement les travaux à enjeux importants](https://openai.com/fr-FR/index/introducing-dots/). C’est une limite de fond, pas un détail.",
        "Le marché des agents invite aussi à la prudence. [Gartner prévoit que plus de 40 % des projets d’IA agentique seront annulés d’ici fin 2027, en raison de coûts croissants, d’une valeur métier floue ou de contrôles de risque insuffisants](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027).",
      ],
      bullets: [
        "Un dot travaille pour une personne : il n’est pas conçu, dans sa version standard, pour porter un processus partagé par toute une équipe.",
        "Les logiciels métier absents de l’écosystème de plugins restent hors de portée, par exemple un ERP sectoriel ou un outil développé en interne sans plugin.",
        "Les dots spécialisés pour les organisations démarrent par des projets pilotes ciblés, accompagnés par les équipes d’OpenAI.",
        "La dépendance à un seul fournisseur est totale : forfait, modèle, règles et historique restent chez OpenAI.",
      ],
    },
    {
      title: "Dots ou agent IA sur mesure : que choisir ?",
      paragraphs: [
        "Les deux approches ne s’opposent pas, elles répondent à des besoins différents. Le tableau ci-dessous aide à trancher processus par processus.",
      ],
      table: {
        caption: "Dot d’OpenAI ou agent IA sur mesure connecté aux outils de l’entreprise",
        headers: ["Critère", "Dot d’OpenAI", "Agent IA sur mesure"],
        rows: [
          ["Mise en route", "Immédiate dans ChatGPT", "Cadrage puis quelques semaines de connexion"],
          ["Périmètre", "Tâches d’une personne", "Processus partagé par une équipe"],
          ["Outils connectés", "Applications de l’écosystème de plugins", "Tout outil doté d’une API, y compris un logiciel métier"],
          ["Règles métier", "Préférences apprises et règles d’approbation", "Règles écrites, testées et journalisées"],
          ["Données", "Traitées dans l’environnement d’OpenAI", "Périmètre et hébergement choisis par l’entreprise"],
          ["Maintenance", "Assurée par OpenAI", "Contrat de suivi avec le prestataire"],
        ],
      },
      subsections: [
        {
          title: "Quand un agent IA sur mesure reste préférable",
          paragraphs: [
            "Il reste préférable quand le processus traverse plusieurs outils dont un logiciel métier, quand plusieurs personnes en dépendent, ou quand les données doivent rester dans un périmètre défini. C’est le cœur de notre [offre d’agents IA](/agents-ia).",
            "Pour comparer les prestataires, appuyez-vous sur notre guide pour [choisir une agence agents IA](/blog/agence-agents-ia-comment-choisir-prestataire). Pour les besoins plus simples, les [outils IA pour PME](/blog/outils-ia-pme) prêts à l’emploi suffisent souvent.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : un négoce de matériaux teste un dot pendant six semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer une démarche réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel.",
        "Une entreprise de négoce de matériaux de 25 salariés souscrit ChatGPT Business Premium. Sa dirigeante active un dot, connecte sa messagerie et son agenda, et exige une approbation pour tout envoi externe.",
        "Semaines 1 et 2 : le dot prépare chaque matin une synthèse des demandes clients et des relances en attente. La dirigeante valide ou corrige ; deux erreurs de priorité sont signalées et corrigées.",
        "Semaines 3 et 4 : le dot rédige les brouillons de relance des devis. Environ trois heures hebdomadaires sont libérées, mais les devis restent dans l’ERP métier, que le dot ne peut pas lire.",
        "Semaines 5 et 6 : l’entreprise garde le dot pour l’organisation de la dirigeante et lance un agent sur mesure connecté à l’ERP pour les relances de devis, un processus partagé par trois commerciaux.",
        "La leçon est simple : le dot sert la personne, l’agent sur mesure sert le processus. Les deux cohabitent sans difficulté.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Les dots sont des agents IA d’OpenAI, présentés le 29 septembre 2026, propulsés par GPT-6 Astra et dotés d’un ordinateur dans le cloud.",
        "Ils travaillent 24 h/24 et 7 j/7, se connectent à plus de 4 000 applications et répondent dans ChatGPT, par SMS, Slack ou Teams.",
        "En France, l’accès passe par Business Premium : le forfait Pro exclut au lancement l’EEE, la Suisse et le Royaume-Uni.",
        "Les règles d’approbation, le réglage d’entraînement et le RGPD se vérifient avant de connecter la moindre application.",
        "Un dot sert une personne ; un agent sur mesure sert un processus partagé qui dépend d’un logiciel métier.",
        "Testez sur quatre à huit semaines, avec validation humaine, avant d’élargir l’autonomie.",
      ],
    },
  ],
};

const referencementSearchgpt: ArticleWithTables = {
  slug: "referencement-searchgpt-chatgpt-search",
  title: "Référencement SearchGPT : être cité dans ChatGPT search",
  seoTitle: "SearchGPT : comment être référencé et cité par ChatGPT",
  description:
    "Comment ChatGPT search, l’ex-SearchGPT, choisit ses sources, le rôle d’OAI-SearchBot et des index tiers, et la méthode pour y être cité.",
  date: "7 octobre 2026",
  dateModified: "5 novembre 2026",
  readingTime: "15 min",
  category: "SEO IA",
  articleSection: "SEO IA",
  keywords: [
    "référencement SearchGPT",
    "SearchGPT",
    "ChatGPT search",
    "être référencé sur SearchGPT",
    "être cité sur SearchGPT",
    "OAI-SearchBot",
    "Bing Webmaster Tools",
    "consultant SEO ChatGPT search",
    "être cité par ChatGPT",
    "référencement ChatGPT search",
    "ChatGPT search et Bing",
  ],
  intro:
    "Le référencement SearchGPT consiste à rendre vos pages trouvables, lisibles et citables par la recherche web intégrée à ChatGPT, que l’on appelait SearchGPT pendant sa phase de test. Contrairement à Google, ChatGPT search ne présente pas dix liens bleus : il rédige une réponse et affiche quelques sources cliquables à côté du texte. Voici comment ce moteur sélectionne ses sources, ce qui bloque la plupart des sites et la méthode concrète pour y être cité.",
  quickAnswer: {
    question: "Comment être référencé sur SearchGPT ?",
    answer:
      "Pour être référencé sur SearchGPT, devenu ChatGPT search, autorisez d’abord le robot OAI-SearchBot dans le robots.txt et sur le CDN. Soignez ensuite votre indexation dans les moteurs tiers que ChatGPT interroge, dont Bing, et publiez des pages qui répondent à la question dès la première phrase. Les mentions dans des comparatifs, annuaires et médias fiables font la différence sur les requêtes concurrentielles. Comptez quatre à huit semaines avant les premières citations, et méfiez-vous de toute citation garantie contre paiement.",
  },
  contextualLinks: [
    { label: "notre agence de référencement ChatGPT", href: "/" },
    { label: "notre guide pour apparaître sur ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
    { label: "le référencement local ChatGPT", href: "/blog/referencement-local-chatgpt-apparaitre-ville" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir si ChatGPT search cite déjà votre site ?",
    linkLabel: "Demandez un audit de visibilité IA",
    href: "/contact",
    outro: ", on vérifie l’accès des robots, vos citations et celles de vos concurrents.",
  },
  relatedSlugs: [
    "referencement-chatgpt-apparaitre-ia",
    "referencement-local-chatgpt-apparaitre-ville",
    "suivre-visibilite-chatgpt-ia",
    "chatgpt-recommande-concurrent-pourquoi",
  ],
  faqTitle: "FAQ : référencement SearchGPT",
  faqItems: [
    {
      question: "SearchGPT existe-t-il encore ?",
      answer:
        "Non, SearchGPT était un prototype testé en 2024 par un petit groupe d’utilisateurs. Ses fonctions ont été intégrées à ChatGPT sous le nom de ChatGPT search, disponible pour tous dans les régions où ChatGPT est proposé, sans inscription.",
    },
    {
      question: "Faut-il payer pour être référencé sur SearchGPT ?",
      answer:
        "Non, OpenAI indique que tout site ou éditeur peut choisir d’apparaître dans ChatGPT search. Les partenariats éditeurs existent, mais une PME n’en a pas besoin : autoriser OAI-SearchBot et publier des pages utiles reste la base de tout référencement SearchGPT.",
    },
    {
      question: "Bloquer GPTBot empêche-t-il d’apparaître dans ChatGPT search ?",
      answer:
        "Non, les deux robots sont indépendants. GPTBot concerne l’entraînement des modèles, OAI-SearchBot concerne la recherche. Vous pouvez refuser l’entraînement tout en restant visible dans ChatGPT search, à condition de laisser OAI-SearchBot accéder à vos pages.",
    },
    {
      question: "Combien de temps faut-il pour être cité sur SearchGPT ?",
      answer:
        "Une correction du robots.txt est prise en compte rapidement, selon la documentation d’OpenAI sur ses robots. Les premières citations sur des questions précises arrivent plutôt entre quatre et huit semaines, et une présence stable face à des concurrents installés demande plusieurs mois.",
    },
    {
      question: "Le SEO Google suffit-il pour être visible dans ChatGPT search ?",
      answer:
        "Il en est la base, mais il ne suffit pas toujours. ChatGPT search interroge des index tiers, réécrit les questions et cite des pages qui répondent précisément. Un site bien classé sur Google mais fermé à OAI-SearchBot restera invisible dans les réponses.",
    },
    {
      question: "ChatGPT search utilise-t-il Bing ?",
      answer:
        "OpenAI indique que des requêtes dissociées peuvent être partagées avec des fournisseurs de recherche tiers tels que Bing, seul moteur nommé dans sa documentation. Être bien indexé par Bing, via Bing Webmaster Tools et IndexNow, fait donc partie des bases du référencement SearchGPT.",
    },
    {
      question: "Un site e-commerce peut-il apparaître dans ChatGPT search ?",
      answer:
        "Oui, les pages produits sont traitées comme les autres pages dès lors qu’OAI-SearchBot y accède. OpenAI publie en plus une spécification de flux produit pour la découverte de produits dans ChatGPT, utile aux boutiques qui veulent décrire leur catalogue de façon structurée et à jour.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce que le référencement SearchGPT ?",
      paragraphs: [
        "Le référencement SearchGPT regroupe les actions qui augmentent la probabilité qu’une page soit lue, reprise et citée en source quand ChatGPT effectue une recherche sur le web pour répondre à un utilisateur.",
        "C’est une branche du GEO, l’optimisation pour les moteurs génératifs, centrée sur un seul moteur : celui d’OpenAI. Nous présentons la logique générale de ces moteurs dans [notre guide pour apparaître sur ChatGPT](/blog/referencement-chatgpt-apparaitre-ia). Les six bases à poser avant d’optimiser pour ChatGPT search, dont la nouvelle fiche entreprise Business Hub, sont détaillées dans [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise).",
        "L’audience justifie l’effort, puisque [ChatGPT a atteint 900 millions d’utilisateurs actifs hebdomadaires, selon l’annonce d’OpenAI rapportée par TechCrunch le 27 février 2026](https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users). Pour être accompagné sur ce sujet, découvrez notre [agence de référencement ChatGPT](/).",
      ],
    },
    {
      title: "SearchGPT et ChatGPT search, est-ce la même chose ?",
      paragraphs: [
        "Oui, il s’agit du même moteur d’OpenAI, observé à deux étapes de sa vie : le prototype de test, puis la fonction intégrée à ChatGPT. [OpenAI a présenté SearchGPT le 25 juillet 2024 comme un prototype temporaire, ouvert à un petit groupe d’utilisateurs et d’éditeurs pour recueillir leurs retours](https://openai.com/index/searchgpt-prototype/).",
        "[OpenAI a ensuite lancé ChatGPT search le 31 octobre 2024, puis l’a rendu accessible le 5 février 2025 à tous les utilisateurs des régions où ChatGPT est disponible, sans inscription](https://openai.com/index/introducing-chatgpt-search/).",
        "Les internautes continuent pourtant de chercher « référencement SearchGPT » ou « comment être référencé sur Search GPT ». La réponse est la même dans les deux cas : on optimise aujourd’hui pour la recherche intégrée à ChatGPT.",
      ],
    },
    {
      title: "ChatGPT utilise-t-il Bing ou Google pour ses réponses ?",
      paragraphs: [
        "ChatGPT search s’appuie sur des moteurs tiers, et OpenAI ne nomme qu’un seul d’entre eux. Son centre d’aide indique que [des requêtes de recherche dissociées peuvent être partagées avec des fournisseurs de recherche tiers tels que Bing](https://help.openai.com/en/articles/9237897-chatgpt-search).",
        "Google n’apparaît pas dans cette documentation. En pratique, une page bien indexée par Bing, déclarée dans Bing Webmaster Tools et poussée par IndexNow, part donc avec un avantage réel dans ChatGPT search.",
        "Cela ne dispense pas du SEO Google, où l’immense majorité de vos clients continue de chercher. Les deux chantiers partagent les mêmes fondations, comme le montre la méthode de notre [audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia).",
        "Le tableau ci-dessous résume les quatre robots listés dans [la documentation d’OpenAI sur ses robots](https://developers.openai.com/api/docs/bots), chacun avec sa propre liste d’adresses IP publiée et sa propre règle dans le robots.txt.",
      ],
      table: {
        caption: "Les robots d’OpenAI et ce qu’il faut en faire pour le référencement SearchGPT",
        headers: ["Robot", "Rôle selon OpenAI", "À autoriser pour ChatGPT search ?"],
        rows: [
          ["OAI-SearchBot", "Fait apparaître les sites dans les résultats de recherche de ChatGPT", "Oui, dans le robots.txt et sur le CDN, avec ses adresses IP publiées"],
          ["ChatGPT-User", "Visite une page à la demande d’un utilisateur, sans exploration automatique", "Oui, sinon ChatGPT ne peut pas lire une page qu’on lui soumet"],
          ["GPTBot", "Collecte des contenus pour l’entraînement des modèles", "Au choix : le refuser n’empêche pas d’apparaître dans la recherche"],
          ["OAI-AdsBot", "Robot distinct, listé avec ses propres adresses IP", "Règle indépendante des autres, à décider selon votre politique"],
        ],
      },
      subsections: [
        {
          title: "Comment ChatGPT search sélectionne-t-il les sources web à citer ?",
          paragraphs: [
            "Le circuit comporte trois filtres successifs : l’accès du robot à la page, la présence dans l’index interrogé, puis la sélection par le modèle de quelques pages qui répondent précisément à la requête réécrite.",
            "Le dernier filtre favorise les pages précises, datées et cohérentes avec les autres sources. [France Num rappelle que l’intégration de données chiffrées et de références renforce l’autorité perçue et peut accroître la visibilité jusqu’à +40 % sur des requêtes complexes](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs).",
            "Quand un concurrent est cité à votre place, la cause se trouve presque toujours dans l’un de ces trois filtres. Notre article [ChatGPT recommande votre concurrent](/blog/chatgpt-recommande-concurrent-pourquoi) détaille la méthode de diagnostic, filtre par filtre.",
          ],
        },
      ],
    },
    {
      title: "Qu’est-ce que le référencement sur l’IA ?",
      paragraphs: [
        "Le référencement sur l’IA, ou GEO, désigne l’ensemble des actions qui rendent une entreprise visible et citée dans les réponses d’assistants comme ChatGPT, Gemini ou Perplexity. Le référencement SearchGPT en est la déclinaison pour le moteur d’OpenAI.",
        "[France Num note que ces interfaces conversationnelles représentent pour l’instant moins de 20 % des recherches et 1 % du trafic généré vers les sites, mais progressent très rapidement](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs). [Le même guide indique qu’en France, près de 44 % des personnes en âge de travailler utilisent déjà ChatGPT ou d’autres outils d’IA générative](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs).",
        "Pour une PME, la question n’est donc plus de savoir s’il faut s’en occuper, mais par quoi commencer. Un [consultant GEO](/blog/consultant-geo-role-missions-choisir) peut cadrer ce démarrage, mais les premières vérifications restent faisables en interne.",
      ],
    },
    {
      title: "Quels sont les 3 piliers du référencement ?",
      paragraphs: [
        "Le référencement repose sur trois piliers : la technique, qui rend le site accessible et rapide ; le contenu, qui répond aux questions des clients ; l’autorité, construite par les mentions et les liens venus d’autres sites.",
        "Ces trois piliers restent valables pour ChatGPT search, avec une traduction différente. La technique inclut l’accès d’OAI-SearchBot, le contenu doit fournir des phrases citables, et l’autorité se mesure aux sources tierces qui vous nomment.",
        "Google confirme cette continuité pour ses propres fonctions d’IA : [sa documentation indique qu’il n’existe aucune exigence supplémentaire ni optimisation particulière pour apparaître dans les AI Overviews ou le Mode IA](https://developers.google.com/search/docs/appearance/ai-features). Notre guide pour [être visible dans Google AI Overviews](/blog/etre-visible-google-ai-overviews) en tire la méthode.",
      ],
      bullets: [
        "Technique : robots.txt, CDN, vitesse, indexation dans Google et Bing, balisage Schema.org.",
        "Contenu : une réponse directe en tête de page, des faits datés et sourcés, une FAQ qui reprend les questions réelles.",
        "Autorité : avis, annuaires, comparatifs et médias qui citent votre marque, là où ChatGPT va chercher ses sources.",
      ],
    },
    {
      title: "Comment fonctionne la recherche de ChatGPT ?",
      paragraphs: [
        "Comprendre le circuit d’une réponse évite la plupart des erreurs de référencement que nous constatons en audit. ChatGPT search ne parcourt pas tout le web à chaque question : il interroge des index existants, sélectionne quelques pages et rédige une synthèse à partir de leur contenu.",
      ],
      subsections: [
        {
          title: "Une recherche déclenchée par la question",
          paragraphs: [
            "Selon le centre d’aide d’OpenAI, [ChatGPT peut chercher sur le web automatiquement quand la question gagne à s’appuyer sur une information récente](https://help.openai.com/en/articles/9237897-chatgpt-search), et l’utilisateur peut aussi la lancer lui-même.",
            "Une question générale comme « qu’est-ce que le GEO » peut recevoir une réponse sans recherche. Une question datée, locale ou comparative, comme « quelle agence choisir à Nantes en 2026 », déclenche presque toujours une recherche web.",
          ],
        },
        {
          title: "Des sources venues de fournisseurs tiers",
          paragraphs: [
            "OpenAI précise que [ChatGPT search s’appuie sur des fournisseurs de recherche tiers et sur des contenus fournis directement par ses partenaires](https://openai.com/index/introducing-chatgpt-search/). Votre indexation dans les grands moteurs de recherche conditionne donc directement votre présence dans les résultats que ChatGPT peut lire et citer.",
            "Le même centre d’aide explique que [ChatGPT réécrit généralement la question en une ou plusieurs requêtes ciblées, qu’il envoie à ces fournisseurs](https://help.openai.com/en/articles/9237897-chatgpt-search). Vos pages doivent répondre à ces requêtes courtes et précises, pas seulement à la question longue de l’utilisateur.",
          ],
        },
      ],
    },
    {
      title: "Comment être référencé sur SearchGPT ?",
      paragraphs: [
        "Cinq leviers couvrent l’essentiel du référencement SearchGPT pour une PME, quel que soit son secteur ou la taille de son site. Les deux premiers sont techniques et conditionnent tout le reste, les trois suivants décident si votre page sera citée plutôt que celle d’un concurrent.",
      ],
      subsections: [
        {
          title: "1. Autoriser OAI-SearchBot, sur le site et sur le CDN",
          paragraphs: [
            "La documentation d’OpenAI est explicite : [OAI-SearchBot sert à faire apparaître les sites dans la recherche de ChatGPT, et un site qui l’exclut n’est pas affiché dans les réponses de ChatGPT search](https://developers.openai.com/api/docs/bots).",
            "Le centre d’aide ajoute que [l’hébergeur ou le CDN doit aussi accepter le trafic venant des adresses IP publiées par OpenAI pour son robot de recherche](https://help.openai.com/en/articles/9237897-chatgpt-search). Un pare-feu ou une protection anti-robots trop stricte suffit à rendre un site entier invisible, même avec un robots.txt parfaitement configuré.",
            "Après correction, [OpenAI indique qu’il faut compter environ 24 heures pour qu’une modification du robots.txt soit prise en compte](https://developers.openai.com/api/docs/bots). C’est la vérification la plus rapide et la plus rentable de toute la démarche, à faire avant d’écrire la moindre page.",
          ],
        },
        {
          title: "2. Être bien indexé par les moteurs que ChatGPT interroge",
          paragraphs: [
            "Puisque ChatGPT s’appuie sur des index tiers, une page absente de ces index a peu de chances d’être citée. Déclarez votre site dans Google Search Console et dans Bing Webmaster Tools, avec un sitemap à jour.",
            "Pour accélérer la découverte des nouvelles pages, [IndexNow permet de signaler instantanément aux moteurs participants, dont Microsoft Bing, qu’un contenu a été ajouté, modifié ou supprimé](https://www.indexnow.org/). Nous l’utilisons d’ailleurs à chaque publication sur ce blog, en complément de la demande d’indexation dans la Search Console.",
          ],
        },
        {
          title: "3. Publier des pages qui répondent dès la première phrase",
          paragraphs: [
            "ChatGPT reprend volontiers une phrase qui répond exactement à la requête réécrite. Commencez chaque page par une définition ou une réponse directe de deux phrases, puis développez avec des exemples, des étapes et des données sourcées.",
            "Une page de services qui énumère des slogans et des promesses générales ne donne aucune phrase à citer au moteur. Une page qui répond à « combien de temps pour être cité par ChatGPT » avec un délai réaliste et une méthode a toutes ses chances.",
          ],
        },
        {
          title: "4. Baliser les pages avec des données structurées",
          paragraphs: [
            "Le balisage Schema.org aide les moteurs à comprendre qui vous êtes, ce que vous proposez et où vous exercez. Les types Organization, LocalBusiness, Article et FAQPage couvrent la grande majorité des besoins d’une PME, sans balisage exotique ni extension payante.",
            "Notre [guide Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) donne le balisage à copier, et le fichier décrit dans [notre guide llms.txt](/blog/llms-txt-guide-pratique) complète ce travail pour les robots d’IA.",
          ],
        },
        {
          title: "5. Exister dans les sources tierces que ChatGPT consulte",
          paragraphs: [
            "Sur les questions comparatives, ChatGPT cite souvent des annuaires, des comparatifs, des médias spécialisés et des forums plutôt que les sites des entreprises. Une marque absente de ces sources a peu de chances d’être nommée, même si son propre site est techniquement irréprochable.",
            "Nous détaillons ce point dans [pourquoi votre site ne suffit pas](/blog/sources-citees-ia-site-ne-suffit-pas), avec une méthode pour repérer les sources qui reviennent sur votre marché et y obtenir une mention utile.",
          ],
        },
        {
          title: "Comment apparaître dans les résultats shopping de ChatGPT ?",
          paragraphs: [
            "Pour les sites marchands, OpenAI publie une spécification de flux produit destinée à la découverte de produits dans ChatGPT. [Le format exige neuf champs de base par article, dont l’identifiant, le titre, la description, l’URL, la marque, le vendeur, l’image, la disponibilité et le prix](https://developers.openai.com/commerce/product-feeds/spec).",
            "[La même documentation demande une ligne par article ou variante achetable, et une mise à jour du flux dès qu’une promotion commence ou se termine](https://developers.openai.com/commerce/product-feeds/spec). Un flux à jour complète le travail sur les pages produits, il ne le remplace pas.",
          ],
        },
      ],
    },
    {
      title: "Comment être référencé et cité sur SearchGPT ?",
      paragraphs: [
        "Être référencé et être cité sont deux choses distinctes, et la confusion explique beaucoup de déceptions. Une page référencée peut être lue par ChatGPT sans apparaître dans la réponse, alors qu’une page citée s’affiche en lien à côté du texte rédigé.",
        "Selon le centre d’aide d’OpenAI, [l’utilisateur peut cliquer sur une citation pour ouvrir la source, ou ouvrir le bouton Sources pour voir les pages citées et d’autres liens pertinents](https://help.openai.com/en/articles/9237897-chatgpt-search). En pratique, seules les pages citées génèrent réellement des visites vers votre site depuis ChatGPT.",
        "Pour passer du statut de page lue à celui de page citée, chaque paragraphe doit pouvoir être repris seul : une affirmation claire, un chiffre sourcé, une date, un nom propre. Les formulations vagues, du type « solutions innovantes pour votre performance », ne sont pratiquement jamais reprises dans une réponse.",
      ],
      subsections: [
        {
          title: "Comment être référencé localement sur SearchGPT ?",
          paragraphs: [
            "Sur une question locale, ChatGPT search tient compte de la position de l’utilisateur et cite souvent des fiches d’établissement, des annuaires et des avis plutôt que le site de l’entreprise elle-même.",
            "Une fiche Google Business Profile complète, des avis récents, des informations identiques partout et une page par ville restent les leviers les plus efficaces. La méthode complète se trouve dans notre guide [référencement local ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville).",
          ],
        },
      ],
    },
    {
      title: "Comment apparaître dans ChatGPT ?",
      paragraphs: [
        "ChatGPT peut parler de votre entreprise de deux façons : à partir de ce que le modèle a appris pendant son entraînement, ou à partir de pages trouvées en direct par la recherche. Le référencement SearchGPT agit sur la seconde voie, celle qui reflète vos pages telles qu’elles sont aujourd’hui.",
        "La première voie dépend du robot GPTBot, qui collecte des contenus pour l’entraînement. [OpenAI rappelle que SearchGPT est distinct de l’entraînement, et qu’un site peut apparaître dans la recherche même s’il refuse l’entraînement des modèles](https://openai.com/index/searchgpt-prototype/).",
        "Pour une PME, la recherche est le levier le plus rapide, car elle reflète vos pages actuelles. Notre guide [référencement ChatGPT](/blog/referencement-chatgpt-apparaitre-ia) couvre les deux voies, et [le référencement local ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville) traite le cas des requêtes géographiques.",
      ],
    },
    {
      title: "Comment se référencer sur ChatGPT ?",
      paragraphs: [
        "Se référencer sur ChatGPT revient à travailler les deux voies décrites plus haut, avec une priorité claire pour une PME : la recherche web, qui reflète vos pages actuelles et réagit en quelques semaines.",
      ],
      bullets: [
        "Semaine 1 : vérifier l’accès d’OAI-SearchBot, déclarer le site dans Bing Webmaster Tools et Google Search Console, activer IndexNow.",
        "Semaines 2 à 4 : réécrire les cinq pages les plus importantes pour qu’elles répondent dès la première phrase, avec des sources datées.",
        "Semaines 4 à 8 : obtenir des mentions dans deux ou trois sources que ChatGPT cite déjà sur vos questions, puis mesurer chaque semaine.",
      ],
      subsections: [
        {
          title: "Peut-on se référencer sur ChatGPT sans agence ?",
          paragraphs: [
            "Oui, les vérifications techniques et la réécriture des pages principales sont à la portée d’une PME organisée. [ChatGPT lui-même peut aider à préparer ce travail](/blog/utiliser-chatgpt-pour-le-seo), à condition de vérifier chaque information avant publication.",
            "L’accompagnement devient utile quand il faut obtenir des mentions tierces, arbitrer entre plusieurs chantiers et tenir la mesure dans la durée. Notre page offre décrit comment nous menons SEO et GEO ensemble.",
          ],
        },
      ],
    },
    {
      title: "SearchGPT face à Google : deux logiques de référencement",
      paragraphs: [
        "Les fondations sont communes, mais la façon de gagner diffère. Le tableau ci-dessous résume ce qui change entre un moteur qui classe des pages et un moteur qui rédige une réponse à partir de quelques sources.",
      ],
      table: {
        caption: "Google et ChatGPT search : ce qui change pour le référencement d’une PME",
        headers: ["Critère", "Google Search", "ChatGPT search"],
        rows: [
          ["Forme du résultat", "Une liste de pages classées, avec cartes et extraits", "Une réponse rédigée, avec quelques sources cliquables"],
          ["Robot à autoriser", "Googlebot", "OAI-SearchBot, sur le site et sur le CDN"],
          ["Index utilisé", "L’index propre de Google", "Des fournisseurs de recherche tiers et des contenus partenaires"],
          ["Ce qui fait gagner", "Pertinence, qualité et popularité de la page", "Une page qui répond précisément à la requête réécrite, et des mentions dans des sources tierces"],
          ["Mesure", "Search Console, positions et clics", "Relevé de questions, citations et visites venant de chatgpt.com"],
        ],
      },
      subsections: [
        {
          title: "Comment fonctionne Google Search ?",
          paragraphs: [
            "Google explore le web avec ses robots, indexe les pages qu’il juge utiles, puis classe les résultats selon la pertinence et la qualité au moment de la recherche. Le principe reste celui d’une liste ordonnée de pages, enrichie de cartes, d’extraits et parfois d’un résumé généré par IA.",
            "ChatGPT search réutilise des index de ce type, puis ajoute une étape : la rédaction. Une page bien classée sur Google n’est donc pas automatiquement citée, si elle ne contient pas de phrase réutilisable.",
          ],
        },
        {
          title: "Comment être bien référencé sur Google ?",
          paragraphs: [
            "Les bases n’ont pas changé : un site rapide et indexable, des contenus utiles qui répondent aux questions réelles de vos clients, et une popularité construite par des mentions et des liens de qualité.",
            "Ce travail sert aussi le référencement SearchGPT, puisque ChatGPT s’appuie sur des index tiers, et c’est pourquoi nous menons SEO et GEO ensemble plutôt que deux chantiers séparés.",
          ],
        },
      ],
    },
    {
      title: "Combien de visites ChatGPT search envoie-t-il vers les sites ?",
      paragraphs: [
        "Le volume reste modeste face à Google, mais la qualité des visites change la lecture. [Similarweb estime que les plateformes d’IA ont généré plus de 1,13 milliard de visites référentes en juin 2025, contre 191 milliards pour la recherche Google](https://www.similarweb.com/blog/insights/ai-news/ai-referral-traffic-winners).",
        "[La même analyse relève une hausse de 357 % de ces visites IA en un an, et ChatGPT représente en moyenne plus de 80 % des visites IA vers les 1 000 premiers domaines étudiés](https://www.similarweb.com/blog/insights/ai-news/ai-referral-traffic-winners).",
        "[Selon Similarweb, ChatGPT détient environ 79 % du trafic web mondial de l’IA générative en septembre 2025, ses visiteurs restent en moyenne 15 minutes sur un site contre 8 pour Google, et convertissent à 7 % contre 5 % sur les sites transactionnels](https://www.similarweb.com/blog/marketing/geo/gen-ai-stats).",
        "[France Num estime par ailleurs qu’environ 60 % des recherches effectuées sur Google se terminent sans clic vers un site](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs). Être cité par ChatGPT devient donc une façon d’exister même sans clic, ce qui renforce l’intérêt de [suivre ses mentions de marque](/blog/suivre-visibilite-chatgpt-ia).",
      ],
    },
    {
      title: "Comment mesurer sa visibilité dans ChatGPT search ?",
      paragraphs: [
        "La méthode de base reste manuelle : un jeu fixe de vingt questions clients, posé chaque semaine dans ChatGPT, en notant si votre marque est nommée, si votre site est cité et qui apparaît à votre place.",
        "Côté Microsoft, [Bing Webmaster Tools propose depuis le 10 février 2026 un rapport AI Performance qui compte les citations dans Copilot, les résumés IA de Bing et certaines intégrations partenaires](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/). Ce rapport ne couvre pas ChatGPT en tant que tel, mais il montre déjà quelles pages les moteurs génératifs jugent citables.",
        "Dans votre outil d’analyse, isolez enfin les visites dont le référent est chatgpt.com, pour relier les citations à un trafic réel. La méthode complète, avec et sans outil, est décrite dans [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia).",
      ],
      subsections: [
        {
          title: "Quels outils permettent de suivre ses citations dans ChatGPT search ?",
          paragraphs: [
            "Aucun outil officiel d’OpenAI ne joue le rôle de la Search Console pour ChatGPT search. Trois familles d’outils se complètent : l’analytique de votre site, les rapports des moteurs tiers et les plateformes de suivi GEO.",
          ],
          bullets: [
            "Google Analytics 4 ou Matomo : filtrer les sessions dont la source contient chatgpt.com, pour compter les visites réellement issues des citations.",
            "Bing Webmaster Tools : le rapport AI Performance mesure les citations dans Copilot et les résumés IA de Bing, un index proche de celui qu’interroge ChatGPT.",
            "Plateformes GEO : elles posent vos questions à intervalles réguliers et enregistrent mentions, citations et concurrents cités ; notre comparatif [outil GEO : suite SEO ou plateforme dédiée](/blog/outil-geo-suite-seo-ou-plateforme-dediee) aide à choisir.",
          ],
        },
      ],
    },
    {
      title: "Comment utiliser ChatGPT pour le référencement ?",
      paragraphs: [
        "ChatGPT est aussi un assistant de travail pour votre référencement, à condition de vérifier chaque information avant de la publier. Trois usages font gagner du temps sans prendre de risque sur la qualité de ce que vous publiez.",
      ],
      bullets: [
        "Lister les questions réelles : demander quelles questions un client pose avant de choisir votre métier, puis en faire des titres de pages et de FAQ.",
        "Repérer les sources : poser vos questions clés avec la recherche activée et noter les sites cités, qui deviennent vos cibles de mentions.",
        "Relire vos pages : demander quelle phrase de votre page répond à une question donnée ; s’il n’en trouve pas, la page doit être réécrite.",
      ],
    },
    {
      title: "Faut-il un consultant SEO ChatGPT search ?",
      paragraphs: [
        "Les vérifications techniques, comme le robots.txt, le CDN et l’inscription dans Bing Webmaster Tools, sont accessibles à une PME en interne. Avec un accès à l’hébergement et au CDN, elles prennent en général une demi-journée à une personne un peu technique.",
        "Un accompagnement devient utile pour le relevé des sources, la réécriture des pages et le suivi des citations dans la durée. Avant de choisir, lisez nos critères pour [choisir une agence de référencement ChatGPT](/blog/agence-referencement-chatgpt-comment-choisir), et méfiez-vous de toute promesse de citation garantie.",
      ],
    },
    {
      title: "Scénario illustratif : un cabinet de conseil sur six semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel de PulseoAI.",
        "Un cabinet de conseil RH de douze personnes n’est jamais cité par ChatGPT search sur vingt questions du type « comment mettre en place l’entretien professionnel dans une PME ». Le relevé initial montre que son pare-feu bloque OAI-SearchBot depuis une mise à jour de sécurité passée inaperçue.",
        "Semaines 1 et 2 : le robots.txt et le CDN sont corrigés, le site est déclaré dans Bing Webmaster Tools avec IndexNow. Trois pages guides sont réécrites pour répondre dès la première phrase, avec des sources officielles liées.",
        "Semaines 3 et 4 : le cabinet obtient une mention dans un comparatif cité par ChatGPT et publie une FAQ balisée. Les relevés hebdomadaires bougent encore peu, ce qui est attendu à ce stade du travail et ne justifie aucun changement de cap.",
        "Semaines 5 et 6 : le site est cité en source sur 3 des 20 questions, toujours sur les pages réécrites. Les questions comparatives restent dominées par deux concurrents, ce qui fixe le chantier du trimestre suivant.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "SearchGPT est devenu ChatGPT search : le référencement SearchGPT consiste aujourd’hui à être lu et cité par la recherche intégrée à ChatGPT.",
        "OAI-SearchBot doit être autorisé dans le robots.txt et sur le CDN, sinon aucune page ne peut être citée dans les réponses.",
        "ChatGPT search s’appuie sur des fournisseurs de recherche tiers : une bonne indexation dans les grands moteurs, Google comme Bing, reste une condition de départ.",
        "Une page est citée quand une de ses phrases répond précisément à la requête réécrite par ChatGPT, avec un fait vérifiable.",
        "Les mentions dans des sources tierces pèsent sur les questions comparatives, là où votre propre site ne suffit pas.",
        "Premières citations entre quatre et huit semaines, présence stable en plusieurs mois, et aucune citation garantie contre paiement.",
        "ChatGPT search interroge des fournisseurs tiers tels que Bing : Bing Webmaster Tools et IndexNow font partie des bases, au même titre que la Search Console.",
        "Le trafic venu de ChatGPT reste faible en volume mais plus engagé, et une citation compte même quand personne ne clique.",
      ],
    },
  ],
};

const chatgptRecommandeConcurrent: ArticleWithTables = {
  slug: "chatgpt-recommande-concurrent-pourquoi",
  title: "ChatGPT recommande votre concurrent : pourquoi et que faire",
  seoTitle: "Pourquoi ChatGPT cite mon concurrent et pas mon entreprise",
  description:
    "Pourquoi ChatGPT recommande un concurrent, pourquoi ses réponses changent d’une fois à l’autre, et la méthode pour reprendre votre place.",
  date: "7 octobre 2026",
  dateModified: "7 octobre 2026",
  readingTime: "10 min",
  category: "SEO IA",
  articleSection: "SEO IA",
  keywords: [
    "ChatGPT recommande mon concurrent",
    "ChatGPT donne des réponses différentes à la même question",
    "pourquoi mon entreprise n’apparaît pas sur ChatGPT",
    "être recommandé par ChatGPT",
    "visibilité IA",
    "OAI-SearchBot",
    "GEO",
  ],
  intro:
    "Vous posez à ChatGPT la question que posent vos clients, et c’est le nom de votre concurrent qui sort, parfois avec un lien vers son site. Le lendemain, la même question donne une autre réponse, ce qui rend la situation encore plus difficile à comprendre. Voici pourquoi ChatGPT choisit un concurrent, pourquoi ses réponses varient et ce que vous pouvez faire, sans promesse miracle, pour reprendre votre place.",
  quickAnswer: {
    question: "Pourquoi ChatGPT recommande-t-il mon concurrent et pas moi ?",
    answer:
      "ChatGPT recommande votre concurrent parce que les pages qu’il lit au moment de répondre parlent davantage de lui : son site répond mieux à la question, il est cité dans les annuaires, comparatifs et avis consultés, et ses informations sont cohérentes partout. Votre site peut aussi bloquer le robot OAI-SearchBot. Les réponses varient d’une fois à l’autre, car ChatGPT tire ses mots de façon probabiliste et relance des recherches. Il faut donc mesurer sur une vingtaine de questions répétées, puis corriger les causes une par une.",
  },
  contextualLinks: [
    { label: "notre agence de référencement ChatGPT", href: "/" },
    { label: "suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
    { label: "le référencement SearchGPT", href: "/blog/referencement-searchgpt-chatgpt-search" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir pourquoi ChatGPT nomme vos concurrents à votre place ?",
    linkLabel: "Demandez un audit de visibilité IA",
    href: "/contact",
    outro: ", on relève leurs sources et on vous dit ce qui bloque chez vous.",
  },
  relatedSlugs: [
    "suivre-visibilite-chatgpt-ia",
    "sources-citees-ia-site-ne-suffit-pas",
    "referencement-searchgpt-chatgpt-search",
  ],
  faqTitle: "FAQ : ChatGPT recommande mon concurrent",
  faqItems: [
    {
      question: "Pourquoi ChatGPT ne donne-t-il jamais deux fois exactement la même réponse ?",
      answer:
        "Parce que le modèle choisit chaque mot par tirage parmi plusieurs possibilités probables, et que la recherche web relancée à chaque question ne renvoie pas toujours les mêmes pages. La mémoire de l’utilisateur et sa localisation approximative modifient aussi la réponse.",
    },
    {
      question: "Un seul test suffit-il pour savoir si ChatGPT me recommande ?",
      answer:
        "Non, un test isolé ne prouve rien, ni dans un sens ni dans l’autre. Posez une vingtaine de questions clients, en conversation temporaire, plusieurs fois et sur plusieurs semaines, puis comptez votre taux d’apparition face à celui de chaque concurrent.",
    },
    {
      question: "Peut-on demander à OpenAI de recommander son entreprise ?",
      answer:
        "Non, il n’existe pas de formulaire pour être recommandé. OpenAI indique que tout site peut choisir d’apparaître dans la recherche de ChatGPT en autorisant son robot, mais la recommandation dépend ensuite des pages et des sources que le moteur lit.",
    },
    {
      question: "Mon concurrent a-t-il acheté sa place dans ChatGPT ?",
      answer:
        "Dans une réponse rédigée par ChatGPT, rien n’indique qu’une place se paie. Votre concurrent est en général mieux décrit dans les sources consultées : annuaires, comparatifs, avis, articles de presse et pages qui répondent précisément à la question posée.",
    },
    {
      question: "Combien de temps pour être recommandé à la place d’un concurrent ?",
      answer:
        "Comptez quatre à huit semaines pour des premières apparitions sur des questions précises, et plusieurs mois pour devancer un concurrent installé sur les questions générales. Les corrections techniques, comme l’accès des robots, produisent leurs effets le plus vite.",
    },
  ],
  sections: [
    {
      title: "Pourquoi ChatGPT recommande-t-il mon concurrent et pas moi ?",
      paragraphs: [
        "ChatGPT ne choisit pas un concurrent par préférence : il rédige sa réponse à partir des pages qu’il trouve et lit au moment de la question, puis nomme les entreprises que ces pages décrivent le mieux. Les bases à poser sont détaillées dans notre guide [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise). Les cinq leviers qui valent pour ChatGPT comme pour Gemini, Perplexity et Claude sont résumés dans [référencement ChatGPT : apparaître sur toutes les IA](/blog/referencement-chatgpt-apparaitre-ia).",
        "OpenAI précise que [ChatGPT search s’appuie sur des fournisseurs de recherche tiers et sur des contenus fournis directement par ses partenaires](https://openai.com/index/introducing-chatgpt-search/). Si ces sources parlent de votre concurrent et pas de vous, la réponse suivra.",
        "L’enjeu grandit vite côté clients. Selon [l’enquête Local Consumer Review Survey 2026 de BrightLocal, l’usage de ChatGPT et des IA génératives pour trouver une entreprise locale est passé de 6 % à 45 % en un an](https://www.brightlocal.com/research/local-consumer-review-survey/).",
        "La même enquête indique que [42 % des consommateurs font autant confiance aux recommandations des IA qu’aux avis traditionnels](https://www.brightlocal.com/research/local-consumer-review-survey/). Être absent d’une réponse revient donc souvent à être absent de la liste finale du client. Pour être accompagné sur ce sujet, découvrez notre [agence de référencement ChatGPT](/).",
      ],
    },
    {
      title: "Pourquoi ChatGPT donne-t-il des réponses différentes à la même question ?",
      paragraphs: [
        "Avant d’agir, il faut comprendre que la réponse change d’un essai à l’autre. Un dirigeant qui teste une seule fois peut se croire absent alors qu’il apparaît une fois sur trois, ou l’inverse.",
      ],
      subsections: [
        {
          title: "Un tirage probabiliste à chaque mot",
          paragraphs: [
            "Le laboratoire Thinking Machines rappelle que [poser plusieurs fois la même question à ChatGPT donne des résultats différents, parce que la génération repose sur un échantillonnage probabiliste des mots](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/).",
            "Même en réglage le plus strict, la variation persiste : [sur 1 000 générations d’un même texte avec un modèle réglé à température 0, les chercheurs ont obtenu 80 réponses différentes](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/). Une recommandation n’est donc jamais figée.",
          ],
        },
        {
          title: "La mémoire et la localisation de l’utilisateur",
          paragraphs: [
            "OpenAI explique que [la mémoire de ChatGPT rend les réponses plus pertinentes et adaptées à chaque utilisateur, et qu’elle s’appuie depuis avril 2025 sur l’ensemble des conversations passées](https://openai.com/index/memory-and-new-controls-for-chatgpt/). Votre ChatGPT ne répond donc pas comme celui de votre client.",
            "Le centre d’aide d’OpenAI précise aussi que [ChatGPT peut utiliser une localisation approximative déduite de l’adresse IP pour fournir des résultats locaux](https://help.openai.com/en/articles/9237897-chatgpt-search). Un test fait à Nantes ne vaut pas pour un client situé à Rennes.",
          ],
        },
        {
          title: "Une recherche web relancée à chaque fois",
          paragraphs: [
            "Selon le même centre d’aide, [ChatGPT réécrit la question en une ou plusieurs requêtes ciblées qu’il envoie à ses fournisseurs de recherche](https://help.openai.com/en/articles/9237897-chatgpt-search). Une formulation légèrement différente fait remonter d’autres pages, donc parfois d’autres entreprises.",
            "C’est pourquoi un concurrent peut apparaître lundi, disparaître mardi et revenir jeudi. Seule une mesure répétée sur plusieurs questions donne une image fiable de votre position face à lui.",
          ],
        },
      ],
    },
    {
      title: "Comment savoir si ChatGPT recommande mon entreprise ?",
      paragraphs: [
        "La méthode la plus fiable reste simple et ne demande aucun outil payant : un jeu fixe de questions, posé à intervalles réguliers, avec les mêmes règles de relevé à chaque fois.",
      ],
      bullets: [
        "Écrire vingt questions telles que vos clients les formulent, par exemple « quel plombier appeler en urgence à Saint-Herblain » ou « quelle agence pour refaire mon site ».",
        "Les poser en conversation temporaire, pour éviter l’effet de votre propre mémoire, et répéter chaque question trois fois pour lisser la variation des réponses.",
        "Noter pour chaque réponse : votre entreprise est-elle nommée, votre site est-il cité en source, quels concurrents apparaissent et quelles pages sont affichées comme sources.",
        "Recommencer chaque semaine pendant au moins un mois, puis comparer votre taux d’apparition à celui de chaque concurrent plutôt qu’un résultat isolé.",
      ],
    },
    {
      title: "Mon concurrent est recommandé par ChatGPT à ma place : quelles sont les causes ?",
      paragraphs: [
        "Le relevé des sources affichées par ChatGPT montre presque toujours l’une des six causes suivantes. Elles se corrigent dans cet ordre, de la plus rapide à la plus longue à traiter.",
      ],
      subsections: [
        {
          title: "1. Votre site bloque le robot de recherche d’OpenAI",
          paragraphs: [
            "La documentation d’OpenAI est claire : [un site qui exclut OAI-SearchBot n’est pas affiché dans les réponses de ChatGPT search, et un changement de robots.txt demande environ 24 heures pour être pris en compte](https://developers.openai.com/api/docs/bots).",
            "Le blocage vient souvent d’un pare-feu ou d’une protection anti-robots activée par l’hébergeur, pas du robots.txt lui-même. C’est la première vérification à faire, car elle peut suffire à expliquer une absence totale.",
          ],
        },
        {
          title: "2. Aucune page ne répond à la question posée",
          paragraphs: [
            "Votre concurrent a une page « Plombier à Saint-Herblain : urgence 7 jours sur 7 » qui répond directement, alors que votre site n’a qu’une page d’accueil générale et une page de contact. ChatGPT cite la page qui répond.",
            "Chaque prestation et chaque zone importante méritent une page dédiée, qui commence par une réponse claire de deux phrases. Nous détaillons ce format dans [le référencement SearchGPT](/blog/referencement-searchgpt-chatgpt-search).",
          ],
        },
        {
          title: "3. Les sources tierces parlent de lui, pas de vous",
          paragraphs: [
            "Sur une question de recommandation, ChatGPT cite volontiers des annuaires, des comparatifs, des articles et des forums. Si votre concurrent y figure et pas vous, il part avec une avance difficile à rattraper par votre seul site.",
            "Repérez les sources qui reviennent dans vos relevés et obtenez-y une fiche ou une mention utile. La méthode complète est décrite dans [pourquoi votre site ne suffit pas](/blog/sources-citees-ia-site-ne-suffit-pas).",
          ],
        },
        {
          title: "4. Vos avis sont rares ou anciens",
          paragraphs: [
            "Les avis nourrissent les pages que l’IA lit et donnent le ton de sa recommandation. Une entreprise avec dix avis de 2022 face à un concurrent qui en reçoit chaque semaine part largement perdante.",
            "Mettez en place une demande d’avis systématique après chaque prestation, et répondez à chacun, positif ou négatif, pour montrer une activité récente et suivie.",
          ],
        },
        {
          title: "5. Vos informations se contredisent",
          paragraphs: [
            "Un nom écrit de trois façons, deux numéros de téléphone ou une ancienne adresse encore en ligne suffisent à faire douter un modèle de langage, qui préférera alors le concurrent dont les informations concordent partout.",
            "Listez chaque endroit où votre entreprise apparaît, corrigez les écarts et supprimez les doublons. Le balisage décrit dans notre [guide Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) renforce ensuite cette cohérence.",
          ],
        },
        {
          title: "6. Votre fiche d’établissement est incomplète",
          paragraphs: [
            "Pour une recherche locale, Google rappelle que [le classement repose sur la pertinence, la distance et la proéminence, et qu’aucune meilleure place ne s’obtient sur demande ou contre rémunération](https://support.google.com/business/answer/7091?hl=fr).",
            "Ces informations circulent ensuite dans les cartes et annuaires que les IA consultent. Une fiche complète, avec catégories, horaires, photos et prestations, est la base de tout [référencement local ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville).",
          ],
        },
      ],
      table: {
        caption: "Diagnostic rapide : la cause probable selon ce que montre ChatGPT",
        headers: ["Ce que vous constatez", "Cause probable", "Première action"],
        rows: [
          ["Votre site n’est jamais cité, sur aucune question", "Robot OAI-SearchBot bloqué ou site mal indexé", "Vérifier robots.txt, pare-feu et indexation"],
          ["Vous êtes cité sur votre nom, jamais sur vos services", "Pas de page qui répond aux questions clients", "Créer une page par prestation et par zone"],
          ["Le concurrent est cité via des annuaires et comparatifs", "Absence dans les sources tierces", "Obtenir une fiche sur les sources qui reviennent"],
          ["Vous apparaissez, mais avec des informations fausses", "Données incohérentes en ligne", "Harmoniser nom, adresse, téléphone et horaires"],
        ],
      },
    },
    {
      title: "Pourquoi mon entreprise n’apparaît-elle pas dans les résultats de recherche Google ?",
      paragraphs: [
        "La question est liée, car ChatGPT s’appuie sur des index de recherche tiers. Une entreprise absente de Google l’est très souvent aussi des réponses des IA, pour les mêmes raisons techniques ou éditoriales.",
        "Les causes habituelles sont un site récent ou non déclaré dans la Search Console, des pages bloquées par erreur, un contenu trop mince ou une fiche d’établissement absente. Notre [méthode d’audit SEO et GEO](/blog/audit-seo-geo-visibilite-ia) les passe en revue dans l’ordre.",
      ],
    },
    {
      title: "Comment reprendre la place de mon concurrent dans ChatGPT ?",
      paragraphs: [
        "Il ne s’agit pas de copier votre concurrent, mais d’être présent là où ChatGPT le trouve, avec des pages qui répondent mieux que les siennes. Trois étapes structurent ce travail sur un trimestre.",
      ],
      bullets: [
        "Analyser ses sources : pour chaque question où il est cité, noter les pages affichées par ChatGPT, puis classer celles où vous pouvez aussi figurer.",
        "Corriger vos bases : accès des robots, pages par prestation et par zone, fiche d’établissement complète, informations identiques partout et avis récents.",
        "Suivre l’écart : répéter le même relevé chaque semaine et relier chaque progression à une action datée, comme dans notre méthode de [veille concurrentielle SEO et IA](/blog/veille-concurrentielle-seo-ia-serp-locales).",
      ],
    },
    {
      title: "Scénario illustratif : un plombier nantais sur sept semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel de PulseoAI.",
        "Un plombier de Saint-Herblain n’apparaît dans aucune des 60 réponses obtenues sur vingt questions répétées trois fois. Son principal concurrent apparaît dans 22 réponses, porté par deux annuaires et un comparatif local.",
        "Semaines 1 et 2 : le pare-feu est réglé pour laisser passer OAI-SearchBot, la fiche d’établissement est complétée et trois pages sont créées, dont « Plombier en urgence à Saint-Herblain ».",
        "Semaines 3 à 5 : l’entreprise obtient une fiche sur les deux annuaires cités et lance une demande d’avis après chaque intervention. Les relevés bougent peu, ce qui est normal à ce stade.",
        "Semaines 6 et 7 : le plombier apparaît dans 9 réponses sur 60, surtout sur les questions d’urgence. Le concurrent reste devant sur les questions de rénovation, qui deviennent le chantier suivant.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "ChatGPT recommande votre concurrent parce que les pages et sources qu’il lit au moment de répondre le décrivent mieux que vous.",
        "Les réponses varient d’un essai à l’autre à cause du tirage probabiliste, de la mémoire, de la localisation et des recherches relancées.",
        "Un test isolé ne prouve rien : mesurez vingt questions répétées chaque semaine, en conversation temporaire.",
        "Vérifiez d’abord l’accès d’OAI-SearchBot, puis créez des pages qui répondent, entrez dans les sources tierces et soignez vos avis.",
        "Premières apparitions entre quatre et huit semaines, avance sur un concurrent installé en plusieurs mois.",
      ],
    },
  ],
};

const visibiliteAiOverviews: ArticleWithTables = {
  slug: "etre-visible-google-ai-overviews",
  title: "Comment être visible dans Google AI Overviews : la méthode",
  seoTitle: "Apparaître dans les Aperçus IA de Google : méthode 2026",
  description:
    "Comment Google choisit les sites cités dans les AI Overviews, ce qu’il faut faire, ce qui est inutile, et comment suivre ses citations.",
  date: "13 octobre 2026",
  dateModified: "13 octobre 2026",
  readingTime: "11 min",
  category: "Google AI",
  articleSection: "Google AI",
  keywords: [
    "comment être visible dans Google AI Overviews",
    "apparaître dans les AI Overviews",
    "référencement AIO",
    "optimisation Google AI Overviews",
    "Aperçus IA",
    "Search Console IA générative",
    "GEO",
  ],
  intro:
    "Depuis l’été 2026, Google affiche en France des réponses rédigées par son IA au-dessus des résultats classiques, avec quelques liens vers les sites qui les étayent. Beaucoup de dirigeants constatent que leur site reste bien classé, mais n’apparaît jamais dans ces encadrés. Voici comment Google choisit ses sources, ce qui marche vraiment pour être cité et ce qui relève de la promesse sans effet.",
  quickAnswer: {
    question: "Comment être visible dans Google AI Overviews ?",
    answer:
      "Pour être visible dans Google AI Overviews, une page doit d’abord être indexée, autorisée à afficher un extrait et incluse dans les fonctionnalités d’IA générative de la Search Console. Google la choisit ensuite avec ses systèmes de classement habituels. Le levier principal reste un contenu non générique, qui répond clairement aux questions de vos clients et apporte une expertise propre. Aucun fichier ni balisage spécial n’est exigé. On suit ensuite ses citations dans le rapport IA générative de la Search Console.",
  },
  contextualLinks: [
    { label: "comprendre Google AI Overviews", href: "/blog/google-ai-overviews-entreprises-comprendre" },
    { label: "suivre sa visibilité dans AI Mode", href: "/blog/suivre-visibilite-ai-mode-google" },
    { label: "notre audit SEO et GEO", href: "/blog/audit-seo-geo-visibilite-ia" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir pourquoi vos pages n’apparaissent pas dans les Aperçus IA de Google ?",
    linkLabel: "Demandez un audit de visibilité IA",
    href: "/contact",
    outro: ", on relève les sources citées sur vos requêtes et on vous dit quoi corriger.",
  },
  relatedSlugs: [
    "google-ai-overviews-entreprises-comprendre",
    "suivre-visibilite-ai-mode-google",
    "schema-org-guide-complet-geo",
  ],
  faqTitle: "FAQ : être visible dans Google AI Overviews",
  faqItems: [
    {
      question: "Faut-il payer Google pour apparaître dans un AI Overview ?",
      answer:
        "Non. Les liens cités dans un Aperçu IA sont choisis par les systèmes de classement de Google, comme les résultats naturels. Aucune formule payante ne permet d’y obtenir une place, ce qui vaut aussi pour le Mode IA.",
    },
    {
      question: "Un petit site peut-il être cité dans un AI Overview ?",
      answer:
        "Oui, s’il répond mieux que les autres à une question précise. Les questions de niche, locales ou très spécialisées offrent les meilleures chances, car les grands sites généralistes y répondent souvent de façon approximative.",
    },
    {
      question: "Le fichier llms.txt aide-t-il à apparaître dans les AI Overviews ?",
      answer:
        "Non pour Google, qui indique ne pas l’utiliser dans sa recherche. Il peut rester utile pour d’autres outils d’IA, mais il ne remplace ni l’indexation ni un contenu qui répond clairement aux questions.",
    },
    {
      question: "Combien de temps faut-il pour être cité dans les Aperçus IA ?",
      answer:
        "Comptez en général quatre à huit semaines après la mise en ligne ou la refonte d’une page bien indexée. Sur une requête très disputée, plusieurs mois sont souvent nécessaires, comme pour le référencement classique.",
    },
    {
      question: "Peut-on empêcher Google d’utiliser son site dans les AI Overviews ?",
      answer:
        "Oui. La Search Console propose un réglage pour exclure son site des fonctionnalités d’IA générative, et les balises nosnippet ou max-snippet limitent ce qui peut être repris. L’exclusion coupe aussi les impressions et le trafic issus de ces encadrés.",
    },
  ],
  sections: [
    {
      title: "Comment être visible dans Google AI Overviews ?",
      paragraphs: [
        "Être visible dans Google AI Overviews, c’est obtenir que l’une de vos pages soit citée en lien dans la réponse rédigée par l’IA de Google, au-dessus des résultats naturels, quand un internaute pose une question liée à votre activité.",
        "Google le dit sans détour : [pour figurer dans ces fonctionnalités, une page doit être indexée et éligible à l’affichage avec un extrait, sans aucune exigence technique supplémentaire](https://developers.google.com/search/docs/appearance/ai-features?hl=fr). Le reste dépend de la qualité et de la clarté de la réponse que votre page apporte.",
        "Autrement dit, le référencement AIO n’est pas une discipline à part, mais un SEO exigeant, centré sur des réponses nettes, une expertise visible et un suivi régulier des pages réellement citées.",
      ],
    },
    {
      title: "Qu’est-ce qu’un Aperçu IA dans la recherche Google ?",
      paragraphs: [
        "Un Aperçu IA est un encadré rédigé par Gemini qui résume la réponse à une question et affiche quelques liens vers les pages qui l’étayent, uniquement quand Google juge qu’une synthèse est utile.",
        "Son arrivée en France est récente, puisque [Google a lancé les Aperçus IA et le Mode IA en France le 22 juillet 2026, après un lancement mondial commencé en mai 2024](https://blog.google/intl/fr-fr/nouveautes-produits/explorez-obtenez-des-reponses/recherche-ia-apercus-mode/).",
        "Selon Google, l’audience est déjà considérable : [les AI Overviews comptent plus de 2,5 milliards d’utilisateurs actifs mensuels, et le Mode IA a dépassé le milliard d’utilisateurs mensuels](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/). Pour le fonctionnement général et les effets sur votre stratégie, voir notre article pour [comprendre Google AI Overviews](/blog/google-ai-overviews-entreprises-comprendre).",
      ],
    },
    {
      title: "Comment Google choisit-il les sites cités dans un AI Overview ?",
      paragraphs: [
        "Google ne tire pas ses sources au hasard : trois mécanismes décident des pages citées, et chacun appelle une action différente de votre part.",
      ],
      subsections: [
        {
          title: "Les systèmes de classement habituels",
          paragraphs: [
            "Le guide officiel de Google explique que [ses fonctionnalités d’IA générative reposent sur ses principaux systèmes de classement et de qualité, avec une technique de génération augmentée par récupération](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=fr). L’IA puise donc dans l’index de Google, pas dans une base séparée.",
            "Une page mal classée sur toutes ses requêtes a donc peu de chances d’être citée, car le travail de fond sur le contenu, les liens internes et la technique reste le socle de toute visibilité durable dans les Aperçus IA.",
          ],
        },
        {
          title: "Le query fan-out, ou les questions dérivées",
          paragraphs: [
            "Google détaille aussi [la technique du query fan-out, qui lance en parallèle plusieurs recherches liées sur des sous-thèmes pour construire une réponse](https://search.google/pdf/google-about-AI-overviews-AI-Mode.pdf). Une page peut ainsi être citée sur une question qu’elle ne vise pas mot pour mot.",
            "C’est une chance pour les pages qui couvrent bien un sujet, avec ses délais, ses étapes et ses erreurs fréquentes, car chaque sous-question traitée clairement multiplie les occasions d’être retenu comme source.",
          ],
        },
        {
          title: "Un contenu non générique",
          paragraphs: [
            "Google insiste sur un point : [créer un contenu unique, convaincant et utile aura sans doute plus d’influence sur la présence dans la recherche par IA générative que toute autre suggestion de son guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=fr).",
            "Un artisan qui explique ses vrais délais d’intervention à Nantes apporte une information que l’IA ne trouve nulle part ailleurs. Une page qui reformule des conseils vus partout n’a, à l’inverse, aucune raison particulière d’être choisie comme source.",
          ],
        },
      ],
    },
    {
      title: "Comment puis-je apparaître dans les résultats de recherche Google ?",
      paragraphs: [
        "Avant de viser les Aperçus IA, il faut vérifier que Google peut voir et afficher vos pages. Ces conditions techniques sont les mêmes pour les résultats classiques et pour les réponses rédigées par l’IA.",
      ],
      bullets: [
        "Déclarer le site dans la Search Console, envoyer le sitemap et contrôler dans le rapport d’indexation que les pages importantes sont bien indexées.",
        "Vérifier que robots.txt, le pare-feu ou le CDN ne bloquent pas Googlebot, un problème fréquent après une refonte ou un changement d’hébergeur.",
        "Retirer les balises nosnippet ou max-snippet posées par erreur, car une page sans extrait autorisé ne peut pas être citée.",
        "Contrôler dans les paramètres de la Search Console que le site est bien inclus dans les fonctionnalités d’IA générative de la recherche.",
      ],
      table: {
        caption: "Les prérequis techniques avant tout travail sur les AI Overviews",
        headers: ["Point à vérifier", "Où le vérifier", "Conséquence si absent"],
        rows: [
          ["Page indexée", "Search Console, inspection d’URL", "Aucune citation possible"],
          ["Extrait autorisé", "Code source, balises robots", "Page exclue des Aperçus IA"],
          ["Site inclus dans l’IA générative", "Paramètres de la Search Console", "Aucune impression IA"],
          ["Googlebot non bloqué", "robots.txt, pare-feu, CDN", "Page ni explorée ni mise à jour"],
        ],
      },
    },
    {
      title: "Comment faire pour être visible sur Google ?",
      paragraphs: [
        "Une fois les prérequis réglés, la méthode suivante pour les Aperçus IA s’applique page par page, en commençant par les requêtes qui affichent déjà un Aperçu IA sur votre marché.",
      ],
      bullets: [
        "Lister vingt questions clients et noter celles qui déclenchent un AI Overview, avec les sites cités et le type de page retenu.",
        "Placer sous chaque titre une réponse directe de deux ou trois phrases, avant les détails, les exemples et les nuances.",
        "Formuler les titres comme des questions réelles, celles que montrent les suggestions de Google et le bloc « Autres questions posées ».",
        "Ajouter ce que vous seul savez : délais observés, cas clients anonymisés, photos de chantier, méthode maison, avis d’expert signé.",
        "Couvrir les sous-questions du sujet dans la même page, sans créer une page par variante de requête, ce que Google déconseille.",
        "Tenir à jour les informations sensibles au temps et compléter la fiche d’établissement pour les recherches locales.",
      ],
      subsections: [
        {
          title: "Le rôle de la fiche d’établissement et de Merchant Center",
          paragraphs: [
            "Pour une entreprise locale, Google rappelle que [les établissements qui fournissent des informations complètes et exactes ont plus de chances d’apparaître dans les résultats à proximité](https://support.google.com/business/answer/7091?hl=fr), et ces données nourrissent aussi les réponses de l’IA.",
            "Les commerçants en ligne ont le même intérêt à soigner leur flux Merchant Center, tandis que notre [guide du GEO local](/blog/geo-local-guide-entreprises) détaille les priorités pour une entreprise qui travaille sur une zone précise.",
          ],
        },
        {
          title: "Les données structurées sont-elles utiles ?",
          paragraphs: [
            "Google précise que [les données structurées ne sont pas une obligation pour la recherche par IA générative, mais restent recommandées pour être éligible aux résultats enrichis](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=fr), à condition de décrire fidèlement le texte visible.",
            "Elles aident Google à comprendre qui vous êtes, ce que vous vendez et où vous intervenez, et notre [guide Schema.org pour le GEO](/blog/schema-org-guide-complet-geo) liste les types utiles pour une PME.",
          ],
        },
      ],
    },
    {
      title: "Qu’est-ce qui est inutile pour apparaître dans les Aperçus IA ?",
      paragraphs: [
        "Beaucoup de recettes circulent sous l’étiquette GEO ou AEO, et Google a publié une liste de pratiques qu’il ignore, ce qui permet de concentrer le budget sur ce qui compte vraiment.",
        "Son guide indique que [la recherche Google n’utilise pas les fichiers llms.txt ni les balisages spéciaux, et qu’il est inutile de découper son contenu en petits morceaux pour l’IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=fr). Notre [guide pratique du llms.txt](/blog/llms-txt-guide-pratique) explique pour quels autres outils d’IA ce fichier garde malgré tout un intérêt.",
      ],
      table: {
        caption: "Idées reçues sur les AI Overviews et position officielle de Google",
        headers: ["Idée reçue", "Ce qu’en dit Google", "Que faire à la place"],
        rows: [
          ["Il faut un fichier llms.txt", "Ignoré par la recherche Google", "Soigner l’indexation et le contenu"],
          ["Il faut découper le texte en blocs", "Aucune longueur idéale", "Écrire pour le lecteur, avec des titres clairs"],
          ["Il faut un balisage spécial IA", "Aucun schema.org dédié n’est requis", "Baliser fidèlement le texte visible"],
          ["Il faut multiplier les mentions", "Les mentions non authentiques pèsent peu", "Obtenir des citations méritées"],
          ["Il faut une page par variante", "Risque de contenu abusif à grande échelle", "Une page complète par sujet"],
        ],
      },
    },
    {
      title: "Les AI Overviews font-ils baisser les clics vers les sites ?",
      paragraphs: [
        "Oui en moyenne, et c’est précisément pourquoi il vaut mieux être cité qu’absent, car les études disponibles montrent un recul net des clics vers les résultats classiques quand un encadré s’affiche.",
        "Le Pew Research Center a observé que [les internautes cliquaient sur un résultat classique dans 8 % des visites avec un résumé IA, contre 15 % sans résumé, et sur un lien du résumé dans 1 % des cas](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/).",
        "Ahrefs mesure un effet plus fort encore : [la présence d’un AI Overview correspondait en décembre 2025 à un taux de clic inférieur de 58 % pour la page classée première](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/). Être la source citée dans l’encadré devient donc le nouvel enjeu de visibilité pour une entreprise.",
      ],
    },
    {
      title: "Comment puis-je apparaître en premier sur les résultats de recherche Google ?",
      paragraphs: [
        "Aucune méthode ne garantit la première place, et Google rappelle que l’indexation et l’affichage ne sont jamais garantis, mais on peut réunir les conditions qui rendent une page la plus pertinente.",
        "Concrètement, la page doit répondre à l’intention exacte de la requête, mieux que les pages déjà en tête, et être soutenue par des liens internes depuis vos contenus proches, puis par des liens externes de sites reconnus qui font la différence.",
        "Dans les Aperçus IA, la position compte moins qu’en résultat classique, car l’IA peut citer une page de deuxième page si elle répond mieux à une sous-question précise, si bien que viser la meilleure réponse reste plus efficace que viser le rang.",
      ],
    },
    {
      title: "Comment puis-je apparaître sur Google gratuitement ?",
      paragraphs: [
        "Les résultats naturels et les citations dans les Aperçus IA sont gratuits : aucune enchère ne permet d’y acheter une place, et ce qui coûte réellement, c’est le temps de production et de mise à jour des contenus.",
        "Trois actions gratuites couvrent l’essentiel pour une PME : une fiche d’établissement complète, une Search Console configurée et une page claire par service ou par zone. Notre [méthode d’audit SEO et GEO](/blog/audit-seo-geo-visibilite-ia) les passe en revue dans l’ordre, avec les erreurs les plus fréquentes.",
      ],
    },
    {
      title: "Comment suivre ses citations dans les AI Overviews Google ?",
      paragraphs: [
        "La Search Console dispose désormais d’un rapport dédié, puisque selon l’aide de Google, [le rapport sur les performances dans l’IA générative est déployé sur tous les sites depuis le 31 août 2026 et couvre les Aperçus IA et le Mode IA](https://support.google.com/webmasters/answer/16984139?hl=fr).",
        "Il compte les impressions par page, pays et appareil, mais ne dit pas sur quelles questions ni face à quels concurrents, d’où l’intérêt d’un relevé manuel hebdomadaire de vingt questions clients.",
      ],
      subsections: [
        {
          title: "Comment puis-je améliorer ma visibilité sur Google ?",
          paragraphs: [
            "Partez du rapport IA générative : repérez les pages qui gagnent des impressions, puis renforcez leurs réponses et leurs liens internes. Les pages absentes du rapport méritent un diagnostic complet, en commençant par l’indexation et l’autorisation d’extrait.",
            "Pour la méthode complète de relevé et les indicateurs à suivre chaque semaine, voir notre guide pour [suivre sa visibilité dans AI Mode](/blog/suivre-visibilite-ai-mode-google), qui s’applique aussi aux AI Overviews.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : un cabinet de diagnostic immobilier sur six semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste, et ses chiffres sont illustratifs et ne proviennent pas d’un client réel de PulseoAI.",
        "Un cabinet de diagnostic immobilier de Rennes est bien classé sur son nom, mais n’apparaît dans aucun Aperçu IA. Sur vingt questions clients relevées, douze affichent un encadré, qui cite surtout des sites nationaux et des annuaires.",
        "Semaines 1 et 2 : le cabinet découvre que sa page « Tarifs et délais » porte une balise nosnippet posée par son ancien prestataire. Il la retire aussitôt, vérifie l’inclusion dans l’IA générative et demande une nouvelle exploration.",
        "Semaines 3 et 4 : trois pages sont réécrites avec une réponse directe sous chaque titre, les délais réels de rendu des rapports et une FAQ issue des questions posées au téléphone.",
        "Semaines 5 et 6 : le rapport IA générative de la Search Console affiche ses premières impressions, et le cabinet est cité sur 3 questions sur 12, tandis que les questions générales restent dominées par les sites nationaux.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Les Aperçus IA de Google sont disponibles en France depuis le 22 juillet 2026 et citent quelques pages en lien sous chaque réponse.",
        "Pour être cité, une page doit être indexée, autorisée à afficher un extrait et incluse dans l’IA générative dans la Search Console.",
        "Google choisit ses sources avec ses systèmes de classement habituels et le query fan-out, qui ouvre la porte aux pages qui couvrent bien un sujet.",
        "Le levier principal est un contenu non générique, avec une réponse directe sous chaque titre et une expertise que l’IA ne trouve pas ailleurs.",
        "Le llms.txt, le découpage du texte et les mentions artificielles n’aident pas dans Google : mieux vaut investir dans les pages et la fiche d’établissement.",
        "Le rapport IA générative de la Search Console, complété par un relevé de questions clients, permet de suivre ses citations semaine après semaine.",
      ],
    },
  ],
};

const agentIaTelephonique: ArticleWithTables = {
  slug: "agent-ia-telephonique-pme",
  title: "Agent IA téléphonique : ce qu’il peut faire pour une PME",
  // Titre et description Google : spec Semchat du 4 décembre 2026. La marque est ajoutée par le layout.
  seoTitle: "Agent vocal IA pour PME : règles en France",
  schemaHeadline: "Agent vocal IA pour PME : règles en France",
  description:
    "Ce qu’un agent IA téléphonique sait faire pour une PME, ses limites, les règles à respecter en France et comment le mettre en place.",
  metaDescription:
    "Ce qu’un agent vocal IA fait pour une PME, ses limites, les règles en France et comment le lancer. Décrivez votre tâche : réponse sous 48 h.",
  date: "13 octobre 2026",
  dateModified: "13 octobre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA téléphonique",
    "agent IA pour répondre au téléphone",
    "agent vocal IA entreprise",
    "callbot PME",
    "standard téléphonique IA",
    "agent IA PME",
    "AI Act",
  ],
  intro:
    "Un appel manqué pendant un chantier, une consultation ou une réunion, c’est souvent un client qui appelle le concurrent suivant dans la minute. Les agents IA téléphoniques promettent de décrocher à toute heure, de qualifier la demande et de proposer un rendez-vous. Voici ce qu’ils savent vraiment faire pour une PME, où ils trébuchent encore et quelles règles françaises encadrent leur usage.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA téléphonique pour une PME ?",
    answer:
      "Un agent IA téléphonique est un programme qui décroche à la place d’un standard, comprend la demande de l’appelant à l’oral, lui répond avec une voix de synthèse et agit dans vos outils : prise de rendez-vous, création d’une fiche client, transfert vers la bonne personne. Pour une PME, il sert surtout à ne plus perdre d’appels et à trier les demandes. Il doit annoncer qu’il est une IA, transférer vers un humain en cas de doute et respecter le RGPD.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent vocal IA sur mesure", href: "/agents-ia/agent-vocal" },
    { label: "l’agent IA sur mesure", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "choisir une agence agents IA", href: "/blog/agence-agents-ia-comment-choisir-prestataire" },
    { label: "les outils IA pour PME", href: "/blog/outils-ia-pme" },
  ],
  bodyCta: {
    intro: "Vous perdez des appels faute de temps pour décrocher ?",
    linkLabel: "Parlez-nous de votre agent IA téléphonique",
    href: "/agents-ia",
    outro: ", on étudie vos appels types et on vous dit ce qu’un agent peut prendre en charge.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agence-agents-ia-comment-choisir-prestataire",
    "outils-ia-pme",
  ],
  faqTitle: "FAQ : agent IA téléphonique pour PME",
  faqItems: [
    {
      question: "Un agent IA téléphonique peut-il garder mon numéro actuel ?",
      answer:
        "Oui dans la plupart des cas. On renvoie les appels de votre ligne vers l’agent, soit en permanence, soit seulement en cas de non-réponse ou en dehors des horaires. Votre numéro ne change pas pour vos clients.",
    },
    {
      question: "Les clients se rendent-ils compte qu’ils parlent à une IA ?",
      answer:
        "Ils doivent le savoir, car l’agent doit l’annoncer dès le début de l’appel. En pratique, une annonce claire et une option pour joindre un humain rassurent davantage qu’une voix qui cherche à passer pour une personne.",
    },
    {
      question: "Que se passe-t-il si l’agent ne comprend pas la demande ?",
      answer:
        "Un agent bien conçu reformule une fois, puis transfère l’appel ou prend un message complet avec un rappel programmé. Il ne doit jamais inventer une réponse sur un prix, un délai ou une disponibilité qu’il ne connaît pas.",
    },
    {
      question: "Un agent IA téléphonique peut-il passer des appels sortants ?",
      answer:
        "Techniquement oui, mais le démarchage de particuliers exige désormais leur accord préalable. Pour une PME, les usages sortants sûrs sont les rappels de rendez-vous et les relances de clients qui ont demandé à être recontactés.",
    },
    {
      question: "Combien de temps faut-il pour mettre en place un agent téléphonique ?",
      answer:
        "Comptez deux à trois semaines pour un premier périmètre limité, comme la prise de messages et de rendez-vous, puis quatre à huit semaines de réglages à partir des appels réels avant d’élargir à d’autres demandes.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA téléphonique ?",
      paragraphs: [
        "Un agent IA téléphonique est un assistant vocal qui décroche vos appels entrants, comprend une demande formulée librement, répond à l’oral et déclenche des actions dans vos outils, comme une réservation ou un transfert d’appel.",
        "Il se distingue d’un serveur vocal classique, qui impose des menus à touches, et d’un simple répondeur. L’agent mène une vraie conversation, pose des questions de précision et adapte la suite selon les réponses de l’appelant.",
        "Pour les cas plus larges d’automatisation, notre page [agents IA pour PME](/agents-ia) présente les autres tâches qu’un agent peut prendre en charge, du traitement des emails à la relance des devis.",
      ],
      subsections: [
        {
          title: "Qu’est-ce qu’un bot appel téléphonique ?",
          paragraphs: [
            "Un bot d’appel téléphonique, ou callbot, désigne tout programme qui gère des appels sans opérateur humain. Les premiers callbots suivaient des scripts rigides, alors que les agents récents s’appuient sur des modèles de langage beaucoup plus souples.",
            "La différence se voit dès qu’un client sort du scénario prévu. Un callbot scripté répète sa question, tandis qu’un agent IA comprend la reformulation, retrouve l’information utile et peut passer la main à un humain.",
          ],
        },
      ],
      table: {
        caption: "Serveur vocal, callbot scripté et agent IA téléphonique",
        headers: ["Solution", "Ce que fait l’appelant", "Limite principale"],
        rows: [
          ["Serveur vocal à touches", "Tape 1, 2 ou 3 selon un menu", "Frustration et appels abandonnés"],
          ["Callbot scripté", "Répond à des questions fermées", "Bloqué dès qu’on sort du script"],
          ["Agent IA téléphonique", "Explique sa demande avec ses mots", "Doit être encadré et testé sur appels réels"],
        ],
      },
    },
    {
      title: "Comment fonctionne une IA qui répond au téléphone ?",
      paragraphs: [
        "Le principe tient en quatre étapes enchaînées en moins d’une seconde : la voix de l’appelant est transcrite, un modèle de langage décide de la réponse, une voix de synthèse la prononce, puis l’agent agit dans vos logiciels.",
        "Les briques techniques sont désormais disponibles chez les grands fournisseurs. OpenAI a annoncé [la disponibilité générale de son API Realtime avec le modèle gpt-realtime, et la prise en charge du protocole SIP pour se connecter aux réseaux téléphoniques](https://openai.com/index/introducing-gpt-realtime/).",
        "Des options européennes existent aussi : Mistral a publié [Voxtral, des modèles de compréhension de la parole en versions 24B et 3B sous licence Apache 2.0](https://mistral.ai/news/voxtral), ce qui permet un hébergement mieux maîtrisé pour les données sensibles.",
      ],
    },
    {
      title: "Que peut faire un agent IA au téléphone pour une PME ?",
      paragraphs: [
        "Les usages qui fonctionnent le mieux sont répétitifs, bien bornés et faciles à vérifier. Ce sont aussi ceux qui coûtent le plus de temps à une petite équipe qui décroche entre deux tâches.",
      ],
      bullets: [
        "Prendre les appels manqués, hors horaires ou en période de pointe, avec un message complet transmis par email ou dans le CRM.",
        "Qualifier une demande de devis : type de travaux, adresse, urgence, disponibilités, puis création d’une fiche dans votre outil de suivi.",
        "Proposer, déplacer ou confirmer un rendez-vous en lisant l’agenda partagé, et envoyer la confirmation par SMS.",
        "Répondre aux questions fréquentes : horaires, zone d’intervention, documents à fournir, suivi d’une commande ou d’un dossier.",
        "Transférer vers la bonne personne avec un résumé de l’appel, pour éviter au client de tout répéter.",
      ],
    },
    {
      title: "Est-il possible qu’une IA réponde à mon téléphone sans perdre de clients ?",
      paragraphs: [
        "Oui, à condition de limiter son rôle au départ et de prévoir une sortie vers un humain à chaque étape. Les déceptions viennent presque toujours d’un agent lancé trop vite sur trop de sujets.",
        "Les points faibles restent connus : bruits de chantier, accents marqués, noms propres mal transcrits et clients pressés qui coupent la parole. Chaque appel doit donc produire un résumé écrit, relu par l’équipe pendant les premières semaines.",
        "L’intérêt est réel pour les petites entreprises, qui restent en retrait. Selon l’Insee, [15 % des entreprises de 10 à 49 salariés utilisaient au moins une technologie d’IA en 2025, contre 58 % des entreprises de 250 salariés ou plus](https://www.insee.fr/fr/statistiques/9025878).",
        "La même étude indique que [34 % des entreprises utilisatrices de l’IA recourent à la reconnaissance automatique de la parole](https://www.insee.fr/fr/statistiques/9025878), la brique de base d’un agent téléphonique.",
      ],
    },
    {
      title: "Quelles règles respecter en France avec un agent IA téléphonique ?",
      paragraphs: [
        "Trois cadres s’appliquent à un agent vocal : le règlement européen sur l’IA, le RGPD pour les données de l’appel et le Code de la consommation pour les appels sortants vers des particuliers.",
      ],
      subsections: [
        {
          title: "Annoncer que l’appelant parle à une IA",
          paragraphs: [
            "L’article 50 du règlement européen sur l’IA impose que [les systèmes d’IA destinés à interagir directement avec des personnes soient conçus pour les informer qu’elles interagissent avec un système d’IA](https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-50), sauf si c’est évident.",
            "Au téléphone, rien n’est évident pour l’appelant. Une phrase d’accueil du type « Vous êtes en ligne avec l’assistant IA de l’entreprise » règle la question dès les premières secondes.",
          ],
        },
        {
          title: "Encadrer l’enregistrement et la transcription",
          paragraphs: [
            "La CNIL, dans une fiche ancienne qu’elle signale en cours de mise à jour, indique que [les interlocuteurs doivent être informés oralement en début de conversation, et que les enregistrements peuvent être conservés six mois au maximum sauf texte contraire](https://www.cnil.fr/fr/lecoute-et-lenregistrement-des-appels-sur-le-lieu-de-travail).",
            "Fixez donc une durée de conservation courte pour l’audio, gardez plutôt le résumé écrit, et vérifiez où votre fournisseur héberge les données et s’il les réutilise pour entraîner ses modèles.",
          ],
        },
        {
          title: "Ne pas transformer l’agent en outil de démarchage",
          paragraphs: [
            "Pour les appels sortants, la DGCCRF rappelle qu’à partir du [11 août 2026, un consommateur ne peut être démarché par téléphone que s’il y a consenti préalablement, ce qui met fin au dispositif Bloctel](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/les-regles-du-demarchage-telephonique-simposant-aux-entreprises).",
            "Un agent qui rappelle un client ayant demandé un devis reste dans un cadre sain. Un agent qui compose des listes de numéros achetées expose l’entreprise à des sanctions et à une image dégradée.",
          ],
        },
      ],
    },
    {
      title: "Où puis-je trouver un agent vocal IA gratuit ?",
      paragraphs: [
        "La plupart des éditeurs d’agents vocaux proposent un essai gratuit limité en minutes ou en durée, qui suffit pour tester la qualité de la voix et la compréhension sur vos propres scénarios.",
        "Un agent réellement gratuit sur la durée n’existe pas, car chaque minute consomme de la transcription, du calcul et de la téléphonie. Méfiez-vous surtout des offres gratuites dont les conditions autorisent la réutilisation des conversations de vos clients, et comparez avec notre sélection d’[outils IA pour PME](/blog/outils-ia-pme).",
      ],
    },
    {
      title: "Quel est le meilleur logiciel de gestion d’appels téléphonique ?",
      paragraphs: [
        "Il n’existe pas de meilleur logiciel dans l’absolu, seulement un outil adapté à votre volume d’appels, à vos logiciels métier et à vos exigences sur les données. Les critères ci-dessous permettent de comparer les offres sur une base égale.",
      ],
      table: {
        caption: "Critères pour choisir un agent IA téléphonique",
        headers: ["Critère", "Question à poser à l’éditeur", "Pourquoi c’est important"],
        rows: [
          ["Transfert vers un humain", "Comment l’appel passe-t-il à un collaborateur ?", "Évite de perdre un client bloqué"],
          ["Intégrations", "Se connecte-t-il à mon agenda et à mon CRM ?", "Sans intégration, l’agent ne fait que prendre des messages"],
          ["Hébergement des données", "Où sont stockés l’audio et les transcriptions ?", "Conformité RGPD et confiance des clients"],
          ["Qualité en français", "Puis-je tester avec mes vrais appels ?", "Accents, bruit et vocabulaire métier varient"],
          ["Réversibilité", "Puis-je récupérer mes scénarios et données ?", "Changer d’outil sans tout refaire"],
        ],
      },
    },
    {
      title: "Quelle application permet de parler avec une IA ?",
      paragraphs: [
        "Pour un usage personnel, les assistants grand public comme ChatGPT ou Gemini proposent un mode vocal sur smartphone. Ils permettent de tester la conversation orale, mais ne répondent pas à votre ligne professionnelle.",
        "Un agent téléphonique d’entreprise est un autre produit : il est relié à votre numéro, à votre agenda et à vos consignes. Notre guide sur [comment utiliser l’IA en entreprise](/blog/comment-utiliser-ia-entreprise) aide à distinguer ces usages.",
      ],
    },
    {
      title: "Agent téléphonique sur étagère ou agent IA sur mesure ?",
      paragraphs: [
        "Une solution sur étagère convient pour prendre des messages et des rendez-vous simples. Dès que l’agent doit consulter un logiciel métier, appliquer vos règles de priorité ou rédiger un devis, un agent sur mesure devient plus pertinent.",
        "Nous détaillons les critères de ce choix dans notre article sur [l’agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme), et la façon d’évaluer un prestataire dans [comment choisir une agence agents IA](/blog/agence-agents-ia-comment-choisir-prestataire).",
      ],
    },
    {
      title: "Scénario illustratif : une entreprise de chauffage sur six semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste, et ses chiffres sont illustratifs et ne proviennent pas d’un client réel de PulseoAI.",
        "Une entreprise de chauffage de huit salariés reçoit environ quarante appels par jour en hiver, et le gérant estime en manquer un sur quatre pendant les interventions, surtout en fin de journée.",
        "Semaines 1 et 2 : l’agent ne prend que les appels non décrochés après quatre sonneries. Il annonce être une IA, note le motif, l’adresse et l’urgence, puis envoie un résumé à l’équipe.",
        "Semaines 3 et 4 : après relecture d’une centaine de résumés, les questions sont ajustées et l’agent propose des créneaux d’entretien de chaudière dans l’agenda partagé, sans toucher aux dépannages urgents.",
        "Semaines 5 et 6 : les appels manqués sans suite deviennent rares, les urgences sont transférées au technicien d’astreinte, et l’équipe décide d’ajouter le suivi des devis envoyés.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un agent IA téléphonique décroche, comprend une demande libre, répond à l’oral et agit dans vos outils, contrairement à un serveur vocal à touches.",
        "Les briques techniques sont mûres, de l’API Realtime d’OpenAI aux modèles vocaux ouverts de Mistral, mais la qualité se juge sur vos propres appels.",
        "Les meilleurs premiers usages sont les appels manqués, la qualification des demandes et la prise de rendez-vous, avec un transfert vers un humain toujours possible.",
        "L’agent doit annoncer qu’il est une IA, limiter la conservation des enregistrements et ne pas servir au démarchage de particuliers sans leur accord.",
        "Commencez petit, relisez les résumés pendant quatre à huit semaines, puis élargissez le périmètre, avec un agent sur mesure si vos outils métier l’exigent.",
      ],
    },
  ],
};

const agentIaArtisan: ArticleWithTables = {
  slug: "agent-ia-artisan-devis-relances",
  // Élargissement PME : spec Semchat du 5 décembre 2026. URL, liens et passages artisan conservés.
  title: "Agent IA pour devis et relances : PME et artisans",
  seoTitle: "Agent IA devis et relances pour PME et artisans",
  description:
    "Ce qu’un agent IA fait vraiment pour un artisan du bâtiment : demandes, devis, relances, suivi de chantier, avis. Limites et mise en place.",
  metaDescription:
    "Un agent IA relance les devis restés sans réponse, prépare les brouillons et suit les prospects, pour une PME ou un artisan. Vous validez au démarrage.",
  date: "15 octobre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA artisan",
    "agent IA pour artisan",
    "IA pour artisan du bâtiment",
    "automatiser devis artisan",
    "relance devis IA",
    "suivi de chantier IA",
    "agent IA TPE",
    "fidélisation clients artisan",
  ],
  intro:
    "Un artisan passe ses journées sur les chantiers et ses soirées sur les devis, les relances et les messages restés sans réponse. Un agent IA peut reprendre une partie de ce travail de bureau, à condition de lui confier les bonnes tâches et de garder la main sur le chiffrage. Voici ce qu’il fait, ce qu’il ne fait pas et par où commencer.\n\nLa même situation existe dans une PME : un devis part, puis le suivi repose sur la mémoire de chacun. Un agent IA commercial garde ce fil, sans remplacer la relation humaine.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA pour un artisan ?",
    answer:
      "Un agent IA pour artisan est un assistant logiciel qui traite les tâches administratives répétitives d’une entreprise artisanale. Dans une PME, le même type d’agent suit les devis envoyés et relance ceux restés sans réponse. Il qualifie les demandes de devis reçues par email, téléphone ou formulaire, et prépare un brouillon de devis à partir de vos tarifs. Il relance les devis et les factures en attente, informe le client pendant le chantier et répond aux avis en ligne. Il travaille dans vos outils existants : au démarrage, vous validez chaque envoi, puis il gagne en autonomie une fois que vous êtes en confiance. Le chiffrage, le diagnostic technique et la responsabilité restent à l’artisan.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent commercial", href: "/agents-ia/agent-commercial" },
    { label: "l’agent IA sur mesure", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "l’agent IA téléphonique", href: "/blog/agent-ia-telephonique-pme" },
    { label: "choisir une agence agents IA", href: "/blog/agence-agents-ia-comment-choisir-prestataire" },
    { label: "les outils IA pour PME", href: "/blog/outils-ia-pme" },
  ],
  bodyCta: {
    intro: "Vous perdez des heures chaque semaine sur les devis et les relances ?",
    linkLabel: "Parlez-nous de votre activité",
    href: "/agents-ia",
    outro: ", on liste vos tâches répétitives et on vous dit lesquelles un agent peut prendre en charge.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-telephonique-pme",
    "agence-agents-ia-comment-choisir-prestataire",
    "outils-ia-pme",
  ],
  faqTitle: "FAQ : agent IA pour artisan",
  faqItems: [
    {
      question: "L’IA peut-elle chiffrer un devis à ma place ?",
      answer:
        "Non, et il ne faut pas le lui demander. L’agent prépare le brouillon à partir de votre bibliothèque de prix, de la demande du client et des photos reçues. Vous vérifiez les quantités, les métrés et les contraintes du chantier avant d’envoyer. La responsabilité du devis reste la vôtre.",
    },
    {
      question: "Est-ce utile quand on est seul ou auto-entrepreneur ?",
      answer:
        "Oui, c’est souvent là que le gain est le plus net, car personne ne traite les demandes pendant que vous êtes sur le chantier. Un agent qui répond aux demandes, prépare les devis et relance les impayés remplace les soirées de bureau, sans embaucher.",
    },
    {
      question: "Faut-il changer de logiciel de devis ou de facturation ?",
      answer:
        "Rarement. Un agent se connecte à la plupart des logiciels de devis et de facturation du bâtiment, ou travaille à partir d’exports simples. Changer d’outil n’est nécessaire que si le logiciel actuel n’offre aucun accès à vos données.",
    },
    {
      question: "Combien de temps pour mettre en place un premier agent ?",
      answer:
        "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils, par exemple sur la qualification des demandes et la relance des devis, puis des réglages au fil des cas réels, couverts par l’abonnement mensuel. Le plus long est de formaliser vos règles : délais, tarifs, zones, exceptions.",
    },
    {
      question: "Un agent IA peut-il répondre seul aux avis en ligne ?",
      answer:
        "Il peut rédiger une réponse adaptée à chaque avis, mais la publication doit rester validée par vous, surtout pour les avis négatifs. Une réponse factuelle, polie et rapide compte plus qu’une réponse longue.",
    },
    {
      question: "Un agent commercial peut-il relancer les devis d’une PME de services ?",
      answer:
        "Oui, à condition de le brancher à l’outil où vos devis et vos prospects sont suivis (CRM ou logiciel de facturation). Il relance selon les délais que vous fixez et, au démarrage, vous soumet les relances importantes avant envoi. Le détail des étapes est sur la page agent commercial.",
    },
    {
      question: "Faut-il un CRM pour un agent commercial ?",
      answer:
        "Non. L’agent se branche aux outils comme HubSpot, Pipedrive, Salesforce, Sellsy ou Axonaut. Sans CRM, le point de départ du suivi se définit au premier échange.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA pour un artisan ?",
      paragraphs: [
        "Un agent IA pour artisan est un programme qui lit vos demandes entrantes, comprend ce que le client veut et prépare une réponse ou un document. Il agit ensuite dans vos outils : messagerie, logiciel de devis, agenda, fiche Google. Il travaille sur des règles que vous fixez.",
        "Il se distingue d’un simple chatbot, qui répond à des questions sans rien faire ensuite, et d’une automatisation classique, qui suit un scénario rigide. L’agent gère les demandes mal formulées, les photos floues et les clients qui changent d’avis.",
        "Notre page [agents IA pour PME](/agents-ia) présente les usages par métier. Pour comprendre comment un agent est construit autour de vos outils, lisez notre guide sur [l’agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme).",
      ],
      subsections: [
        {
          title: "Qu’est-ce qu’un agent d’IA autonome ?",
          paragraphs: [
            "Un agent autonome enchaîne plusieurs étapes sans intervention : lire la demande, chercher le tarif, rédiger le devis, l’envoyer, relancer. Pour un artisan, cette autonomie totale est rarement souhaitable, car une erreur de chiffrage engage votre marge et votre responsabilité.",
            "Le réglage le plus courant est l’autonomie partielle : l’agent prépare tout, vous validez en une minute depuis le téléphone, puis il envoie et assure le suivi. C’est ce mode que nous décrivons dans la suite de l’article.",
          ],
        },
      ],
    },
    {
      title: "Pourquoi les artisans s’y mettent maintenant",
      paragraphs: [
        "L’usage reste minoritaire mais progresse vite. D’après la [Direction générale des entreprises](https://www.entreprises.gouv.fr/decryptages-de-nos-experts/intelligence-artificielle-et-artisanat-usages-conditions-de-reussite-et), 27 % des chefs d’entreprises artisanales déclarent utiliser un outil d’intelligence artificielle, et moins de 10 % des entreprises du BTP utilisent des solutions d’IA.",
        "Sur l’ensemble des TPE et PME, le Baromètre France Num 2026 relayé par [ActuIA](https://www.actuia.com/actualite/40-des-tpe-pme-utilisent-lia-mais-19-seulement-la-paient/) mesure 40 % d’entreprises utilisatrices d’au moins une solution d’IA, contre 13 % en 2024. Le même baromètre compte 19 % d’entreprises qui recourent à des solutions payantes.",
        "Côté clients, l’habitude est déjà prise. Le [Baromètre du numérique 2026 de l’Arcep](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html) indique que 48 % de la population utilise l’IA générative. Vos clients comparent, demandent des devis et attendent une réponse rapide, parfois le soir.",
        "La trésorerie pèse aussi. Selon la [Banque de France](https://www.banque-france.fr/fr/communiques-de-presse/le-rapport-annuel-2025-de-lobservatoire-des-delais-de-paiement-des-resultats-contrastes-selon-les), les retards de paiement atteignent 13,4 jours fin 2025, et sans ces retards les PME et microentreprises auraient disposé de 13 milliards d’euros de trésorerie supplémentaire. Relancer vite est donc un enjeu direct.",
      ],
      bullets: [
        "Les demandes arrivent à toute heure, souvent incomplètes",
        "Le devis non envoyé sous 48 heures part chez le concurrent",
        "Les relances de factures sont repoussées faute de temps",
        "Les avis en ligne restent sans réponse",
      ],
    },
    {
      title: "Pourquoi un devis reste sans réponse, dans une PME comme chez un artisan",
      paragraphs: [
        "Dans beaucoup de PME, un devis part et le suivi repose sur la mémoire de chacun. Le dirigeant ou le commercial oublie la relance, le prospect attend plusieurs jours, puis choisit un concurrent qui a répondu. Le problème n’est pas le devis lui-même, mais l’absence de suivi entre l’envoi et la réponse du client. Un agent commercial garde ce fil, à condition d’avoir accès aux outils où se trouvent vos devis et vos échanges.",
      ],
    },
    {
      title: "Quelles tâches un agent IA prend en charge pour un artisan ou une PME ?",
      paragraphs: [
        "Les tâches rentables sont celles qui se répètent chaque semaine, suivent des règles claires et ne demandent pas de se déplacer. En voici cinq, de la plus simple à la plus complète.",
      ],
      table: {
        caption: "Cinq tâches confiées à un agent IA, ce qu’il fait et ce que vous gardez",
        headers: ["Tâche", "Ce que fait l’agent", "Ce que vous gardez"],
        rows: [
          ["Demandes entrantes", "Lit l’email ou le formulaire, pose les questions manquantes, qualifie l’urgence et la zone", "Décision d’accepter ou non le chantier"],
          ["Préparation des devis", "Remplit un brouillon à partir de votre grille de prix et des photos", "Métrés, quantités, prix final, envoi"],
          ["Relances", "Relance les devis sans réponse et les factures échues, à vos dates", "Ton des messages, cas sensibles, décision de recouvrement"],
          ["Suivi et avis", "Informe le client des étapes du chantier, demande un avis, prépare les réponses", "Validation des réponses publiées"],
          ["Suivi commercial en PME", "Suit les devis envoyés dans votre CRM, relance après le délai fixé, prépare le rendez-vous avec l’historique", "Prix, remises, décision de répondre à un prospect"],
        ],
      },
      subsections: [
        {
          title: "Comment utiliser l’IA pour faire des devis ?",
          paragraphs: [
            "L’agent part de trois éléments : la demande du client, vos ouvrages habituels avec leurs prix, et les photos ou plans reçus. Il propose un brouillon structuré par poste, signale ce qu’il n’a pas pu déterminer et vous laisse compléter.",
            "Le gain vient de la vitesse de réponse. Un brouillon prêt dans l’heure, validé le soir en dix minutes, remplace un devis envoyé une semaine plus tard. Le chiffrage reste le vôtre : l’agent ne connaît ni l’état réel du support ni les accès du chantier.",
          ],
          bullets: [
            "Constituez une bibliothèque de 30 à 50 ouvrages types avec prix et unités",
            "Définissez les questions obligatoires avant tout devis : surface, accès, délai, photos",
            "Faites relire chaque brouillon avant envoi, sans exception",
          ],
        },
        {
          title: "Comment relancer un devis client de manière efficace ?",
          paragraphs: [
            "Une relance efficace est courte, datée et utile : elle rappelle le devis, propose une date de démarrage ou répond à une objection fréquente. L’agent envoie la première relance à J+3, la seconde à J+10, puis vous signale les devis à appeler vous-même.",
            "Pour les factures, la même logique s’applique avec des messages plus formels. L’agent rappelle l’échéance, joint la facture et propose un lien de paiement. Les dossiers litigieux ou les gros montants vous reviennent toujours.",
          ],
        },
        {
          title: "Comment un agent IA aide-t-il à fidéliser les clients d’un artisan ?",
          paragraphs: [
            "La fidélisation se joue après le chantier : un message de fin de travaux, un rappel d’entretien un an plus tard, une demande d’avis au bon moment. L’agent planifie ces messages à partir de la date de fin de chantier.",
            "Les avis comptent beaucoup. D’après l’enquête [Local Consumer Review Survey 2026 de BrightLocal](https://www.brightlocal.com/research/local-consumer-review-survey/), 97 % des consommateurs lisent des avis sur les entreprises locales et 89 % attendent que le propriétaire réponde aux avis.",
            "La même enquête indique que l’usage des outils d’IA générative pour trouver une entreprise locale est passé de 6 % à 45 % en un an. Des avis récents et des réponses soignées aident aussi un client local à vous choisir. Voir notre guide [avis et présence locale](/blog/referencement-local-chatgpt-apparaitre-ville).",
          ],
        },
      ],
    },
    {
      title: "Comment un agent commercial évite qu’un devis reste sans réponse",
      paragraphs: [],
      bullets: [
        "Il suit chaque devis comme une opportunité ouverte. Dans votre CRM (HubSpot, Pipedrive, Salesforce, Sellsy ou Axonaut), un devis envoyé reste en attente tant que le client ne répond pas.",
        "Il relance selon des délais que vous fixez. Dans l’exemple de cet article, la première relance part à J+3 et la seconde à J+10, puis le devis est signalé pour un appel. Ces délais se règlent avec vous selon votre cycle de vente.",
        "Il rappelle après une demande d’information ou un premier rendez-vous, avec l’historique du client sous les yeux.",
        "Il prépare le rendez-vous de relance : échanges passés, questions restées ouvertes, devis en cours.",
        "Il vous soumet d’abord chaque relance importante. Quand vous avez vu comment il travaille, vous pouvez le laisser envoyer seul les relances que vous avez choisies.",
      ],
      closing: [
        "Pour le détail de l’offre, voir [notre agent commercial](/agents-ia/agent-commercial). Avant le devis, la prospection est couverte dans le guide sur [l’agent IA de prospection commerciale](/blog/agent-ia-prospection-commerciale-pme).",
      ],
    },
    {
      title: "Quel logiciel de devis avec IA est disponible pour le bâtiment ?",
      paragraphs: [
        "Deux familles existent. Les logiciels de devis et de facturation du bâtiment ajoutent des fonctions IA : saisie vocale, suggestion d’ouvrages, génération d’un devis à partir d’une description. Ils conviennent si votre besoin se limite au devis.",
        "Les agents IA, eux, couvrent toute la chaîne : demande, devis, relance, suivi, avis, et se connectent à votre logiciel existant. Ils conviennent si le temps perdu se répartit sur plusieurs tâches. Notre guide sur [les outils IA pour PME](/blog/outils-ia-pme) aide à choisir sans empiler les abonnements.",
        "Un point de calendrier à intégrer, selon la [CCI Paris Île-de-France](https://www.entreprises.cci-paris-idf.fr/fiches-pratiques/factures-electroniques-quelles-sont-les-obligations-specifiques) : la réception des factures électroniques est obligatoire depuis le 1er septembre 2026 pour toutes les entreprises. L’émission le sera au 1er septembre 2027 pour les PME. Choisissez un outil compatible avant d’y brancher un agent.",
      ],
      bullets: [
        "Logiciel de devis avec IA : rapide à prendre en main, limité au devis",
        "Agent IA connecté : couvre demandes, devis, relances et suivi, demande un réglage initial",
        "Agent téléphonique en complément : prend les appels pendant le chantier, voir notre article sur [l’agent IA téléphonique](/blog/agent-ia-telephonique-pme)",
      ],
    },
    {
      title: "Ce que l’agent ne fait pas, et ce qui reste à l’artisan",
      paragraphs: [
        "Un agent ne visite pas le chantier, ne mesure pas, ne voit pas l’humidité derrière un placo. Il ne connaît pas vos marges réelles si vous ne les lui donnez pas, et il ne doit jamais promettre une date ou un prix que vous n’avez pas validés.",
        "Il ne remplace pas non plus la relation. Un client qui hésite veut parler à l’artisan, pas à un assistant. L’agent prépare, trie et rappelle ; vous décidez, chiffrez et rassurez.",
      ],
      bullets: [
        "Pas de chiffrage final sans votre validation",
        "Pas d’engagement sur un délai ou un prix non confirmé",
        "Pas de réponse publiée à un avis négatif sans relecture",
        "Pas d’accès aux données clients au-delà du nécessaire",
        "Il ne fixe ni prix ni remise commerciale : votre équipe les décide.",
        "Au démarrage, il ne fait partir aucune relance importante sans votre validation.",
      ],
    },
    {
      title: "Par quelle tâche un artisan doit-il commencer ?",
      paragraphs: [
        "Commencez par la tâche qui vous coûte le plus de chantiers perdus, pas par la plus impressionnante. Pour la plupart des artisans, ce sont les demandes entrantes non traitées et les devis envoyés trop tard.",
        "Un premier périmètre se met en place en environ un mois : l’agent lit les demandes, pose les questions manquantes, crée la fiche client et prépare le brouillon de devis. Les relances viennent ensuite, puis le suivi de chantier et les avis.",
        "Si vous hésitez entre faire seul avec des outils du marché ou passer par un prestataire, notre article pour [choisir une agence agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) liste les questions à poser. Notre guide [comment utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise) donne le cadre général.",
      ],
      subsections: [
        {
          title: "Combien de temps pour mettre en place une première automatisation ?",
          paragraphs: [
            "Environ un mois entre le premier échange et un agent qui tourne dans vos outils, puis des réglages au fil des cas réels, couverts par l’abonnement mensuel. Le travail le plus long est le vôtre : écrire vos règles de délais, de zones, de tarifs et d’exceptions, que l’agent appliquera ensuite.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : un plombier-chauffagiste de 4 personnes",
      paragraphs: [
        "Ce scénario est illustratif : il décrit une progression plausible, pas un résultat garanti. Une entreprise de plomberie-chauffage de quatre personnes reçoit une quinzaine de demandes par semaine, envoie ses devis sous huit à dix jours et relance rarement.",
        "Semaines 1 et 2 : mise en place de l’agent sur les demandes entrantes et les brouillons de devis, à partir d’une bibliothèque de 40 ouvrages. Le dirigeant valide les devis chaque soir en quinze minutes.",
        "Semaines 3 à 5 : activation des relances de devis à J+3 et J+10, et des relances de factures à l’échéance. Les demandes hors zone ou hors métier sont déclinées automatiquement avec un message courtois.",
        "Semaines 6 à 8 : le délai moyen d’envoi d’un devis passe de huit jours à deux jours, et le taux de réponse aux devis progresse grâce aux relances. Le dirigeant récupère quatre à six heures de bureau par semaine. Le taux de signature, lui, dépend toujours du prix et du contact humain.",
      ],
      bullets: [
        "Le premier gain est le délai de réponse, pas le volume de chantiers",
        "Les relances régulières font remonter des devis que l’on croyait perdus",
        "Le temps récupéré sert aux visites techniques et au suivi des équipes",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Un agent IA ne fait pas le métier d’artisan. Il fait le travail de bureau qui s’accumule autour du métier, à condition d’être cadré.",
      ],
      bullets: [
        "Un agent IA pour artisan traite les demandes, prépare les devis, relance et assure le suivi, dans vos outils actuels",
        "Le chiffrage, le diagnostic et la relation client restent à l’artisan, qui valide les envois au démarrage",
        "Dans une PME comme chez un artisan, l’agent suit les devis et relance ceux restés sans réponse, avec votre validation au démarrage",
        "Commencez par les demandes entrantes et les devis en retard, les tâches qui font perdre des chantiers",
        "Les relances de devis et de factures sont le gain de trésorerie le plus rapide",
        "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils, puis des réglages au fil des cas réels, couverts par l’abonnement mensuel",
        "Pour un périmètre adapté à votre métier, découvrez [nos agents IA](/agents-ia) et notre offre",
      ],
    },
  ],
};

const testerSchemaOrg: ArticleWithTables = {
  slug: "tester-balisage-schema-org-validateur",
  // Rafraîchi le 5 décembre 2026 (brief Semchat) : guide technique neutre, sans offre SEO / GEO.
  title: "Tester son balisage Schema.org : outils, méthode et erreurs",
  seoTitle: "Test données structurées : valider son balisage Schema.org",
  titleWithoutBrand: true,
  description:
    "Comment tester son balisage Schema.org : validateur officiel, test des résultats enrichis de Google, Search Console et erreurs fréquentes à corriger.",
  date: "20 octobre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "11 min",
  category: "Technique",
  articleSection: "Technique",
  keywords: [
    "test schema.org",
    "tester balisage schema.org",
    "validateur schema.org",
    "test des résultats enrichis",
    "vérifier données structurées",
    "outil de test des données structurées",
    "erreurs schema.org",
    "JSON-LD validation",
  ],
  intro:
    "Pour vérifier que votre site est bien compris, collez l’adresse d’une page dans le Schema Markup Validator (validator.schema.org) : il contrôle la syntaxe du balisage et le vocabulaire Schema.org. Passez ensuite la même page dans le test des résultats enrichis de Google, qui indique ce que Google peut afficher à partir de ce balisage. Une fois le site en ligne, le rapport « Améliorations » de la Search Console signale les pages où le balisage n’est pas valide.\n\nCes trois contrôles ne suffisent pas seuls : le balisage doit dire exactement la même chose que le texte visible de la page. Nom, adresse, services, horaires et prix doivent être identiques dans le code et à l’écran. Ce guide détaille la méthode en quatre étapes, les erreurs les plus fréquentes et comment les corriger.",
  relatedSlugs: ["schema-org-organization-baliser-entreprise"],
  relatedLimit: 1,
  faqTitle: "FAQ : tester son balisage Schema.org",
  faqItems: [
    {
      question: "Le validateur Schema.org est-il gratuit ?",
      answer:
        "Oui. Le Schema Markup Validator, le test des résultats enrichis de Google et les rapports de la Search Console sont gratuits et sans limite d’usage raisonnable. Seule la Search Console demande de prouver que vous êtes propriétaire du site.",
    },
    {
      question: "Faut-il tester chaque page du site ?",
      answer:
        "Testez un exemplaire de chaque gabarit : page d’accueil, page service, fiche locale, article, FAQ. Les pages d’un même gabarit partagent le même balisage, et la Search Console vous signalera ensuite les exceptions sur l’ensemble du site.",
    },
    {
      question: "Un balisage valide garantit-il un résultat enrichi ?",
      answer:
        "Non. La validité est une condition nécessaire, pas suffisante. Google décide d’afficher ou non un résultat enrichi selon le type de page, la qualité du contenu et ses propres règles d’affichage, qui évoluent.",
    },
    {
      question: "Quel format tester en priorité : JSON-LD, Microdata ou RDFa ?",
      answer:
        "Les trois formats sont acceptés et testés par les mêmes outils. JSON-LD est le plus simple à écrire, à relire et à corriger, car il est séparé du HTML visible. C’est le format que nous recommandons pour toute nouvelle implémentation.",
    },
    {
      question: "À quelle fréquence refaire le test ?",
      answer:
        "À chaque modification du gabarit, à chaque changement de CMS ou de thème, et après toute mise à jour d’extension SEO. Entre deux changements, une vérification mensuelle des rapports de la Search Console suffit.",
    },
    {
      question: "Comment savoir si mon site est bien compris ?",
      answer:
        "Trois contrôles répondent à la question : le validateur Schema.org confirme que le balisage est lisible, le test des résultats enrichis de Google indique ce que Google peut afficher, et la Search Console suit les erreurs sur tout le site. Il n’existe pas de test officiel pour les assistants IA : vérifiez alors que le balisage dit la même chose que le texte visible.",
    },
    {
      question: "Quelle est la première erreur à corriger ?",
      answer:
        "La syntaxe. Un bloc JSON-LD mal formé n’est pas exploitable : corrigez la ligne signalée par le validateur, puis relancez le test.",
    },
  ],
  sections: [
    {
      title: "Comment tester son balisage Schema.org ?",
      paragraphs: [
        "Tester un balisage Schema.org consiste à vérifier trois choses : la syntaxe est correcte, les types et propriétés existent dans le vocabulaire, et les valeurs correspondent au contenu visible de la page. Aucun outil ne couvre les trois seul.",
        "La méthode la plus sûre enchaîne trois contrôles. Le validateur de Schema.org vérifie la syntaxe et le vocabulaire. Le test des résultats enrichis de Google vérifie l’éligibilité aux affichages spéciaux. La Search Console surveille ensuite l’ensemble du site.",
        "Ce test vient après la mise en place du balisage.",
      ],
      bullets: [
        "Étape 1 : Schema Markup Validator pour la syntaxe et le vocabulaire",
        "Étape 2 : test des résultats enrichis de Google pour l’éligibilité",
        "Étape 3 : rapports de la Search Console pour le suivi à l’échelle du site",
        "Étape 4 : relecture humaine de la cohérence avec le texte visible",
      ],
    },
    {
      title: "Quel est un bon outil pour tester les données structurées ?",
      paragraphs: [
        "Un bon outil de test doit lire les trois formats, montrer le graphe extrait, pointer la ligne en erreur et distinguer une erreur bloquante d’un simple avertissement. Deux outils officiels remplissent ces critères, et ils se complètent plutôt qu’ils ne se remplacent.",
        "Le [Schema Markup Validator](https://validator.schema.org/) est maintenu pour la communauté Schema.org. Selon sa [documentation](https://schema.org/docs/validator.html), il extrait le JSON-LD 1.0, le RDFa 1.1 et les Microdata, affiche un résumé du graphe et identifie les fautes de syntaxe, y compris le balisage injecté par JavaScript.",
        "Le [test des résultats enrichis](https://search.google.com/test/rich-results) se concentre sur ce que Google sait afficher. D’après l’[aide de la Search Console](https://support.google.com/webmasters/answer/7445569?hl=fr), il accepte une URL ou un extrait de code, lit le JSON-LD, le RDFa et les microdonnées, et teste par défaut avec un user-agent smartphone.",
      ],
      table: {
        caption: "Les outils de test des données structurées et ce qu’ils vérifient",
        headers: ["Outil", "Ce qu’il vérifie", "Quand l’utiliser"],
        rows: [
          ["Schema Markup Validator", "Syntaxe, types et propriétés du vocabulaire Schema.org, graphe complet", "Pendant l’écriture du balisage et pour les types hors résultats enrichis"],
          ["Test des résultats enrichis", "Éligibilité aux résultats enrichis Google, propriétés obligatoires et recommandées", "Avant mise en ligne d’un gabarit et après chaque correction"],
          ["Search Console, rapports Améliorations", "Pages valides, non valides ou avec avertissements sur tout le site", "En suivi continu, après indexation"],
          ["Test manuel auprès d’un assistant IA", "Ce que l’assistant restitue de votre entreprise, comparé au balisage", "En complément, après une modification importante du balisage"],
        ],
      },
      subsections: [
        {
          title: "L’outil de test des données structurées de Google existe-t-il encore ?",
          paragraphs: [
            "Non, plus sous ce nom. L’ancien Structured Data Testing Tool de Google a été transféré à la communauté Schema.org. La [page du validateur](https://schema.org/docs/validator.html) précise qu’il est basé sur cet ancien outil et qu’il est fourni par Google comme service pour Schema.org.",
            "Si un tutoriel vous renvoie vers l’ancien outil, utilisez le Schema Markup Validator pour le vocabulaire et le test des résultats enrichis pour l’éligibilité Google. Les deux couvrent ensemble ce que l’ancien outil faisait seul.",
          ],
        },
        {
          title: "Quelle différence avec le test des résultats enrichis de Google ?",
          paragraphs: [
            "Le validateur Schema.org juge le balisage par rapport au vocabulaire : un type Organization avec une propriété inconnue sera signalé, même si Google n’affiche rien de particulier pour ce type. Il est donc utile dès que l’on balise au-delà des résultats enrichis.",
            "Le test des résultats enrichis juge le balisage par rapport aux règles d’affichage de Google. Il ignore les types sans résultat enrichi associé et signale les propriétés obligatoires manquantes pour les types qu’il connaît, comme Product, Article ou LocalBusiness.",
          ],
          bullets: [
            "Validateur Schema.org : « ce balisage est-il correct ? »",
            "Test des résultats enrichis : « Google peut-il en faire quelque chose ? »",
            "Un balisage peut réussir le premier et être invisible pour le second, et c’est normal",
          ],
        },
      ],
    },
    {
      title: "Comment puis-je tester les résultats enrichis ?",
      paragraphs: [
        "Ouvrez le test des résultats enrichis, choisissez « URL » pour une page en ligne ou « Code » pour un extrait, puis lancez le test. L’outil liste les types de résultats enrichis détectés, avec pour chacun les erreurs et les avertissements, et ouvre le code à la ligne concernée.",
        "L’[aide de l’outil](https://support.google.com/webmasters/answer/7445569?hl=fr) rappelle deux contraintes. Toutes les ressources de la page doivent être accessibles sans identifiant, car une page protégée par mot de passe ou pare-feu n’est pas testée. Les commentaires dans un bloc JSON-LD sont ignorés par l’outil, mais pas par la norme : supprimez-les avant publication.",
        "Lisez le résultat en trois temps. Une erreur rend l’élément inéligible et doit être corrigée. Un avertissement signale une propriété recommandée absente, qui limite l’affichage sans le bloquer. L’état de l’URL indique enfin si Google a pu charger la page et ses ressources.",
      ],
      bullets: [
        "Testez la version mobile en priorité : c’est le user-agent par défaut de l’outil",
        "Corrigez dans le mode « Code », relancez, puis vérifiez l’URL réelle après déploiement",
        "Conservez une capture du résultat : elle servira de référence lors du prochain changement de gabarit",
      ],
    },
    {
      title: "Qu’est-ce que les données structurées ?",
      paragraphs: [
        "Les données structurées sont un balisage ajouté au code d’une page pour décrire son contenu de façon normalisée : cette page parle d’une entreprise, située à cette adresse, ouverte à ces horaires, notée ainsi. Le vocabulaire commun est Schema.org.",
        "Ce vocabulaire est vaste. La [documentation de Schema.org](https://schema.org/docs/schemas.html) compte 826 types et 1 540 propriétés, organisés en hiérarchie. Une entreprise n’en utilise qu’une poignée : Organization ou LocalBusiness, Service, Article, FAQPage, BreadcrumbList.",
        "Trois formats existent pour l’écrire. Google [recommande le JSON-LD](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=fr), un bloc de script séparé du texte visible, plus simple à gérer à grande échelle que les Microdata ou le RDFa intégrés dans les balises HTML.",
        "L’adoption suit cette recommandation. D’après le [Web Almanac 2024 de HTTP Archive](https://almanac.httparchive.org/en/2024/structured-data), le JSON-LD est présent sur 41 % des pages analysées, contre 34 % en 2022, tandis que les Microdata restent stables à 26 % des pages.",
      ],
    },
    {
      title: "Les erreurs courantes et comment les corriger",
      paragraphs: [
        "La plupart des balisages échouent pour des raisons simples, que les outils de test repèrent en quelques secondes. D’autres erreurs passent le test mais trahissent les consignes de Google, et celles-là se paient plus tard, par une absence d’affichage ou une action manuelle.",
        "Les [consignes de Google sur les données structurées](https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=fr) sont claires sur un point : le contenu référencé par le balisage doit être visible par l’utilisateur. Une note d’avis, une FAQ ou un prix présents dans le JSON-LD mais absents de la page constituent une infraction.",
        "Google précise aussi, dans son [introduction aux données structurées](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=fr), qu’il vaut mieux fournir moins de propriétés recommandées, mais complètes et exactes, que d’en remplir beaucoup avec des données incomplètes ou imprécises.",
      ],
      table: {
        caption: "Les erreurs de balisage les plus fréquentes et leur correction",
        headers: ["Erreur", "Correction"],
        rows: [
          ["Syntaxe JSON cassée : virgule en trop, guillemet manquant, accolade non fermée", "Corriger la ligne signalée par le validateur, puis relancer le test."],
          ["Type ou propriété inexistants, souvent une faute de casse", "Reprendre le nom exact du vocabulaire Schema.org (par exemple Organization)."],
          ["Propriété obligatoire absente pour le type visé (nom, image)", "Renseigner la propriété dans le gabarit, à partir d’un champ déjà présent sur la page."],
          ["Valeur différente du texte visible (horaires, prix, note, auteur)", "Aligner le balisage sur le texte, ou retirer la propriété. Google demande que le contenu balisé soit visible sur la page."],
          ["Deux blocs contradictoires laissés par deux extensions SEO", "Garder un seul bloc par entité, par exemple un seul Organization."],
          ["Balisage présent sur la version ordinateur, absent de la version mobile", "Tester la version mobile (défaut de l’outil) et corriger le gabarit."],
          ["Page protégée (préproduction, mot de passe)", "L’outil ne peut pas la lire : tester l’adresse publique."],
        ],
      },
      subsections: [
        {
          title: "Pourquoi mon balisage est valide mais n’apparaît pas dans Google ?",
          paragraphs: [
            "Parce que la validité ne donne droit à rien. Google choisit d’afficher ou non un résultat enrichi selon ses règles, qui changent. Le cas le plus connu concerne les FAQ et les tutoriels, deux types très utilisés par les PME.",
            "Dans une [annonce du 8 août 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes?hl=fr), Google a indiqué que les résultats enrichis FAQ ne s’afficheraient plus que pour les sites connus, gouvernementaux et de santé. La même annonce, mise à jour le 14 septembre 2023, précise que les résultats HowTo ne sont plus affichés depuis le 13 septembre 2023.",
            "Un balisage FAQPage valide reste utile : il structure la page et aide les moteurs à comprendre vos questions et vos réponses. Il ne faut simplement plus en attendre un affichage spécial dans les résultats classiques.",
          ],
        },
      ],
    },
    {
      title: "Comment vérifier les données structurées dans la Search Console ?",
      paragraphs: [
        "Les tests page par page ne suffisent pas sur un site de plusieurs centaines d’URL. La Search Console propose, dans sa rubrique « Améliorations », un rapport par type de résultat enrichi détecté, avec le nombre d’éléments valides, valides avec avertissements et non valides.",
        "D’après l’[aide de ces rapports](https://support.google.com/webmasters/answer/7552505?hl=fr), un élément qui cumule plusieurs problèmes apparaît dans chaque tableau mais n’est compté qu’une fois dans le total des non valides. Si un problème réapparaît dans les 90 jours suivant sa correction, la date affichée reste celle de la première détection.",
        "La même page rappelle qu’il n’existe pas de bouton « Résoudre ce problème » : les données structurées résident sur votre site, pas sur les serveurs de Google. Corrigez à la source, puis lancez la validation depuis le rapport pour que Google revérifie les URL concernées.",
      ],
      bullets: [
        "Un rapport n’apparaît que si Google a détecté le type sur au moins une page indexée",
        "Un pic de pages non valides après une mise à jour signale presque toujours un changement de thème ou d’extension",
      ],
    },
    {
      title: "Comment vérifier que le balisage correspond au texte visible",
      paragraphs: [
        "Les outils de test vérifient la forme du balisage, pas son exactitude. La [documentation de Google](https://developers.google.com/search/docs/appearance/ai-features?hl=fr) demande pourtant de s’assurer que les données structurées correspondent au texte visible sur la page.",
        "C’est exactement ce que les deux outils de test ne vérifient pas, et ce qu’une relecture humaine doit contrôler : nom, adresse, offres, horaires et chiffres identiques dans le balisage et dans le texte.",
        "Un test manuel complète cette relecture. Posez à un assistant IA les questions que vos clients posent, puis comparez sa réponse avec votre balisage : nom exact, zone d’intervention, services.",
      ],
      bullets: ["Balisage et texte visible doivent dire la même chose, au chiffre près"],
    },
    {
      title: "Scénario illustratif : un cabinet d’expertise comptable corrige son balisage",
      paragraphs: [
        "Ce scénario est illustratif : il décrit une progression plausible, pas un résultat garanti. Un cabinet d’expertise comptable dispose d’un site balisé par une extension SEO jamais vérifiée depuis l’installation.",
        "Semaine 1 : test du gabarit de page service dans le Schema Markup Validator. Deux blocs Organization contradictoires sont détectés, l’un avec l’ancienne adresse. Le test des résultats enrichis signale une propriété image manquante sur les articles.",
        "Semaines 2 et 3 : suppression du bloc en double, passage de Organization à AccountingService, ajout des horaires, de la zone desservie et des images d’articles. Chaque correction est relancée dans le mode « Code » avant déploiement.",
        "Semaines 4 à 8 : après validation, la Search Console ne signale plus de page non valide. Un test manuel auprès d’un assistant IA restitue la bonne adresse et la liste des services. Le trafic, lui, bouge peu sur cette période : le balisage corrige un signal, il ne crée pas la demande.",
      ],
      bullets: [
        "Le premier gain est la cohérence des informations restituées, pas le trafic",
        "Les erreurs venaient d’un cumul d’extensions, pas d’un balisage mal écrit",
        "Le suivi dans la Search Console évite de refaire ce travail au prochain changement de thème",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Tester son balisage Schema.org prend quelques minutes par gabarit et évite des mois de signal perdu. Les outils sont gratuits, officiels et complémentaires.",
      ],
      bullets: [
        "Le Schema Markup Validator vérifie la syntaxe et le vocabulaire, pour tous les types",
        "Le test des résultats enrichis vérifie ce que Google peut afficher, avec les propriétés obligatoires",
        "La Search Console surveille l’ensemble du site et date chaque problème",
        "Un balisage valide n’est pas forcément affiché : FAQ et HowTo en sont la preuve depuis 2023",
        "Dernier contrôle : la cohérence entre balisage et texte visible",
      ],
      closing: [
        "Vous avez une tâche répétitive à confier à un agent IA ? [Découvrir nos agents IA](/agents-ia).",
      ],
    },
  ],
};

const agentIaVsChatbot: ArticleWithTables = {
  slug: "agent-ia-vs-chatbot-difference-pme",
  title: "Agent IA vs chatbot : quelle différence pour une PME ?",
  seoTitle: "Agent IA ou chatbot : lequel choisir pour sa PME",
  description:
    "Chatbot, assistant IA, agent IA : ce qui les distingue, quand un chatbot suffit, quand il faut un agent, et les règles à respecter en PME.",
  date: "20 octobre 2026",
  dateModified: "20 octobre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA vs chatbot",
    "différence agent IA chatbot",
    "chatbot IA PME",
    "agent IA PME",
    "assistant IA ou agent IA",
    "chatbot ou agent IA",
    "automatisation IA PME",
    "agent IA service client",
  ],
  intro:
    "Les éditeurs appellent désormais « agent IA » tout ce qui répond à un message, et beaucoup de PME se retrouvent avec un chatbot rebaptisé. La différence n’est pourtant pas une question de vocabulaire : un chatbot répond, un agent agit dans vos outils. Cet article explique ce qui les sépare, quand l’un suffit, quand l’autre s’impose, et ce que la loi impose dans les deux cas.",
  quickAnswer: {
    question: "Quelle est la différence entre un agent IA et un chatbot ?",
    answer:
      "Un chatbot est un programme qui répond à des questions dans une fenêtre de conversation, à partir de scénarios ou d’un modèle de langage, sans agir ensuite. Un agent IA reçoit un objectif, décide des étapes, utilise vos outils (messagerie, CRM, logiciel de devis, agenda) et exécute une tâche de bout en bout, avec un niveau d’autonomie que vous réglez. Pour une PME, le chatbot sert à informer et qualifier ; l’agent sert à traiter : qualifier une demande, préparer un devis, relancer, mettre à jour une fiche client.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "l’agent IA sur mesure", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "l’agent IA téléphonique", href: "/blog/agent-ia-telephonique-pme" },
    { label: "choisir une agence agents IA", href: "/blog/agence-agents-ia-comment-choisir-prestataire" },
    { label: "les outils IA pour PME", href: "/blog/outils-ia-pme" },
    { label: "les dots d’OpenAI", href: "/blog/dots-openai-agents-ia-pme" },
    { label: "agent IA pour PME en Suisse", href: "/agent-ia-pme-suisse" },
  ],
  bodyCta: {
    intro: "Vous hésitez entre un chatbot et un agent pour votre activité ?",
    linkLabel: "Décrivez-nous vos demandes entrantes",
    href: "/agents-ia",
    outro: ", on vous dit en un échange ce qu’un chatbot couvre et ce qui demande un agent.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-telephonique-pme",
    "agence-agents-ia-comment-choisir-prestataire",
    "outils-ia-pme",
  ],
  faqTitle: "FAQ : agent IA ou chatbot pour une PME",
  faqItems: [
    {
      question: "Un chatbot peut-il devenir un agent IA plus tard ?",
      answer:
        "Oui, si le chatbot repose sur un modèle de langage et si vos outils offrent un accès à leurs données. On lui ajoute alors des actions, une par une : créer une fiche, envoyer un devis, planifier un rendez-vous. Un chatbot à scénarios fixes, lui, doit être remplacé.",
    },
    {
      question: "Un agent IA remplace-t-il un salarié ?",
      answer:
        "Non. Il absorbe les tâches répétitives qui s’accumulent autour d’un poste : tri des demandes, relances, saisie, préparation de documents. Le salarié garde les décisions, les exceptions et la relation client. C’est ce découpage qui rend l’agent rentable sans dégrader le service.",
    },
    {
      question: "Faut-il un développeur pour mettre en place un chatbot ou un agent ?",
      answer:
        "Pour un chatbot d’information, non : les outils du marché se configurent sans code. Pour un agent connecté à vos logiciels, il faut au minimum quelqu’un qui sache brancher les accès et écrire les règles, en interne ou via un prestataire.",
    },
    {
      question: "Quel budget prévoir pour commencer ?",
      answer:
        "Un chatbot d’information se lance avec un abonnement mensuel modeste. Un agent demande un travail de cadrage et d’intégration initial, puis un coût d’usage lié au volume traité. Le bon réflexe est de chiffrer d’abord le temps perdu chaque semaine sur la tâche visée.",
    },
    {
      question: "Mes clients doivent-ils savoir qu’ils parlent à une IA ?",
      answer:
        "Oui. Le règlement européen sur l’IA impose d’informer les personnes qu’elles interagissent avec un système d’IA, sauf quand c’est évident. Un message clair en début de conversation suffit, et il rassure plus qu’il n’inquiète.",
    },
  ],
  sections: [
    {
      title: "Quelle est la différence entre un agent IA et un chatbot ?",
      paragraphs: [
        "La différence tient à trois mots : objectif, outils, autonomie. Un chatbot reçoit une question et produit une réponse. Un agent IA reçoit un objectif, choisit les étapes pour l’atteindre, utilise des outils et vérifie le résultat avant de rendre la main.",
        "Anthropic formalise cette distinction dans son guide [Building effective agents](https://www.anthropic.com/research/building-effective-agents) : les workflows orchestrent un modèle et des outils selon des chemins prédéfinis, tandis que les agents laissent le modèle diriger lui-même son processus et son usage des outils.",
        "Pour une PME, cette définition se traduit simplement. Le chatbot informe et oriente ; l’agent traite le dossier. Notre page [agents IA pour PME](/agents-ia) détaille les tâches concernées, et notre guide sur [l’agent IA sur mesure](/blog/agent-ia-sur-mesure-pme) explique comment un agent se construit autour de vos outils.",
      ],
      table: {
        caption: "Chatbot, assistant IA et agent IA : ce qui les distingue",
        headers: ["Critère", "Chatbot", "Assistant IA", "Agent IA"],
        rows: [
          ["Point de départ", "Une question", "Une demande ponctuelle", "Un objectif à atteindre"],
          ["Accès à vos outils", "Aucun ou lecture seule", "Lecture, parfois rédaction", "Lecture et actions : CRM, devis, agenda, messagerie"],
          ["Autonomie", "Nulle, suit un scénario ou répond", "Faible, attend chaque instruction", "Réglable, de la proposition à l’exécution"],
          ["Résultat", "Une réponse", "Un brouillon, un résumé", "Une tâche terminée, avec compte rendu"],
          ["Cas type en PME", "FAQ sur le site, horaires, suivi de commande", "Rédaction d’emails, synthèse de documents", "Qualification, devis, relances, prise de rendez-vous"],
        ],
      },
    },
    {
      title: "C’est quoi un chatbot IA ?",
      paragraphs: [
        "Un chatbot IA est un programme de conversation qui comprend une question en langage courant et y répond, dans une fenêtre sur votre site, sur WhatsApp ou par SMS. Les premiers suivaient des arbres de décision ; les actuels s’appuient sur un modèle de langage et sur vos documents.",
        "Son périmètre reste la réponse. Il peut expliquer vos offres, donner un horaire, orienter vers un formulaire, parfois collecter un email. Il ne crée pas la fiche client, n’envoie pas le devis et ne rappelle pas le prospect trois jours plus tard.",
        "C’est aussi l’usage le plus répandu. Le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) publié par la DGE compte 24 % de TPE-PME qui utilisent des chatbots, assistants ou outils de recherche d’information, en hausse de 10 points en un an.",
      ],
      subsections: [
        {
          title: "Quelle est la différence entre un chatbot et un bot ?",
          paragraphs: [
            "Un bot est un programme automatique quelconque : il peut publier, surveiller, relancer, sans conversation. Un chatbot est un bot spécialisé dans l’échange avec une personne. Tous les chatbots sont des bots ; l’inverse est faux.",
            "Un agent IA emprunte aux deux. Il converse comme un chatbot quand il a besoin d’une information, et agit comme un bot quand il exécute une tâche dans vos outils. La nouveauté est qu’il décide lui-même de l’enchaînement.",
          ],
        },
        {
          title: "Quelle est la différence entre ChatGPT et un chatbot ?",
          paragraphs: [
            "ChatGPT est un assistant généraliste : il répond à tout, mais ne connaît ni vos tarifs ni vos clients, et n’agit pas dans vos logiciels. Un chatbot d’entreprise est limité à votre périmètre, branché sur vos contenus, et affiché là où vos clients vous cherchent.",
            "Beaucoup de chatbots d’entreprise utilisent d’ailleurs un modèle d’OpenAI, de Google, d’Anthropic ou de Mistral en coulisses. Ce qui change, c’est le cadre : vos données, vos règles, votre ton, et les actions autorisées.",
          ],
        },
      ],
    },
    {
      title: "C’est quoi un agent IA ?",
      paragraphs: [
        "Un agent IA est un logiciel qui reçoit un objectif, par exemple « traiter cette demande de devis », et qui enchaîne lui-même les étapes : lire l’email, poser les questions manquantes, consulter la grille tarifaire, préparer le devis, l’envoyer après validation, planifier la relance.",
        "Ce qui le rend possible, c’est l’accès aux outils. Un agent lit et écrit dans votre messagerie, votre CRM, votre logiciel de facturation, votre agenda. Sans ces accès, il redevient un chatbot, aussi brillant soit le modèle qui l’anime.",
        "Ce qui le rend sûr, c’est le réglage de l’autonomie. En PME, l’agent prépare et propose ; une personne valide les envois sensibles. Notre article sur [l’agent IA pour artisan](/blog/agent-ia-artisan-devis-relances) montre ce découpage sur les devis et les relances.",
      ],
      bullets: [
        "Un objectif plutôt qu’une question",
        "Des outils connectés plutôt qu’une base de réponses",
        "Une suite d’actions plutôt qu’un message",
        "Un compte rendu plutôt qu’une conversation qui s’arrête",
      ],
      subsections: [
        {
          title: "Quelle est la différence entre un agent d’IA et un assistant IA ?",
          paragraphs: [
            "L’assistant IA travaille avec vous, instruction par instruction : « résume ce document », « rédige cette réponse ». Il accélère une personne, mais ne fait rien sans elle. L’agent IA travaille pour vous : il reçoit l’objectif, puis revient avec le résultat.",
            "La frontière bouge vite, car les assistants gagnent des actions. Le critère pratique reste le même : si l’outil peut terminer une tâche pendant que vous êtes en rendez-vous, c’est un agent. S’il attend votre prochaine phrase, c’est un assistant.",
          ],
        },
      ],
    },
    {
      title: "Pourquoi la question se pose maintenant pour les PME ?",
      paragraphs: [
        "Parce que l’usage de l’IA a basculé en un an. Le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) mesure 40 % de TPE-PME utilisatrices de solutions d’IA, en hausse de 14 points, et 11 % qui automatisent des tâches, en hausse de 6 points.",
        "Les clients ont pris les devants. D’après le [Baromètre du numérique 2026 de l’Arcep](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html), 48 % de la population utilise l’IA générative, soit 15 points de plus en un an. Ils attendent une réponse immédiate, y compris le soir.",
        "Les grandes entreprises passent déjà à l’échelle. L’enquête [State of AI 2026 de McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) indique que 40 % des répondants des grandes organisations déploient des agents à l’échelle, contre 22 % dans les organisations plus petites, une part restée stable.",
        "L’écart de taille est ancien. Selon [Eurostat](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises), 17 % des petites entreprises de l’Union utilisaient l’IA en 2025, contre 30,36 % des moyennes et 55,03 % des grandes. Les agents sont l’occasion de réduire cet écart sans recruter.",
      ],
    },
    {
      title: "Quand un chatbot suffit-il à une PME ?",
      paragraphs: [
        "Un chatbot suffit quand le besoin est d’informer vite et souvent, sans suite à donner dans vos outils. Les questions sont répétitives, les réponses sont stables, et l’action qui suit reste simple : cliquer sur un lien, remplir un formulaire, appeler.",
        "C’est le cas des horaires, des conditions de livraison, du suivi de commande, des questions sur une offre, du premier tri d’une demande de support. Le chatbot décharge le téléphone et l’email, et il travaille la nuit.",
        "Il montre ses limites dès que la demande exige une action : créer un dossier, vérifier un stock, proposer un créneau réel, envoyer un document personnalisé. À ce moment, le chatbot renvoie vers un humain, et la file d’attente recommence.",
      ],
      bullets: [
        "Vous répondez dix fois par jour aux mêmes questions",
        "Les réponses se trouvent dans vos pages ou vos documents",
        "Aucune action dans un logiciel n’est nécessaire après la réponse",
        "Le volume justifie une présence 24 h/24 sans astreinte",
      ],
    },
    {
      title: "Quand faut-il un agent IA ?",
      paragraphs: [
        "Il faut un agent quand la valeur se trouve dans l’action, pas dans la réponse. Une demande de devis non traitée sous 48 heures, une facture non relancée, une fiche client non mise à jour coûtent plus cher qu’une question restée sans réponse.",
        "L’agent s’impose aussi quand la tâche traverse plusieurs outils. Lire l’email, consulter le CRM, préparer le document, planifier le rendez-vous, informer le client : un chatbot s’arrête à la première étape, l’agent les enchaîne.",
        "Le téléphone est un cas particulier. Un [agent IA téléphonique](/blog/agent-ia-telephonique-pme) décroche, qualifie, prend rendez-vous et transfère les urgences. Il ne se contente pas de répondre : il agit dans l’agenda et dans le CRM pendant l’appel.",
      ],
      bullets: [
        "La tâche a un début, une fin et un résultat vérifiable",
        "Elle demande de lire et d’écrire dans au moins deux outils",
        "Les règles sont connues : délais, tarifs, zones, exceptions",
        "Une validation humaine reste possible avant les envois sensibles",
      ],
      subsections: [
        {
          title: "Peut-on combiner un chatbot et un agent IA ?",
          paragraphs: [
            "Oui, et c’est souvent la bonne architecture. Le chatbot tient la conversation en façade, répond aux questions simples et collecte ce qui manque. Dès qu’une action est nécessaire, il passe la main à l’agent, qui travaille en coulisses et revient avec le résultat.",
            "Cette répartition évite de donner trop d’autonomie à l’outil visible du client, tout en traitant réellement les demandes. Notre guide [comment utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise) décrit cette progression par étapes.",
          ],
        },
      ],
    },
    {
      title: "Quel est le meilleur agent IA ?",
      paragraphs: [
        "Il n’existe pas de meilleur agent IA en général, seulement un agent adapté à une tâche, à vos outils et à votre niveau de contrôle. Comparer des agents sur leurs démonstrations revient à comparer des recrutements sur l’entretien d’embauche.",
        "La prudence est de mise sur le marché. Dans un [communiqué du 25 juin 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), Gartner estime que plus de 40 % des projets d’agents IA seront abandonnés d’ici fin 2027, et que seuls 130 fournisseurs environ, sur des milliers, proposent de vrais agents.",
        "Le même communiqué décrit l’« agent washing », le fait de renommer un chatbot ou un assistant en agent. Le même cabinet prévoit pourtant qu’au moins 15 % des décisions quotidiennes de travail seront prises de façon autonome par des agents IA d’ici 2028. Le marché est réel, les étiquettes le sont moins.",
        "Pour trancher, posez trois questions à chaque solution : à quels outils se connecte-t-elle réellement, quelles actions peut-elle exécuter seule, et comment je valide ou j’annule. Notre guide sur les [outils IA pour PME](/blog/outils-ia-pme) et notre article pour [choisir une agence agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) complètent cette grille.",
      ],
      bullets: [
        "Demandez une démonstration sur vos propres emails et vos propres documents",
        "Exigez la liste exacte des actions possibles et des accès requis",
        "Vérifiez qu’un humain peut reprendre la main à tout moment",
        "Commencez par une tâche, mesurez, puis étendez",
      ],
    },
    {
      title: "Quelles règles s’appliquent aux chatbots et aux agents IA en PME ?",
      paragraphs: [
        "La première règle est la transparence. L’[article 50 du règlement européen sur l’IA](https://artificialintelligenceact.eu/article/50/) impose aux systèmes conçus pour interagir avec des personnes de les informer qu’elles ont affaire à une IA, sauf si c’est évident. Cette obligation entre en application le 2 août 2026.",
        "La deuxième est la protection des données. Un agent qui lit vos emails et votre CRM traite des données personnelles : limitez ses accès au strict nécessaire, documentez ce qu’il fait, et choisissez un fournisseur qui n’entraîne pas ses modèles sur vos données.",
        "La troisième est la responsabilité. Un devis, un engagement de délai ou une réponse à un litige envoyés par un agent engagent votre entreprise comme s’ils venaient d’un salarié. D’où l’importance de la validation humaine sur les envois sensibles.",
      ],
    },
    {
      title: "Scénario illustratif : une PME de services B2B passe du chatbot à l’agent",
      paragraphs: [
        "Ce scénario est illustratif : il décrit une progression plausible, pas un résultat garanti. Une société de maintenance industrielle de 18 personnes a installé un chatbot sur son site il y a un an. Il répond aux questions sur les zones et les délais, puis renvoie vers un formulaire que personne ne traite avant le lendemain.",
        "Semaines 1 et 2 : cadrage. L’équipe liste les demandes des trois derniers mois et constate que 70 % relèvent de trois cas : demande d’intervention, demande de devis, question sur une facture. Les règles de priorité et de tarification sont écrites noir sur blanc.",
        "Semaines 3 à 5 : l’agent est branché sur la messagerie, le CRM et l’outil de planification. Il qualifie chaque demande, crée le dossier, propose un créneau d’intervention ou un brouillon de devis, et signale les urgences par SMS au responsable. Le chatbot reste en façade.",
        "Semaines 6 à 8 : le délai moyen de première réponse passe d’un jour ouvré à moins d’une heure, et les demandes perdues entre le formulaire et le CRM disparaissent. Le responsable valide les devis chaque soir en vingt minutes. Le chiffre d’affaires, lui, dépend toujours de la qualité des interventions.",
      ],
      bullets: [
        "Le chatbot n’a pas été jeté : il a été relié à un agent",
        "Le premier gain est le délai de réponse et la fin des demandes perdues",
        "Le cadrage des règles a pris plus de temps que la technique",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Chatbot et agent IA ne sont pas deux générations du même outil, mais deux fonctions différentes : répondre et agir. La bonne question n’est pas « lequel est le plus avancé », mais « où se perd le temps dans mon entreprise ».",
      ],
      bullets: [
        "Un chatbot répond à des questions ; un agent IA atteint un objectif en agissant dans vos outils",
        "Un assistant IA accélère une personne ; un agent travaille pendant son absence",
        "Le chatbot suffit pour informer ; l’agent s’impose dès qu’une action dans un logiciel est nécessaire",
        "Les deux se combinent : le chatbot en façade, l’agent en coulisses",
        "Méfiez-vous des étiquettes : exigez la liste des actions réelles et un contrôle humain",
        "Informez vos clients qu’ils parlent à une IA, et limitez les accès aux données",
        "Pour cadrer votre premier périmètre, découvrez [nos agents IA](/agents-ia) et notre offre",
      ],
    },
  ],
};

const coutAgentIa: ArticleWithTables = {
  slug: "combien-coute-agent-ia-pme",
  title: "Combien coûte un agent IA pour une PME ? Budget et ROI 2026",
  seoTitle: "Prix d’un agent IA pour PME : budget réel et ROI",
  description:
    "Quatre postes de coût, prix réel des appels au modèle, no-code ou sur mesure, aides publiques et méthode simple de calcul du ROI d’un agent IA.",
  date: "22 octobre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "12 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "combien coûte un agent IA",
    "prix agent IA",
    "tarif agent IA",
    "coût agent IA PME",
    "budget agent IA",
    "ROI agent IA",
    "agent IA PME",
    "prix token IA",
  ],
  intro:
    "Le prix d’un agent IA sur mesure se fixe sur devis, après l’étude de votre projet, et un dirigeant de PME veut comprendre ce qui le compose. La réponse tient dans la structure du coût, pas dans la technologie. Cet article décompose les quatre postes, donne les prix publics vérifiés et propose une méthode de calcul du retour sur investissement.",
  quickAnswer: {
    question: "Combien coûte un agent IA pour une PME ?",
    answer:
      "Le coût d’un agent IA pour une PME se compose de quatre postes : le cadrage du processus, la construction de l’agent, les appels au modèle de langage facturés à l’usage, puis l’hébergement et la maintenance. Un agent sur mesure se chiffre sur devis, après l’étude du projet, selon les outils à relier et la sensibilité des actions. Les appels au modèle restent en général le plus petit poste.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "l’agent IA sur mesure", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "choisir une agence agents IA", href: "/blog/agence-agents-ia-comment-choisir-prestataire" },
    { label: "agent IA ou chatbot", href: "/blog/agent-ia-vs-chatbot-difference-pme" },
    { label: "agent IA ou embauche : comment décider", href: "/blog/agent-ia-ou-embauche-pme" },
  ],
  bodyCta: {
    intro: "Vous voulez un chiffrage honnête pour votre premier agent ?",
    linkLabel: "Décrivez-nous le processus à automatiser",
    href: "/contact",
    outro: ", nous revenons vers vous avec les postes de coût détaillés.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agence-agents-ia-comment-choisir-prestataire",
    "agent-ia-vs-chatbot-difference-pme",
    "agent-ia-prospection-commerciale-pme",
  ],
  relatedLimit: 4,
  faqTitle: "FAQ : le prix d’un agent IA",
  faqItems: [
    {
      question: "Un agent IA coûte-t-il moins cher qu’un salarié ?",
      answer:
        "La comparaison est trompeuse. Un agent IA ne remplace pas un poste, il absorbe une partie répétitive d’un processus : tri, qualification, relance, saisie. Le bon calcul compare le coût de l’agent au temps libéré sur ces tâches, valorisé au coût horaire réel de la personne qui les faisait.",
    },
    {
      question: "Faut-il payer un abonnement chaque mois ?",
      answer:
        "Oui, dans presque tous les cas. Même un agent développé sur mesure consomme des appels au modèle, un hébergement et une maintenance. Un prestataire qui annonce un coût unique sans frais récurrents oublie un poste, ou le facturera plus tard.",
    },
    {
      question: "Combien de temps faut-il pour rentabiliser un agent IA ?",
      answer:
        "Cela dépend du volume de la tâche automatisée. Un agent qui traite chaque jour des dizaines de demandes se rentabilise en quelques mois. Un agent qui tourne trois fois par semaine sur un processus marginal peut ne jamais se rentabiliser, même s’il fonctionne parfaitement.",
    },
    {
      question: "Peut-on commencer avec un petit budget ?",
      answer:
        "Oui, à condition de choisir un processus étroit et bien documenté. Un premier agent sur une plateforme no-code, limité à une tâche, permet de mesurer le gain réel avant d’investir dans une version connectée à vos outils métier.",
    },
    {
      question: "Le prix dépend-il du nombre d’utilisateurs ?",
      answer:
        "Rarement pour un agent sur mesure, qui se paie à la construction et à l’usage. Souvent pour un agent proposé en SaaS, facturé par siège ou par volume de conversations. Lisez la grille tarifaire jusqu’au bout avant de comparer deux offres.",
    },
  ],
  sections: [
    {
      title: "Combien coûte un agent IA pour une PME ?",
      paragraphs: [
        "Un agent IA coûte ce que coûte le processus qu’il prend en charge. Plus ce processus touche d’outils, de données sensibles et de décisions, plus le cadrage, la construction et la maintenance pèsent. La technologie elle-même, c’est-à-dire le modèle de langage, est devenue le poste le moins cher.",
        "C’est pour cela qu’il n’existe pas de prix catalogue. Deux PME qui demandent « un agent pour les devis » peuvent recevoir des devis très différents, parce que l’une a un CRM propre avec une API et l’autre gère ses devis dans des fichiers dispersés.",
        "Le marché, lui, avance vite. D’après le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) publié par la DGE le 28 septembre 2026, 40 % des TPE-PME utilisent désormais des solutions d’IA, soit 14 points de plus en un an, mais 19 % seulement paient pour ces solutions, une part qui monte à 32 % chez les PME.",
        "Autrement dit, la majorité des entreprises en est encore aux outils gratuits. Le passage à un agent qui agit dans vos outils est la marche suivante, et c’est celle qui demande un vrai budget. Nous décrivons ce que fait concrètement un [agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme) dans un article dédié.",
      ],
    },
    {
      title: "Quel est le tarif d’un agent IA ?",
      paragraphs: [
        "Le tarif se lit en quatre lignes, et un devis sérieux les affiche séparément. Si un prestataire ne donne qu’un chiffre global, demandez la ventilation : c’est le seul moyen de comparer deux offres et de savoir ce que vous paierez encore dans un an.",
      ],
      subsections: [
        {
          title: "Les quatre postes de coût d’un agent IA",
          paragraphs: [
            "Le cadrage vient en premier. Il consiste à décrire le processus, ses exceptions, les outils concernés et les règles de décision. C’est un travail de quelques jours, souvent facturé au forfait, et c’est celui qui évite les mauvaises surprises ensuite.",
            "La construction couvre la connexion aux outils, l’écriture des instructions de l’agent, les tests sur des cas réels et la mise en production. Son prix dépend presque entièrement du nombre d’outils à relier et de la qualité de leurs interfaces.",
            "Les appels au modèle sont facturés à l’usage par le fournisseur d’IA, en fonction du volume de texte traité. L’hébergement et la maintenance, enfin, couvrent le serveur ou la plateforme, la surveillance des erreurs et les ajustements quand vos outils ou vos règles changent.",
            "Pour faire chiffrer votre propre tâche, répondez à nos [7 questions pour chiffrer votre agent IA](/chiffrage-agent-ia?src=guide) : vous voyez ce qui fera varier son coût, puis nous vous répondons sous 48 h.",
          ],
        },
        {
          title: "Quel est le salaire d’un agent IA ?",
          paragraphs: [
            "Un agent IA n’a pas de salaire : il n’est ni un employé ni un prestataire. Son coût se résume aux quatre postes ci-dessus, dont trois sont récurrents. La question utile est plutôt : combien d’heures de travail humain l’agent libère-t-il chaque mois, et que coûtent ces heures aujourd’hui ?",
            "C’est cette comparaison, et non un « salaire » fictif, qui sert de base au calcul du retour sur investissement détaillé plus bas.",
          ],
        },
      ],
      closing: [
        "Vous êtes une PME en Suisse ? Notre page [agent IA pour PME en Suisse](/agent-ia-pme-suisse) liste ce qu’il faut vérifier avant de démarrer, budget compris.",
      ],
    },
    {
      title: "Combien coûtent les appels au modèle de langage ?",
      paragraphs: [
        "Les fournisseurs facturent au million de tokens, un token correspondant à un fragment de mot. Le texte envoyé au modèle (entrée) et le texte produit (sortie) ont des prix différents, la sortie coûtant nettement plus cher que l’entrée, comme le montrent les grilles ci-dessous. Les prix indiqués sont ceux publiés par les éditeurs au moment de la rédaction.",
        "Chez Anthropic, la [grille tarifaire officielle](https://platform.claude.com/docs/en/about-claude/pricing) affiche Claude Opus 5.5 à 4 $ par million de tokens en entrée et 20 $ en sortie, Claude Sonnet 5.5 à 2 $ et 10 $, et Claude Haiku 5.5 à 0,10 $ et 0,50 $ pour les requêtes de moins de 100 000 tokens.",
        "Chez Mistral AI, la [page tarifaire](https://mistral.ai/pricing) indique Mistral Large à 0,5 $ par million de tokens en entrée et 1,5 $ en sortie, avec une remise de 50 % en traitement par lots et jusqu’à 90 % de réduction sur les tokens d’entrée mis en cache.",
      ],
      table: {
        caption: "Prix publics des modèles au million de tokens, relevés en octobre 2026 sur les pages des éditeurs",
        headers: ["Modèle", "Entrée (1 M tokens)", "Sortie (1 M tokens)", "Usage type en PME"],
        rows: [
          ["[Claude Haiku 5.5](https://platform.claude.com/docs/en/about-claude/pricing)", "0,10 $", "0,50 $", "Tri, classification, extraction de champs, réponses courtes"],
          ["[Mistral Large](https://mistral.ai/pricing)", "0,5 $", "1,5 $", "Rédaction courante, résumé, qualification, hébergement européen"],
          ["[Claude Sonnet 5.5](https://platform.claude.com/docs/en/about-claude/pricing)", "2 $", "10 $", "Agents qui enchaînent plusieurs outils et décisions"],
          ["[Claude Opus 5.5](https://platform.claude.com/docs/en/about-claude/pricing)", "4 $", "20 $", "Cas complexes, analyse de documents longs, raisonnement"],
        ],
      },
      subsections: [
        {
          title: "Exemple de calcul pour un agent qui traite 1 000 e-mails par mois",
          paragraphs: [
            "Prenons un agent qui lit chaque e-mail entrant, en extrait la demande et prépare une réponse. Supposons 3 000 tokens en entrée (l’e-mail, l’historique et les instructions) et 500 tokens en sortie par message, soit 3 millions de tokens d’entrée et 0,5 million de sortie pour 1 000 e-mails.",
            "Avec les prix d’Anthropic cités plus haut, cet agent coûte environ 0,55 $ par mois en Haiku 5.5, 11 $ en Sonnet 5.5 et 22 $ en Opus 5.5. Avec Mistral Large, le même volume revient à 2,25 $. Ces montants sont des ordres de grandeur calculés à partir des grilles publiques, hors cadrage, construction et hébergement.",
            "La conclusion surprend souvent : le modèle n’est pas ce qui coûte cher. Ce qui coûte, c’est le travail humain pour cadrer, connecter et maintenir. Un prestataire qui met en avant le prix du modèle détourne l’attention des vrais postes.",
          ],
        },
      ],
    },
    {
      title: "Agent no-code, SaaS métier ou sur mesure : quel budget pour quel niveau ?",
      paragraphs: [
        "Trois façons d’obtenir un agent coexistent, et elles ne s’adressent pas aux mêmes besoins. La bonne question n’est pas « laquelle est la moins chère ? » mais « laquelle couvre mon processus sans le simplifier à l’excès ? ».",
        "La plateforme no-code convient à un processus linéaire avec peu d’exceptions. À l’abonnement de la plateforme s’ajoutent le coût du modèle et surtout le temps de la personne qui construit et entretient le workflow.",
        "Le SaaS métier, comme un standard téléphonique IA ou un assistant de prise de rendez-vous, se paie par abonnement et se déploie vite. Il couvre un cas précis et ne s’adapte pas à vos particularités. Nous avons détaillé ce format pour l’[agent IA téléphonique](/blog/agent-ia-telephonique-pme).",
        "L’agent sur mesure se construit autour de votre processus et de vos outils. Il se chiffre sur devis, après l’étude du projet, selon les quatre postes, et c’est lui qui justifie une vraie réflexion sur le retour attendu. Pour savoir quoi demander à un prestataire, lisez [comment choisir une agence agents IA](/blog/agence-agents-ia-comment-choisir-prestataire).",
      ],
      table: {
        caption: "Trois niveaux d’agent IA et ce que chacun implique pour une PME",
        headers: ["Niveau", "Coût de départ", "Coûts récurrents", "Pour quel besoin"],
        rows: [
          ["Plateforme no-code", "Votre temps de construction", "Abonnement plateforme, appels au modèle", "Processus linéaire, peu d’exceptions, un ou deux outils"],
          ["SaaS métier", "Paramétrage, souvent inclus", "Abonnement par siège ou par volume", "Cas standard : standard téléphonique, prise de rendez-vous, FAQ"],
          ["Agent sur mesure", "Cadrage et construction sur devis", "Hébergement, maintenance, appels au modèle", "Processus propre à l’entreprise, plusieurs outils, actions sensibles"],
        ],
      },
    },
    {
      title: "Quelle IA pour une PME ?",
      paragraphs: [
        "Le choix du modèle se fait tâche par tâche, pas une fois pour toutes. Un agent bien conçu utilise un petit modèle pour trier et classer, un modèle intermédiaire pour rédiger et décider, et réserve le modèle le plus puissant aux cas qui le justifient. Cette répartition divise la facture sans dégrader le résultat.",
        "Le lieu d’hébergement compte aussi. Un éditeur européen comme Mistral AI, ou un hébergement des données en Europe chez les autres fournisseurs, simplifie la conformité au RGPD pour un agent qui lit des e-mails clients. Posez la question dès le cadrage, pas après la mise en production.",
        "Enfin, le modèle n’est qu’une brique. Notre guide des [outils IA pour PME](/blog/outils-ia-pme) et l’article sur [comment utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise) aident à choisir le reste de la chaîne, du CRM à la messagerie.",
      ],
    },
    {
      title: "Quel est l’intérêt d’un agent IA ?",
      paragraphs: [
        "L’intérêt d’un agent IA se mesure en heures libérées et en délais raccourcis, pas en prouesse technique. Un agent qui qualifie les demandes entrantes avant l’ouverture du bureau, relance les devis sans réponse ou prépare les dossiers avant un rendez-vous rend du temps aux personnes qui faisaient ces tâches à la main.",
        "Les PME françaises commencent tout juste. Le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) compte 24 % de TPE-PME qui utilisent des chatbots, assistants ou outils de recherche d’information, mais 11 % seulement qui automatisent des tâches, en hausse de 6 points en un an.",
        "À l’échelle mondiale, le passage à l’échelle reste l’exception. Dans son [State of AI 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) publié le 25 août 2026, McKinsey relève que 22 % des répondants issus de petites organisations déclarent déployer des agents IA à l’échelle, contre 40 % dans les grandes, et que 37 % des répondants attribuent au moins une partie de leur résultat d’exploitation à l’IA.",
        "Pour un dirigeant de PME, l’avantage existe encore, parce que la majorité des concurrents de sa taille n’a pas franchi le pas. Il se gagne sur un processus précis, pas sur une transformation générale.",
      ],
    },
    {
      title: "Comment calculer le ROI d’un agent IA ?",
      paragraphs: [
        "Le calcul tient en une formule : gain mensuel moins coût mensuel, divisé par le coût de mise en place, ce qui donne le nombre de mois avant d’avoir récupéré l’investissement. Le gain se compose du temps libéré, valorisé au coût horaire réel, et des revenus récupérés quand l’agent évite des demandes perdues. Pour un agent de prospection, le temps à mesurer est celui de la recherche de contacts et de la saisie CRM : le [guide sur l’agent IA de prospection commerciale](/blog/agent-ia-prospection-commerciale-pme) détaille ce qu’il libère et ce qu’il laisse au commercial.",
        "La difficulté n’est pas la formule, c’est le point de départ. Avant de construire l’agent, comptez pendant deux semaines le temps passé sur la tâche et les demandes restées sans réponse. Sans cette mesure, impossible de savoir si l’agent a servi.",
      ],
      bullets: [
        "Temps libéré par mois, en heures, multiplié par le coût horaire chargé de la personne concernée.",
        "Revenus récupérés : demandes traitées qui étaient perdues, devis relancés qui se signent.",
        "Coût mensuel : appels au modèle, hébergement, maintenance, abonnement éventuel.",
        "Coût de mise en place : cadrage et construction, payés une fois.",
        "Délai de retour : coût de mise en place divisé par (gain mensuel moins coût mensuel).",
      ],
      subsections: [
        {
          title: "Scénario illustratif : un cabinet de courtage en assurance sur huit semaines",
          paragraphs: [
            "Le cas ci-dessous est un scénario type, construit pour montrer la mécanique du calcul. Les chiffres sont fictifs et ne proviennent pas d’un client réel.",
            "Un cabinet de courtage de six personnes reçoit chaque mois environ 400 demandes par e-mail et formulaire : devis, modifications de contrat, sinistres, questions diverses. Une collaboratrice y passe près de deux heures par jour, temps mesuré pendant deux semaines avant le projet.",
            "Semaines 1 et 2 : cadrage avec le prestataire, description des sept types de demandes et des règles de réponse, connexion à la messagerie et au logiciel de gestion. L’agent tourne en mode « proposition » : il classe, prépare un brouillon, et la collaboratrice valide.",
            "Semaines 3 à 5 : le taux de brouillons acceptés sans modification passe de la moitié à plus des trois quarts, à mesure que les règles sont ajustées. Les demandes de modification simples sont saisies directement dans le logiciel de gestion après validation d’un clic.",
            "Semaines 6 à 8 : le temps de traitement quotidien tombe à une quarantaine de minutes, consacrées aux cas complexes et aux sinistres. Les demandes du week-end reçoivent un accusé de réception avec les pièces à fournir, ce qui réduit les relances du lundi.",
            "Le calcul final compare le temps libéré, un peu plus d’une heure par jour, au coût mensuel et au coût de mise en place. Le retour se mesure en mois, pas en semaines, ce qui est crédible pour un premier agent.",
          ],
        },
      ],
    },
    {
      title: "Quelles aides publiques pour financer un agent IA ?",
      paragraphs: [
        "L’État a fait de l’adoption de l’IA par les PME un objectif chiffré. La [page du plan Osez l’IA](https://www.entreprises.gouv.fr/osez-lia) de la Direction générale des Entreprises vise un taux de diffusion de l’IA, à horizon 2030, dans 100 % des grandes entreprises et 80 % des PME et ETI.",
        "Le dispositif le plus directement utile avant un projet d’agent est le diagnostic. Selon la même page, les Diags Data IA sont mis en œuvre par Bpifrance Conseil pour le compte de l’État, coûtent 10 000 euros HT avec une prise en charge de 40 % par France 2030, et sont ouverts aux PME et ETI de 10 à 2 000 salariés immatriculées au RCS.",
        "Le [communiqué de la DGE du 17 juin 2026](https://www.entreprises.gouv.fr/espace-presse/renforcement-du-plan-national-osez-lia-pour-sensibiliser-les-entreprises) précise que ce diagnostic représente une prestation de 8 jours-hommes, que les diagnostics sont financés à hauteur de 9,6 millions d’euros par France 2030, et que les actions de sensibilisation du plan ont déjà touché plus de 35 000 entreprises.",
        "Pour une TPE sous le seuil de 10 salariés, ces dispositifs ne s’appliquent pas, mais le réseau des ambassadeurs de l’IA et les chambres consulaires proposent des sensibilisations gratuites. Le même communiqué compte 615 ambassadeurs répartis dans 20 régions et collectivités.",
        "En Pays de la Loire, la Région ajoute ses propres aides. Nous les détaillons, avec leurs conditions et leurs sources officielles, dans notre page [aides pour financer un agent IA en Pays de la Loire](/aides-financement-agent-ia-pays-de-la-loire).",
      ],
    },
    {
      title: "Pourquoi 40 % des projets d’agents IA échouent-ils, et comment éviter de payer pour rien ?",
      paragraphs: [
        "Le risque principal n’est pas de payer trop cher, c’est de payer pour un agent qui ne sert pas. Dans son [communiqué du 25 juin 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), Gartner prévoit que plus de 40 % des projets d’IA agentique seront abandonnés d’ici fin 2027, en raison de coûts croissants, d’une valeur métier floue ou de contrôles de risque insuffisants.",
        "Le même communiqué estime que seuls environ 130 fournisseurs d’IA agentique, sur des milliers, proposent de réelles capacités agentiques, et décrit une pratique d’« agent washing » qui consiste à rebaptiser des chatbots ou des automatisations existantes. Nous expliquons comment faire la différence dans [agent IA vs chatbot](/blog/agent-ia-vs-chatbot-difference-pme).",
        "Les trois causes d’échec citées par Gartner se traduisent en quatre réflexes avant de signer.",
      ],
      bullets: [
        "Exiger un devis en quatre postes, avec les coûts récurrents à douze mois.",
        "Choisir un processus unique, mesuré avant le projet, plutôt qu’une « transformation IA ».",
        "Démarrer en mode proposition avec validation humaine, puis élargir l’autonomie.",
        "Prévoir dès le départ qui surveille l’agent et combien de temps cela prend chaque semaine.",
      ],
    },
    {
      title: "Comment créer un agent IA gratuitement ?",
      paragraphs: [
        "On peut construire un premier agent sans dépenser d’argent, mais pas sans dépenser du temps. Les plateformes no-code proposent des paliers gratuits limités en volume, et les fournisseurs de modèles offrent des crédits d’essai. C’est suffisant pour tester un processus sur quelques dizaines de cas.",
        "La limite arrive vite : dès que l’agent doit tourner chaque jour, se connecter à votre messagerie ou à votre CRM et traiter des données clients, il faut un plan payant, un hébergement sérieux et quelqu’un qui surveille. « Gratuit » décrit la phase de test, pas la mise en production. Utilisez-la pour mesurer : vingt cas réels, les erreurs comptées, les corrections chronométrées, et vous saurez si le processus mérite un budget.",
      ],
      subsections: [
        {
          title: "Quel est le meilleur agent IA gratuit ?",
          paragraphs: [
            "Il n’existe pas de « meilleur agent gratuit » en général, parce qu’un agent se juge sur un processus donné. Un outil excellent pour trier des e-mails peut être inutilisable pour gérer des devis. Comparez les offres gratuites sur votre cas, avec vos données, et sur une durée suffisante pour voir les erreurs.",
            "Pour un artisan, le cas le plus rentable est souvent la relance de devis ; pour un cabinet, la qualification des demandes entrantes. Nous avons détaillé le premier dans [agent IA pour artisan](/blog/agent-ia-artisan-devis-relances), et vous trouverez les autres cas sur notre page [agents IA pour PME](/agents-ia).",
          ],
        },
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Quatre postes : cadrage, construction, appels au modèle, hébergement et maintenance. Exigez-les séparément sur le devis.",
        "Le modèle est le poste le moins cher : un agent qui traite 1 000 e-mails par mois coûte quelques dollars à quelques dizaines de dollars d’appels, selon le modèle.",
        "No-code pour un processus linéaire, SaaS pour un cas standard, sur mesure pour un processus propre à l’entreprise et plusieurs outils.",
        "Mesurez le temps passé sur la tâche pendant deux semaines avant le projet : sans point de départ, pas de ROI.",
        "Pour votre propre tâche, répondez à nos [7 questions pour chiffrer votre agent IA](/chiffrage-agent-ia?src=guide).",
        "Les Diags Data IA d’Osez l’IA couvrent 40 % d’un diagnostic à 10 000 € HT pour les PME de 10 à 2 000 salariés.",
        "Plus de 40 % des projets d’agents seront abandonnés d’ici fin 2027 selon Gartner : un processus unique, mesuré et validé par un humain évite d’en faire partie.",
      ],
    },
  ],
};

const chatgptPourLeSeo: ArticleWithTables = {
  slug: "utiliser-chatgpt-pour-le-seo",
  title: "Utiliser ChatGPT pour le SEO : prompts, méthode et limites",
  seoTitle: "ChatGPT pour le SEO : outil, prompts et limites",
  description:
    "Ce que ChatGPT fait bien pour le SEO d’une PME, six prompts prêts à l’emploi, ses limites, les règles de Google et le lien avec le GEO.",
  date: "27 octobre 2026",
  dateModified: "27 octobre 2026",
  readingTime: "12 min",
  category: "Visibilité IA",
  articleSection: "Visibilité IA",
  keywords: [
    "ChatGPT SEO",
    "utiliser ChatGPT pour le SEO",
    "outil SEO ChatGPT",
    "prompts SEO ChatGPT",
    "ChatGPT référencement",
    "IA pour le SEO",
    "SEO gratuit",
    "stratégie de contenu SEO",
  ],
  intro:
    "ChatGPT est devenu l’outil SEO le plus utilisé dans les PME, souvent sans méthode et parfois sans relecture. Il accélère la recherche d’intentions, les plans d’articles et les balises, mais il ne mesure rien et invente volontiers des chiffres. Cet article explique ce qu’il fait bien, donne des prompts testés et fixe les limites à ne pas franchir.",
  quickAnswer: {
    question: "Comment utiliser ChatGPT pour le SEO ?",
    answer:
      "Utiliser ChatGPT pour le SEO consiste à lui confier les tâches de réflexion et de rédaction : regrouper des mots-clés par intention, proposer un plan en questions, écrire des titres et des méta-descriptions, réécrire un paragraphe pour qu’il réponde directement. Les données restent dans la Search Console et dans un outil SEO, et chaque chiffre produit par ChatGPT se vérifie avant publication. Bien cadré, il fait gagner des heures ; livré tel quel, il produit du contenu générique que Google et les moteurs IA ignorent.",
  },
  contextualLinks: [
    { label: "apparaître sur ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
    { label: "le référencement ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
    { label: "organiser sa veille SEO", href: "/blog/veille-seo-methode-outils" },
    { label: "le balisage Schema.org", href: "/blog/schema-org-guide-complet-geo" },
    { label: "auditer sa visibilité IA", href: "/blog/audit-seo-geo-visibilite-ia" },
  ],
  bodyCta: {
    intro: "Vous utilisez déjà ChatGPT pour vos contenus et vous voulez savoir s’ils sont visibles dans Google et dans les IA ?",
    linkLabel: "Demandez un audit de visibilité",
    href: "/contact",
    outro: ", nous mesurons ce qui ressort réellement.",
  },
  relatedSlugs: [
    "apparaitre-chatgpt-client-cherche-entreprise",
    "veille-seo-methode-outils",
    "schema-org-guide-complet-geo",
    "etre-visible-google-ai-overviews",
    "suivre-visibilite-chatgpt-ia",
  ],
  faqTitle: "FAQ : ChatGPT et le SEO",
  faqItems: [
    {
      question: "ChatGPT peut-il remplacer un consultant SEO ?",
      answer:
        "Non. ChatGPT exécute des tâches de rédaction et de structuration à partir de ce que vous lui donnez. Il ne connaît ni vos données de trafic, ni vos concurrents réels, ni les priorités de votre marché. Un consultant décide quoi faire ; ChatGPT aide à le faire plus vite.",
    },
    {
      question: "Google pénalise-t-il les contenus écrits avec ChatGPT ?",
      answer:
        "Google ne pénalise pas l’usage de l’IA en soi. Il sanctionne les contenus produits en masse pour manipuler le classement, quelle que soit la méthode. Un article écrit avec ChatGPT, relu, enrichi d’une expérience réelle et de sources vérifiées, est traité comme n’importe quel autre contenu.",
    },
    {
      question: "Faut-il la version payante de ChatGPT pour faire du SEO ?",
      answer:
        "Pas pour commencer. Les tâches décrites ici fonctionnent avec la version gratuite. La version payante apporte surtout des limites d’usage plus hautes, des modèles plus récents et des fonctions de projet utiles quand on produit beaucoup de contenus chaque semaine.",
    },
    {
      question: "ChatGPT connaît-il le volume de recherche d’un mot-clé ?",
      answer:
        "Non, et il en invente parfois un si vous insistez. Les volumes viennent de la Search Console pour vos propres requêtes et d’un outil SEO pour les autres. Demandez à ChatGPT de regrouper et de prioriser les mots-clés que vous lui fournissez, pas de les chiffrer.",
    },
    {
      question: "Peut-on coller des données clients dans ChatGPT ?",
      answer:
        "Évitez-le. Sur un compte grand public, les conversations peuvent servir à l’entraînement sauf si vous désactivez ce réglage. Travaillez avec des données anonymisées ou des exports agrégés, et réservez les données nominatives à des outils couverts par un contrat adapté.",
    },
  ],
  sections: [
    {
      title: "Peut-on utiliser ChatGPT pour le SEO ?",
      paragraphs: [
        "Oui, à condition de lui donner le bon rôle. ChatGPT est un assistant de rédaction et de structuration, pas un outil de mesure. Il excelle pour regrouper des idées, proposer des plans, reformuler et accélérer les tâches répétitives du référencement naturel.",
        "Il ne sait pas, en revanche, combien de personnes cherchent une requête, quelles pages de votre site reçoivent des clics ni pourquoi un concurrent passe devant vous. Ces réponses viennent de la Search Console et d’un outil SEO, jamais d’une conversation.",
        "L’usage est déjà massif. D’après le [baromètre de l’Arcep publié le 9 février 2026](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html), 48 % de la population française utilise l’IA générative, en hausse de 15 points en un an.",
        "Côté entreprises, le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) de la DGE indique que 34 % des TPE-PME utilisent l’IA pour générer du texte, de la voix ou des images, soit 12 points de plus en un an. Le référencement est l’un des premiers usages concernés.",
      ],
    },
    {
      title: "Quelle IA pour le SEO ?",
      paragraphs: [
        "La question revient sans cesse et la réponse déçoit : le choix du modèle compte moins que la méthode. ChatGPT, Claude, Gemini ou Mistral produisent des résultats proches sur les tâches SEO courantes, dès lors que le prompt est précis et que les données sont fournies.",
        "Ce qui change vraiment, c’est la chaîne d’outils autour. Une IA généraliste pour réfléchir et rédiger, la Search Console pour mesurer, un outil SEO pour explorer les requêtes et les concurrents, un validateur pour le balisage. Nous détaillons cette chaîne dans notre guide sur [la veille SEO](/blog/veille-seo-methode-outils).",
        "Pour une PME, ChatGPT reste le point d’entrée le plus simple parce qu’il est déjà installé dans les habitudes. L’enjeu n’est pas de changer d’IA, mais d’arrêter de lui demander ce qu’elle ne sait pas.",
      ],
    },
    {
      title: "Que peut faire ChatGPT pour le SEO d’une PME ?",
      paragraphs: [
        "Cinq tâches concentrent l’essentiel du gain de temps. Elles ont un point commun : vous apportez la matière (vos requêtes, votre page, votre expertise) et ChatGPT apporte la structure et la formulation. Inverser les rôles produit du texte générique.",
      ],
      subsections: [
        {
          title: "Regrouper les mots-clés par intention",
          paragraphs: [
            "Exportez vos requêtes depuis la Search Console, collez la liste et demandez un regroupement par intention : s’informer, comparer, acheter, trouver un prestataire local. ChatGPT fait ce tri en quelques secondes, là où un tableur demande une matinée.",
            "Demandez ensuite, pour chaque groupe, la page de votre site qui devrait répondre. Les groupes sans page sont vos prochains articles ; les groupes servis par deux pages signalent une cannibalisation à corriger.",
          ],
        },
        {
          title: "Construire un plan en questions",
          paragraphs: [
            "Donnez la requête cible, les questions « Autres questions posées » relevées dans Google et les titres des pages qui se classent devant vous. Demandez un plan dont chaque titre est une question, avec une réponse directe en première phrase de chaque section.",
            "Ce format, que nous appliquons sur tous nos articles, sert autant Google que les moteurs IA. Il correspond à ce que Google décrit dans son [guide sur les fonctionnalités d’IA](https://developers.google.com/search/docs/appearance/ai-features) : aucune exigence supplémentaire, aucun balisage spécial, mais un contenu qui répond clairement. Le même guide range les fichiers llms.txt parmi les éléments que la recherche Google ignore ; notre [guide pratique du llms.txt](/blog/llms-txt-guide-pratique) détaille ce qu’il peut encore apporter ailleurs.",
          ],
        },
        {
          title: "Écrire les balises title et méta-description",
          paragraphs: [
            "Fixez les contraintes dans le prompt : title de 40 à 65 caractères, méta-description de 100 à 145 caractères, mot-clé principal au début, promesse concrète. Demandez cinq variantes et choisissez. Vérifiez la longueur réelle, ChatGPT compte mal les caractères.",
          ],
        },
        {
          title: "Préparer une FAQ et son balisage",
          paragraphs: [
            "À partir des questions de vos clients, ChatGPT rédige des réponses courtes et autonomes, puis génère le bloc JSON-LD FAQPage correspondant. Testez toujours ce code avant mise en ligne, comme nous l’expliquons dans notre guide du [balisage Schema.org](/blog/schema-org-guide-complet-geo).",
          ],
        },
        {
          title: "Réécrire un paragraphe en réponse directe",
          paragraphs: [
            "Collez un paragraphe existant et demandez une version qui répond à la question dès la première phrase, en 60 à 90 mots, sans perdre les informations. C’est la tâche où ChatGPT apporte le plus, surtout sur les anciennes pages écrites pour « placer des mots-clés ».",
          ],
        },
      ],
    },
    {
      title: "Quels prompts ChatGPT utiliser pour le SEO ?",
      paragraphs: [
        "Un bon prompt SEO contient quatre éléments : le rôle attendu, la matière fournie, les contraintes de format et ce qu’il ne faut pas faire. Les six prompts ci-dessous couvrent les tâches courantes ; adaptez-les à votre secteur et gardez-les dans un document partagé.",
      ],
      table: {
        caption: "Six prompts SEO pour ChatGPT, avec le point à vérifier avant d’utiliser le résultat",
        headers: ["Tâche", "Prompt à adapter", "À vérifier"],
        rows: [
          ["Regroupement", "« Voici 200 requêtes issues de ma Search Console. Regroupe-les par intention et propose un nom de groupe. N’invente aucune requête. »", "Les groupes mélangent parfois deux intentions proches"],
          ["Plan d’article", "« Requête cible : X. Questions PAA : Y. Propose un plan de 8 à 10 H2 formulés en questions, avec la réponse directe attendue sous chacun. »", "Les titres trop proches entre eux"],
          ["Title et méta", "« Écris 5 titles de 40 à 65 caractères et 5 méta-descriptions de 100 à 145 caractères pour cette page, mot-clé X en début. »", "La longueur réelle, à compter vous-même"],
          ["Réponse directe", "« Réécris ce paragraphe pour répondre à la question Z dès la première phrase, en 60 à 90 mots, sans ajouter de chiffre. »", "Qu’aucune information n’a été perdue"],
          ["FAQ", "« À partir de ces 10 questions clients, rédige des réponses de 40 à 60 mots, factuelles, sans promesse chiffrée. »", "Le ton et les promesses implicites"],
          ["Relecture", "« Relis cet article comme un lecteur pressé. Liste les phrases vagues, les répétitions et les affirmations sans source. »", "Les corrections proposées, à valider une par une"],
        ],
      },
    },
    {
      title: "C’est quoi les outils SEO ?",
      paragraphs: [
        "Un outil SEO sert à mesurer et à explorer : positions, impressions, pages indexées, requêtes des concurrents, liens entrants, erreurs techniques. ChatGPT n’appartient pas à cette famille. Il appartient à celle des assistants, qui transforment des données en contenu.",
        "La Search Console est le premier outil SEO, gratuit et indispensable, parce qu’elle montre les requêtes réelles qui affichent votre site. Un outil payant complète avec les requêtes que vous n’avez pas encore et les pages de vos concurrents.",
        "Le tableau ci-dessous résume qui fait quoi. Dès que ChatGPT sort de sa colonne, le résultat devient incertain pour votre référencement.",
      ],
      table: {
        caption: "Ce que chaque outil apporte dans une routine SEO de PME",
        headers: ["Besoin", "ChatGPT", "Search Console", "Outil SEO payant"],
        rows: [
          ["Connaître ses requêtes et positions", "Non", "Oui, données réelles", "Oui, avec estimations"],
          ["Trouver de nouveaux mots-clés", "Idées, sans volume", "Non", "Oui, avec volumes estimés"],
          ["Regrouper par intention", "Oui, rapide", "Non", "Partiel"],
          ["Rédiger plans, titles, FAQ", "Oui", "Non", "Partiel"],
          ["Vérifier l’indexation", "Non", "Oui", "Partiel"],
          ["Analyser les concurrents", "Non, sauf données fournies", "Non", "Oui"],
        ],
      },
    },
    {
      title: "Quel est le meilleur outil SEO ?",
      paragraphs: [
        "Il n’y a pas de meilleur outil en général, il y a un trio minimal pour une PME : la Search Console pour les données, ChatGPT pour la rédaction et la structuration, et un outil d’exploration de mots-clés quand le site dépasse quelques dizaines de pages.",
        "Ajoutez un outil de suivi de visibilité IA si vos clients utilisent ChatGPT ou Perplexity pour trouver un prestataire. Nous comparons ces solutions dans notre article sur [le suivi de visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia).",
      ],
    },
    {
      title: "Comment faire du SEO gratuitement ?",
      paragraphs: [
        "Avec trois outils gratuits et du temps : la Search Console pour savoir sur quelles requêtes vous apparaissez déjà, la version gratuite de ChatGPT pour structurer et rédiger, et la fiche Google Business Profile pour les recherches locales.",
        "La méthode tient en une routine mensuelle. Exportez les requêtes des 28 derniers jours, repérez celles entre la position 8 et 30 qui ont des impressions mais peu de clics, puis demandez à ChatGPT un plan de page pour chacune. Ce sont vos gains les plus rapides.",
        "Le SEO gratuit a une limite claire : il ne couvre ni les liens entrants, ni l’analyse des concurrents, ni le temps de rédaction. Quand ce temps manque, notre offre SEO et GEO prend le relais sur la méthode et la production.",
      ],
      bullets: [
        "Search Console : requêtes, pages, impressions, positions, indexation.",
        "ChatGPT gratuit : regroupement, plans, titles, méta-descriptions, réécriture.",
        "Google Business Profile : avis, horaires, catégories, photos pour le local.",
        "Un tableur : suivi mensuel des requêtes travaillées et de leur position.",
      ],
    },
    {
      title: "ChatGPT peut-il gérer à 100 % mon SEO ?",
      paragraphs: [
        "Non, et les tentatives se repèrent vite. Un site entièrement produit par ChatGPT sans relecture accumule des paragraphes interchangeables, des chiffres inventés et des promesses floues. Les lecteurs décrochent, et Google dispose d’une règle précise contre cette pratique.",
        "Dans ses [règles concernant le spam](https://developers.google.com/search/docs/essentials/spam-policies?hl=fr), Google qualifie d’utilisation abusive de contenu à grande échelle le fait de générer de nombreuses pages dans le but principal de manipuler le classement et non d’aider les utilisateurs, quelle que soit la méthode employée.",
        "Trois limites techniques s’ajoutent à cette règle, et chacune demande un réflexe de vérification.",
      ],
      subsections: [
        {
          title: "ChatGPT invente des chiffres et des sources",
          paragraphs: [
            "Demandez un chiffre sans lui fournir la source et vous obtiendrez un nombre plausible, parfois accompagné d’une étude qui n’existe pas. La règle de la maison est simple : aucun chiffre sans source ouverte et vérifiée, et le chiffre doit figurer tel quel sur la page citée.",
          ],
        },
        {
          title: "ChatGPT ne voit pas vos données",
          paragraphs: [
            "Il ne connaît ni votre trafic, ni vos positions, ni vos conversions. Tout ce qu’il sait de votre site, c’est ce que vous collez dans la conversation. Un conseil SEO formulé sans ces données reste un conseil générique, valable pour n’importe quel site.",
          ],
        },
        {
          title: "Vos conversations peuvent servir à l’entraînement",
          paragraphs: [
            "D’après la [FAQ sur le contrôle des données d’OpenAI](https://help.openai.com/en/articles/7730893-data-controls-faq), les conversations peuvent améliorer les modèles sauf si vous désactivez le réglage « Improve the model for everyone » dans les paramètres. Avant de coller une liste de clients ou un contrat, pensez-y.",
          ],
        },
      ],
    },
    {
      title: "Quelle est la stratégie de contenu la plus efficace pour le SEO ?",
      paragraphs: [
        "La stratégie efficace n’a pas changé avec l’IA : des contenus qui répondent à des questions réelles, écrits par quelqu’un qui connaît le sujet, avec des informations qu’on ne trouve pas ailleurs. ChatGPT accélère la production, il ne fournit pas l’expérience.",
        "Google l’a formulé dès février 2023 dans son [article sur l’IA et la recherche](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content) : un usage approprié de l’IA ou de l’automatisation n’est pas contraire à ses consignes, et ses systèmes récompensent le contenu original de qualité qui démontre expertise, expérience, autorité et fiabilité.",
        "Concrètement, chaque article produit avec ChatGPT gagne à contenir trois choses que l’IA ne peut pas inventer : un exemple vécu, une donnée propre à votre activité et une prise de position argumentée. C’est ce qui le distingue des milliers de textes générés sur la même requête.",
      ],
      bullets: [
        "Une page par intention, pas une page par variante de mot-clé.",
        "Une réponse directe en tête de chaque section, puis le détail.",
        "Des sources ouvertes et citées dans la phrase, pas en bas de page.",
        "Une mise à jour datée quand les informations changent.",
      ],
    },
    {
      title: "Comment être bien référencé sur ChatGPT ?",
      paragraphs: [
        "Utiliser ChatGPT pour le SEO et être cité par ChatGPT sont deux sujets différents, souvent confondus dans les recherches. Le premier améliore votre production de contenu. Le second consiste à faire apparaître votre entreprise dans les réponses que ChatGPT donne à vos clients.",
        "Selon la [page d’aide d’OpenAI sur ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search), ChatGPT lance automatiquement une recherche web quand la question peut en bénéficier et affiche des citations en ligne vers les sources utilisées. Être l’une de ces sources demande un travail propre, décrit dans notre guide pour [apparaître sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise).",
        "L’enjeu est réel. L’[étude de Semrush du 21 juillet 2025](https://www.semrush.com/blog/ai-search-seo-traffic-study/) estime qu’un visiteur venu d’une recherche IA vaut en moyenne 4,4 fois un visiteur venu de la recherche organique classique.",
        "Et Google change aussi. D’après le [Pew Research Center, le 22 juillet 2025](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/), les utilisateurs cliquent sur un résultat dans 8 % des visites quand un résumé IA s’affiche, contre 15 % sans résumé. Nous détaillons la réponse à ce changement dans [le référencement ChatGPT](/blog/referencement-chatgpt-apparaitre-ia) et dans notre méthode pour [être visible dans AI Overviews](/blog/etre-visible-google-ai-overviews).",
      ],
    },
    {
      title: "Scénario illustratif : une PME de services qui intègre ChatGPT dans sa routine SEO",
      paragraphs: [
        "Ce scénario est illustratif : il décrit une situation type, pas un client réel, et ses résultats sont volontairement prudents. Une entreprise de services aux entreprises de douze personnes publie un article par mois, écrit par la dirigeante le soir, sans suivi des requêtes.",
        "Semaines 1 et 2 : export des requêtes de la Search Console sur 28 jours, regroupement par intention avec ChatGPT, identification de six groupes en position 10 à 25 sans page dédiée. Choix de deux sujets prioritaires.",
        "Semaines 3 à 5 : pour chaque sujet, relevé des questions « Autres questions posées », plan en questions proposé par ChatGPT, rédaction par la dirigeante à partir de ce plan, réécriture answer-first des premières phrases, title et méta-description en cinq variantes.",
        "Semaines 6 à 8 : publication, FAQ balisée et testée, demande d’indexation, suivi hebdomadaire des deux requêtes. À huit semaines, les deux pages sont indexées, apparaissent sur leurs requêtes cibles et commencent à recevoir des impressions, sans position stabilisée.",
        "Le gain mesurable à ce stade n’est pas le trafic, c’est le temps : la préparation d’un article est passée d’une soirée complète à deux heures, et la dirigeante sait sur quelle requête elle écrit. Les positions, elles, se jugent sur trois à six mois.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "ChatGPT structure et rédige ; il ne mesure rien. Les données viennent de la Search Console et d’un outil SEO.",
        "Fournissez la matière : vos requêtes, vos pages, votre expertise. Un prompt sans données produit du texte générique.",
        "Vérifiez chaque chiffre, chaque source et chaque longueur de balise avant publication.",
        "Google ne sanctionne pas l’IA mais le contenu généré en masse pour manipuler le classement.",
        "Désactivez l’entraînement sur vos conversations avant de coller des données sensibles, ou ne les collez pas.",
        "Utiliser ChatGPT pour le SEO ne fait pas apparaître votre entreprise dans ChatGPT : c’est un autre chantier, celui du GEO.",
      ],
    },
  ],
};

const agentIaServiceClient: ArticleWithTables = {
  slug: "agent-ia-service-client-pme",
  title: "Agent IA service client pour PME : e-mails, tickets, chat",
  seoTitle: "Agent IA pour le service client d’une PME : le guide",
  description:
    "Ce qu’un agent IA service client fait dans une PME, les canaux, les seuils de transfert à un humain, les règles CNIL et AI Act, la mise en place.",
  date: "27 octobre 2026",
  dateModified: "27 octobre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA service client",
    "agent IA service client PME",
    "automatiser service client PME",
    "IA support client",
    "agent IA e-mails",
    "agent IA tickets",
    "chatbot service client",
    "agent IA PME",
  ],
  intro:
    "Dans une PME, le service client repose souvent sur une ou deux personnes qui répondent aux e-mails entre deux autres tâches. Un agent IA service client trie, répond aux demandes simples et prépare les autres, sans remplacer l’équipe. Cet article décrit ce qu’il prend en charge, sur quels canaux, à quelles conditions et comment le mettre en place sans dégrader la relation.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA service client pour une PME ?",
    answer:
      "Un agent IA service client est un programme qui lit les demandes entrantes (e-mails, formulaires, chat, messageries), les classe, répond seul aux questions courantes et prépare une réponse à valider pour les autres. Connecté aux outils de l’entreprise, il consulte une commande, crée un ticket ou propose un rendez-vous. Dans une PME, il absorbe la part répétitive du support, transfère à un humain dès qu’un seuil défini est atteint et laisse l’équipe se concentrer sur les cas qui demandent du jugement.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent IA service client sur mesure", href: "/agents-ia/agent-service-client" },
    { label: "l’agent IA sur mesure", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "agent IA ou chatbot", href: "/blog/agent-ia-vs-chatbot-difference-pme" },
    { label: "l’agent IA téléphonique", href: "/blog/agent-ia-telephonique-pme" },
    { label: "le coût d’un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir quelle part de vos demandes clients un agent pourrait absorber ?",
    linkLabel: "Envoyez-nous vos cent dernières demandes anonymisées",
    href: "/contact",
    outro: ", nous vous rendons une répartition et un périmètre réaliste.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-vs-chatbot-difference-pme",
    "agent-ia-telephonique-pme",
    "combien-coute-agent-ia-pme",
  ],
  faqTitle: "FAQ : agent IA et service client",
  faqItems: [
    {
      question: "Mes clients vont-ils savoir qu’ils parlent à une IA ?",
      answer:
        "Oui, et c’est préférable. Les règles européennes de transparence imposent d’informer une personne qu’elle échange avec une machine. En pratique, une mention claire en début de conversation ou en signature d’e-mail suffit, et les clients l’acceptent bien quand la réponse est rapide et juste.",
    },
    {
      question: "Un agent IA peut-il répondre à des réclamations ?",
      answer:
        "Il peut les reconnaître, accuser réception et rassembler le contexte, mais la réponse de fond revient à un humain. Une réclamation touche à la relation et parfois au droit : c’est le cas typique où l’agent prépare et transfère plutôt qu’il ne répond.",
    },
    {
      question: "Faut-il un agent différent pour l’e-mail et pour le chat ?",
      answer:
        "Non. Un même agent peut lire plusieurs canaux si ses règles et ses accès sont communs. Ce qui change d’un canal à l’autre, c’est le délai attendu et le ton. Commencez par le canal qui concentre le plus de demandes, souvent l’e-mail, puis étendez.",
    },
    {
      question: "Combien de temps faut-il pour mettre en place un agent service client ?",
      answer:
        "Comptez quelques semaines pour un premier périmètre : inventaire des demandes, rédaction des règles, connexion à la messagerie, phase de suggestion puis passage en autonomie partielle. Le délai dépend surtout de la propreté de vos données et de la disponibilité de la personne qui valide.",
    },
    {
      question: "Que se passe-t-il quand l’agent se trompe ?",
      answer:
        "Il faut l’avoir prévu. Un bon déploiement garde un journal de chaque réponse envoyée, un bouton pour signaler une erreur et une revue hebdomadaire des cas signalés. Les erreurs des premières semaines servent à préciser les règles, pas à abandonner le projet.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA pour le service client d’une PME ?",
      paragraphs: [
        "Un agent IA service client est un programme qui reçoit les demandes des clients, les comprend, décide quoi en faire et agit : répondre, demander une précision, consulter un outil, créer un ticket ou transférer à une personne. Il diffère d’un chatbot, qui suit un arbre de réponses sans accès aux outils.",
        "Nous détaillons cette distinction dans [agent IA vs chatbot](/blog/agent-ia-vs-chatbot-difference-pme). Pour une PME, la différence est concrète : un chatbot affiche la FAQ, un agent vérifie l’état d’une commande dans l’outil de gestion et répond avec la date de livraison réelle.",
        "Les PME françaises en sont au début. D’après le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) de la DGE, 24 % des TPE-PME utilisent des chatbots, assistants ou outils de recherche d’information, mais 11 % seulement automatisent des tâches, en hausse de 6 points en un an.",
        "Le service client est souvent le premier processus à automatiser, parce que les demandes sont nombreuses, répétitives et déjà écrites. Un agent y trouve de la matière dès le premier jour, ce qui n’est pas le cas de tous les processus d’une [PME qui déploie un agent IA sur mesure](/blog/agent-ia-sur-mesure-pme).",
      ],
    },
    {
      title: "Quel est le rôle d’un agent IA ?",
      paragraphs: [
        "Le rôle d’un agent IA service client se décrit en quatre niveaux, du plus simple au plus engageant. Une PME démarre au premier niveau et monte quand les résultats le justifient. Chaque niveau ajoute de l’autonomie, donc du contrôle à prévoir.",
      ],
      subsections: [
        {
          title: "Trier et prioriser les demandes",
          paragraphs: [
            "L’agent lit chaque message, identifie le sujet (commande, facture, panne, devis, réclamation), le niveau d’urgence et le client concerné. Il range la demande dans la bonne file et signale celles qui attendent depuis trop longtemps. Rien n’est envoyé au client, le gain est déjà réel.",
          ],
        },
        {
          title: "Répondre aux questions courantes",
          paragraphs: [
            "Horaires, délais, conditions de retour, suivi de commande, documents à fournir : ces questions représentent une part importante du volume et admettent une réponse vérifiable. L’agent y répond seul, à partir d’une base de réponses validée par l’équipe, et cite la source interne utilisée.",
          ],
        },
        {
          title: "Préparer une réponse à valider",
          paragraphs: [
            "Pour les cas qui demandent du jugement, l’agent rédige un brouillon avec le contexte rassemblé : historique du client, commandes, échanges précédents. La personne relit, corrige et envoie. C’est le mode recommandé pour les premières semaines, et il reste le bon mode pour les réclamations.",
          ],
        },
        {
          title: "Agir dans les outils",
          paragraphs: [
            "Connecté à l’outil de gestion, au CRM ou à l’agenda, l’agent crée un ticket, met à jour une adresse, propose un créneau ou déclenche un renvoi. Chaque action sensible, comme un remboursement, passe par une validation humaine. Nous décrivons ce fonctionnement sur notre page [agents IA pour PME](/agents-ia).",
          ],
        },
      ],
    },
    {
      title: "Quels canaux un agent IA service client peut-il gérer ?",
      paragraphs: [
        "Un agent lit n’importe quel canal écrit, et la voix s’y ajoute avec un agent téléphonique dédié. Le tableau ci-dessous résume ce que chaque canal attend et ce qu’un agent y fait bien. Commencez par le canal où s’accumulent vos demandes, le plus souvent la boîte e-mail partagée.",
      ],
      table: {
        caption: "Canaux de service client et rôle réaliste d’un agent IA pour une PME",
        headers: ["Canal", "Délai attendu par le client", "Ce que l’agent fait bien", "Point de vigilance"],
        rows: [
          ["E-mail et boîte partagée", "Quelques heures", "Tri, réponses courantes, brouillons avec contexte", "Fils longs avec plusieurs sujets"],
          ["Formulaire et tickets", "Un jour ouvré", "Qualification, catégorie, priorité, accusé de réception utile", "Pièces jointes à lire"],
          ["Chat sur le site", "Quelques minutes", "Questions courantes, orientation, prise de coordonnées", "Transfert fluide vers un humain"],
          ["WhatsApp et messageries", "Quelques minutes", "Suivi de commande, confirmation de rendez-vous", "Ton et consentement"],
          ["Téléphone", "Immédiat", "Accueil, qualification, prise de rendez-vous", "Voir notre article sur [l’agent IA téléphonique](/blog/agent-ia-telephonique-pme)"],
        ],
      },
    },
    {
      title: "Quelle est la meilleure IA pour une PME ?",
      paragraphs: [
        "Pour le service client, le choix du modèle de langage compte moins que trois autres décisions : la base de réponses validée, les accès aux outils et les seuils de transfert. Les modèles récents des grands éditeurs se valent sur la lecture et la rédaction d’un e-mail client.",
        "Ce qui différencie les solutions, c’est la facilité de connexion à votre messagerie et à votre outil de gestion, le lieu d’hébergement des données et la possibilité de relire chaque réponse. Notre guide des [outils IA pour PME](/blog/outils-ia-pme) aide à comparer sur ces critères.",
        "Un principe simple guide le choix de l’architecture. Dans son [guide sur la construction d’agents](https://www.anthropic.com/research/building-effective-agents), Anthropic recommande de chercher la solution la plus simple possible et de n’augmenter la complexité que lorsque c’est nécessaire. Pour un service client, cela signifie des règles claires avant un agent très autonome.",
      ],
    },
    {
      title: "Quel agent IA choisir ?",
      paragraphs: [
        "Trois formats coexistent et répondent à des situations différentes. Le module IA d’un logiciel de support convient si vous utilisez déjà cet outil et que vos demandes sont standard. Le workflow no-code convient à un processus linéaire. L’agent sur mesure convient quand vos outils et vos règles sont propres à l’entreprise.",
        "Avant de choisir, lisez notre méthode pour [choisir une agence agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) et notre décomposition du [coût d’un agent IA](/blog/combien-coute-agent-ia-pme). Les deux articles donnent les questions à poser à un prestataire.",
      ],
      table: {
        caption: "Trois formats d’agent IA service client et leur terrain d’usage",
        headers: ["Format", "Pour qui", "Avantage", "Limite"],
        rows: [
          ["Module IA d’un outil de support", "PME déjà équipée d’un outil de tickets", "Mise en route rapide, canaux intégrés", "Dépend de l’éditeur, peu adapté aux outils métier"],
          ["Workflow no-code", "Processus simple, un ou deux outils", "Coût d’entrée faible, maîtrise interne", "Exceptions mal gérées, maintenance par vos soins"],
          ["Agent sur mesure", "Outils propres, règles métier, actions sensibles", "Colle au processus réel, validation humaine fine", "Cadrage et construction sur devis"],
        ],
      },
    },
    {
      title: "Quand l’agent doit-il transférer à un humain ?",
      paragraphs: [
        "Les seuils de transfert se décident avant le déploiement, pas après la première plainte. Ils protègent la relation client et l’équipe. Un agent qui transfère trop souvent n’apporte rien ; un agent qui ne transfère jamais finit par répondre à côté sur un cas sensible.",
        "Les seuils les plus courants tiennent en une liste courte, à adapter à votre activité.",
      ],
      bullets: [
        "Le client exprime une insatisfaction, une menace de résiliation ou une demande de remboursement.",
        "La demande concerne un montant, un contrat ou une donnée que l’agent n’a pas le droit de modifier.",
        "L’agent n’a pas trouvé de réponse validée dans sa base, ou deux réponses se contredisent.",
        "Le client demande explicitement une personne.",
        "Le même client a écrit trois fois sur le même sujet sans résolution.",
      ],
    },
    {
      title: "Quelles règles respecter : RGPD, CNIL et AI Act ?",
      paragraphs: [
        "Un agent service client traite des données personnelles par nature. Trois textes cadrent son usage, et aucun n’interdit le projet : ils imposent de l’information, de la mesure et des limites claires.",
        "La [CNIL rappelle dans ses conseils sur les chatbots](https://www.cnil.fr/fr/chatbots-les-conseils-de-la-cnil-pour-respecter-les-droits-des-personnes) que les données doivent être conservées pour la durée nécessaire à la finalité du traitement, et recommande une mise en garde invitant les personnes à s’abstenir de communiquer des données sensibles.",
        "Côté européen, la [page de la Commission sur le cadre réglementaire de l’IA](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) indique que les personnes doivent être informées qu’elles interagissent avec une machine, et que les règles de transparence de l’AI Act entrent en application en août 2026. Elles s’appliquent donc à tout agent déployé aujourd’hui.",
        "En pratique : une mention visible dès le premier échange, un registre de traitement mis à jour, une durée de conservation des conversations fixée à l’avance, un hébergement choisi en connaissance de cause et un contrat de sous-traitance avec l’éditeur ou le prestataire.",
      ],
    },
    {
      title: "Comment mettre en place un agent IA service client dans une PME ?",
      paragraphs: [
        "La mise en place réussie d’un agent IA suit toujours le même ordre : mesurer, cadrer, suggérer, puis automatiser. Sauter l’étape de mesure est la cause la plus fréquente des projets qui déçoivent, parce qu’on ne sait pas ce que l’agent devait améliorer.",
      ],
      bullets: [
        "Exporter les cent dernières demandes et les classer par sujet : les trois premiers sujets font souvent plus de la moitié du volume.",
        "Mesurer le délai moyen de première réponse et le temps passé par demande sur deux semaines.",
        "Rédiger une base de réponses validée pour les sujets récurrents, avec la source interne de chaque réponse.",
        "Fixer les seuils de transfert et la mention de transparence.",
        "Connecter l’agent à la messagerie en mode suggestion : il propose, une personne envoie.",
        "Après trois à quatre semaines, passer en autonomie sur les sujets où le taux de correction est faible.",
        "Tenir une revue hebdomadaire des erreurs signalées et mettre à jour la base.",
      ],
    },
    {
      title: "Quel est le tarif d’un agent IA ?",
      paragraphs: [
        "Le prix d’un agent service client dépend du nombre de canaux, des outils à connecter et du niveau d’autonomie. Le module IA d’un logiciel de support se paie par abonnement ; l’agent sur mesure se chiffre sur devis en quatre postes, détaillés dans notre article sur [le coût d’un agent IA](/blog/combien-coute-agent-ia-pme).",
        "Le marché, lui, anticipe un basculement. Dans son [communiqué du 5 mars 2025](https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290), Gartner prévoit que l’IA agentique résoudra seule 80 % des problèmes courants de service client d’ici 2029, avec une réduction de 30 % des coûts opérationnels.",
        "Ces chiffres concernent de grandes organisations et des cas courants ; une PME doit viser plus modestement et mesurer. Le [State of AI 2026 de McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), publié le 25 août 2026, note que 22 % des répondants de petites organisations déploient des agents à l’échelle, contre 40 % dans les grandes.",
      ],
    },
    {
      title: "Scénario illustratif : un e-commerçant de huit personnes sur six semaines",
      paragraphs: [
        "Ce scénario est illustratif : il décrit une situation type et non un client réel, avec des résultats volontairement prudents. Une boutique en ligne de huit personnes reçoit chaque jour plusieurs dizaines d’e-mails, traités par une personne qui gère aussi les expéditions.",
        "Semaines 1 et 2 : export des demandes du mois précédent, classement par sujet. Le suivi de commande, les retours et les questions sur un produit représentent l’essentiel du volume. Mesure du délai de première réponse, qui dépasse souvent une journée en période chargée.",
        "Semaines 3 et 4 : base de réponses validée sur ces trois sujets, connexion de l’agent à la boîte partagée et à l’outil de gestion des commandes, mode suggestion. La personne relit chaque brouillon, corrige le ton et signale les erreurs de contexte.",
        "Semaines 5 et 6 : passage en autonomie sur le suivi de commande, qui demande peu de jugement, maintien de la validation sur les retours et les questions produit. Les réclamations sont transférées dès réception avec un résumé.",
        "À six semaines, le délai de première réponse sur le suivi de commande est passé sous l’heure, et la personne consacre ses matinées aux cas qui demandent une décision. Le taux de correction reste surveillé chaque semaine ; l’extension aux retours se décide sur ce chiffre, pas sur une impression.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un agent IA service client trie, répond aux questions courantes, prépare les autres réponses et agit dans vos outils ; il ne remplace pas l’équipe.",
        "Quatre niveaux d’autonomie : tri, réponses courantes, brouillons à valider, actions dans les outils. Montez un niveau à la fois.",
        "Les seuils de transfert à un humain se fixent avant le déploiement : insatisfaction, montant, contrat, absence de réponse validée, demande explicite.",
        "Information du client, durée de conservation et mise en garde sur les données sensibles sont des obligations, pas des options.",
        "Mesurez avant : cent demandes classées et un délai de première réponse chiffré donnent le point de départ du retour sur investissement.",
        "Les prévisions à 80 % de résolution autonome concernent les grandes organisations ; une PME vise un périmètre étroit et mesuré.",
      ],
    },
  ],
};

const agentIaRgpd: ArticleWithTables = {
  slug: "agent-ia-rgpd-ai-act-pme",
  title: "Agent IA et RGPD : les obligations d’une PME en 2026",
  seoTitle: "Agent IA conforme RGPD et AI Act : le guide PME 2026",
  description:
    "Ce qu’une PME doit vérifier avant de déployer un agent IA : principes RGPD, choix du modèle, sous-traitance, transparence AI Act et checklist.",
  date: "29 octobre 2026",
  dateModified: "29 octobre 2026",
  readingTime: "11 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA RGPD",
    "agent IA conforme RGPD",
    "AI Act PME",
    "agent IA données personnelles",
    "CNIL agent IA",
    "transparence IA",
    "sous-traitant IA",
    "agent IA PME",
  ],
  intro:
    "Un agent IA qui lit vos e-mails, relance vos clients ou répond au téléphone traite des données personnelles toute la journée. Le RGPD s’applique donc dès le premier jour, et l’AI Act y ajoute depuis août 2026 des obligations de transparence. Cet article explique ce qu’une PME doit vérifier avant de déployer un agent IA, sans jargon juridique et sans renoncer au projet.",
  quickAnswer: {
    question: "Un agent IA peut-il être conforme au RGPD dans une PME ?",
    answer:
      "Oui, à condition de traiter l’agent IA comme n’importe quel traitement de données personnelles. La PME doit définir une finalité précise, choisir une base légale, limiter les données que l’agent lit, fixer une durée de conservation, informer les personnes et signer un contrat de sous-traitance avec l’éditeur du modèle. L’AI Act impose en plus, depuis le 2 août 2026, d’indiquer clairement qu’on échange avec une IA. Aucune de ces règles n’interdit le projet : elles fixent son cadre.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "l’agent IA sur mesure", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "l’agent IA service client", href: "/blog/agent-ia-service-client-pme" },
    { label: "choisir une agence d’agents IA", href: "/blog/agence-agents-ia-comment-choisir-prestataire" },
    { label: "le coût d’un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir si votre projet d’agent IA tient la route côté RGPD avant de le lancer ?",
    linkLabel: "Décrivez-nous le cas d’usage en quelques lignes",
    href: "/contact",
    outro: ", nous vous rendons la liste des points à régler et dans quel ordre.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-service-client-pme",
    "agence-agents-ia-comment-choisir-prestataire",
    "agent-ia-vs-chatbot-difference-pme",
  ],
  faqTitle: "FAQ : agent IA, RGPD et AI Act",
  faqItems: [
    {
      question: "Faut-il déclarer un agent IA à la CNIL ?",
      answer:
        "Non, il n’existe plus de déclaration préalable depuis le RGPD. En revanche, le traitement doit figurer dans votre registre, et une analyse d’impact est nécessaire si le traitement présente un risque élevé pour les personnes, par exemple un suivi systématique ou des données sensibles à grande échelle.",
    },
    {
      question: "Un agent IA hébergé aux États-Unis est-il interdit ?",
      answer:
        "Non, mais le transfert doit être encadré par un mécanisme reconnu et mentionné dans votre information aux personnes. Beaucoup d’éditeurs proposent désormais un hébergement ou un traitement en Europe : demandez-le, c’est souvent la solution la plus simple pour une PME.",
    },
    {
      question: "Mes salariés doivent-ils être informés qu’un agent IA lit leurs e-mails ?",
      answer:
        "Oui. Les salariés sont des personnes concernées comme les autres. Une note d’information, une mise à jour du registre et, selon la taille de l’entreprise, une consultation des représentants du personnel sont attendues avant la mise en service.",
    },
    {
      question: "Un chatbot sans compte client est-il concerné par le RGPD ?",
      answer:
        "Oui, dès qu’une personne peut écrire son nom, son e-mail ou décrire sa situation dans la conversation. Même sans compte, le contenu des échanges constitue des données personnelles qu’il faut conserver pour une durée limitée et protéger.",
    },
    {
      question: "Qui est responsable si l’agent IA commet une erreur sur des données ?",
      answer:
        "L’entreprise qui déploie l’agent reste responsable du traitement vis-à-vis des personnes. L’éditeur du modèle ou l’intégrateur est sous-traitant et répond de ses propres manquements, selon le contrat. D’où l’importance de lire ce contrat avant de signer.",
    },
  ],
  sections: [
    {
      title: "Un agent IA peut-il être conforme au RGPD ?",
      paragraphs: [
        "Oui. Un agent IA n’est ni interdit ni exempté : c’est un traitement de données personnelles comme un autre, avec un logiciel qui lit, décide et agit. Le RGPD s’applique à la PME qui le déploie, quel que soit l’éditeur du modèle utilisé.",
        "La CNIL le rappelle sur sa [page consacrée à la conformité des systèmes d’IA](https://www.cnil.fr/fr/intelligence-artificielle/ia-professionnels-comment-se-mettre-en-conformite) : la collecte et l’utilisation de données via un système d’IA doivent respecter le RGPD et les droits des personnes.",
        "Ce qui change avec un agent, par rapport à un logiciel classique, c’est l’étendue de ce qu’il peut lire et le fait qu’il agisse seul. Les règles sont les mêmes, mais les questions de périmètre et de contrôle deviennent centrales, comme nous l’expliquons dans [agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme).",
      ],
    },
    {
      title: "Qui a obligation d’appliquer RGPD ?",
      paragraphs: [
        "Toute organisation qui traite des données de personnes situées dans l’Union européenne, quelle que soit sa taille. Une PME de cinq salariés qui branche un agent IA sur sa boîte mail est concernée exactement comme un grand groupe.",
        "Deux rôles existent. Le responsable de traitement décide des finalités et des moyens : c’est vous, la PME qui déploie l’agent. Le sous-traitant traite les données pour votre compte : c’est l’éditeur du modèle, l’hébergeur ou l’intégrateur.",
        "Cette répartition compte, parce que les obligations diffèrent. Le responsable répond devant les personnes et la CNIL ; le sous-traitant répond de ses engagements contractuels et de la sécurité. Le choix du prestataire est donc aussi une décision de conformité, comme détaillé dans [comment choisir une agence d’agents IA](/blog/agence-agents-ia-comment-choisir-prestataire).",
      ],
    },
    {
      title: "Quelles sont les utilisations d’un agent d’IA ?",
      paragraphs: [
        "Presque toutes les utilisations d’un agent IA en PME touchent des données personnelles. La question n’est pas de savoir si le RGPD s’applique, mais quelles données l’agent lit, pour quoi faire et pendant combien de temps.",
      ],
      bullets: [
        "Service client : noms, e-mails, numéros de commande, contenu des réclamations. Voir [agent IA service client](/blog/agent-ia-service-client-pme).",
        "Relances et devis : coordonnées, historique d’achats, montants, échéances.",
        "Accueil téléphonique : voix, numéro appelant, motif de l’appel. Voir [agent IA téléphonique](/blog/agent-ia-telephonique-pme).",
        "Prise de rendez-vous : identité, créneaux, parfois motif de consultation, donc potentiellement des données de santé.",
        "Ressources humaines : CV, entretiens, évaluations. C’est le domaine le plus encadré, par le RGPD comme par l’AI Act.",
      ],
      subsections: [
        {
          title: "Quels sont les cas d’usage de l’IA en entreprise ?",
          paragraphs: [
            "Les PME françaises adoptent vite. D’après le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) publié par la DGE le 28 septembre 2026, 40 % des TPE-PME utilisent des solutions d’IA, 24 % pour des chatbots ou assistants et 11 % pour automatiser des tâches.",
            "Le même baromètre indique que 53 % des dirigeants craignent de perdre ou de se faire pirater leurs données. La conformité RGPD d’un agent IA répond précisément à cette crainte, puisqu’elle oblige à savoir où vont les données et qui y accède.",
          ],
        },
      ],
    },
    {
      title: "Quels principes du RGPD s’appliquent à un agent IA ?",
      paragraphs: [
        "La CNIL détaille sur sa page [IA : comment être en conformité avec le RGPD](https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd) les principes à respecter : une finalité bien définie, une base légale choisie avant la mise en œuvre, des données limitées à ce qui est nécessaire, une durée de conservation fixée, une information claire et des droits exerçables.",
        "Le tableau suivant traduit chaque principe en décision concrète pour un agent IA de PME. C’est la grille que nous utilisons au cadrage d’un projet.",
      ],
      table: {
        caption: "Les principes du RGPD traduits pour un agent IA de PME",
        headers: ["Principe", "Ce que cela impose à l’agent", "Exemple concret"],
        rows: [
          ["Finalité", "Un objectif écrit, précis, fixé avant le déploiement", "« Répondre aux questions sur l’état des commandes », pas « améliorer la relation client »"],
          ["Base légale", "Choisie avant la mise en service : contrat, intérêt légitime ou consentement", "Relancer un devis signé relève du contrat ; prospecter à froid demande une autre base"],
          ["Minimisation", "L’agent ne lit que les champs utiles à sa tâche", "Accès au statut de commande, pas à l’historique bancaire complet"],
          ["Conservation", "Une durée fixée et appliquée automatiquement", "Conversations effacées après la clôture du dossier, sauf réclamation en cours"],
          ["Information", "Les personnes savent qu’un agent traite leurs données et pourquoi", "Mention dans la politique de confidentialité et en début de conversation"],
          ["Droits", "Accès, rectification, effacement, opposition prévus dès la conception", "Un bouton ou une adresse pour demander la suppression d’un échange"],
          ["Sécurité", "Accès restreints, journalisation, chiffrement", "Un compte dédié à l’agent, avec les seuls droits nécessaires"],
        ],
      },
    },
    {
      title: "Quelle IA RGPD ?",
      paragraphs: [
        "Il n’existe pas de modèle « certifié RGPD ». La conformité dépend du contrat, des réglages et de l’usage, bien plus que de la marque du modèle. Trois questions permettent toutefois de trier rapidement les options.",
        "Première question : l’éditeur utilise-t-il vos données pour entraîner ses modèles ? Deuxième question : où les données sont-elles traitées et combien de temps sont-elles conservées ? Troisième question : un contrat de sous-traitance conforme à l’article 28 du RGPD est-il proposé ?",
        "Les offres professionnelles répondent généralement mieux que les versions grand public. Un abonnement individuel à un assistant, utilisé avec des données clients, est le cas le plus fréquent de non-conformité que nous rencontrons dans les PME.",
      ],
      subsections: [
        {
          title: "Vos données servent-elles à entraîner le modèle ?",
          paragraphs: [
            "Les grands éditeurs ont clarifié ce point pour leurs offres professionnelles. OpenAI indique sur sa [page consacrée à la confidentialité en entreprise](https://openai.com/enterprise-privacy/) ne pas entraîner ses modèles sur les données professionnelles de ses clients.",
            "Anthropic précise dans son [centre de confidentialité](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) que, par défaut, les entrées et sorties de ses produits commerciaux, dont l’API et Claude for Work, ne servent pas à entraîner ses modèles.",
            "Dans les deux cas, cela vaut pour les offres professionnelles et l’API, pas forcément pour les comptes gratuits ou individuels. Vérifiez le réglage exact de l’offre que vous signez, et faites-le écrire dans le contrat.",
          ],
        },
        {
          title: "Faut-il un hébergement en Europe ?",
          paragraphs: [
            "Ce n’est pas une obligation absolue, mais c’est la solution la plus simple. Un traitement en Europe évite d’avoir à documenter un transfert hors Union et rassure les clients qui posent la question.",
            "Si l’éditeur traite les données hors Union, le contrat doit préciser le mécanisme utilisé et votre information aux personnes doit le mentionner. Un modèle open source hébergé chez un prestataire français est une alternative crédible pour les cas sensibles.",
          ],
        },
      ],
    },
    {
      title: "Que change l’AI Act pour un agent IA dans une PME ?",
      paragraphs: [
        "L’AI Act est le règlement européen sur l’intelligence artificielle. D’après la [page de la Commission européenne sur le cadre réglementaire de l’IA](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), il est entré en vigueur le 1er août 2024 et devient pleinement applicable le 2 août 2026, avec quelques exceptions.",
        "La même page précise que les pratiques interdites et les obligations de maîtrise de l’IA s’appliquent depuis le 2 février 2025, et qu’un accord politique du 7 mai 2026 a fixé l’application des règles sur les systèmes à haut risque de certains domaines au 2 décembre 2027.",
        "Pour une PME qui déploie un agent IA, trois points comptent vraiment : la transparence envers les personnes, la formation des équipes qui utilisent l’agent, et la vérification que l’usage ne relève pas d’un domaine à haut risque.",
      ],
      subsections: [
        {
          title: "Faut-il dire aux clients qu’ils parlent à une IA ?",
          paragraphs: [
            "Oui. L’[article 50 de l’AI Act](https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-50) prévoit que les personnes soient informées qu’elles interagissent avec un système d’IA, sauf si cela ressort clairement du contexte. La Commission indique que ces règles de transparence s’appliquent à partir d’août 2026.",
            "En pratique, une phrase en début de conversation, en signature d’e-mail ou en ouverture d’appel suffit. Les PME qui l’ont mise en place constatent que les clients l’acceptent bien quand la réponse est rapide et juste, comme nous l’observons sur les projets d’[agent IA service client](/blog/agent-ia-service-client-pme).",
          ],
        },
        {
          title: "Un agent IA de PME est-il un système à haut risque ?",
          paragraphs: [
            "Rarement. Un agent qui répond aux questions sur les commandes, relance des devis ou prend des rendez-vous n’entre pas dans les domaines à haut risque. Le recrutement, l’évaluation des salariés, l’accès au crédit ou à l’assurance en font partie.",
            "Si votre agent trie des candidatures ou note des collaborateurs, le cadre devient nettement plus lourd : documentation, surveillance humaine, gestion des risques. Dans ce cas, faites-vous accompagner avant de déployer, et commencez plutôt par un cas d’usage hors de ces domaines.",
          ],
        },
        {
          title: "Quelles sanctions prévoit l’AI Act ?",
          paragraphs: [
            "Selon l’[article 99 du règlement](https://artificialintelligenceact.eu/article/99/), les pratiques interdites exposent à des amendes jusqu’à 35 millions d’euros ou 7 % du chiffre d’affaires mondial, et les autres manquements jusqu’à 15 millions d’euros ou 3 %, le montant le plus élevé étant retenu.",
            "Le même article prévoit que, pour les PME et les start-up, c’est au contraire le montant le plus bas des deux qui s’applique. Le risque réel pour une PME reste surtout la perte de confiance des clients et un contrôle de la CNIL sur le volet données personnelles.",
          ],
        },
      ],
    },
    {
      title: "Faut-il une analyse d’impact (AIPD) avant de déployer un agent IA ?",
      paragraphs: [
        "Pas toujours. Le RGPD impose une analyse d’impact quand un traitement est susceptible d’engendrer un risque élevé pour les personnes. Un agent qui répond aux questions sur les horaires d’ouverture n’en a pas besoin ; un agent qui lit des dossiers de santé ou profile des clients, si.",
        "Même quand elle n’est pas obligatoire, une analyse courte est utile. Elle oblige à écrire les données lues, les risques et les mesures prises, ce qui constitue déjà l’essentiel de la documentation attendue en cas de question.",
        "Pour les chatbots, la [CNIL recommande depuis le 19 février 2021](https://www.cnil.fr/fr/chatbots-les-conseils-de-la-cnil-pour-respecter-les-droits-des-personnes) de conserver les données pour la durée nécessaire à la finalité et d’afficher, avant toute utilisation, une mise en garde invitant à ne pas communiquer de données sensibles. Ces deux mesures s’appliquent telles quelles à un agent IA.",
      ],
    },
    {
      title: "Comment déployer un agent IA conforme au RGPD en six étapes ?",
      paragraphs: [
        "La conformité se construit pendant le cadrage, pas après la mise en service. Voici l’ordre que nous suivons sur les projets d’[agents IA pour PME](/agents-ia), du plus structurant au plus technique.",
      ],
      bullets: [
        "Écrire la finalité en une phrase et lister les données strictement nécessaires : c’est le périmètre de l’agent.",
        "Choisir la base légale et inscrire le traitement au registre, avec la durée de conservation décidée.",
        "Sélectionner l’éditeur et l’hébergement, puis signer le contrat de sous-traitance avant d’envoyer la moindre donnée réelle.",
        "Configurer les accès : un compte dédié à l’agent, les seuls droits nécessaires, un journal de chaque action.",
        "Rédiger l’information : politique de confidentialité mise à jour, mention IA en début d’échange, note aux salariés.",
        "Tester sur des données fictives, puis sur un échantillon réel avec validation humaine, avant toute autonomie.",
      ],
    },
    {
      title: "Quelles erreurs font échouer la conformité d’un agent IA ?",
      paragraphs: [
        "Les manquements que nous rencontrons sont rarement techniques. Ils viennent d’un périmètre flou ou d’un outil choisi trop vite. Les cinq suivants reviennent dans la majorité des audits.",
      ],
      bullets: [
        "Brancher l’agent sur toute la boîte mail alors que sa tâche ne concerne que les demandes de devis.",
        "Utiliser un compte grand public d’assistant IA avec des données clients, sans contrat ni réglage d’entraînement.",
        "Ne fixer aucune durée de conservation, et laisser les conversations s’accumuler sans purge.",
        "Oublier les salariés dans l’information, alors que l’agent lit leurs échanges professionnels.",
        "Ne pas prévoir de transfert vers un humain, ce qui prive les personnes d’un interlocuteur quand l’agent se trompe. Le [coût de ce transfert](/blog/combien-coute-agent-ia-pme) est faible au regard du risque.",
      ],
    },
    {
      title: "Scénario illustratif : une agence immobilière de neuf personnes sur six semaines",
      paragraphs: [
        "Ce scénario est illustratif : il décrit un déroulé type, pas un client nommé. Une agence immobilière de neuf personnes veut un agent IA qui qualifie les demandes entrantes de locataires et propose des créneaux de visite.",
        "Semaine 1 : finalité écrite, données listées (nom, e-mail, téléphone, type de bien, budget). Les justificatifs de revenus sont exclus du périmètre de l’agent, qui se contente de les demander et de les transmettre.",
        "Semaines 2 et 3 : choix d’une offre professionnelle avec traitement en Europe, contrat de sous-traitance signé, registre mis à jour, durée de conservation fixée à la fin de la recherche du locataire.",
        "Semaines 4 et 5 : mention IA ajoutée en début de conversation et dans la politique de confidentialité, note d’information aux salariés, tests sur des demandes fictives puis sur vingt demandes réelles validées à la main.",
        "Semaine 6 : mise en service sur les demandes de visite uniquement. Résultat plausible : l’agent qualifie la majorité des demandes simples, transfère les cas particuliers, et l’agence dispose d’un dossier de conformité d’une dizaine de pages. Rien d’extraordinaire, mais un projet qui tient face à une question client ou à un contrôle.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un agent IA est un traitement de données personnelles : le RGPD s’applique à la PME qui le déploie, dès le premier jour.",
        "Finalité, base légale, minimisation, conservation, information et droits se décident au cadrage, pas après.",
        "Choisissez une offre professionnelle, vérifiez l’absence d’entraînement sur vos données et signez le contrat de sous-traitance avant toute donnée réelle.",
        "Depuis le 2 août 2026, l’AI Act impose d’informer les personnes qu’elles échangent avec une IA ; les sanctions sont plafonnées au montant le plus bas pour les PME.",
        "Évitez les domaines à haut risque (recrutement, évaluation, crédit) pour un premier agent.",
        "Une analyse d’impact courte, même non obligatoire, constitue l’essentiel de votre documentation. Notre offre inclut ce cadrage.",
      ],
    },
  ],
};

const consultantGeo: ArticleWithTables = {
  slug: "consultant-geo-role-missions-choisir",
  title: "Consultant GEO : rôle, missions et comment le choisir",
  seoTitle: "Consultant GEO : que fait-il et comment le choisir en 2026",
  description:
    "Ce qu’un consultant GEO fait vraiment pour une PME : audit, contenus, sources, mesure. Freelance ou agence, questions à poser, signaux d’alerte.",
  date: "3 novembre 2026",
  dateModified: "3 novembre 2026",
  readingTime: "12 min",
  category: "SEO / GEO",
  articleSection: "SEO / GEO",
  keywords: [
    "consultant GEO",
    "consultant référencement ChatGPT",
    "consultant visibilité IA",
    "prestation GEO",
    "freelance GEO",
    "audit GEO",
    "agence GEO",
    "expert GEO",
    "choisir un consultant GEO",
  ],
  intro:
    "Un consultant GEO est la personne qu’une PME appelle quand ChatGPT, Gemini ou Perplexity recommandent ses concurrents et jamais elle. Le métier est récent, les offres se multiplient et les promesses sont difficiles à vérifier. Cet article décrit ce que fait réellement un consultant GEO, ce qu’il coûte, et comment le choisir sans se tromper.",
  quickAnswer: {
    question: "Qu’est-ce qu’un consultant GEO ?",
    answer:
      "Un consultant GEO (Generative Engine Optimization) est un spécialiste qui aide une entreprise à être citée dans les réponses des moteurs IA comme ChatGPT, Gemini, Perplexity et les AI Overviews de Google. Il mesure la visibilité de départ sur un corpus de questions clients, puis agit sur les contenus, la structure du site et les sources externes qui alimentent les IA. On le choisit sur sa méthode de mesure, ses livrables et sa capacité à dire ce qu’il ne garantit pas.",
  },
  contextualLinks: [
    { label: "notre agence SEO / GEO à Nantes", href: "/" },
    { label: "l’audit SEO / GEO", href: "/blog/audit-seo-geo-visibilite-ia" },
    { label: "choisir une agence de référencement ChatGPT", href: "/blog/agence-referencement-chatgpt-comment-choisir" },
    { label: "suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
    { label: "apparaître sur ChatGPT", href: "/blog/referencement-chatgpt-apparaitre-ia" },
  ],
  bodyCta: {
    intro: "Vous hésitez entre faire seul, un consultant ou une agence ?",
    linkLabel: "Décrivez-nous votre situation en quelques lignes",
    href: "/contact",
    outro: ", nous vous disons ce qui est utile dans votre cas, et ce qui ne l’est pas.",
  },
  relatedSlugs: [
    "agence-referencement-chatgpt-comment-choisir",
    "audit-seo-geo-visibilite-ia",
    "suivre-visibilite-chatgpt-ia",
    "outil-geo-suite-seo-ou-plateforme-dediee",
    "chatgpt-recommande-concurrent-pourquoi",
  ],
  faqTitle: "FAQ : consultant GEO",
  faqItems: [
    {
      question: "Un consultant SEO peut-il faire du GEO ?",
      answer:
        "Souvent oui, parce que les bases sont les mêmes : contenus utiles, site explorable, autorité. La différence se joue sur la mesure, qui ne repose plus sur des positions, et sur le travail des sources externes citées par les IA. Demandez-lui comment il mesure une mention dans ChatGPT avant de signer.",
    },
    {
      question: "Combien de temps dure une mission de consultant GEO ?",
      answer:
        "Un audit se livre en deux à quatre semaines. Un accompagnement se mesure plutôt en mois, parce que les contenus doivent être publiés, repris par les sources externes puis explorés par les moteurs avant d’apparaître dans les réponses. Les premiers signaux arrivent généralement entre un et trois mois.",
    },
    {
      question: "Un consultant GEO peut-il garantir que ChatGPT me citera ?",
      answer:
        "Non, et c’est un signal d’alerte s’il le promet. Personne ne contrôle les modèles, leurs mises à jour ni les contenus publiés par vos concurrents. Un consultant sérieux s’engage sur ses actions, sa méthode de mesure et ses relevés, pas sur une présence systématique.",
    },
    {
      question: "Faut-il un consultant GEO différent pour ChatGPT, Gemini et Perplexity ?",
      answer:
        "Non. Les trois moteurs s’appuient sur des signaux proches : contenus clairs, sources tierces, cohérence des informations sur votre entreprise. Un seul consultant couvre les trois, à condition de les mesurer séparément, car vous pouvez être cité sur l’un et absent de l’autre.",
    },
    {
      question: "Une petite entreprise locale a-t-elle besoin d’un consultant GEO ?",
      answer:
        "Pas toujours. Une fiche Google Business Profile complète, des avis réguliers et une page qui répond aux questions de vos clients suffisent souvent à démarrer. Le consultant devient utile quand un concurrent est cité à votre place sur vos requêtes les plus rentables et que vous ne comprenez pas pourquoi.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un consultant GEO ?",
      paragraphs: [
        "Un consultant GEO est un spécialiste de la visibilité dans les moteurs de réponse à base d’IA. Son objectif n’est pas de classer votre site dans une liste de liens, mais de faire citer votre entreprise dans la réponse rédigée par ChatGPT, Gemini, Perplexity ou le Mode IA de Google.",
        "Le métier vient du SEO. La plupart des consultants GEO sont d’anciens consultants en référencement naturel qui ont ajouté la mesure des réponses IA et le travail des sources externes à leur méthode, comme nous l’expliquons dans [SEO classique vs GEO](/blog/seo-classique-vs-geo-acquisition-client).",
        "Le besoin, lui, est récent et massif. D’après [TechCrunch](https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users), ChatGPT a atteint 900 millions d’utilisateurs hebdomadaires en février 2026, et Google indiquait en mai 2026 sur [son blog](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/) que le Mode IA dépassait le milliard d’utilisateurs mensuels.",
      ],
      subsections: [
        {
          title: "Quelle est la définition de GEO ?",
          paragraphs: [
            "GEO signifie Generative Engine Optimization, soit optimisation pour les moteurs génératifs. France Num, le service public de la transformation numérique des TPE-PME, le définit dans son [dossier consacré au GEO](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs) comme l’ensemble des pratiques qui augmentent la probabilité qu’un contenu soit utilisé, cité ou repris par un moteur de recherche fondé sur l’IA générative.",
            "La nuance compte : être « utilisé » comme source, être « cité » avec un lien et être « recommandé » par son nom sont trois résultats différents. Un bon consultant GEO les mesure séparément dès le premier relevé.",
          ],
        },
      ],
    },
    {
      title: "C’est quoi le rôle d’un consultant ?",
      paragraphs: [
        "Le rôle d’un consultant GEO tient en quatre temps : mesurer la situation de départ, diagnostiquer pourquoi les IA ne vous citent pas, agir sur ce qui dépend de vous, puis suivre l’évolution avec la même méthode.",
        "Le tableau suivant résume les missions courantes et le livrable à attendre pour chacune. Si une mission n’a pas de livrable identifiable, demandez pourquoi.",
      ],
      table: {
        caption: "Les missions d’un consultant GEO et leurs livrables",
        headers: ["Mission", "Ce que fait le consultant", "Livrable attendu"],
        rows: [
          ["Relevé initial", "Pose 20 à 50 questions clients à ChatGPT, Gemini, Perplexity et note qui est cité", "Tableau daté : question, moteur, mention, source, lien"],
          ["Audit GEO", "Analyse vos pages, vos données structurées, vos sources externes et vos concurrents", "Rapport avec causes identifiées et actions classées par priorité"],
          ["Contenus", "Réécrit ou crée des pages qui répondent directement aux questions testées", "Pages publiées, plan éditorial, briefs"],
          ["Technique", "Vérifie l’exploration par les robots IA, le balisage, la cohérence des informations", "Liste de corrections validées avec votre développeur"],
          ["Sources externes", "Travaille les annuaires, avis, comparatifs et médias que les IA reprennent", "Liste des mentions obtenues, avec dates"],
          ["Suivi", "Rejoue le même corpus de questions chaque mois", "Rapport comparant la part de présence d’une période à l’autre"],
        ],
      },
      subsections: [
        {
          title: "Que fait concrètement un consultant GEO sur votre site ?",
          paragraphs: [
            "Sur le site, il restructure les pages clés pour qu’elles donnent une réponse directe dès les premières lignes, ajoute les questions que vos clients posent réellement et vérifie que les robots des IA peuvent lire le contenu.",
            "Il ne touche pas que le site. Les IA construisent leurs réponses à partir de plusieurs sources, et votre site seul ne suffit pas, comme nous le détaillons dans [sources citées par les IA](/blog/sources-citees-ia-site-ne-suffit-pas). Une part importante de la mission se joue donc chez les autres : avis, annuaires, articles, comparatifs.",
          ],
        },
      ],
    },
    {
      title: "Quelle est la différence entre le SEO et le GEO ?",
      paragraphs: [
        "Le SEO vise une position dans une liste de résultats. Le GEO vise une place dans une réponse rédigée, qui peut varier d’une question à l’autre et d’un moteur à l’autre. La mesure change, les leviers se recoupent largement.",
        "Google l’écrit noir sur blanc dans sa [documentation sur les fonctionnalités IA de la recherche](https://developers.google.com/search/docs/appearance/ai-features?hl=fr) : aucune exigence supplémentaire ni optimisation spéciale n’est requise pour apparaître dans les aperçus IA ou le Mode IA, et aucune donnée structurée particulière n’est nécessaire.",
        "Pour ChatGPT, la logique est proche. OpenAI précise dans son [centre d’aide](https://help.openai.com/en/articles/9237897-chatgpt-search) que ChatGPT peut transmettre les requêtes de recherche à des fournisseurs tiers comme Bing et que les réponses contiennent des citations en ligne. Un consultant GEO sérieux travaille donc aussi votre référencement sur Bing, comme l’explique notre guide du [référencement SearchGPT](/blog/referencement-searchgpt-chatgpt-search).",
      ],
      subsections: [
        {
          title: "Consultant SEO vs consultant GEO : quelles différences ?",
          paragraphs: [
            "Le consultant SEO raisonne en positions, en clics et en pages. Le consultant GEO raisonne en questions, en mentions et en sources. Les deux travaillent les mêmes fondamentaux : contenus utiles, site explorable, autorité externe.",
            "La vraie différence est la mesure. Il n’existe pas de classement officiel dans ChatGPT, donc le consultant GEO doit construire son propre corpus de questions et le rejouer régulièrement, méthode que nous décrivons dans [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia).",
          ],
        },
      ],
    },
    {
      title: "Faut-il payer une prestation GEO ?",
      paragraphs: [
        "Pas toujours. France Num rappelle dans sa [fiche pratique du 28 septembre 2026](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia) que les TPE-PME peuvent agir seules pour gagner en visibilité sur les moteurs IA, et propose un test de dix minutes à faire avant toute dépense.",
        "La question devient sérieuse quand vos clients utilisent ces outils pour choisir un prestataire. La même fiche cite le baromètre de l’Obsoco de juin 2026 : 40 % des Français déclarent avoir utilisé une IA générative pour préparer un achat dans l’année, contre 28 % en septembre 2025.",
        "Côté usage général, le [Baromètre du numérique 2026 de l’Arcep](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html) indique que l’IA générative est utilisée par 48 % de la population, en hausse de 15 points en un an. Si votre marché est là, la prestation se justifie ; sinon, elle attend.",
      ],
      bullets: [
        "Faites seul si vous avez une seule activité, une zone locale et un concurrent déjà cité : commencez par votre fiche Google Business Profile, vos avis et une page de réponses, comme dans [GEO local](/blog/geo-local-guide-entreprises).",
        "Payez un audit si des concurrents sont cités à votre place sur vos requêtes rentables et que vous ne savez pas pourquoi.",
        "Payez un accompagnement si vous avez plusieurs services, plusieurs villes ou un cycle de vente long, où chaque mention compte.",
        "Ne payez pas une prestation qui repose sur un seul fichier ou un seul balisage présenté comme indispensable : France Num et Google disent le contraire.",
      ],
      subsections: [
        {
          title: "Pourquoi le trafic IA pèse plus lourd que son volume ?",
          paragraphs: [
            "Les moteurs IA envoient encore peu de visiteurs. Le dossier GEO de France Num estime qu’ils représentent moins de 20 % des recherches et 1 % du trafic généré vers les sites, avec une progression rapide.",
            "Mais ces visiteurs valent cher. Selon l’[étude Semrush sur le trafic issu de la recherche IA](https://www.semrush.com/blog/ai-search-seo-traffic-study/), un visiteur venu d’un LLM vaut 4,4 fois un visiteur venu de la recherche organique classique, et la recherche IA pourrait dépasser la recherche traditionnelle en trafic d’ici début 2028.",
          ],
        },
      ],
    },
    {
      title: "Consultant GEO, agence GEO ou freelance : qui choisir ?",
      paragraphs: [
        "Les trois formats existent et aucun n’est meilleur par principe. Le bon choix dépend du volume de contenus à produire et de la durée d’accompagnement souhaitée. Le tableau ci-dessous les compare ; les critères propres aux agences sont dans [agence de référencement ChatGPT : comment choisir](/blog/agence-referencement-chatgpt-comment-choisir).",
      ],
      table: {
        caption: "Consultant freelance, agence ou équipe interne : comparaison",
        headers: ["Critère", "Consultant GEO freelance", "Agence GEO", "Équipe interne"],
        rows: [
          ["Interlocuteur", "Une seule personne, senior en général", "Chef de projet plus équipe", "Un salarié formé"],
          ["Production de contenus", "Limitée à ce qu’il rédige lui-même", "Rédacteurs, développeurs, relations presse", "Dépend du temps disponible"],
          ["Engagement", "Mission ou forfait mensuel court", "Souvent 6 à 12 mois", "Permanent"],
          ["Points forts", "Méthode, réactivité, coût maîtrisé", "Capacité d’exécution, suivi outillé", "Connaissance métier"],
          ["Points de vigilance", "Disponibilité, dépendance à une personne", "Qui fait vraiment le travail, conditions de sortie", "Veille et formation continues"],
          ["Pour qui", "PME avec un site déjà solide", "PME multi-services ou multi-villes", "Entreprise avec équipe marketing"],
        ],
      },
      subsections: [
        {
          title: "Faut-il un consultant GEO à Nantes, à Toulouse ou à Paris ?",
          paragraphs: [
            "La localisation du consultant compte peu pour le travail lui-même, qui se fait à distance. Elle compte pour la connaissance de votre marché local et pour les sources régionales que les IA reprennent : presse locale, réseaux d’entreprises, annuaires de ville.",
            "Pour une entreprise de l’Ouest, [notre agence SEO / GEO à Nantes](/) combine les deux. Pour les autres villes, la méthode de [référencement local sur ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville) s’applique partout.",
          ],
        },
      ],
    },
    {
      title: "Qui peut réaliser un audit GEO ?",
      paragraphs: [
        "Un audit GEO peut être réalisé par un consultant GEO, une agence SEO qui a ajouté la mesure IA à sa méthode, ou par vous-même pour une première version. L’important est la méthode, pas le titre.",
        "France Num conseille de démarrer par un test en dix minutes : noter cinq questions qu’un prospect poserait sans citer votre nom, les poser à ChatGPT, au Mode IA de Google et à Mistral, puis relever si votre entreprise est mentionnée, si votre site est cité et si un lien est proposé.",
        "Un audit professionnel élargit ce test à un corpus stable de questions, ajoute l’analyse des concurrents cités, des sources qu’ils occupent et de vos pages. Nous décrivons ce contenu dans [l’audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia).",
      ],
      subsections: [
        {
          title: "Quels signaux un audit GEO doit-il mesurer ?",
          paragraphs: [],
          bullets: [
            "Présence : votre entreprise est-elle citée, et sur combien de questions du corpus ?",
            "Source : votre site est-il utilisé comme référence, avec ou sans lien ?",
            "Concurrents : qui est cité à votre place, et à partir de quelles sources ?",
            "Cohérence : nom, adresse, services et horaires sont-ils identiques partout ?",
            "Exploration : les robots d’OpenAI, Google et Perplexity peuvent-ils lire vos pages ?",
          ],
        },
      ],
    },
    {
      title: "Comment choisir son consultant GEO ?",
      paragraphs: [
        "France Num liste dans sa fiche pratique dix questions à poser à un prestataire en référencement IA. Nous les avons regroupées en six vérifications, applicables à un consultant comme à une agence.",
      ],
      bullets: [
        "Le résultat attendu est-il défini ? Mention, citation comme source ou lien ne produisent pas les mêmes effets. Exigez des indicateurs écrits.",
        "Sur quels moteurs et quelles questions ? Le corpus doit ressembler aux questions de vos clients, sans votre nom dedans.",
        "Comment mesure-t-il le point de départ ? Un relevé daté, pas une capture d’écran isolée.",
        "Qu’est-ce qui relève déjà du SEO ? Ne payez pas deux fois les mêmes actions sous deux noms.",
        "Quelles preuves ? Au moins un cas daté, avec le secteur, la période, les questions testées et le résultat.",
        "Que ne garantit-il pas ? Un consultant qui promet une présence systématique dans ChatGPT ne contrôle pas ce qu’il promet.",
      ],
      subsections: [
        {
          title: "Quels sont les signaux d’alerte avec un consultant GEO ?",
          paragraphs: [
            "Les signaux d’alerte : une « visibilité IA » sans indicateur, un pourcentage spectaculaire sans point de départ, un fichier llms.txt vendu comme la clé du succès, un tableau de bord dont personne n’explique la source des données.",
            "Ajoutez le devis flou. France Num recommande de vérifier qui reste propriétaire des contenus, des données recueillies et des comptes créés, et ce qu’il advient de vos données si vous changez de prestataire.",
          ],
        },
      ],
    },
    {
      title: "Quel est le salaire moyen d’un consultant ?",
      paragraphs: [
        "La question sert surtout à estimer le coût d’une mission. Les repères publics concernent les consultants SEO indépendants et varient beaucoup selon le niveau.",
        "Sur la place de marché [Codeur.com](https://www.codeur.com/consultant/seo/tarif), le tarif journalier moyen affiché par les consultants SEO freelances est de 185 € en octobre 2026, avec un palier à 280 € pour les profils seniors. Les consultants GEO spécialisés se situent au-dessus de ces repères généralistes, sans qu’il existe encore de baromètre dédié.",
        "Pour une PME, le bon raisonnement n’est pas le tarif journalier mais le coût de l’absence : chaque mois où un concurrent est recommandé à votre place sur vos requêtes rentables se chiffre en devis non reçus.",
      ],
      subsections: [
        {
          title: "Comment se facture une prestation GEO ?",
          paragraphs: [
            "Trois formats dominent. L’audit ponctuel, facturé au forfait, livre un diagnostic et un plan d’action. L’accompagnement mensuel couvre les contenus, le suivi et les sources externes. La formation permet à votre équipe de reprendre la main ensuite.",
            "Quel que soit le format, le devis doit détailler les livrables, les échéances, les coûts récurrents et les conditions de sortie. Notre offre suit cette logique, de l’audit à l’accompagnement.",
          ],
        },
      ],
    },
    {
      title: "Consultant référencement ChatGPT : est-ce la même chose qu’un consultant GEO ?",
      paragraphs: [
        "Oui, à un détail près. Le consultant référencement ChatGPT se concentre sur un seul moteur ; le consultant GEO couvre ChatGPT, Gemini, Perplexity, Claude et les aperçus IA de Google. Comme les signaux se recoupent, le second fait le travail du premier.",
        "Le poids de Google plaide pour la vision large. Son blog indiquait en mai 2026 que les AI Overviews dépassaient 2,5 milliards d’utilisateurs mensuels, et France Num signale que la Search Console propose depuis le 31 août 2026 un rapport dédié aux performances dans les fonctionnalités IA de Google.",
        "En pratique, demandez un consultant qui mesure chaque moteur séparément. Vous pouvez être cité dans ChatGPT et absent de Gemini, comme nous l’expliquons dans [apparaître sur ChatGPT](/blog/referencement-chatgpt-apparaitre-ia) et [se référencer sur Gemini](/blog/comment-se-referencer-sur-gemini). Pour ChatGPT, le consultant doit aussi maîtriser les bases décrites dans [comment se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise), y compris la fiche entreprise Business Hub.",
      ],
    },
    {
      title: "Scénario illustratif : une PME de services accompagnée pendant huit semaines",
      paragraphs: [
        "Ce scénario est illustratif : il décrit un déroulé type, pas un client nommé. Un cabinet de conseil en gestion de douze personnes constate que ChatGPT recommande trois concurrents sur « quel cabinet pour restructurer une PME » et jamais lui.",
        "Semaines 1 et 2 : le consultant GEO construit un corpus de 30 questions, les pose à ChatGPT, Gemini et Perplexity, relève 2 mentions sur 90 réponses, identifie les sources citées : deux annuaires professionnels, un média économique régional et les pages « expertises » des concurrents.",
        "Semaines 3 à 5 : trois pages d’expertise sont réécrites en mode réponse directe, une FAQ de douze questions est publiée, la fiche Google Business Profile est complétée, deux annuaires et le média régional sont contactés avec une étude de cas.",
        "Semaines 6 à 8 : le corpus est rejoué chaque semaine. Résultat plausible : 11 mentions sur 90 réponses, le site cité comme source sur Perplexity, toujours absent sur Gemini. Deux demandes de rendez-vous arrivent avec la réponse « vu sur ChatGPT » à la question « comment nous avez-vous connus ? ».",
      ],
    },
    {
      title: "Quels résultats attendre d’un consultant GEO, et en combien de temps ?",
      paragraphs: [
        "Attendez des résultats mesurables, pas des garanties. Les premiers signaux apparaissent généralement entre un et trois mois, le temps que les contenus soient publiés, repris par des sources tierces et explorés.",
        "Les PME ont tout intérêt à relier ces résultats à leur activité. Le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) de la DGE indique que 46 % des TPE-PME déclarent qu’au moins 5 % de leurs clients proviennent d’internet, et que 83 % disposent d’au moins une solution de visibilité en ligne.",
        "Le bon livrable final est donc triple : une part de présence par moteur, un trafic attribuable et des contacts qui citent l’IA comme origine. Si votre consultant ne parle que de visibilité, demandez les deux autres.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un consultant GEO fait citer votre entreprise dans les réponses de ChatGPT, Gemini, Perplexity et des aperçus IA de Google ; il vient du SEO et en garde les fondamentaux.",
        "Son rôle : mesurer un point de départ sur un corpus de questions, auditer, agir sur les contenus, la technique et les sources externes, puis rejouer la même mesure.",
        "Payer une prestation GEO se justifie quand des concurrents sont cités à votre place sur des requêtes rentables ; une TPE locale peut souvent démarrer seule.",
        "Freelance, agence ou interne : choisissez selon le volume de contenus à produire et la durée d’accompagnement, pas selon le titre.",
        "Exigez des indicateurs écrits, un relevé initial daté, des preuves documentées et la liste de ce qui n’est pas garanti.",
        "Mesurez chaque moteur séparément et reliez la visibilité au trafic et aux contacts. Notre offre et [notre audit](/blog/audit-seo-geo-visibilite-ia) sont construits sur cette méthode.",
      ],
    },
  ],
};

const agentIaProspection: ArticleWithTables = {
  slug: "agent-ia-prospection-commerciale-pme",
  // Title, meta, H1, intro et réponse rapide : spec Semchat du 5 décembre 2026.
  title: "Agent IA de prospection commerciale : comment trouver et qualifier vos clients",
  seoTitle: "Agent IA prospection commerciale : trouver et qualifier",
  titleWithoutBrand: true,
  description:
    "Ce qu’un agent IA de prospection automatise vraiment dans une PME : ciblage, scoring, messages, relances, CRM. Règles CNIL, coûts et erreurs.",
  metaDescription:
    "Comment un agent IA trouve et qualifie vos clients dans une PME : ciblage, scoring, messages, relances, CRM. Règles CNIL, coûts et erreurs.",
  date: "3 novembre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "11 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA prospection commerciale",
    "agent IA prospection",
    "automatiser la prospection avec l’IA",
    "prospection IA PME",
    "agent IA commercial",
    "automatiser les relances",
    "agent IA PME",
    "IA pour prospecter",
  ],
  intro:
    "Pour une PME sans équipe de SDR, trouver des clients et qualifier ceux qui répondent vraiment prend du temps, et c’est souvent le premier travail qu’on repousse. Un agent IA de prospection prend en charge cette étape. À partir de votre cible écrite (secteur, taille, zone, fonction du contact) et des signaux qui déclenchent un contact (recrutement, ouverture, appel d’offres), il repère les comptes, les note selon vos règles, prépare le premier message, programme les relances et écrit tout dans votre CRM. Vous gardez la décision : la cible, le seuil de contact, la validation des messages au démarrage et l’appel.",
  quickAnswer: {
    question: "Comment trouver et qualifier des clients avec un agent IA ?",
    answer:
      "Il applique une cible écrite à une base de comptes propre, classe les comptes selon des règles que vous fixez, prépare un premier message adapté au contexte, et saisit chaque échange dans le CRM. Commencez par un échantillon de 30 à 50 comptes, validez chaque message, puis élargissez.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent IA de prospection sur mesure", href: "/agents-ia/agent-prospection" },
    { label: "l’agent IA sur mesure", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "l’agent IA service client", href: "/blog/agent-ia-service-client-pme" },
    { label: "agent IA et RGPD", href: "/blog/agent-ia-rgpd-ai-act-pme" },
    { label: "le coût d’un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir quelle partie de votre prospection un agent IA peut reprendre dès maintenant ?",
    linkLabel: "Décrivez-nous votre cycle de vente en quelques lignes",
    href: "/contact",
    outro: ", nous vous rendons la liste des tâches automatisables et celles à garder en main.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-service-client-pme",
    "agent-ia-rgpd-ai-act-pme",
    "combien-coute-agent-ia-pme",
    "agent-ia-vs-chatbot-difference-pme",
  ],
  faqTitle: "FAQ : agent IA et prospection commerciale",
  faqItems: [
    {
      question: "Un agent IA de prospection peut-il envoyer les e-mails tout seul ?",
      answer:
        "Techniquement oui, mais nous le déconseillons au démarrage. Faites-le préparer les messages et les relances, puis validez chaque envoi pendant les premières semaines. Une fois que le ton et la pertinence sont stables, vous pouvez autoriser l’envoi automatique, d’abord sur les relances simples, puis sur le premier contact quand vous êtes en confiance.",
    },
    {
      question: "Faut-il un CRM pour utiliser un agent IA de prospection ?",
      answer:
        "Oui, ou au minimum une base de contacts structurée. L’agent lit et écrit dans cet outil : statut, historique, prochaine action. Sans base propre, il travaille sur des données fausses et produit des messages hors sujet. Un tableur bien tenu suffit pour un test, un CRM pour un déploiement.",
    },
    {
      question: "Un agent IA peut-il prospecter sur LinkedIn ?",
      answer:
        "Il peut préparer des messages à partir d’un profil et suivre les réponses, mais l’automatisation des actions directement sur LinkedIn est encadrée par les conditions d’utilisation de la plateforme. La pratique la plus sûre consiste à laisser le commercial envoyer lui-même les messages préparés par l’agent.",
    },
    {
      question: "L’agent IA remplace-t-il un commercial ou un SDR ?",
      answer:
        "Non. Il reprend la partie répétitive du travail d’un SDR : recherche, qualification, préparation, relance, saisie. La découverte du besoin, la négociation et la relation restent humaines. Dans une PME, le gain est de rendre du temps de vente aux personnes déjà en place plutôt que de remplacer un poste.",
    },
    {
      question: "Combien de temps faut-il pour mettre en place un agent IA de prospection ?",
      answer:
        "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils, puis des réglages au fil des cas réels, couverts par l’abonnement mensuel. Ce mois sert à définir la cible, nettoyer la base, connecter le CRM, écrire les règles et tester sur un échantillon. Le délai dépend surtout de l’état de vos données et de la clarté de votre cible.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA de prospection commerciale ?",
      paragraphs: [
        "Un agent IA de prospection commerciale est un programme qui exécute, dans l’ordre et sans intervention à chaque étape, les tâches répétitives d’un commercial : chercher des comptes, qualifier des contacts, rédiger des messages, relancer, renseigner le CRM. Il s’appuie sur un modèle de langage et sur des accès à vos outils.",
        "La différence avec un logiciel de séquences classique tient à la lecture. L’agent lit une page d’entreprise, une offre d’emploi, un profil, un échange d’e-mails, puis en tire une conclusion utile à la vente. Un outil de séquences se contente d’envoyer ce qu’on lui a donné.",
        "Le sujet n’est plus confidentiel. L’étude [Focus sur les ventes de Salesforce](https://www.salesforce.com/fr/news/press-releases/2026/02/23/les-equipes-commerciales-francaises-font-de-lia-et-des-agents-leurs-nouveaux-accelerateurs-de-croissance-pour-2026-selon-une-etude-de-salesforce/), publiée le 23 février 2026, indique que 36 % des commerciaux français ont déjà utilisé des agents IA et que 87 % des organisations commerciales utilisent déjà l’IA.",
      ],
      subsections: [
        {
          title: "Agent IA, workflow ou simple ChatGPT : quelle différence pour prospecter ?",
          paragraphs: [
            "Anthropic distingue dans son guide [Building effective agents](https://www.anthropic.com/research/building-effective-agents) les workflows, où les étapes sont fixées à l’avance par du code, et les agents, où le modèle décide lui-même de l’enchaînement. Le guide recommande de chercher la solution la plus simple et de n’ajouter de la complexité qu’en cas de besoin.",
            "Pour une PME, cela se traduit ainsi : ChatGPT seul aide à rédiger un message ; un workflow enchaîne qualification, message et relance sur des règles fixes ; un agent adapte l’enchaînement à chaque prospect. La plupart des projets commencent par un workflow, comme nous l’expliquons dans [agent IA vs chatbot](/blog/agent-ia-vs-chatbot-difference-pme).",
          ],
        },
      ],
    },
    {
      title: "Comment un agent IA trouve et qualifie vos clients ?",
      paragraphs: [
        "France Num, le service public de la transformation numérique des TPE-PME, décrit dans sa [fiche sur l’IA au service de la prospection](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/lintelligence-artificielle-4) du 9 mars 2026 cinq usages observés chez des PME : qualifier les prospects, préparer la prise de contact, relancer, répondre via un chatbot et enrichir la base client.",
        "Dans la même fiche, un agent de préparation de rendez-vous et de messages personnalisés a apporté 10 % de productivité en plus aux commerciaux et 8 points de conversion supplémentaires. Ce sont des ordres de grandeur réalistes, loin des promesses de pipeline multiplié par dix.",
        "Le tableau ci-dessous répartit les tâches de prospection entre ce qu’un agent IA fait bien et ce qui doit rester au commercial. C’est la grille que nous utilisons au cadrage d’un projet.",
      ],
      table: {
        caption: "Prospection commerciale : ce que fait l’agent IA, ce que garde le commercial",
        headers: ["Étape", "Ce que fait l’agent IA", "Ce que garde le commercial"],
        rows: [
          ["Ciblage", "Constitue une liste de comptes selon vos critères et des signaux publics", "Valide les critères et retire les comptes sensibles"],
          ["Qualification", "Note chaque contact à partir du site, des offres d’emploi, du CRM", "Décide du seuil à partir duquel on contacte"],
          ["Premier message", "Rédige un brouillon adapté au contexte de l’entreprise visée", "Relit, ajuste, envoie"],
          ["Relances", "Programme et rédige les relances selon les réponses reçues", "Intervient dès qu’un prospect répond"],
          ["Rendez-vous", "Propose des créneaux, envoie la confirmation, prépare un dossier", "Mène l’échange"],
          ["CRM", "Met à jour statut, historique et prochaine action", "Vérifie une fois par semaine"],
        ],
      },
    },
    {
      title: "Comment puis-je automatiser ma prospection ?",
      paragraphs: [
        "L’automatisation se construit dans un ordre précis, et l’ordre compte plus que l’outil. Une PME qui branche un agent sur une base mal tenue obtient des messages hors sujet envoyés aux mauvaises personnes, avec sa signature en bas.",
      ],
      bullets: [
        "Définir la cible par écrit : secteur, taille, zone, fonction du contact, signal qui déclenche le contact (recrutement, ouverture, levée de fonds, nouveau site).",
        "Nettoyer la base : doublons, contacts partis, adresses invalides, statuts à jour. L’agent lira cette base comme une vérité.",
        "Connecter le CRM en lecture et en écriture, avec un compte dédié à l’agent et les seuls droits nécessaires.",
        "Écrire les règles : quand qualifier, quand écrire, combien de relances, à quel rythme, quand s’arrêter, quand transférer à un humain.",
        "Tester sur un échantillon de 30 à 50 comptes avec validation manuelle de chaque message, puis élargir.",
        "Mesurer chaque semaine : taux de réponse, rendez-vous obtenus, désinscriptions, erreurs relevées à la relecture.",
      ],
      subsections: [
        {
          title: "Outil du marché ou agent IA sur mesure ?",
          paragraphs: [
            "Les grands éditeurs de CRM proposent désormais leurs propres agents : [l’agent de prospection de HubSpot](https://www.hubspot.fr/products/sales/ai-prospecting-agent) identifie des leads, personnalise des e-mails et automatise le suivi dans le CRM ; [celui de Salesforce](https://www.salesforce.com/fr/sales/prospecting/agent/) établit une liste hiérarchisée de comptes et de contacts.",
            "Ces outils conviennent si vous utilisez déjà leur CRM et si votre cible est standard. Dès que la prospection dépend de données métier, d’un outil maison ou de règles particulières, [l’agent IA sur mesure](/blog/agent-ia-sur-mesure-pme) devient plus adapté, parce qu’il se branche sur ce que vous avez déjà. Les outils sur lesquels nos agents se branchent, CRM compris, sont détaillés sur notre page [agent IA et vos outils](/agents-ia/outils-connectes).",
          ],
        },
      ],
    },
    {
      title: "Comment automatiser les tâches avec l’IA ?",
      paragraphs: [
        "La méthode vaut pour la prospection comme pour le reste de l’entreprise. On liste les tâches répétitives, on note pour chacune la fréquence, le temps passé et le risque d’erreur, puis on commence par celles qui sont fréquentes, longues et peu risquées.",
        "En prospection, la recherche d’informations et la saisie CRM arrivent en tête de cette liste. Les commerciaux français ne consacrent que 36 % de leur temps à la vente d’après l’étude Salesforce citée plus haut, et les agents devraient réduire de 37 % le temps de recherche de prospects une fois déployés.",
        "La règle à ne pas oublier : garder un humain dans la boucle sur tout ce qui engage la réputation. France Num rappelle dans sa fiche que les retours terrain montrent qu’une automatisation trop poussée, par exemple de l’intégralité des conversations, peut nuire à la confiance des prospects.",
      ],
      subsections: [
        {
          title: "Quelles tâches de prospection automatiser en premier ?",
          paragraphs: [],
          bullets: [
            "La veille de signaux : nouveaux recrutements, ouvertures d’agence, appels d’offres, changements de dirigeant sur votre cible.",
            "Le dossier avant rendez-vous : activité, actualité, interlocuteurs, historique avec votre entreprise, en une page.",
            "Les relances sur devis envoyés et sur contacts rencontrés en salon, avec un message qui rappelle le contexte précis.",
            "La saisie CRM après chaque échange : compte rendu, prochaine action, date.",
            "La qualification des demandes entrantes, déjà décrite dans [agent IA service client](/blog/agent-ia-service-client-pme).",
          ],
        },
      ],
    },
    {
      title: "Quelle est la technique de prospection la plus efficace ?",
      paragraphs: [
        "Il n’existe pas de technique universelle, et un agent IA ne change pas cette réalité. Ce qui fonctionne le mieux reste un message précis, envoyé à la bonne personne, au moment où elle a un problème que vous résolvez. L’agent sert à rendre cette précision possible à l’échelle d’une PME.",
        "La prospection multicanale, qui combine e-mail, téléphone et LinkedIn, tire le meilleur parti d’un agent : il prépare le contexte commun aux trois canaux, et le commercial choisit celui qui convient à chaque compte. L’appel reste le canal où la voix humaine fait la différence, comme nous l’expliquons dans [agent IA téléphonique](/blog/agent-ia-telephonique-pme).",
        "La personnalisation est le levier le plus documenté. Dans la fiche France Num, les deux startups citées ont construit leur solution précisément sur ce point : analyser l’entreprise et le contact avant d’écrire, plutôt que d’envoyer le même message à tout un fichier.",
      ],
    },
    {
      title: "Un agent IA de prospection est-il légal en France ?",
      paragraphs: [
        "Oui, à condition de respecter les règles de la prospection électronique et du RGPD, qui s’appliquent à l’agent comme à un commercial. La CNIL résume ces règles dans [les règles d’or de la prospection par courrier électronique](https://www.cnil.fr/fr/les-regles-dor-de-la-prospection-par-courrier-electronique-0).",
        "En B2B, le consentement préalable n’est pas exigé lorsque l’objet de la sollicitation est en rapport avec les fonctions exercées à titre professionnel par le destinataire, à condition qu’il ait été informé et qu’il puisse s’opposer gratuitement. Pour les particuliers, le consentement préalable reste la règle.",
        "L’AI Act ajoute une obligation de transparence. La Commission européenne indique sur sa [page consacrée au cadre réglementaire de l’IA](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) que le règlement est applicable depuis le 2 août 2026 et que les personnes doivent savoir qu’elles interagissent avec une machine. Si l’agent répond lui-même à un prospect, dites-le.",
      ],
      subsections: [
        {
          title: "Quelles précautions RGPD pour un agent IA qui enrichit des fiches prospects ?",
          paragraphs: [
            "L’enrichissement à partir de sources publiques reste un traitement de données personnelles : finalité écrite, données limitées à ce qui sert la prospection, durée de conservation, information des personnes et droit d’opposition respecté dès la première demande.",
            "Nous détaillons ces points, le contrat de sous-traitance avec l’éditeur du modèle et l’analyse d’impact dans [agent IA et RGPD](/blog/agent-ia-rgpd-ai-act-pme). Un agent qui prospecte sans ces garde-fous expose la PME, pas l’éditeur.",
          ],
        },
      ],
    },
    {
      title: "Combien coûte un agent IA de prospection pour une PME ?",
      paragraphs: [
        "Le coût dépend de trois choses : le nombre d’outils à connecter, la part de sur mesure dans les règles et le volume de prospects traités chaque mois. Un agent qui lit un CRM standard et prépare des messages coûte peu ; un agent qui croise cinq sources et gère des relances multicanales coûte davantage.",
        "Pour un repère public, la fiche France Num citée plus haut décrit un agent de qualification de leads déployé dans une PME pour moins de 20 000 euros, avec une amélioration de l’identification des opportunités et du suivi des conversions.",
        "Nous détaillons les postes de coût, les abonnements aux modèles et le calcul du retour sur investissement dans [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme). Le bon calcul compare le coût de l’agent au temps de vente qu’il rend, pas au salaire d’un commercial.",
      ],
    },
    {
      title: "Scénario illustratif : une PME industrielle sur six semaines",
      paragraphs: [
        "Ce scénario est illustratif : il décrit un déroulé type, pas un client nommé, et ne donne volontairement aucun résultat chiffré. Les chiffres qui y figurent sont ceux de notre méthode. Un fabricant de mobilier professionnel a des commerciaux qui passent leurs matinées à chercher des contacts et à mettre à jour un CRM qu’ils n’aiment pas. Comme pour tout agent, comptez environ un mois entre le premier échange et un agent qui tourne dans ses outils.",
        "Semaine 1 : la cible est écrite, avec les signaux qui déclenchent un contact : ouverture d’un établissement, recrutement d’un responsable achats, appel d’offres publié. La base de contacts est nettoyée, les fiches inutiles sont archivées, et un premier échantillon de 30 à 50 comptes est retenu pour le test.",
        "Semaines 2 et 3 : l’agent est connecté au CRM avec un compte dédié. Il surveille les signaux, qualifie les comptes de l’échantillon et prépare un brouillon de premier message et deux relances par compte, programmées par défaut à J+3 et J+10, des délais qui se règlent avec vous. Chaque message de l’échantillon est validé à la main par un commercial.",
        "Semaines 4 à 6 : une fois le ton validé sur l’échantillon, l’agent passe au reste de la base. L’envoi des relances simples est automatisé, le premier message reste validé. Les commerciaux passent moins de temps à chercher des contacts et davantage à appeler ceux qui ont répondu. Rien de spectaculaire, mais un pipeline qui se remplit sans heures supplémentaires.",
      ],
    },
    {
      title: "Quelles erreurs éviter avec un agent IA de prospection ?",
      paragraphs: [
        "Les échecs que nous observons tiennent rarement à la technologie. Ils tiennent à la cible, aux données et au niveau d’autonomie accordé trop tôt. Les PME françaises s’équipent vite : d’après le [Baromètre France Num 2026](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence) de la DGE, 40 % des TPE-PME utilisent l’IA et 11 % l’emploient pour automatiser des tâches, ce qui laisse peu de place à l’improvisation.",
      ],
      bullets: [
        "Lancer l’agent sur toute la base au lieu d’un échantillon : une erreur de ton se répète alors des centaines de fois.",
        "Laisser l’agent inventer un contexte quand il ne trouve rien : imposez une règle « pas d’information, pas de personnalisation ».",
        "Multiplier les relances : trois messages espacés suffisent, au-delà on nuit à la marque.",
        "Oublier le lien de désinscription et le registre des oppositions : une plainte à la CNIL coûte plus qu’un rendez-vous.",
        "Ne pas relire les fiches CRM mises à jour par l’agent pendant le premier mois.",
        "Choisir un prestataire sans vérifier qui construit et qui maintient l’agent, comme nous l’expliquons dans [agence agents IA : comment choisir](/blog/agence-agents-ia-comment-choisir-prestataire).",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un agent IA de prospection commerciale enchaîne ciblage, qualification, messages, relances et saisie CRM ; au démarrage, le commercial valide l’envoi du premier contact, puis l’agent gagne en autonomie une fois la confiance installée. L’appel et la tenue du rendez-vous restent au commercial.",
        "Commencez par un workflow à règles fixes et un échantillon de 30 à 50 comptes, puis élargissez l’autonomie quand le ton est stable.",
        "La base de données propre et la cible écrite comptent plus que le choix de l’outil.",
        "En B2B, pas de consentement préalable exigé si le message est lié à la fonction du destinataire et qu’il peut s’opposer ; en B2C, consentement obligatoire ; depuis le 2 août 2026, dites qu’une IA répond.",
        "Attendez des gains de temps et quelques points de conversion, pas un pipeline multiplié par dix.",
        "[Nos agents IA pour PME](/agents-ia) et notre offre démarrent par ce cadrage avant toute ligne de code.",
      ],
    },
  ],
};

const agentIaComptabilite: ArticleWithTables = {
  slug: "agent-ia-comptabilite-pme",
  title: "Agent IA comptabilité : ce qu’il automatise dans une PME",
  seoTitle: "Agent IA pour la comptabilité d’une PME : usages et limites",
  description:
    "Factures fournisseurs, relances, rapprochement bancaire, clôture : ce qu’un agent IA comptabilité automatise dans une PME, et ses limites.",
  date: "5 novembre 2026",
  dateModified: "5 novembre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA comptabilité",
    "IA comptabilité PME",
    "automatiser la comptabilité",
    "relance factures impayées IA",
    "rapprochement bancaire automatique",
    "facturation électronique 2026",
    "agent IA PME",
    "expert-comptable IA",
  ],
  intro:
    "Un agent IA comptabilité prend en charge les tâches répétitives de la comptabilité d’une PME : lecture des factures fournisseurs, relances des impayés, préparation du rapprochement bancaire et des pièces pour l’expert-comptable. Il ne remplace ni le logiciel comptable ni le cabinet, il travaille entre les deux, dans les outils déjà en place. Voici ce qu’il fait réellement, ce qu’il faut garder sous contrôle humain et comment le mettre en place sans casser la chaîne comptable.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA comptabilité pour une PME ?",
    answer:
      "Un agent IA comptabilité est un programme qui lit les factures, les relevés et les e-mails de la PME, puis exécute des tâches comptables répétitives dans les outils existants : pré-saisie des factures fournisseurs, relances des impayés, rapprochement bancaire, préparation des pièces de clôture. Il propose, un humain valide ce qui engage l’entreprise. Il complète le logiciel comptable et l’expert-comptable sans les remplacer, et se met en place en quatre à huit semaines sur une tâche à la fois.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "agent IA administratif : saisie, classement et tableaux", href: "/agents-ia/agent-administratif" },
    { label: "l’agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "combien coûte un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
    { label: "agent IA et RGPD", href: "/blog/agent-ia-rgpd-ai-act-pme" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir quelle tâche comptable confier en premier à un agent IA ?",
    linkLabel: "Parlons de votre chaîne de facturation",
    href: "/contact",
    outro: ", on regarde vos volumes, vos outils et ce qui bloque votre trésorerie.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "combien-coute-agent-ia-pme",
    "agent-ia-rgpd-ai-act-pme",
    "agent-ia-artisan-devis-relances",
  ],
  faqTitle: "FAQ : agent IA comptabilité",
  faqItems: [
    {
      question: "Un agent IA comptabilité remplace-t-il mon logiciel de comptabilité ?",
      answer:
        "Non, il travaille avec lui. Le logiciel reste le registre de référence où les écritures sont enregistrées. L’agent lit les pièces, prépare les écritures, relance les clients et signale les anomalies, puis écrit dans le logiciel via ses connecteurs ou laisse un humain valider la saisie.",
    },
    {
      question: "Un agent IA peut-il relancer mes clients en retard de paiement ?",
      answer:
        "Oui, c’est l’un des usages les plus rentables. L’agent détecte les factures échues, rédige une relance adaptée au client et à l’ancienneté du retard, puis l’envoie ou la soumet à validation. Les litiges et les clients sensibles restent traités par une personne de l’entreprise.",
    },
    {
      question: "Mon expert-comptable doit-il être d’accord ?",
      answer:
        "Il doit au minimum être informé, et idéalement associé au cadrage. L’agent prépare des pièces et des écritures que le cabinet contrôle ensuite. Définir ensemble les formats, les règles d’imputation et les points de validation évite les doubles saisies et les corrections en fin d’exercice.",
    },
    {
      question: "Les données comptables sont-elles en sécurité avec un agent IA ?",
      answer:
        "Elles le sont si l’agent est hébergé dans un cadre conforme au RGPD, avec des accès limités aux données nécessaires, un journal de ses actions et aucune réutilisation pour entraîner des modèles. Ces points se vérifient contractuellement avant la mise en place, comme pour tout prestataire.",
    },
    {
      question: "Par quelle tâche comptable commencer ?",
      answer:
        "Par la tâche la plus répétitive et la moins risquée, souvent la lecture des factures fournisseurs ou la relance des impayés. Elle doit avoir un volume suffisant pour être mesurée et une règle de validation simple. Une seule tâche pendant quatre à six semaines, puis on élargit.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA comptabilité ?",
      paragraphs: [
        "Un agent IA comptabilité est un programme qui lit des documents comptables, raisonne sur des règles définies avec vous et agit dans vos outils : logiciel comptable, banque, messagerie, outil de facturation. Il enchaîne plusieurs étapes seul, là où un assistant se contente de répondre à une question.",
        "Anthropic distingue les deux familles dans son guide de référence : [les workflows orchestrent un modèle de langage selon des chemins prédéfinis, alors que les agents dirigent eux-mêmes leurs étapes et l’usage de leurs outils](https://www.anthropic.com/research/building-effective-agents). En comptabilité, la plupart des besoins d’une PME relèvent du workflow bien encadré.",
        "Le même guide [recommande de chercher la solution la plus simple possible et de n’ajouter de la complexité qu’en cas de besoin](https://www.anthropic.com/research/building-effective-agents). C’est le bon réflexe avant de confier la moindre écriture à une machine. Notre page [agents IA pour PME](/agents-ia) décrit ce que nous appelons agent, et [l’agent IA sur mesure](/blog/agent-ia-sur-mesure-pme) explique comment il se construit.",
      ],
    },
    {
      title: "Quelle IA pour la comptabilité ?",
      paragraphs: [
        "Trois familles d’outils coexistent, et une PME les combine souvent. Le choix dépend du volume de pièces, des outils déjà en place et de ce que le cabinet comptable accepte de recevoir.",
      ],
      table: {
        caption: "Trois façons d’utiliser l’IA en comptabilité dans une PME",
        headers: ["Famille", "Ce qu’elle fait bien", "Limites", "Pour qui"],
        rows: [
          ["IA intégrée au logiciel comptable", "Lecture des factures, suggestions d’imputation, catégorisation bancaire", "Limitée au périmètre du logiciel, peu de relances personnalisées", "PME dont le logiciel propose déjà ces fonctions"],
          ["Assistant généraliste (ChatGPT, Copilot, Claude)", "Expliquer une écriture, rédiger une relance, analyser un export", "Ne se connecte pas seul aux outils, aucune garantie de calcul", "Usage ponctuel, avec vérification"],
          ["Agent IA sur mesure", "Enchaîner lecture, contrôle, relance et saisie entre plusieurs outils", "Cadrage et validation humaine indispensables", "PME avec volumes réguliers et plusieurs outils"],
        ],
      },
      subsections: [
        {
          title: "Est-ce que ChatGPT peut faire de la comptabilité ?",
          paragraphs: [
            "ChatGPT peut expliquer une règle, reformuler une relance ou repérer une incohérence dans un tableau que vous lui soumettez. Il ne tient pas une comptabilité : il n’a pas accès à vos outils, ne garantit pas ses calculs et ne conserve aucune piste d’audit.",
            "Pour une tâche récurrente, l’assistant devient vite une charge, car il faut lui redonner le contexte à chaque fois. Nous détaillons cette différence dans [agent IA vs chatbot](/blog/agent-ia-vs-chatbot-difference-pme) et dans notre guide des [outils IA pour PME](/blog/outils-ia-pme).",
          ],
        },
      ],
    },
    {
      title: "Que fait concrètement un agent IA comptabilité dans une PME ?",
      paragraphs: [
        "Quatre tâches concentrent l’essentiel de la valeur pour une PME de 10 à 100 personnes. Elles sont répétitives, documentées et mesurables, ce qui en fait de bons candidats pour un agent, à condition de garder un point de validation humain.",
      ],
      subsections: [
        {
          title: "Traiter les factures fournisseurs",
          paragraphs: [
            "L’agent récupère les factures reçues par e-mail ou déposées sur un portail, en extrait les montants, les dates, la TVA et le fournisseur, puis propose une imputation selon vos règles. Il signale les doublons et les écarts avec la commande.",
            "La saisie reste validée par une personne tant que le taux d’erreur n’est pas mesuré sur plusieurs semaines. Cette étape seule libère souvent plusieurs heures par semaine dans une PME qui reçoit quelques centaines de factures par mois.",
          ],
        },
        {
          title: "Relancer les factures impayées",
          paragraphs: [
            "Les retards de paiement pèsent lourd sur les petites entreprises. [L’Observatoire des délais de paiement indique que les PME et microentreprises auraient disposé de 13 milliards d’euros de trésorerie supplémentaire sans retards de paiement](https://www.banque-france.fr/fr/communiques-de-presse/le-rapport-annuel-2025-de-lobservatoire-des-delais-de-paiement-des-resultats-contrastes-selon-les).",
            "[Le même rapport situe le retard moyen à 13,4 jours fin 2025 et relève que moins d’une grande entreprise sur deux respecte le délai de 60 jours](https://www.banque-france.fr/fr/communiques-de-presse/le-rapport-annuel-2025-de-lobservatoire-des-delais-de-paiement-des-resultats-contrastes-selon-les). Un agent qui relance à J+3, J+10 et J+20 avec le bon ton réduit ce délai sans mobiliser le dirigeant.",
            "L’agent lit l’échéancier, vérifie qu’aucun paiement n’est arrivé, rédige la relance et l’envoie ou la soumet à validation selon le montant. Les litiges et les clients stratégiques sont transférés à une personne, comme nous le décrivons pour [l’agent IA d’un artisan](/blog/agent-ia-artisan-devis-relances).",
          ],
        },
        {
          title: "Préparer le rapprochement bancaire",
          paragraphs: [
            "L’agent rapproche les lignes du relevé bancaire des factures émises et reçues, propose un lettrage pour les cas évidents et isole les mouvements inconnus. Le comptable ne traite plus que les exceptions, au lieu de parcourir tout le relevé.",
            "Ce travail exige un accès en lecture à la banque et au logiciel, et une règle claire pour les montants partiels, les frais bancaires et les paiements groupés. Sans ces règles, l’agent produira des propositions que personne n’osera valider.",
          ],
        },
        {
          title: "Préparer la clôture avec l’expert-comptable",
          paragraphs: [
            "Avant chaque clôture mensuelle ou annuelle, l’agent dresse la liste des pièces manquantes, relance les collaborateurs pour les notes de frais et prépare un dossier au format attendu par le cabinet. Il signale les factures sans commande et les comptes d’attente non soldés.",
            "Le cabinet reçoit un dossier complet et cohérent, ce qui raccourcit les allers-retours. [France Num rappelle que 91 % des experts-comptables voient l’IA comme une opportunité et que 71 % ont déjà testé au moins un outil](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/ia-generative-pour-les), ce qui facilite ce dialogue.",
          ],
        },
      ],
    },
    {
      title: "Que change la facturation électronique obligatoire pour un agent IA ?",
      paragraphs: [
        "La réforme donne à l’agent une matière première propre. [Service-Public indique que l’obligation de recevoir des factures électroniques s’applique à toutes les entreprises depuis le 1er septembre 2026](https://entreprendre.service-public.gouv.fr/actualites/A15683), et que l’émission devient obligatoire le 1er septembre 2027 pour les PME et les micro-entreprises.",
        "[La même page précise que chaque entreprise doit désigner une plateforme agréée par l’État pour émettre et recevoir ses factures](https://entreprendre.service-public.gouv.fr/actualites/A15683). Les factures arrivent donc dans un format structuré, sans lecture d’image ni extraction hasardeuse.",
        "Pour un agent IA comptabilité, cela réduit les erreurs de lecture et déplace la valeur vers le contrôle, l’imputation et la relance. Une PME qui choisit sa plateforme en 2026 a intérêt à vérifier qu’elle expose une API ou des exports exploitables par un agent.",
      ],
      bullets: [
        "Depuis le 1er septembre 2026 : réception obligatoire des factures électroniques pour toutes les entreprises.",
        "1er septembre 2027 : émission obligatoire pour les PME et les micro-entreprises.",
        "À vérifier dès maintenant : la plateforme agréée choisie, ses connecteurs et la cohérence avec le logiciel comptable.",
      ],
    },
    {
      title: "Est-ce que l’IA va remplacer les comptables ?",
      paragraphs: [
        "Non, mais elle change le contenu de leur journée. Les tâches de saisie, de tri et de relance diminuent, le contrôle, le conseil et l’arbitrage prennent la place. L’expert-comptable reste responsable des comptes qu’il produit, agent ou non.",
        "[France Num cite une étude du MIT et de Harvard qui mesure un gain de 25 % en rapidité d’exécution et une amélioration de 12 % de la productivité globale avec l’IA générative](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/ia-generative-pour-les). Ces gains portent sur le temps, pas sur la responsabilité.",
        "Dans une PME, la personne qui tenait la comptabilité devient celle qui paramètre les règles, valide les exceptions et dialogue avec le cabinet. C’est une montée en compétence, pas une suppression de poste, à condition de l’organiser.",
      ],
      subsections: [
        {
          title: "Quels sont les 5 IA les plus utilisés ?",
          paragraphs: [
            "Aucun classement officiel ne mesure les outils les plus utilisés en comptabilité, et les chiffres de part de marché varient selon les sources. Les assistants généralistes les plus connus en France sont ChatGPT, Gemini, Copilot, Claude et Mistral, chacun avec une offre entreprise.",
            "[Le Baromètre France Num 2026 mesure plutôt les usages : 34 % des TPE-PME utilisent l’IA pour générer du texte, de la voix ou des images, 24 % pour des chatbots ou la recherche d’informations, 13 % pour analyser ou classifier des documents et 11 % pour automatiser des tâches](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence). La comptabilité relève des deux derniers usages, encore minoritaires.",
          ],
        },
      ],
    },
    {
      title: "Comment mettre en place un agent IA comptabilité en six étapes ?",
      paragraphs: [
        "La mise en place réussit quand elle part d’une seule tâche, avec des règles écrites et une mesure avant et après. [Le Baromètre France Num 2026 indique que 40 % des TPE-PME utilisent désormais l’IA, et 53 % des PME](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence), mais l’automatisation de tâches reste l’usage le moins répandu.",
      ],
      bullets: [
        "Étape 1 : choisir une tâche à fort volume et faible risque, par exemple la lecture des factures fournisseurs ou les relances de premier niveau.",
        "Étape 2 : écrire les règles avec le comptable et le cabinet : imputations, seuils de validation, ton des relances, exceptions.",
        "Étape 3 : donner à l’agent des accès limités, en lecture d’abord, puis en écriture sur un périmètre restreint.",
        "Étape 4 : faire tourner l’agent en mode proposition pendant deux à quatre semaines, chaque action validée par une personne.",
        "Étape 5 : mesurer le taux d’erreur, le temps gagné et le délai de paiement moyen, puis décider ce qui passe en automatique.",
        "Étape 6 : élargir à la tâche suivante, et tenir un journal des actions de l’agent pour le cabinet et pour un éventuel contrôle.",
      ],
      subsections: [
        {
          title: "Agent intégré au logiciel ou agent IA sur mesure ?",
          paragraphs: [
            "Si votre logiciel comptable propose déjà la lecture des factures et la catégorisation bancaire, commencez par activer ces fonctions. Un agent sur mesure se justifie quand la tâche traverse plusieurs outils, par exemple messagerie, CRM, banque et logiciel comptable.",
            "Nos critères pour trancher sont décrits dans [agence agents IA : comment choisir son prestataire](/blog/agence-agents-ia-comment-choisir-prestataire). Dans tous les cas, l’agent doit laisser une trace de chaque action, lisible par un humain qui n’a pas participé au projet.",
          ],
        },
      ],
    },
    {
      title: "Quelles règles respecter : RGPD, AI Act et responsabilité comptable ?",
      paragraphs: [
        "Les données comptables contiennent des données personnelles : noms des clients, coordonnées, parfois des salariés via les notes de frais. Le RGPD s’applique donc pleinement, avec une base légale, des accès limités et une durée de conservation définie.",
        "[La Commission européenne indique que le règlement sur l’IA est applicable depuis le 2 août 2026 et que les personnes doivent savoir qu’elles interagissent avec une machine](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Une relance envoyée par un agent doit donc pouvoir être identifiée comme telle si le client pose la question.",
        "La responsabilité des comptes ne change pas : l’entreprise et son expert-comptable répondent des écritures, quel que soit l’outil qui les a préparées. Nos obligations détaillées sont dans [agent IA et RGPD : les obligations d’une PME](/blog/agent-ia-rgpd-ai-act-pme).",
      ],
    },
    {
      title: "Combien coûte un agent IA comptabilité ?",
      paragraphs: [
        "Le coût dépend de trois postes : la mise en place, c’est-à-dire le cadrage, les connecteurs et les règles ; l’abonnement aux outils et aux appels au modèle de langage ; le temps de validation humaine, qui diminue avec le temps.",
        "Une fonction déjà incluse dans votre logiciel comptable ne coûte que son activation. Un agent sur mesure se compare au temps de saisie et de relance qu’il libère, et à la trésorerie récupérée sur les impayés. Nous détaillons ces repères dans [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme) et sur notre page offre.",
      ],
    },
    {
      title: "Scénario illustratif : une PME de négoce de 18 personnes sur six semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel de PulseoAI.",
        "Une PME de négoce de fournitures industrielles reçoit environ 350 factures fournisseurs par mois et émet 600 factures clients. Une assistante de gestion passe deux jours par semaine à saisir, pointer et relancer, et les relances partent avec deux semaines de retard.",
        "Semaines 1 et 2 : cadrage avec l’expert-comptable, règles d’imputation écrites, accès en lecture à la messagerie, à la banque et au logiciel. L’agent lit les factures fournisseurs et propose des écritures, toutes validées par l’assistante.",
        "Semaines 3 et 4 : le taux de corrections sur les factures fournisseurs passe sous un seuil jugé acceptable, les fournisseurs récurrents passent en saisie automatique. L’agent commence les relances de premier niveau, chaque message validé avant envoi.",
        "Semaines 5 et 6 : l’assistante consacre une journée par semaine à la comptabilité au lieu de deux, les relances partent à J+3 au lieu de J+15, et l’encours client en retard commence à baisser. Les litiges restent traités à la main, et le cabinet reçoit un dossier mensuel complet.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un agent IA comptabilité automatise la lecture des factures, les relances, le rapprochement bancaire et la préparation de la clôture, dans vos outils existants.",
        "Il complète le logiciel comptable et l’expert-comptable, il ne les remplace pas, et un humain valide ce qui engage l’entreprise.",
        "La relance des impayés est souvent la tâche la plus rentable, car les retards de paiement coûtent cher aux PME.",
        "La facturation électronique, obligatoire en réception depuis septembre 2026, fournit à l’agent des données structurées et fiables.",
        "Commencer par une tâche, écrire les règles avec le cabinet, mesurer pendant quatre à six semaines, puis élargir.",
        "RGPD, transparence de l’AI Act et responsabilité des comptes s’appliquent pleinement, agent ou non.",
      ],
    },
  ],
};

const serpLocale: ArticleWithTables = {
  slug: "serp-locale-definition-apparaitre",
  title: "SERP locale : définition et comment y apparaître en 2026",
  seoTitle: "SERP locale Google : pack local, facteurs de classement, leviers",
  description:
    "Ce qu’est une SERP locale, ce qu’elle contient (pack local, carte, avis), comment Google classe les entreprises et les leviers pour y apparaître.",
  date: "10 novembre 2026",
  dateModified: "10 novembre 2026",
  readingTime: "9 min",
  category: "SEO IA",
  articleSection: "SEO IA",
  keywords: [
    "SERP locale",
    "pack local Google",
    "SEO local",
    "fiche d’établissement Google",
    "résultats de recherche locaux",
    "positionnement SERP",
    "avis Google",
    "GEO local",
  ],
  intro:
    "Une SERP locale est la page de résultats que Google affiche quand il estime qu’une requête a une intention de proximité, par exemple « plombier » ou « restaurant italien Nantes ». Elle se distingue d’une page de résultats classique par le pack local, la carte et les fiches d’établissement, qui passent avant les sites web. Voici ce qu’elle contient, ce qui déclenche son affichage, comment Google y classe les entreprises et les leviers concrets pour y figurer.",
  quickAnswer: {
    question: "Qu’est-ce qu’une SERP locale ?",
    answer:
      "Une SERP locale est une page de résultats Google adaptée à la position de l’internaute, affichée quand la requête exprime un besoin de proximité. Elle contient un pack local avec une carte et trois fiches d’établissement, puis des résultats organiques eux aussi localisés. Google y classe les entreprises selon trois facteurs : pertinence, distance et proéminence. Pour y apparaître, il faut une fiche d’établissement complète, des avis récents, des informations identiques partout et des pages locales bien structurées.",
  },
  contextualLinks: [
    { label: "notre agence SEO et GEO à Nantes", href: "/" },
    { label: "le guide du GEO local", href: "/blog/geo-local-guide-entreprises" },
    { label: "le référencement local sur ChatGPT", href: "/blog/referencement-local-chatgpt-apparaitre-ville" },
    { label: "la veille concurrentielle sur les SERP locales", href: "/blog/veille-concurrentielle-seo-ia-serp-locales" },
  ],
  bodyCta: {
    intro: "Vous ne savez pas pourquoi vos concurrents apparaissent dans le pack local et pas vous ?",
    linkLabel: "Demandez un relevé de vos SERP locales",
    href: "/contact",
    outro: ", on regarde vos requêtes, vos villes et les fiches qui passent devant la vôtre.",
  },
  relatedSlugs: [
    "geo-local-guide-entreprises",
    "referencement-local-chatgpt-apparaitre-ville",
    "veille-concurrentielle-seo-ia-serp-locales",
    "schema-org-guide-complet-geo",
  ],
  faqTitle: "FAQ : SERP locale",
  faqItems: [
    {
      question: "Pourquoi je ne vois pas les mêmes résultats que mon client sur la même requête ?",
      answer:
        "Parce que Google adapte la page à la position de chacun, à son appareil et à son historique. Deux personnes situées à dix kilomètres l’une de l’autre voient souvent un pack local différent. Pour comparer, il faut tester depuis la ville du client, avec un outil de simulation ou en ajoutant la ville dans la requête.",
    },
    {
      question: "Faut-il un site web pour apparaître dans le pack local ?",
      answer:
        "Non, une fiche d’établissement suffit techniquement, mais le site renforce la pertinence et la proéminence. Une page locale claire, avec adresse, services et balisage, aide Google à relier la fiche à votre activité. Sans site, vous dépendez entièrement de la fiche et des avis.",
    },
    {
      question: "Les avis comptent-ils vraiment pour le classement local ?",
      answer:
        "Oui. Les avis nourrissent le facteur de proéminence, et leur note, leur nombre et leur fraîcheur pèsent dans le choix des internautes. Répondre à chaque avis, y compris aux avis négatifs, fait partie du travail. Acheter des avis expose la fiche à une suspension.",
    },
    {
      question: "Une entreprise sans adresse ouverte au public peut-elle apparaître ?",
      answer:
        "Oui, en déclarant une zone de service dans la fiche d’établissement au lieu d’une adresse visible. L’entreprise apparaît alors sur les requêtes émises dans cette zone, avec une distance calculée depuis la zone déclarée. C’est le cas des artisans, des livreurs et des services à domicile.",
    },
    {
      question: "La SERP locale concerne-t-elle aussi ChatGPT et les réponses IA ?",
      answer:
        "Indirectement. Les moteurs IA s’appuient sur les mêmes signaux : fiche complète, avis, cohérence des informations, pages locales lisibles. Une entreprise bien placée dans le pack local a de meilleures chances d’être citée quand un client demande une recommandation locale à une IA.",
    },
  ],
  sections: [
    {
      title: "C’est quoi un SERP ?",
      paragraphs: [
        "SERP signifie Search Engine Results Page, la page de résultats d’un moteur de recherche. C’est tout ce que Google affiche après une requête : liens organiques, annonces, carte, questions fréquentes, images, aperçus IA. Chaque élément autre qu’un lien classique s’appelle une fonctionnalité SERP.",
        "Une SERP locale est une version de cette page construite autour de la position de l’internaute. Google l’affiche quand il estime que la requête cherche quelque chose à proximité, même sans nom de ville. Elle met en avant des établissements avant les sites web.",
        "Pour une PME, c’est souvent la page qui compte le plus, car elle capte les clients prêts à se déplacer ou à appeler. Nous l’intégrons dans chaque [audit SEO / GEO](/blog/audit-seo-geo-visibilite-ia), aux côtés de la visibilité dans les moteurs IA.",
      ],
      subsections: [
        {
          title: "Qu’est-ce que la SERP en SEO ?",
          paragraphs: [
            "En SEO, la SERP est le terrain de jeu : on y mesure la position d’une page sur une requête, la présence dans les fonctionnalités et le trafic qui en découle. Le référencement local ajoute une dimension, la géographie, qui fait varier la page d’un quartier à l’autre.",
            "[Google indique que les résultats de recherche à proximité sont principalement basés sur la pertinence, la distance et la popularité](https://support.google.com/business/answer/7091?hl=fr). Une stratégie de SEO local travaille donc ces trois facteurs, pas seulement le contenu du site.",
          ],
        },
      ],
    },
    {
      title: "Qu’est-ce qu’une SERP sur Google ?",
      paragraphs: [
        "Sur Google, la page de résultats n’est plus une simple liste de dix liens bleus. Elle empile des blocs choisis selon l’intention détectée : un pack local pour une requête de proximité, un carrousel vidéo pour un tutoriel, un aperçu IA pour une question complexe.",
        "Pour une requête locale, la page suit presque toujours le même ordre : annonces éventuelles, pack local avec la carte, résultats organiques localisés, puis questions fréquentes et annuaires. [Semrush précise que le pack local apparaît habituellement en haut de la SERP, au-dessus des annonces, mais peut aussi apparaître sous les annonces](https://fr.semrush.com/kb/1340-serp-features-local-pack).",
        "La position de l’internaute change la page entière, pas seulement le pack local. Les résultats organiques sous la carte sont eux aussi filtrés par la zone géographique, ce qui explique pourquoi un même site peut être premier dans une ville et absent dans la voisine.",
      ],
    },
    {
      title: "Qu’est-ce qui déclenche une SERP locale ?",
      paragraphs: [
        "Google déclenche une SERP locale dans deux cas : la requête contient un lieu explicite, comme « coiffeur Rennes », ou elle désigne un service que l’on cherche naturellement près de soi, comme « pharmacie de garde » ou « garage ». Dans le second cas, Google ajoute la position de l’internaute à la requête.",
        "[Semrush rappelle que Google utilise aussi la géolocalisation de l’internaute pour déterminer les résultats à afficher, même si ce dernier n’a pas précisé de lieu dans sa requête](https://fr.semrush.com/kb/1340-serp-features-local-pack). Une requête comme « restaurant » suffit donc à produire une page entièrement localisée.",
        "Pour connaître cette position, [Google s’appuie sur la position exacte de l’appareil, sur l’adresse IP, sur les adresses de domicile et de travail enregistrées et sur l’activité précédente](https://support.google.com/websearch/answer/179386?hl=fr). Chaque source est une approximation plus ou moins fine.",
      ],
      bullets: [
        "Lieu explicite dans la requête : « avocat droit du travail Lyon », « hôtel Saint-Malo centre ».",
        "Service de proximité implicite : « plombier », « boulangerie ouverte », « dentiste urgence ».",
        "Formule « près de moi » ou « à proximité », traitée comme une position de l’appareil.",
        "Requête de marque locale : le nom d’une enseigne qui a plusieurs établissements.",
      ],
    },
    {
      title: "Que contient une SERP locale de Google ?",
      paragraphs: [
        "Le bloc le plus visible est le pack local, aussi appelé map pack. [Semrush décrit ses éléments : une carte de la région avec des épingles, une note pour chaque lieu, trois résultats de recherche, l’adresse et un bouton pour afficher plus de résultats](https://fr.semrush.com/kb/1340-serp-features-local-pack). Le bouton ouvre le local finder, la liste complète des établissements.",
        "Sous le pack local viennent les résultats organiques localisés : pages de sites d’entreprises, annuaires, articles de presse régionale. Une page bien construite peut apparaître ici même si la fiche n’est pas dans le pack, et inversement.",
        "Les fonctionnalités SERP complètent la page : questions fréquentes, fiche info de l’entreprise si la requête est une marque, images, et de plus en plus souvent un aperçu IA qui résume les options. Nous détaillons cette couche IA dans [le guide du GEO local](/blog/geo-local-guide-entreprises).",
      ],
      table: {
        caption: "Les blocs d’une SERP locale et ce qui les alimente",
        headers: ["Bloc", "Ce qu’il affiche", "Ce qui l’alimente"],
        rows: [
          ["Pack local", "Carte, trois établissements, note, adresse, horaires", "Fiche d’établissement, avis, distance, cohérence des informations"],
          ["Local finder", "Liste complète des établissements avec filtres", "Mêmes signaux que le pack local, plus les catégories et attributs"],
          ["Résultats organiques localisés", "Pages de sites, annuaires, presse locale", "Contenu de la page, balisage, liens, mentions locales"],
          ["Fiche info de marque", "Panneau à droite avec l’entreprise, ses avis, ses liens", "Fiche d’établissement, site, données structurées"],
          ["Aperçu IA et questions fréquentes", "Synthèse des options, questions liées", "Sources citées, pages answer-first, avis, annuaires"],
        ],
      },
      subsections: [
        {
          title: "Qu’est-ce qu’une fonctionnalité SERP et comment la développer ?",
          paragraphs: [
            "Une fonctionnalité SERP est tout bloc enrichi qui s’ajoute aux liens classiques : pack local, questions fréquentes, extraits optimisés, avis, images, aperçu IA. On ne la « développe » pas directement, on fournit à Google les données qui lui permettent de l’afficher.",
            "Pour le pack local, cette donnée est la fiche d’établissement. Pour les avis sous un lien, les horaires ou la fiche info, ce sont les données structurées. [Google explique que le balisage LocalBusiness permet d’indiquer les horaires d’ouverture et que le nom et l’adresse postale sont obligatoires](https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=fr). Notre [guide Schema.org](/blog/schema-org-guide-complet-geo) détaille la mise en place et [l’outil de test](/blog/tester-balisage-schema-org-validateur) permet de vérifier le résultat.",
          ],
        },
      ],
    },
    {
      title: "Comment Google classe-t-il les entreprises dans le pack local ?",
      paragraphs: [
        "Le classement local n’utilise pas le même algorithme que le classement des sites. [Google l’explique avec trois facteurs : la pertinence définit dans quelle mesure une fiche correspond à la requête, la distance correspond à l’éloignement entre l’établissement et le client, et la proéminence indique si l’établissement est connu du grand public](https://support.google.com/business/answer/7091?hl=fr).",
        "La pertinence dépend des catégories, des services et de la description de la fiche, mais aussi du site qui lui est rattaché. La distance ne se travaille pas, sauf en ouvrant un établissement ou en déclarant une zone de service. La proéminence vient des avis, des mentions sur le web, des liens et des annuaires.",
        "[La même page de Google précise qu’il n’existe aucun moyen d’obtenir une meilleure place au classement local sur demande ou contre rémunération](https://support.google.com/business/answer/7091?hl=fr). Les annonces locales existent, mais elles s’affichent comme des annonces, au-dessus du pack.",
      ],
      subsections: [
        {
          title: "Qu’est-ce que le positionnement SERP ?",
          paragraphs: [
            "Le positionnement SERP est la place qu’occupe votre entreprise ou votre page sur une requête donnée, dans un lieu donné. En local, il faut toujours préciser le lieu : « troisième du pack local à Nantes centre » n’a rien à voir avec « absent du pack à Rezé ».",
            "Ce positionnement se mesure sur un jeu de requêtes et de points géographiques, puis se suit dans le temps. [Les rapports de performances de la Search Console se découpent par requêtes, pages, pays, appareils, apparence et dates](https://support.google.com/webmasters/answer/7576553?hl=fr), sans découpage par ville : il faut donc un relevé complémentaire, décrit dans [notre méthode de veille sur les SERP locales](/blog/veille-concurrentielle-seo-ia-serp-locales).",
          ],
        },
      ],
    },
    {
      title: "C’est quoi un SEO local ?",
      paragraphs: [
        "Le SEO local regroupe les actions qui améliorent la présence d’une entreprise dans les SERP locales : fiche d’établissement, avis, pages locales, cohérence des coordonnées, mentions dans les annuaires et la presse régionale. Il vise les requêtes où le client veut se déplacer, appeler ou réserver.",
        "Les avis en sont le cœur. [L’enquête Local Consumer Review Survey 2026 de BrightLocal indique que 97 % des consommateurs lisent les avis des entreprises locales et que 68 % n’utilisent qu’une entreprise notée quatre étoiles ou plus](https://www.brightlocal.com/research/local-consumer-review-survey/). [La même enquête relève que 47 % n’utiliseront pas une entreprise ayant moins de 20 avis et que 74 % cherchent des avis rédigés au cours des trois derniers mois](https://www.brightlocal.com/research/local-consumer-review-survey/).",
        "Le SEO local déborde aujourd’hui sur les moteurs IA. [BrightLocal mesure que l’usage de ChatGPT et des autres outils d’IA générative pour trouver des recommandations locales est passé de 6 % à 45 % en un an, et que 40 % des consommateurs font confiance aux plateformes IA pour ces recommandations](https://www.brightlocal.com/research/local-consumer-review-survey/). Nous traitons ce volet dans [le référencement local sur ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville).",
      ],
    },
    {
      title: "Comment apparaître dans une SERP locale ?",
      paragraphs: [
        "Les leviers suivent les trois facteurs de Google. Ils se mettent en place en quelques semaines et se mesurent requête par requête, ville par ville. Voici l’ordre que nous appliquons avec [notre agence SEO et GEO à Nantes](/).",
      ],
      bullets: [
        "Compléter la fiche d’établissement : catégorie principale exacte, catégories secondaires, services, horaires, photos récentes, description qui reprend les termes des clients.",
        "Rendre les coordonnées identiques partout : nom, adresse, téléphone sur le site, la fiche, les annuaires et les réseaux sociaux, au caractère près.",
        "Obtenir des avis régulièrement et répondre à chacun, car la note, le nombre et la fraîcheur pèsent à la fois sur la proéminence et sur le choix des clients.",
        "Publier une page locale par établissement ou par ville desservie, avec l’adresse, les services, les questions locales et un balisage LocalBusiness.",
        "Obtenir des mentions locales : annuaires sérieux, presse régionale, partenaires, associations, chambres consulaires.",
        "Mesurer depuis les villes visées, pas depuis votre bureau, et corriger ce qui bloque.",
      ],
      subsections: [
        {
          title: "Comment voir la SERP locale d’une autre ville ?",
          paragraphs: [
            "Depuis votre bureau, vous voyez la page de votre position, pas celle de vos clients. La méthode la plus simple consiste à ajouter la ville dans la requête, mais elle ne reproduit pas la page d’un internaute sur place qui tape le service seul.",
            "[Google propose dans Google Ads l’outil de prévisualisation et de diagnostic des annonces, qui montre comment une page de résultats s’affiche en temps réel sans que cela ait un impact sur vos données d’impression](https://support.google.com/google-ads/answer/148778?hl=fr). Il permet de choisir un lieu et un appareil, et il affiche aussi le pack local et les résultats organiques.",
            "Les outils de suivi de position local font la même chose à grande échelle, avec une grille de points autour de chaque établissement. Ils révèlent les quartiers où la fiche décroche, ce qui oriente les actions bien mieux qu’un relevé unique.",
          ],
        },
        {
          title: "Quel est le prix d’un SEO local ?",
          paragraphs: [
            "Le coût dépend du nombre d’établissements, du nombre de villes visées et de l’état de départ : une fiche jamais complétée demande plus de travail qu’une fiche active avec des avis. Les postes récurrents sont le suivi des avis, les contenus locaux et le relevé des positions.",
            "Une partie du travail ne coûte que du temps : compléter la fiche, répondre aux avis, harmoniser les coordonnées. L’accompagnement se justifie quand il faut plusieurs pages locales, des mentions externes et un suivi dans Google et dans les moteurs IA, comme décrit sur notre page offre.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : un cabinet de kinésithérapie sur six semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel de PulseoAI.",
        "Un cabinet de trois praticiens installé dans une ville moyenne apparaît dans le pack local uniquement dans son quartier. Sur « kiné » et « kinésithérapeute » depuis le reste de la ville, trois cabinets concurrents occupent le pack, et le site du cabinet n’est pas dans les dix premiers résultats organiques.",
        "Semaines 1 et 2 : relevé des positions sur neuf points autour du cabinet, correction de la catégorie principale de la fiche, ajout des services et des photos, harmonisation de l’adresse sur les six annuaires où elle différait.",
        "Semaines 3 et 4 : mise en place d’une demande d’avis après chaque fin de traitement, réponse aux avis existants, publication d’une page par spécialité avec l’adresse et un balisage LocalBusiness, puis test du balisage.",
        "Semaines 5 et 6 : le cabinet entre dans le pack local sur cinq des neuf points de la grille au lieu de deux, et sa page « kiné du sport » apparaît dans les résultats organiques localisés. Les quartiers restants dépendent de la distance et resteront difficiles sans second établissement.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Une SERP locale est une page de résultats adaptée à la position de l’internaute, déclenchée par un lieu explicite ou un service de proximité.",
        "Elle contient le pack local, la carte, trois fiches d’établissement, puis des résultats organiques eux aussi localisés.",
        "Google classe les fiches selon la pertinence, la distance et la proéminence, et aucune place ne s’achète.",
        "Les avis, la fiche d’établissement, la cohérence des coordonnées et les pages locales balisées sont les leviers principaux.",
        "Mesurez depuis les villes de vos clients, avec un outil de simulation ou une grille de points, pas depuis votre bureau.",
        "Les mêmes signaux alimentent les recommandations locales des moteurs IA, qui prennent une part croissante des recherches.",
      ],
    },
  ],
};

const agentIaOutlook: ArticleWithTables = {
  slug: "agent-ia-outlook-gestion-emails-pme",
  title: "Agent IA pour Outlook : trier, répondre et relancer ses e-mails",
  seoTitle: "Agent IA Outlook et boîte mail : ce qu’il fait dans une PME",
  description:
    "Ce qu’un agent IA fait dans Outlook ou Gmail pour une PME : tri, brouillons, résumés, relances, extraction vers le CRM, limites et règles.",
  date: "10 novembre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "11 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA Outlook",
    "agent IA e-mails",
    "IA pour gérer ses mails",
    "Copilot Outlook",
    "Claude pour Outlook",
    "Gemini dans Gmail",
    "automatiser la gestion des e-mails",
    "agent IA PME",
  ],
  intro:
    "Un agent IA pour Outlook, et plus largement un agent IA de gestion des e-mails, lit votre boîte de réception, trie ce qui demande une action, prépare des brouillons de réponse, résume les longs fils et relance ce qui traîne, dans Outlook ou Gmail, sans changer d’outil. Il ne remplace ni votre jugement ni votre signature : il propose, vous validez. Voici ce qu’il fait réellement dans une PME, les options du marché en 2026, ce qu’il ne doit jamais faire seul et comment le mettre en place en quelques semaines.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA pour Outlook ?",
    answer:
      "Un agent IA pour Outlook est un programme connecté à la boîte mail d’une entreprise qui lit les messages, les classe par priorité, rédige des brouillons de réponse dans le style de l’utilisateur, résume les fils, prépare les relances et extrait les informations utiles vers le CRM ou l’outil de gestion. Il existe sous trois formes : l’assistant intégré à la messagerie, un assistant généraliste connecté, ou un agent sur mesure qui enchaîne plusieurs outils. Dans tous les cas, un humain valide ce qui part vers un client.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent IA pour trier vos e-mails", href: "/agents-ia/agent-emails" },
    { label: "l’agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "l’agent IA pour le service client", href: "/blog/agent-ia-service-client-pme" },
    { label: "agent IA et RGPD", href: "/blog/agent-ia-rgpd-ai-act-pme" },
  ],
  bodyCta: {
    intro: "Votre boîte mail déborde et vos relances partent en retard ?",
    linkLabel: "Parlons de votre boîte de réception",
    href: "/contact",
    outro: ", on regarde vos volumes, vos outils et ce qu’un agent peut prendre en charge en premier.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-service-client-pme",
    "agent-ia-vs-chatbot-difference-pme",
    "combien-coute-agent-ia-pme",
  ],
  faqTitle: "FAQ : agent IA pour Outlook et la boîte mail",
  faqItems: [
    {
      question: "Un agent IA peut-il envoyer des e-mails à ma place ?",
      answer:
        "Techniquement oui, mais ce n’est pas recommandé pour les messages adressés à des clients ou des partenaires. Les assistants intégrés à Outlook déposent des brouillons que vous envoyez vous-même. Un agent sur mesure peut envoyer seul des messages à faible enjeu, comme un accusé de réception, à condition d’une règle écrite et d’un journal des envois.",
    },
    {
      question: "Faut-il Microsoft 365 pour utiliser un agent IA dans Outlook ?",
      answer:
        "Pour les assistants intégrés, oui : Copilot comme Claude pour Outlook s’appuient sur une boîte hébergée dans Microsoft 365. Une boîte Gmail passe par Gemini ou par un connecteur. Un agent sur mesure se connecte à la messagerie par son API, quel que soit l’hébergeur, mais la mise en place est plus simple sur Microsoft 365 et Google Workspace.",
    },
    {
      question: "Mes e-mails sont-ils lus par l’éditeur de l’IA ?",
      answer:
        "Le contenu transmis au modèle est traité par l’éditeur selon ses conditions, avec une durée de conservation et des engagements à vérifier dans le contrat. Les offres professionnelles excluent en général l’entraînement des modèles sur vos données. Limitez le périmètre aux dossiers utiles et excluez les messages sensibles.",
    },
    {
      question: "Un agent IA peut-il se faire piéger par un e-mail malveillant ?",
      answer:
        "Oui. Un message peut contenir des instructions cachées destinées à l’IA, pour lui faire transférer un fil ou rédiger une réponse non demandée. C’est pourquoi l’agent ne doit pas envoyer seul, doit avoir des accès limités et chaque action doit être relue, surtout pour les expéditeurs externes.",
    },
    {
      question: "Par quoi commencer dans une PME ?",
      answer:
        "Par le tri et les brouillons sur une seule boîte, souvent la boîte contact ou celle du dirigeant. Mesurez le temps passé avant et après pendant quatre semaines, puis ajoutez les relances et l’extraction vers le CRM. L’automatisation sans validation vient en dernier, sur les messages les moins risqués.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA pour Outlook ?",
      paragraphs: [
        "Un agent IA pour Outlook est un programme qui accède à votre boîte mail et à votre agenda, comprend le contenu des messages et exécute des tâches à votre place : classer, résumer, rédiger, relancer, planifier, extraire.",
        "La différence avec un filtre classique tient à la compréhension du texte. [France Num rappelle qu’un filtre sur le mot-clé « prospect » sera inopérant si le mail parle de « clients potentiels »](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e), là où une IA lit l’intention du message.",
        "La différence avec un simple assistant tient à l’autonomie. [Anthropic distingue les workflows, qui suivent des chemins prédéfinis, des agents, qui dirigent eux-mêmes leurs étapes et l’usage de leurs outils](https://www.anthropic.com/research/building-effective-agents). Notre page [agents IA pour PME](/agents-ia) et notre guide de [l’agent IA sur mesure](/blog/agent-ia-sur-mesure-pme) détaillent cette distinction.",
      ],
    },
    {
      title: "Pourquoi la boîte mail est-elle le premier chantier d’une PME ?",
      paragraphs: [
        "Parce que c’est là que le temps part. [France Num indique qu’un salarié reçoit en moyenne 144 mails par semaine, trois fois plus pour les dirigeants, et que la lecture et le traitement des mails occuperaient 30 % du temps de travail](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e).",
        "Les données de Microsoft vont dans le même sens. [Le Work Trend Index 2025 mesure que le travailleur moyen reçoit 117 e-mails par jour et qu’il est interrompu toutes les deux minutes par une réunion, un e-mail ou une notification, soit 275 fois par jour](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday).",
        "Dans une PME, la boîte mail porte aussi les processus : devis, commandes, réclamations et factures arrivent par ce canal. Un agent qui la traite mieux améliore la vente, le service client et la trésorerie.",
      ],
    },
    {
      title: "Que fait concrètement un agent IA dans Outlook ?",
      paragraphs: [
        "Six usages concentrent l’essentiel de la valeur. Ils sont répétitifs, mesurables et tolèrent une validation humaine rapide, ce qui en fait de bons premiers chantiers.",
      ],
      subsections: [
        {
          title: "Trier la boîte de réception par priorité",
          paragraphs: [
            "L’agent lit les messages non lus et les range en trois groupes : ce qui demande une action de votre part, ce qu’il peut préparer seul et ce qui peut être archivé. [Anthropic décrit ce tri dans Claude pour Outlook : actions pour vous, éléments que Claude peut traiter pour votre relecture, et bruit à archiver en une sélection](https://claude.com/docs/office-agents/outlook).",
            "Chaque élément porte une raison en une ligne, ce qui évite de rouvrir le message pour comprendre pourquoi il est prioritaire.",
          ],
        },
        {
          title: "Rédiger des brouillons de réponse dans votre style",
          paragraphs: [
            "Vous dites en une phrase ce que vous voulez répondre, l’agent rédige le message complet, dans le ton de vos messages envoyés, et le dépose dans la fenêtre de composition sans l’envoyer. Vous relisez, vous ajustez, vous cliquez.",
            "[Google décrit la même logique dans Gmail avec « M’aider à écrire », qui rédige de nouveaux e-mails ou améliore un texte existant à partir d’un prompt, et des suggestions de réponses détaillées en bas d’un fil](https://support.google.com/mail/answer/16831098?hl=fr).",
          ],
        },
        {
          title: "Résumer les longs fils et les pièces jointes",
          paragraphs: [
            "Sur un fil de vingt messages, l’agent extrait ce qui a été décidé, ce qui reste ouvert et qui doit quoi à qui, avec un renvoi vers chaque message source. Il lit aussi les pièces jointes Word et Excel sans que vous les ouvriez.",
            "[Gemini dans Gmail propose un résumé des longues conversations avec les points clés et les réponses](https://support.google.com/mail/answer/16831098?hl=fr), et [Claude pour Outlook lit les pièces jointes .docx et .xlsx en ligne](https://claude.com/docs/office-agents/outlook).",
          ],
        },
        {
          title: "Relancer ce qui attend une réponse",
          paragraphs: [
            "L’agent repère les messages envoyés restés sans réponse, les devis en attente et les factures échues, puis prépare une relance adaptée à l’ancienneté et au destinataire. C’est l’usage le plus rentable pour une PME, décrit dans [l’agent IA d’un artisan](/blog/agent-ia-artisan-devis-relances).",
            "Les relances de premier niveau partent après validation groupée, les litiges et les clients stratégiques restent écrits par une personne.",
          ],
        },
        {
          title: "Extraire les informations vers le CRM ou l’ERP",
          paragraphs: [
            "Une demande de devis reçue en texte libre devient une fiche structurée : nom, société, besoin, quantité, délai. [France Num donne l’exemple d’un e-mail transformé en « nom : Jean Dupont ; quantité produit voulue : 2 » puis stocké dans un tableur ou un CRM](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e).",
            "Cette extraction supprime les copier-coller et fiabilise le suivi commercial. Elle alimente aussi [l’agent IA de prospection](/blog/agent-ia-prospection-commerciale-pme).",
          ],
        },
      ],
    },
    {
      title: "Quelle IA pour Outlook ?",
      paragraphs: [
        "Trois familles d’outils coexistent en 2026, et une PME en combine souvent deux. Le choix dépend de l’hébergement de la messagerie, du niveau d’automatisation souhaité et de ce que l’entreprise accepte de confier à un éditeur.",
      ],
      table: {
        caption: "Trois façons d’utiliser l’IA dans Outlook ou Gmail",
        headers: ["Famille", "Exemples", "Ce qu’elle fait bien", "Limites"],
        rows: [
          ["Assistant intégré à la messagerie", "Copilot dans Outlook, Gemini dans Gmail, Claude pour Outlook", "Tri, brouillons, résumés, agenda, sans quitter la boîte", "Vous lancez chaque action ; pas de traitement automatique entre plusieurs outils"],
          ["Assistant généraliste connecté", "ChatGPT, Claude ou Mistral reliés à Gmail ou Outlook par un connecteur", "Analyser une boîte, préparer des synthèses, tâches planifiées simples", "Contexte à redonner, fiabilité à vérifier, périmètre d’accès large"],
          ["Agent sur mesure", "Workflow no-code ou agent développé pour l’entreprise", "Traiter chaque e-mail reçu, extraire vers le CRM, relancer selon des règles", "Cadrage, connecteurs et validation humaine indispensables"],
        ],
      },
      subsections: [
        {
          title: "Comment mettre Copilot dans Outlook ?",
          paragraphs: [
            "Copilot est disponible dans Outlook pour les boîtes hébergées sur Microsoft 365. [Microsoft indique que Copilot Chat dans Outlook et Teams fait partie de l’expérience de base incluse avec les licences Microsoft 365 éligibles, et que la licence complémentaire Microsoft 365 Copilot donne accès à l’expérience complète](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview).",
            "[La page de l’offre Microsoft 365 Copilot Business affiche 21,84 € HT par utilisateur et par mois en facturation mensuelle, et 15,60 € HT par utilisateur et par mois en engagement annuel](https://www.microsoft.com/fr-fr/microsoft-365/copilot/business). L’administrateur attribue la licence, puis le bouton Copilot apparaît dans les messages.",
          ],
        },
        {
          title: "Claude pour Outlook : ce que fait le complément d’Anthropic",
          paragraphs: [
            "[Anthropic propose Claude pour Outlook, un complément en bêta disponible pour les forfaits Pro, Max, Team et Enterprise, qui fonctionne sur Outlook web, Windows et Mac avec un abonnement Microsoft 365](https://claude.com/docs/office-agents/outlook). Il s’installe depuis Microsoft AppSource ou se déploie par l’administrateur.",
            "[La même documentation précise que Claude n’envoie jamais de courrier ni d’invitation de lui-même, que le complément ne demande pas l’autorisation d’envoi et que chaque brouillon reste non envoyé jusqu’à votre clic](https://claude.com/docs/office-agents/outlook).",
            "Pour les équipes qui veulent interroger leur messagerie depuis Claude plutôt que l’inverse, [Anthropic a ouvert le 16 octobre 2025 un connecteur Microsoft 365 pour les forfaits Team et Enterprise, qui couvre Outlook, Teams, SharePoint et OneDrive](https://claude.com/resources/articles/productivity-platforms).",
          ],
        },
        {
          title: "Gemini dans Gmail pour les entreprises sous Google Workspace",
          paragraphs: [
            "[Google liste les fonctions de Gemini dans Gmail : une boîte de réception IA qui fait ressortir les priorités, des résumés de conversations, un aperçu IA dans la recherche, la rédaction avec « M’aider à écrire » et des réponses suggérées](https://support.google.com/mail/answer/16831098?hl=fr).",
            "[La même page indique que les utilisateurs disposant d’un forfait Google AI ou Google Workspace éligible peuvent accéder à ces fonctionnalités](https://support.google.com/mail/answer/16831098?hl=fr). Pour une PME déjà sous Workspace, c’est le premier pas, sans nouvel outil.",
          ],
        },
      ],
    },
    {
      title: "Quelle IA pour gérer mes mails ?",
      paragraphs: [
        "La bonne réponse dépend de ce que vous attendez. Si vous voulez gagner du temps à titre personnel, l’assistant intégré à votre messagerie suffit, et il se met en place en une journée. Si vous voulez que la boîte contact se traite seule jusqu’au CRM, il faut un agent.",
        "[France Num propose la même progression en trois niveaux : les règles de filtrage de la messagerie pour débuter, un assistant IA intégré ou connecté au niveau intermédiaire, puis une plateforme no-code associée à une IA au niveau avancé](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e).",
        "Le guide précise aussi que [la plupart des plateformes IA n’offrent qu’une automatisation partielle, l’utilisateur restant à l’initiative de chaque traitement](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e). C’est la limite qui pousse une PME vers l’agent sur mesure quand les volumes montent. Nous comparons les deux approches dans [agent IA vs chatbot](/blog/agent-ia-vs-chatbot-difference-pme).",
      ],
      subsections: [
        {
          title: "Quel est le meilleur outil de gestion des emails ?",
          paragraphs: [
            "Il n’existe pas de classement neutre : le meilleur outil est celui qui s’intègre à votre messagerie existante sans ajouter de boîte parallèle. Avant de choisir, vérifiez la possibilité de limiter l’accès à certains dossiers, la conservation des données chez l’éditeur et la présence d’un journal des actions, comme dans notre guide des [outils IA pour PME](/blog/outils-ia-pme).",
          ],
        },
      ],
    },
    {
      title: "Comment gérer ses mails professionnels avec un agent sans perdre le contrôle ?",
      paragraphs: [
        "Le risque principal n’est pas la panne, c’est l’action non voulue : un message envoyé trop vite, un fil transféré au mauvais destinataire. Quatre règles simples l’écartent.",
        "[France Num recommande de privilégier la génération de brouillons relus par un humain avant envoi à une automatisation totale des réponses](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e). C’est la règle numéro un.",
        "[Le même guide décrit l’injection de prompt, où un pirate envoie un mail demandant à l’IA de transmettre des informations, et rappelle qu’un assistant ayant accès aux mails ne devrait pas être autorisé à répondre automatiquement ou ne devrait avoir accès qu’à très peu de données](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e).",
      ],
      bullets: [
        "Règle 1 : l’agent propose, un humain envoie, au moins pour tout message adressé à l’extérieur.",
        "Règle 2 : accès limités à la boîte ou aux dossiers nécessaires, sans droit d’envoi tant que la fiabilité n’est pas mesurée.",
        "Règle 3 : journal de toutes les actions, lisible par quelqu’un qui n’a pas participé au projet.",
        "Règle 4 : exclusion des messages sensibles, par exemple RH, juridique ou santé, du périmètre traité par l’IA.",
      ],
    },
    {
      title: "Comment mettre en place un agent IA ?",
      paragraphs: [
        "La mise en place réussit quand elle part d’une boîte, d’un usage et d’une mesure. Comptez quatre à huit semaines pour un agent sur mesure, une journée pour un assistant intégré.",
      ],
      bullets: [
        "Étape 1 : choisir une boîte à fort volume et faible risque, souvent la boîte contact ou commandes.",
        "Étape 2 : écrire les règles : catégories de tri, ton des réponses, seuils de validation, messages à ne jamais traiter.",
        "Étape 3 : connecter l’agent en lecture seule, puis lui ouvrir les brouillons, jamais l’envoi direct au départ.",
        "Étape 4 : faire tourner l’agent en mode proposition pendant deux à quatre semaines, chaque brouillon relu.",
        "Étape 5 : mesurer le temps de traitement, le délai de première réponse et le taux de corrections, puis décider ce qui passe en automatique.",
        "Étape 6 : élargir à la boîte suivante ou à l’extraction vers le CRM, et revoir les règles chaque trimestre.",
      ],
      subsections: [
        {
          title: "Quelles règles RGPD et AI Act s’appliquent ?",
          paragraphs: [
            "Une boîte mail contient des données personnelles de clients, de fournisseurs et de salariés. Brancher un nouvel outil dessus est un traitement à documenter. [France Num conseille de limiter les transferts de données d’un outil à un autre, de vérifier la conformité de l’outil et de mettre à jour ses conditions générales](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e).",
            "[La Commission européenne indique que le règlement sur l’IA est applicable depuis le 2 août 2026 et que les personnes doivent savoir qu’elles interagissent avec une machine](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Un message envoyé seul par un agent doit donc pouvoir être identifié comme tel. Nos obligations détaillées sont dans [agent IA et RGPD](/blog/agent-ia-rgpd-ai-act-pme).",
          ],
        },
        {
          title: "Quel est le prix d’un agent IA ?",
          paragraphs: [
            "Pour un assistant intégré, le prix est celui de la licence par utilisateur, affiché publiquement par Microsoft, Google ou Anthropic. [France Num situe ce niveau à quelques dizaines d’euros par mois pour l’abonnement à une plateforme d’IA ou la licence d’un outil bureautique intégrant l’IA](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/numerisation-des-processus/automatiser-la-gestion-des-e).",
            "Pour un agent sur mesure, le coût dépend du cadrage, des connecteurs, des appels au modèle et du temps de validation. Nous détaillons ces postes dans [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme) et sur notre page offre.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : une PME de services de 25 personnes sur huit semaines",
      paragraphs: [
        "Le cas suivant est un scénario type, construit pour montrer un rythme réaliste. Les chiffres sont illustratifs et ne proviennent pas d’un client réel de PulseoAI.",
        "Une société de maintenance industrielle reçoit environ 180 e-mails par jour sur sa boîte contact et celles de ses deux chargés d’affaires. Les demandes urgentes se perdent parmi le reste, et la première réponse part en moyenne le lendemain.",
        "Semaines 1 et 2 : activation de l’assistant intégré à Outlook pour les deux chargés d’affaires, règles de tri écrites, mesure du temps passé et du délai de première réponse. Un agent est connecté en lecture seule à la boîte contact.",
        "Semaines 3 à 5 : l’agent trie la boîte contact chaque heure, prépare un brouillon pour les demandes d’intervention et les questions de facturation, et crée une fiche dans le CRM pour chaque demande de devis. Une assistante valide les brouillons deux fois par jour.",
        "Semaines 6 à 8 : les accusés de réception partent seuls, les relances de devis à J+7 sont validées en lot, le délai de première réponse passe en dessous de la demi-journée et les chargés d’affaires traitent leur boîte en une heure au lieu de deux. Les litiges et les demandes RH restent hors périmètre.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [],
      bullets: [
        "Un agent IA pour Outlook trie, résume, rédige des brouillons, relance et extrait les informations vers le CRM, dans la messagerie existante.",
        "Trois familles existent : assistant intégré (Copilot, Gemini, Claude pour Outlook), assistant généraliste connecté, agent sur mesure.",
        "La boîte mail est le premier chantier d’une PME, parce qu’elle porte les devis, les commandes, les réclamations et les relances.",
        "L’agent propose, un humain envoie : c’est la règle qui protège contre les erreurs et les e-mails malveillants.",
        "Commencer par une boîte, écrire les règles, mesurer pendant quatre semaines, puis élargir.",
        "RGPD, transparence de l’AI Act et limitation des accès s’appliquent dès le premier jour.",
      ],
    },
  ],
};

const agentIaRestaurant: ArticleWithTables = {
  slug: "agent-ia-restaurant-reservations-avis",
  title: "Agent IA pour restaurant : réservations, appels, avis et no-show",
  seoTitle: "Agent IA restaurant : usages, limites et règles en France",
  description:
    "Ce qu’un agent IA fait pour un restaurant : appels, réservations, rappels anti no-show, réponses aux avis, limites et règles en France.",
  date: "12 novembre 2026",
  dateModified: "12 novembre 2026",
  readingTime: "12 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA pour restaurant",
    "agent IA restaurant",
    "IA réservation restaurant",
    "agent vocal IA restaurant",
    "no-show restaurant IA",
    "réponse aux avis IA",
    "IA dans la restauration",
    "agent IA PME",
  ],
  intro:
    "Un agent IA pour restaurant décroche les appels pendant le service, prend les réservations, envoie les rappels qui limitent les no-show et prépare les réponses aux avis. Il répond aussi aux questions récurrentes sur la carte, les allergènes ou le parking, à toute heure. Voici ce qu’il sait faire pour un établissement indépendant, où il trébuche encore et quelles règles françaises s’appliquent.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA pour restaurant ?",
    answer:
      "Un agent IA pour restaurant est un programme connecté à votre système de réservation, à votre téléphone et à vos avis en ligne. Il répond aux appels et aux messages, enregistre ou modifie une réservation, envoie les rappels avant le service, prépare les réponses aux avis et répond aux questions sur la carte ou les horaires. Il travaille à toute heure et transfère à l’équipe ce qu’il ne sait pas traiter. Il doit annoncer qu’il est une IA et ne remplace pas l’accueil en salle.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "l’agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "l’agent IA téléphonique", href: "/blog/agent-ia-telephonique-pme" },
  ],
  bodyCta: {
    intro: "Vous perdez des appels pendant le service et les no-show pèsent sur vos soirées ?",
    linkLabel: "Parlons de votre restaurant",
    href: "/contact",
    outro: ", on regarde vos canaux de réservation, vos outils et ce qu’un agent peut prendre en charge en premier.",
  },
  relatedSlugs: [
    "agent-ia-telephonique-pme",
    "agent-ia-sur-mesure-pme",
    "agent-ia-service-client-pme",
    "combien-coute-agent-ia-pme",
  ],
  faqTitle: "FAQ : agent IA pour restaurant",
  faqItems: [
    {
      question: "Un agent IA peut-il prendre les réservations par téléphone ?",
      answer:
        "Oui. Un agent vocal connecté à votre logiciel de réservation comprend la demande, vérifie les disponibilités, enregistre la table et confirme par SMS. Il transfère à l’équipe les demandes inhabituelles, comme un groupe ou une privatisation.",
    },
    {
      question: "L’agent IA remplace-t-il la plateforme de réservation ?",
      answer:
        "Non. Il s’appuie sur elle. La plateforme reste la source des disponibilités et des fiches clients ; l’agent ajoute un canal de prise en charge par téléphone, messagerie ou site, et automatise les rappels et les réponses.",
    },
    {
      question: "Que se passe-t-il si l’agent ne comprend pas un client ?",
      answer:
        "Il doit le dire et proposer une solution : transfert vers un membre de l’équipe, rappel à un horaire précis ou prise de message. Un agent bien réglé ne devine jamais une réservation ou une allergie.",
    },
    {
      question: "Faut-il prévenir les clients qu’ils parlent à une IA ?",
      answer:
        "Oui. Le règlement européen sur l’IA impose d’informer les personnes qu’elles interagissent avec une IA. L’agent l’annonce au début de l’appel ou de la conversation, de façon claire et sans détour.",
    },
    {
      question: "Un petit restaurant indépendant peut-il s’équiper ?",
      answer:
        "Oui, en commençant par le module IA de son logiciel de réservation ou par un agent téléphonique, sur un seul cas d’usage. Un agent sur mesure vient ensuite, quand plusieurs outils doivent être reliés.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA pour restaurant ?",
      paragraphs: [
        "Un agent IA pour restaurant est un programme qui comprend une demande en langage naturel, consulte vos outils et agit dans un cadre défini. Il prend une réservation, modifie un horaire, envoie un rappel ou prépare une réponse à un avis.",
        "La différence avec un simple chatbot tient à l’action. Le chatbot répond à partir d’un script ; l’agent consulte le plan de salle, enregistre la table et prévient la cuisine d’une allergie signalée. Nous détaillons cette distinction dans [agent IA vs chatbot](/blog/agent-ia-vs-chatbot-difference-pme).",
        "[Anthropic distingue les workflows, où les étapes sont prédéfinies dans le code, des agents, où le modèle dirige lui-même ses actions et ses outils](https://www.anthropic.com/engineering/building-effective-agents). Dans un restaurant, les deux coexistent : un rappel automatique avant le service est un workflow, une conversation de réservation est un agent.",
      ],
      bullets: [
        "Il décroche les appels et les messages quand l’équipe est en service",
        "Il lit et écrit dans le logiciel de réservation, jamais à côté",
        "Il transfère à un humain tout ce qui sort de son périmètre",
        "Il annonce qu’il est une IA dès le début de l’échange",
      ],
    },
    {
      title: "Quelle est la meilleure IA pour un restaurant ?",
      paragraphs: [
        "La meilleure IA pour un restaurant est celle qui s’intègre à votre logiciel de réservation et traite d’abord le problème qui vous coûte le plus : appels manqués, no-show ou avis sans réponse. Il n’existe pas de solution universelle, mais trois familles.",
        "La première famille regroupe les modules IA des plateformes de réservation, qui répondent aux appels et aux avis directement dans l’outil. La deuxième est l’assistant généraliste, ChatGPT, Mistral ou Claude, utile pour rédiger et analyser mais qui n’agit pas seul.",
        "La troisième famille est l’agent sur mesure, construit sur vos outils et vos règles, décrit dans notre guide de [l’agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme). Elle convient aux groupes de plusieurs établissements ou aux restaurants qui relient réservation, caisse, téléphonie et avis.",
      ],
      table: {
        caption: "Trois familles d’IA pour un restaurant indépendant ou un petit groupe",
        headers: ["Famille", "Ce qu’elle fait", "Pour qui", "Limite principale"],
        rows: [
          ["Module IA du logiciel de réservation", "Répond aux appels, confirme les tables, propose des réponses aux avis", "Restaurant indépendant déjà équipé d’une plateforme", "Limité aux fonctions prévues par l’éditeur"],
          ["Assistant généraliste (ChatGPT, Mistral, Claude)", "Rédige réponses aux avis, menus, messages, analyse des commentaires", "Toute équipe, pour gagner du temps sur l’écrit", "N’agit pas dans vos outils, demande une relecture"],
          ["Agent sur mesure", "Relie téléphone, réservation, caisse, avis et messagerie avec vos règles", "Groupes, restaurants à forte activité téléphonique", "Mise en place et suivi à prévoir"],
        ],
      },
      subsections: [
        {
          title: "Agent IA ou chatbot de réservation : quelle différence pour un restaurant ?",
          paragraphs: [
            "Un chatbot de réservation suit un formulaire : date, heure, nombre de couverts. Il bloque dès que le client demande une table en terrasse pour un anniversaire avec une poussette, ce qu’un agent comprend et traite.",
            "L’agent sait aussi dire non. Si la salle est complète, il propose un autre créneau ou une liste d’attente, puis consigne la demande. Le chatbot, lui, renvoie souvent vers le téléphone, que personne ne décroche pendant le service.",
          ],
        },
      ],
    },
    {
      title: "Comment utiliser l’IA dans la restauration ?",
      paragraphs: [
        "L’IA s’utilise dans la restauration sur cinq postes concrets : les appels et les réservations, la lutte contre les no-show, les avis clients, les questions récurrentes et l’organisation interne. Chaque poste peut démarrer seul, avec un outil que vous avez déjà.",
        "[France Num rappelle que 16 % des entreprises de l’hôtellerie-restauration ont recours à l’IA générative, contre 22 % pour l’ensemble des secteurs, et que 10 % ont investi dans un assistant de type chatbot](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/lia-generative-pour). La marge de progression est donc large pour un établissement qui s’organise.",
      ],
      subsections: [
        {
          title: "Répondre aux appels et prendre les réservations pendant le service",
          paragraphs: [
            "Le premier usage est le téléphone. Entre 12 h et 14 h, personne ne décroche, et le client appelle le restaurant suivant. Un agent vocal répond, vérifie les disponibilités dans votre logiciel et confirme la table par SMS.",
            "Il gère aussi les modifications et les annulations, qui libèrent des places pour d’autres clients. Les demandes de groupe, de privatisation ou de menu spécial sont transférées à l’équipe avec un résumé. Le fonctionnement détaillé est dans notre article sur [l’agent IA téléphonique pour PME](/blog/agent-ia-telephonique-pme).",
          ],
        },
        {
          title: "Réduire les no-show avec des rappels et une liste d’attente",
          paragraphs: [
            "[Selon Économie Matin, qui cite les dirigeants de Zenchef et de TheFork, environ 10 % des réservations ne sont pas honorées en France, 70 % des restaurants sont concernés et les pertes atteignent jusqu’à 15 % du chiffre d’affaires pour certains établissements](https://www.economiematin.fr/reservation-non-honoree-restaurant-thefork-ia).",
            "[Le même article indique que les rappels par e-mail et SMS réduisent les no-show de 30 % selon TheFork, et qu’un algorithme attribue à chaque client un score de risque qui déclenche rappels et empreinte bancaire](https://www.economiematin.fr/reservation-non-honoree-restaurant-thefork-ia).",
            "Un agent IA va un cran plus loin : il envoie le rappel, lit la réponse du client, annule la table si besoin et propose aussitôt le créneau à la liste d’attente. Chaque place libérée est remise en vente sans intervention de l’équipe.",
          ],
          bullets: [
            "Rappel la veille avec demande de confirmation en un mot",
            "Relance le jour même pour les tables de six couverts et plus",
            "Annulation enregistrée et créneau proposé à la liste d’attente",
            "Signalement des clients absents à répétition, selon vos règles",
          ],
        },
        {
          title: "Répondre aux avis Google et TripAdvisor sans y passer ses soirées",
          paragraphs: [
            "[France Num indique que 44 % des professionnels de l’hôtellerie qui utilisent l’IA s’en servent pour analyser les avis en ligne, et 74 % pour générer du contenu, selon une étude de l’UMIH](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/lia-generative-pour).",
            "Un agent lit chaque nouvel avis, repère le point critique, attente, bruit, plat froid, et prépare une réponse personnalisée dans le ton de la maison. Le restaurateur relit, ajuste et publie. Les avis négatifs sensibles restent toujours validés par un humain.",
            "Les avis nourrissent aussi votre visibilité dans les moteurs IA. Un restaurant bien noté, avec des réponses régulières, a plus de chances d’être recommandé, comme nous l’expliquons dans notre page GEO pour l’hôtellerie et la restauration.",
          ],
        },
        {
          title: "Répondre aux questions sur la carte, les allergènes et les horaires",
          paragraphs: [
            "Les mêmes questions reviennent chaque jour : terrasse chauffée, menu enfant, options sans gluten, parking, chien accepté. Un agent connecté à une base de connaissances répond sur le site, par WhatsApp ou par téléphone, sans mobiliser la salle.",
            "[France Num cite une étude Quicktext selon laquelle les établissements équipés d’assistants de ce type enregistrent une hausse de satisfaction client de 10 à 15 points](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/lia-generative-pour). Sur les allergènes, l’agent répond à partir de votre fiche validée et renvoie au chef en cas de doute.",
            "Cette couche de service client est la même que pour toute PME. Nous décrivons les garde-fous et les scripts de transfert dans [l’agent IA pour le service client](/blog/agent-ia-service-client-pme).",
          ],
        },
        {
          title: "Aider le planning, les achats et la communication",
          paragraphs: [
            "Hors salle, l’IA aide à préparer les plannings à partir des disponibilités de l’équipe, à comparer des devis fournisseurs et à rédiger les publications pour une soirée spéciale. [France Num décrit six cas d’usage de ce type, avec les prompts à utiliser](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/lia-generative-pour).",
            "Ces usages passent souvent par un assistant généraliste, sans agent. Ils ne demandent qu’une règle : aucune donnée personnelle de client ou de salarié dans un outil grand public, et une relecture avant toute publication.",
          ],
        },
      ],
    },
    {
      title: "Pourquoi les restaurants s’équipent maintenant ?",
      paragraphs: [
        "Les restaurants s’équipent parce que le téléphone, les avis et les réservations en ligne saturent des équipes déjà réduites, et parce que la découverte des établissements bascule vers les assistants IA. Deux mouvements qui se renforcent.",
        "[D’après l’étude de l’UMIH relayée par France Num, 76 % des hôteliers qui utilisent l’IA générative constatent un gain de temps, 54 % une meilleure communication et 51 % une efficacité opérationnelle accrue](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/comprendre-et-adopter-lia/lia-generative-pour).",
        "[OpenTable explique que son assistant Concierge répond aux questions des clients sur les profils de plus de 70 000 restaurants partenaires, que la plateforme a été le premier partenaire restauration de l’agent Operator d’OpenAI, et que son partenariat avec Perplexity affiche les disponibilités en temps réel dans les réponses](https://www.opentable.fr/restaurant-solutions/resources/best-restaurant-ai-tools/).",
        "Autrement dit, vos futurs clients demandent déjà à ChatGPT ou à Perplexity « un italien chaleureux près de la gare ». Être réservable depuis ces réponses devient un canal à part entière, décrit dans notre guide sur le [référencement local dans ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville).",
      ],
      bullets: [
        "Côté exploitation : moins d’appels perdus, moins de no-show, des avis traités",
        "Côté acquisition : des assistants IA qui recommandent et réservent",
        "Côté équipe : du temps rendu à la salle et à la cuisine",
      ],
    },
    {
      title: "Où trouver des agents IA ?",
      paragraphs: [
        "On trouve des agents IA pour restaurant à trois endroits : dans votre logiciel de réservation, chez les éditeurs spécialisés en téléphonie ou en avis, et chez les agences qui construisent un agent sur mesure relié à vos outils.",
        "Commencez par votre plateforme actuelle. Zenchef, TheFork, OpenTable ou votre logiciel de caisse proposent souvent un module d’appels IA, de réponse aux avis ou de rappels. Il s’active en quelques jours et ne demande aucun développement.",
        "Si vos besoins dépassent ces modules, un prestataire relie l’ensemble. Notre guide pour [choisir une agence d’agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) liste les questions à poser, et notre page [agents IA pour PME](/agents-ia) décrit notre façon de travailler.",
      ],
      bullets: [
        "Module IA de la plateforme de réservation : le plus rapide à activer",
        "Éditeur spécialisé : agent vocal, gestion des avis, messagerie",
        "Agence : agent sur mesure quand plusieurs outils doivent dialoguer",
      ],
    },
    {
      title: "Quel est le tarif d’un agent IA ?",
      paragraphs: [
        "Le tarif d’un agent IA pour restaurant dépend de trois choses : le canal couvert, téléphone, messagerie ou avis, le volume mensuel de conversations et le niveau d’intégration avec vos outils. Un module de plateforme se paie à l’abonnement, un agent sur mesure se chiffre en projet puis en suivi.",
        "Avant de comparer des prix, comparez ce qui est inclus : minutes d’appel, nombre de réservations, connexion au logiciel, transfert vers un humain, journal des conversations. Deux offres au même tarif peuvent couvrir des périmètres très différents.",
        "Nous détaillons les modèles de facturation, les coûts cachés et les questions à poser dans [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme). Le bon repère reste le coût d’un appel manqué ou d’une table vide un samedi soir.",
      ],
    },
    {
      title: "Quelles règles respecter en France pour un agent IA en restauration ?",
      paragraphs: [
        "Un agent IA qui parle à vos clients relève de deux textes : le RGPD, dès qu’il traite un nom, un téléphone ou une allergie, et le règlement européen sur l’IA, qui impose la transparence. Le droit de la consommation continue de s’appliquer.",
        "[France Num précise que les obligations de transparence de l’article 50 du règlement européen sur l’IA s’appliquent depuis le 2 août 2026 : si vous utilisez une IA qui échange avec vos clients, ceux-ci doivent être informés qu’ils interagissent avec une IA](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/regles-juridiques-ia-commercants-artisans).",
        "[La Commission européenne formule la même règle : lorsqu’un système d’IA comme un chatbot est utilisé, les personnes doivent savoir qu’elles interagissent avec une machine](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Dans un restaurant, l’agent l’annonce dès la première phrase de l’appel.",
        "[La même fiche France Num rappelle que vous restez responsable des informations erronées produites par l’IA, par exemple une mauvaise recommandation ou une erreur de tarification, vis-à-vis du consommateur](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/regles-juridiques-ia-commercants-artisans). Une allergie mal renseignée engage donc le restaurant, pas l’outil.",
      ],
      bullets: [
        "Annonce claire de l’IA au début de chaque appel ou conversation",
        "Information des clients sur les données collectées et leur durée de conservation",
        "Fiche allergènes validée par le chef, jamais improvisée par l’agent",
        "Journal des conversations conservé pour vérifier et corriger",
      ],
      subsections: [
        {
          title: "Quelles données un agent de réservation peut-il traiter ?",
          paragraphs: [
            "Le strict nécessaire : nom, téléphone, date, nombre de couverts, demande particulière. Une allergie est une donnée de santé, à traiter avec prudence et à ne pas conserver au-delà du service. Le cadre complet est dans notre article [agent IA, RGPD et AI Act](/blog/agent-ia-rgpd-ai-act-pme).",
          ],
        },
      ],
    },
    {
      title: "Comment mettre en place un agent IA dans son restaurant ?",
      paragraphs: [
        "La mise en place suit six étapes, du cas d’usage prioritaire au suivi hebdomadaire. [Anthropic conseille de chercher la solution la plus simple possible et de n’ajouter de la complexité que lorsqu’elle améliore nettement les résultats](https://www.anthropic.com/engineering/building-effective-agents). Un restaurant commence donc par un seul canal.",
      ],
      bullets: [
        "1. Mesurer une semaine : appels manqués, no-show, avis sans réponse, questions répétées",
        "2. Choisir un seul cas d’usage, souvent le téléphone pendant le service",
        "3. Écrire les règles : horaires, créneaux, taille maximale de groupe, ce qui est transféré",
        "4. Connecter l’agent au logiciel de réservation et tester en interne pendant une semaine",
        "5. Ouvrir au public avec annonce de l’IA et relecture quotidienne des conversations",
        "6. Ajouter un canal par mois : rappels, avis, messagerie, puis mesurer à nouveau",
      ],
      subsections: [
        {
          title: "Quelles erreurs éviter au démarrage ?",
          paragraphs: [
            "La première erreur est de laisser l’agent inventer : une disponibilité, un plat, une allergie. La seconde est de l’ouvrir sans transfert humain prévu. La troisième est de ne jamais relire ses conversations, alors que c’est là que se corrigent le ton et les règles.",
            "Évitez aussi de brancher cinq canaux le premier mois. Un agent qui gère bien le téléphone vaut mieux qu’un agent moyen partout. Notre offre démarre toujours par un audit des flux avant tout déploiement.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : une brasserie de 60 couverts qui perd des appels",
      paragraphs: [
        "Le scénario suivant est illustratif : il montre une progression plausible, pas un résultat garanti. Une brasserie de 60 couverts, 9 salariés, reçoit la plupart de ses appels entre 11 h 30 et 14 h, quand personne ne peut décrocher. Les avis Google s’accumulent sans réponse.",
        "Semaines 1 et 2 : relevé des appels manqués et des no-show, activation de l’agent vocal du logiciel de réservation sur le créneau du midi, rédaction des règles de transfert et de la fiche allergènes validée par le chef.",
        "Semaines 3 à 5 : rappels automatiques la veille avec confirmation, liste d’attente activée, agent de réponse aux avis en relecture par la responsable de salle. Ajustement du ton après lecture des conversations.",
        "Semaines 6 à 8 : la majorité des appels du midi sont pris en charge sans intervention, les no-show du week-end reculent, chaque avis reçoit une réponse sous 48 heures. L’équipe garde la main sur les groupes et les réclamations.",
      ],
      bullets: [
        "Les premiers gains viennent du téléphone, sur le créneau le plus chargé",
        "Les rappels et la liste d’attente produisent un effet dès la troisième semaine",
        "La relecture quotidienne reste nécessaire pendant tout le déploiement",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Un agent IA pour restaurant ne remplace pas l’accueil, il protège le service. Voici l’essentiel avant de choisir un outil ou un prestataire.",
      ],
      bullets: [
        "Un agent agit dans vos outils : réservation, rappels, avis, questions ; un chatbot ne fait que répondre",
        "Commencez par le téléphone pendant le service, puis ajoutez les rappels anti no-show et les avis",
        "Le module IA de votre plateforme de réservation suffit souvent au départ ; l’agent sur mesure vient quand plusieurs outils doivent dialoguer",
        "Annoncez l’IA dès la première phrase, limitez les données collectées et validez vous-même les allergènes",
        "Relisez les conversations chaque jour le premier mois et mesurez appels pris, no-show et avis traités",
        "Un [audit de vos flux](/contact) fixe le point de départ, et [nos agents IA pour PME](/agents-ia) couvrent la mise en place",
      ],
    },
  ],
};

const schemaOrganization: ArticleWithTables = {
  slug: "schema-org-organization-baliser-entreprise",
  title: "Schema.org Organization : le balisage de votre entreprise",
  seoTitle: "Balisage Organization Schema.org : guide entreprise 2026",
  description:
    "Balisage Schema.org Organization pour une entreprise : utilité, Organization ou LocalBusiness, propriétés, SIREN, sameAs, tests et erreurs.",
  date: "17 novembre 2026",
  dateModified: "6 décembre 2026",
  readingTime: "11 min",
  category: "Technique",
  articleSection: "Technique",
  keywords: [
    "schema.org organization",
    "schema organisation",
    "balisage Organization",
    "schema corporation",
    "Organization ou LocalBusiness",
    "données structurées entreprise",
    "JSON-LD Organization",
    "sameAs schema.org",
    "entité de marque",
  ],
  intro:
    "Le balisage Schema.org Organization est la carte d’identité de votre entreprise pour Google, Bing et les moteurs IA. Il dit, dans un format que les machines lisent sans ambiguïté, qui vous êtes, où vous êtes et par quels profils officiels vous reconnaître. Voici comment le choisir, le remplir, le placer et le tester, sans jargon de développeur.",
  quickAnswer: {
    question: "Qu’est-ce que le balisage Schema.org Organization ?",
    answer:
      "Le balisage Schema.org Organization est un bloc de données structurées, le plus souvent en JSON-LD, qui décrit une entreprise ou une organisation : nom officiel, URL, logo, description, adresse, contact, date de création, identifiants comme le SIREN et profils officiels via sameAs. Placé sur la page d’accueil ou la page À propos, il aide Google à distinguer votre entité, à afficher votre logo et votre fiche info, et donne aux moteurs IA une source fiable pour vous décrire. LocalBusiness en est le sous-type pour un établissement physique.",
  },
  contextualLinks: [
    { label: "le guide complet Schema.org", href: "/blog/schema-org-guide-complet-geo" },
    { label: "tester son balisage Schema.org", href: "/blog/tester-balisage-schema-org-validateur" },
    { label: "se référencer sur ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
    { label: "les sources citées par les IA", href: "/blog/sources-citees-ia-site-ne-suffit-pas" },
  ],
  relatedSlugs: [
    "schema-org-guide-complet-geo",
    "tester-balisage-schema-org-validateur",
    "sources-citees-ia-site-ne-suffit-pas",
    "geo-local-guide-entreprises",
  ],
  faqTitle: "FAQ : balisage Schema.org Organization",
  faqItems: [
    {
      question: "Le balisage Organization est-il obligatoire pour être référencé ?",
      answer:
        "Non. Un site sans balisage est indexé et classé normalement. Le balisage Organization lève les ambiguïtés sur votre identité, facilite l’affichage du logo et de la fiche info, et donne aux moteurs IA une description fiable. C’est un levier de clarté, pas une condition d’indexation.",
    },
    {
      question: "Faut-il choisir Organization ou LocalBusiness ?",
      answer:
        "Organization décrit l’entreprise comme entité juridique et de marque. LocalBusiness décrit un lieu physique qui reçoit des clients, avec adresse, horaires et zone desservie. Une entreprise avec un établissement peut utiliser LocalBusiness, ou un sous-type plus précis, et le relier à l’Organization qui la détient.",
    },
    {
      question: "Peut-on mettre le balisage Organization sur toutes les pages ?",
      answer:
        "Le bloc complet a sa place sur la page d’accueil ou la page À propos. Sur les autres pages, on se contente de désigner l’organisation comme éditeur, via une référence courte à son identifiant, sans répéter l’intégralité des propriétés.",
    },
    {
      question: "Combien de temps avant de voir un effet ?",
      answer:
        "Google relit la page à sa prochaine exploration, souvent en quelques jours, et peut mettre plusieurs semaines à répercuter le logo ou la fiche info. Les moteurs IA qui s’appuient sur l’index de recherche suivent le même rythme. Le test d’URL dans la Search Console confirme que le balisage est lu.",
    },
    {
      question: "Un plugin WordPress suffit-il pour le balisage Organization ?",
      answer:
        "Souvent, oui, pour le socle : nom, logo, URL, profils sociaux. Les plugins SEO courants génèrent un bloc Organization à partir de leurs réglages. Il faut ensuite vérifier le résultat dans un validateur et compléter ce que le plugin ne gère pas, comme les identifiants d’entreprise ou le lien entre siège et établissements.",
    },
  ],
  sections: [
    {
      title: "Ce que décrit le balisage Organization",
      paragraphs: [
        "Le balisage Schema.org Organization est une fiche descriptive de votre entreprise, écrite dans le vocabulaire Schema.org et insérée dans le code de votre site. Les moteurs de recherche et les IA la lisent pour identifier votre entité sans deviner.",
        "Schema.org est le vocabulaire commun des données structurées sur le web. [Le site Schema.org indique que son vocabulaire compte aujourd’hui 826 types et 1 540 propriétés](https://schema.org/docs/schemas.html), et Organization est l’un des types les plus utilisés par les entreprises.",
        "[Schema.org précise que ce vocabulaire est né d’une initiative des entreprises fondatrices Google, Microsoft, Yahoo et Yandex, puis s’est ouvert à la communauté du web](https://schema.org/docs/about.html). C’est ce qui en fait un standard lu par tous les moteurs, et non une spécificité de Google.",
        "Concrètement, le bloc prend la forme d’un script JSON-LD dans l’en-tête de la page. Notre [guide complet Schema.org](/blog/schema-org-guide-complet-geo) place ce type parmi les autres balisages utiles.",
      ],
      bullets: [
        "Un type : Organization, ou un sous-type comme LocalBusiness, Corporation ou ProfessionalService",
        "Des propriétés : nom, URL, logo, description, adresse, contact, identifiants, profils",
        "Un format : JSON-LD, recommandé par Google, lisible sans toucher au HTML visible",
      ],
    },
    {
      title: "À quoi sert le balisage Organization pour une entreprise ?",
      paragraphs: [
        "Le balisage Organization sert à lever toute ambiguïté sur votre identité : quelle entreprise édite ce site, sous quel nom exact, avec quel logo, quelles coordonnées et quels profils officiels.",
        "[Google explique que l’ajout de données structurées Organization à la page d’accueil l’aide à comprendre les informations administratives de l’entreprise et à la distinguer dans les résultats, certaines propriétés servant en coulisses à différencier les organisations et d’autres influençant le logo affiché et la fiche info](https://developers.google.com/search/docs/appearance/structured-data/organization?hl=fr).",
        "[Google indique aussi s’appuyer sur les données structurées trouvées sur le web pour recueillir des informations sur le monde en général, par exemple les personnes, les livres ou les entreprises incluses dans le balisage](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=fr).",
        "Pour une PME, l’enjeu est simple : un nom d’entreprise mal orthographié, deux adresses contradictoires ou un logo introuvable, et le moteur hésite.",
      ],
      subsections: [
        {
          title: "Le balisage Organization aide-t-il à être cité par ChatGPT et les IA ?",
          paragraphs: [
            "Il y contribue, sans garantie. Les réponses des moteurs IA peuvent s’appuyer sur des sources tierces. Une entité clairement identifiée, avec un nom, une adresse et des profils cohérents, est plus facile à retenir et à décrire correctement.",
            "Il faut rester honnête sur le périmètre. [Google écrit que les bonnes pratiques SEO restent pertinentes pour les Aperçus IA et le Mode IA, qu’aucune optimisation spéciale n’est requise, et qu’il n’est pas nécessaire d’ajouter de données structurées Schema.org particulières pour y apparaître](https://developers.google.com/search/docs/appearance/ai-features?hl=fr). Le balisage est une aide à la compréhension, pas un sésame.",
            "Être décrit correctement par ces outils devient un sujet pour l’entreprise.",
          ],
        },
      ],
    },
    {
      title: "Schema Organization ou LocalBusiness : lequel choisir ?",
      paragraphs: [
        "Organization décrit l’entreprise en tant qu’entité : sa raison sociale, sa marque, son site. LocalBusiness, qui est un sous-type d’Organization, décrit un lieu physique où cette entreprise reçoit des clients : un magasin, un cabinet, une agence, un restaurant.",
        "La règle pratique tient en une question : des clients viennent-ils dans vos locaux ? Si oui, votre établissement mérite un LocalBusiness, avec adresse, horaires, téléphone et zone desservie. Si non, par exemple pour un éditeur de logiciel ou une boutique en ligne sans magasin, Organization suffit.",
        "[La documentation Google sur LocalBusiness rend la propriété address obligatoire pour ce type, et recommande d’inclure autant de propriétés que possible pour améliorer le résultat proposé aux utilisateurs](https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=fr). À l’inverse, [pour Organization, Google précise qu’aucune propriété n’est obligatoire et recommande d’ajouter celles qui sont pertinentes](https://developers.google.com/search/docs/appearance/structured-data/organization?hl=fr).",
        "Une entreprise à plusieurs établissements combine les deux : un bloc Organization pour le siège et la marque, puis un LocalBusiness par établissement, chacun relié à l’Organization par la propriété parentOrganization.",
      ],
      table: {
        caption: "Organization ou LocalBusiness : repères de choix",
        headers: ["Situation", "Type recommandé", "Propriétés clés", "Page d’accueil"],
        rows: [
          ["Entreprise sans accueil du public (SaaS, conseil à distance, e-commerce pur)", "Organization, ou OnlineStore pour une boutique", "name, url, logo, description, sameAs, identifiants", "Bloc Organization complet"],
          ["Un établissement qui reçoit des clients", "LocalBusiness ou sous-type (Dentist, Restaurant, Plumber)", "address, telephone, openingHoursSpecification, geo", "Bloc LocalBusiness, qui hérite d’Organization"],
          ["Siège plus plusieurs établissements", "Organization pour le siège, LocalBusiness par lieu", "parentOrganization, @id partagés, address par lieu", "Organization sur l’accueil, LocalBusiness sur chaque page locale"],
          ["Profession réglementée ou service sur rendez-vous", "ProfessionalService, ou le sous-type métier s’il existe", "address, areaServed, telephone, sameAs", "Un seul bloc, sur l’accueil ou la page À propos"],
        ],
      },
      subsections: [
        {
          title: "Corporation, ProfessionalService, OnlineStore : quel sous-type ?",
          paragraphs: [
            "Corporation désigne une société au sens juridique ; il est utile pour un groupe ou une société cotée, moins pour une PME. ProfessionalService convient à un cabinet, une agence ou un prestataire de services. OnlineStore cible une boutique en ligne et accepte les conditions de livraison et de retour.",
            "[Google recommande d’utiliser le sous-type Schema.org d’Organization le plus spécifique qui corresponde à votre organisation](https://developers.google.com/search/docs/appearance/structured-data/organization?hl=fr). En cas de doute, un sous-type juste vaut mieux qu’un sous-type flatteur : un plombier déclare Plumber, pas Corporation.",
          ],
        },
      ],
    },
    {
      title: "Quelles propriétés renseigner dans le balisage Organization ?",
      paragraphs: [
        "Les propriétés à renseigner sont celles qui identifient l’entreprise sans ambiguïté et que vos autres supports confirment : nom officiel, URL, logo, description, adresse, contact, date de création, nombre de salariés, identifiants et profils. Toutes doivent correspondre à ce que le site affiche.",
        "[Dans sa liste de propriétés recommandées, Google cite notamment address, alternateName, contactPoint, description, email, foundingDate, iso6523Code, logo, numberOfEmployees et sameAs, et précise que plus vous fournissez de propriétés, plus le résultat proposé aux utilisateurs sera de bonne qualité](https://developers.google.com/search/docs/appearance/structured-data/organization?hl=fr).",
        "Le piège classique est de remplir pour remplir. Une description de trois lignes qui reprend la page À propos vaut mieux qu’un paragraphe marketing, et un numéro de téléphone au format international vaut mieux que trois numéros dont un obsolète.",
      ],
      table: {
        caption: "Les propriétés Organization les plus utiles pour une PME française",
        headers: ["Propriété", "Ce qu’on y met", "Pourquoi c’est utile"],
        rows: [
          ["name et alternateName", "Raison sociale exacte, puis nom commercial ou sigle", "Évite la confusion avec un homonyme"],
          ["url et logo", "URL canonique du site, logo en image carrée ou rectangulaire bien visible", "Logo affiché dans les résultats et la fiche info"],
          ["description", "Deux ou trois phrases factuelles : activité, clients, zone", "Sert de description de référence aux moteurs et aux IA"],
          ["address et contactPoint", "Adresse postale complète, téléphone avec indicatif, e-mail de contact", "Cohérence avec la fiche d’établissement Google"],
          ["foundingDate et numberOfEmployees", "Date de création au format AAAA-MM-JJ, effectif ou fourchette", "Signaux d’ancienneté et de taille"],
          ["iso6523Code, vatID", "SIREN ou SIRET préfixé, numéro de TVA intracommunautaire", "Identifiants officiels, sans équivoque"],
          ["sameAs", "Liens vers vos profils officiels : LinkedIn, fiche Wikidata, annuaires de référence", "Relie l’entité à ses autres traces sur le web"],
        ],
      },
      subsections: [
        {
          title: "Faut-il indiquer son SIREN ou son numéro de TVA ?",
          paragraphs: [
            "Oui, c’est le moyen le plus sûr de désigner votre entreprise sans confusion possible. [Google recommande d’utiliser la propriété iso6523Code, composée d’un préfixe ICD qui désigne le système d’identification suivi de l’identifiant lui-même, et propose vatID pour le numéro de TVA](https://developers.google.com/search/docs/appearance/structured-data/organization?hl=fr).",
            "[Dans la liste officielle des codes ICD publiée par Peppol, le préfixe 0002 correspond au répertoire SIRENE et le préfixe 0009 au code SIRET](https://docs.peppol.eu/poacc/billing/3.0/codelist/ICD/). Un SIREN se déclare donc sous la forme 0002: suivi des neuf chiffres, et un SIRET sous la forme 0009: suivi des quatorze chiffres.",
          ],
        },
        {
          title: "À quoi sert la propriété sameAs ?",
          paragraphs: [
            "La propriété sameAs relie votre bloc Organization aux pages qui parlent officiellement de vous ailleurs : profil LinkedIn de l’entreprise, page Facebook, fiche Wikidata, annuaire professionnel de référence. Le moteur comprend que toutes ces traces désignent la même entité.",
            "Choisissez des profils actifs et cohérents avec le site : même nom, même adresse, même logo. Une fiche Wikidata n’est pertinente que si votre entreprise est documentée par des tiers : [Wikidata réserve ses entrées aux entités clairement identifiables qui peuvent être décrites à partir de références sérieuses et publiquement disponibles](https://www.wikidata.org/wiki/Wikidata:Notability).",
            "C’est aussi là que le balisage rejoint la stratégie de sources : des informations cohérentes sur des sites tiers renforcent ce que votre site affirme.",
          ],
        },
      ],
    },
    {
      title: "Où placer le balisage Organization sur son site ?",
      paragraphs: [
        "Le bloc complet se place sur la page d’accueil, ou sur la page qui décrit l’entreprise, comme la page À propos. [Google recommande de placer ces informations sur la page d’accueil ou sur une page décrivant l’organisation](https://developers.google.com/search/docs/appearance/structured-data/organization?hl=fr).",
        "Sur les autres pages, l’organisation apparaît comme éditeur ou auteur des contenus, via une référence courte. Un article de blog porte un balisage Article ou BlogPosting dont la propriété publisher pointe vers l’Organization, sans recopier l’adresse et les identifiants.",
        "Techniquement, le JSON-LD se loge dans l’en-tête HTML ou en fin de page, selon votre CMS. Sous WordPress, les extensions SEO génèrent le bloc à partir de leurs réglages ; sur un site sur mesure, le développeur l’intègre dans le gabarit de la page d’accueil.",
      ],
      bullets: [
        "Page d’accueil ou page À propos : bloc Organization complet",
        "Pages de contenu : référence courte à l’Organization comme publisher",
        "Pages d’établissement : LocalBusiness relié à l’Organization",
      ],
      subsections: [
        {
          title: "Faut-il relier Organization, WebSite et WebPage avec des @id ?",
          paragraphs: [
            "C’est une bonne pratique qui simplifie la lecture par les moteurs. Chaque entité reçoit un identifiant stable, par exemple l’URL du site suivie de #organization, et les autres blocs y font référence au lieu de répéter les propriétés.",
            "Le bénéfice est la cohérence : une seule source de vérité pour le nom et le logo, répercutée sur toutes les pages.",
          ],
        },
      ],
    },
    {
      title: "Comment tester son balisage Organization ?",
      paragraphs: [
        "On teste un balisage Organization en trois temps : validation de la syntaxe, lecture par Google, puis contrôle dans la Search Console après indexation.",
        "Le [Schema Markup Validator](https://validator.schema.org/) vérifie que le JSON-LD est bien formé et que les propriétés existent dans le vocabulaire. Le [test des résultats enrichis de Google](https://search.google.com/test/rich-results) montre ce que Google détecte sur la page, avec les erreurs et les avertissements. Notre article [tester son balisage Schema.org](/blog/tester-balisage-schema-org-validateur) compare ces outils en détail.",
        "[Google conseille de valider le code avec l’outil de test des résultats enrichis, de corriger les erreurs critiques, puis de déployer quelques pages et d’utiliser l’outil d’inspection d’URL pour voir comment Google lit la page](https://developers.google.com/search/docs/appearance/structured-data/organization?hl=fr).",
      ],
      bullets: [
        "1. Valider la syntaxe dans le Schema Markup Validator",
        "2. Vérifier la détection dans le test des résultats enrichis",
        "3. Publier, puis inspecter l’URL dans la Search Console",
        "4. Relire tous les trimestres : adresse, téléphone, effectif, profils",
      ],
    },
    {
      title: "Quelles erreurs éviter avec le balisage Organization ?",
      paragraphs: [
        "Les erreurs les plus fréquentes ne sont pas techniques : elles tiennent à des informations fausses, contradictoires ou invisibles. Un balisage impeccable qui annonce une adresse différente de celle du pied de page fait plus de mal qu’une absence de balisage.",
        "[Google demande que les données structurées correspondent au texte visible sur la page](https://developers.google.com/search/docs/appearance/ai-features?hl=fr). Tout ce que vous déclarez dans le bloc doit se retrouver quelque part sur le site, lisible par un visiteur. Notre [guide du fichier llms.txt](/blog/llms-txt-guide-pratique) explique pourquoi ce balisage passe avant tout fichier texte destiné aux IA.",
        "Vient ensuite la tentation d’en mettre trop : des avis dans Organization alors qu’ils relèvent du produit ou de l’établissement, dix profils sameAs dont la moitié sont vides, un sous-type prestigieux qui ne correspond pas à l’activité.",
      ],
      bullets: [
        "Adresse, téléphone ou nom différents du site ou de la fiche d’établissement",
        "Logo en lien cassé, ou image trop petite pour être exploitée",
        "Bloc Organization complet copié sur toutes les pages, sans identifiant commun",
        "Profils sameAs abandonnés ou ne correspondant pas à l’entreprise",
        "Sous-type choisi pour l’image plutôt que pour l’exactitude",
        "Balisage jamais relu après un déménagement ou un changement de nom",
      ],
    },
    {
      title: "Scénario illustratif : un cabinet d’expertise comptable de 15 personnes",
      paragraphs: [
        "Le scénario suivant est illustratif : il montre une progression plausible sur huit semaines, pas un résultat garanti. Un cabinet d’expertise comptable de 15 personnes, deux bureaux dans la même région, constate que Google affiche un ancien logo et qu’un assistant IA le confond avec un cabinet homonyme d’une autre ville.",
        "Semaines 1 et 2 : inventaire des informations officielles, raison sociale, SIREN, adresses, téléphones, profils actifs. Choix de la structure : un bloc Organization pour le cabinet, un LocalBusiness de sous-type AccountingService par bureau, identifiants @id partagés.",
        "Semaines 3 et 4 : rédaction du bloc avec name, alternateName, logo mis à jour, description factuelle, iso6523Code avec le SIREN, sameAs vers LinkedIn et l’annuaire de l’Ordre. Validation dans le validateur, test des résultats enrichis, publication, inspection d’URL dans la Search Console.",
        "Semaines 5 à 8 : mise en cohérence de la fiche d’établissement Google et du profil LinkedIn avec le site, relecture des pages locales. Le logo se met à jour dans les résultats, le test d’inspection confirme la lecture du balisage, et les réponses d’IA testées sur le nom du cabinet cessent de mentionner l’homonyme.",
      ],
      bullets: [
        "Le gain vient autant de la mise en cohérence des sources que du balisage lui-même",
        "Les identifiants officiels, SIREN et adresses, règlent les cas d’homonymie",
        "Le suivi dans la Search Console confirme la lecture avant tout jugement sur l’effet",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Le balisage Schema.org Organization est la fiche d’identité officielle de votre entreprise pour les moteurs et les IA. Voici l’essentiel pour le mettre en place sans erreur.",
      ],
      bullets: [
        "Organization décrit l’entité, LocalBusiness décrit un lieu qui reçoit des clients ; les deux se combinent pour un réseau",
        "Aucune propriété n’est obligatoire chez Google pour Organization, mais plus elles sont nombreuses et exactes, meilleur est le résultat",
        "Renseignez nom officiel, URL, logo, description, adresse, contact, date de création, SIREN via iso6523Code et profils via sameAs",
        "Placez le bloc complet sur la page d’accueil ou la page À propos, et référencez-le ailleurs avec un @id",
        "Validez la syntaxe, testez la détection par Google, puis inspectez l’URL dans la Search Console",
        "Tout ce qui est déclaré doit être visible sur le site et cohérent avec vos autres profils",
      ],
    },
  ],
};

const coutIntegrationIa: ArticleWithTables = {
  slug: "cout-integration-ia-pme-budget",
  title: "Coût d’intégration de l’IA dans une PME : le budget complet",
  seoTitle: "Intégrer l’IA dans une PME : combien ça coûte en 2026",
  description:
    "Coût d’intégration de l’IA dans une PME : licences par salarié, formation, données, conformité, agent sur mesure, coûts cachés et aides.",
  date: "17 novembre 2026",
  dateModified: "17 novembre 2026",
  readingTime: "11 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "coût intégration IA PME",
    "budget IA PME",
    "budget IA TPE",
    "coût IA entreprise",
    "prix intégration IA",
    "coût assistant IA PME",
    "tarif accompagnement IA PME",
    "aides IA PME",
    "agent IA PME",
  ],
  intro:
    "Le coût d’intégration de l’IA dans une PME ne se résume pas à un abonnement par salarié. Il additionne des licences, du temps de formation, de la préparation de données, de la conformité et, parfois, un agent sur mesure relié à vos outils. Voici les postes à budgéter, les repères publics vérifiables et les aides qui réduisent la facture.",
  quickAnswer: {
    question: "Combien coûte l’intégration de l’IA dans une PME ?",
    answer:
      "Le coût d’intégration de l’IA dans une PME se compose de cinq postes : les licences d’assistants, facturées par utilisateur et par mois, la formation des équipes, la préparation des données, la conformité RGPD et AI Act, puis l’intégration éventuelle d’un agent relié aux outils métier. Une TPE qui équipe quelques postes d’un assistant généraliste dépense quelques dizaines d’euros par personne et par mois ; une PME qui déploie un agent sur mesure engage un projet, puis un suivi mensuel. Des aides publiques financent une partie du diagnostic.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "l’agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "combien coûte un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
    { label: "quels outils IA pour une PME", href: "/blog/outils-ia-pme" },
    { label: "comment utiliser l’IA dans son entreprise", href: "/blog/comment-utiliser-ia-entreprise" },
  ],
  bodyCta: {
    intro: "Vous voulez un budget IA réaliste avant de signer quoi que ce soit ?",
    linkLabel: "Parlons de votre projet",
    href: "/contact",
    outro: ", on chiffre ensemble les postes, les aides mobilisables et le premier cas d’usage à lancer.",
  },
  relatedSlugs: [
    "combien-coute-agent-ia-pme",
    "agent-ia-sur-mesure-pme",
    "outils-ia-pme",
    "comment-utiliser-ia-entreprise",
    "agence-agents-ia-comment-choisir-prestataire",
  ],
  faqTitle: "FAQ : coût d’intégration de l’IA dans une PME",
  faqItems: [
    {
      question: "Peut-on intégrer l’IA dans une PME sans budget dédié ?",
      answer:
        "On peut démarrer avec les versions gratuites des assistants pour tester des usages, mais pas déployer. Dès que des données clients ou internes circulent, il faut une offre professionnelle, avec administration des comptes et engagement sur la non-utilisation des données pour l’entraînement.",
    },
    {
      question: "Faut-il payer un diagnostic avant d’investir ?",
      answer:
        "C’est recommandé dès que le projet dépasse l’abonnement à un assistant. Un diagnostic liste les cas d’usage, les données disponibles et les contraintes, puis les classe par valeur. Il évite de financer un outil que personne n’utilisera, et il est en partie subventionné pour les PME éligibles.",
    },
    {
      question: "Un agent IA sur mesure est-il réservé aux grandes PME ?",
      answer:
        "Non. Il devient pertinent dès qu’un processus répétitif relie plusieurs outils, par exemple la boîte mail, le CRM et la facturation. Le budget se justifie par le volume traité chaque mois, pas par la taille de l’entreprise.",
    },
    {
      question: "Quels coûts reviennent chaque mois après le déploiement ?",
      answer:
        "Les licences par utilisateur, la consommation des modèles pour un agent, l’hébergement éventuel, le suivi et les corrections du prestataire, et le temps interne de relecture. Un budget IA se pense en coût mensuel complet, pas en projet ponctuel.",
    },
    {
      question: "Comment éviter que le budget IA dérape ?",
      answer:
        "En commençant par un seul cas d’usage mesuré, en fixant un indicateur avant le lancement, en limitant les licences aux personnes formées et en relisant chaque mois les usages réels. Les projets qui dérapent sont ceux qui démarrent par l’outil plutôt que par le problème.",
    },
  ],
  sections: [
    {
      title: "Quel est le coût d’une intégration IA dans une entreprise ?",
      paragraphs: [
        "Le coût d’une intégration IA dans une entreprise dépend du niveau choisi : équiper les équipes d’assistants, brancher des fonctions IA dans les logiciels existants, ou construire un agent sur mesure. Chaque niveau ajoute des postes de dépense, et un coût mensuel durable.",
        "Le premier niveau se paie à l’abonnement, par utilisateur et par mois. Le deuxième s’appuie sur les modules IA de vos logiciels, souvent inclus ou facturés en option. Le troisième engage un projet d’intégration, décrit dans notre guide de [l’agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme), puis un suivi.",
        "[D’après le Baromètre France Num 2026, 40 % des TPE et PME utilisent désormais des solutions d’IA, 14 points de plus en un an, et 19 % utilisent des solutions payantes, une proportion qui atteint 32 % chez les PME](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence).",
        "La bonne question n’est pas « combien coûte l’IA » mais « combien coûte le problème que je veux résoudre ». Un budget IA se compare au temps perdu, aux relances oubliées ou aux appels manqués qu’il remplace.",
      ],
      bullets: [
        "Niveau 1 : assistants généralistes, abonnement par utilisateur, mise en place en quelques jours",
        "Niveau 2 : fonctions IA des logiciels métier, option ou palier supérieur de l’abonnement",
        "Niveau 3 : agent sur mesure relié aux outils, projet puis suivi mensuel",
      ],
    },
    {
      title: "Quels sont les coûts de l’IA pour les entreprises ?",
      paragraphs: [
        "Les coûts de l’IA pour une entreprise se répartissent en six postes : licences, formation, données et accès, intégration, conformité et suivi. Les deux premiers concernent toutes les PME ; les quatre autres apparaissent dès qu’on dépasse l’assistant individuel.",
        "Les licences sont visibles et faciles à comparer. Les autres postes sont souvent oubliés dans le devis initial, alors qu’ils pèsent davantage sur un projet d’agent : préparer les données, relier les outils, documenter les règles et relire les résultats prennent du temps interne.",
        "[Le même baromètre montre que, parmi les entreprises utilisant l’IA, 68 % considèrent qu’elle a un impact positif sur leur activité, et 85 % pour les utilisateurs de solutions payantes](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence).",
      ],
      table: {
        caption: "Les six postes de coût d’une intégration IA en PME",
        headers: ["Poste", "Ce qu’il recouvre", "Quand il apparaît", "Nature du coût"],
        rows: [
          ["Licences", "Assistants par utilisateur, options IA des logiciels", "Dès le premier usage professionnel", "Mensuel, par poste"],
          ["Formation", "Prise en main, règles d’usage, prompts métier", "Dès le déploiement à une équipe", "Ponctuel, puis rappels"],
          ["Données et accès", "Nettoyage, droits, bases de connaissances", "Dès qu’un outil lit vos documents", "Temps interne, parfois prestation"],
          ["Intégration", "Connexion CRM, mail, facturation, téléphonie", "Projet d’agent", "Projet, puis maintenance"],
          ["Conformité", "RGPD, information des clients, registre, AI Act", "Dès qu’un client ou un salarié est concerné", "Temps interne, conseil éventuel"],
          ["Suivi", "Relecture, corrections, mesure des résultats", "Toute la durée d’exploitation", "Mensuel, souvent sous-estimé"],
        ],
      },
      subsections: [
        {
          title: "Combien coûtent les licences d’assistants IA par salarié ?",
          paragraphs: [
            "Les offres professionnelles des grands assistants se situent dans une même fourchette, facturée par utilisateur et par mois, avec une remise pour un engagement annuel. Les prix publics ci-dessous sont ceux affichés par les éditeurs à la date de rédaction.",
            "[ChatGPT Business affiche un poste Standard à 21 euros par mois avec facturation annuelle, ou 26 euros par mois avec facturation mensuelle](https://chatgpt.com/fr-FR/pricing/). [Le forfait Team de Claude est proposé à 20 dollars par poste et par mois avec facturation annuelle, ou 25 dollars avec facturation mensuelle](https://www.anthropic.com/pricing).",
            "[Mistral facture son offre Team 24,99 dollars par utilisateur et par mois, hors taxes](https://mistral.ai/pricing). [Microsoft 365 Copilot Business est affiché à partir de 15,60 euros HT par utilisateur et par mois en paiement annuel](https://www.microsoft.com/fr-fr/microsoft-365/copilot/business), en complément d’un abonnement Microsoft 365 existant.",
            "Le choix se fait moins sur le prix que sur l’intégration à vos outils, l’administration des comptes et les garanties sur les données. Notre comparatif [quels outils IA pour une PME](/blog/outils-ia-pme) détaille ces critères.",
          ],
          table: {
            caption: "Prix publics des offres professionnelles, par utilisateur et par mois (tarifs éditeurs à la date de rédaction)",
            headers: ["Offre", "Prix affiché", "Facturation", "Source"],
            rows: [
              ["ChatGPT Business, poste Standard", "21 € (annuel) ou 26 € (mensuel)", "Par utilisateur et par mois", "chatgpt.com"],
              ["Claude Team, poste Standard", "20 $ (annuel) ou 25 $ (mensuel)", "Par poste et par mois", "anthropic.com"],
              ["Mistral Team", "24,99 $ HT", "Par utilisateur et par mois", "mistral.ai"],
              ["Microsoft 365 Copilot Business", "à partir de 15,60 € HT", "Par utilisateur et par mois, paiement annuel", "microsoft.com"],
            ],
          },
        },
        {
          title: "Combien coûte la formation des équipes ?",
          paragraphs: [
            "La formation est le poste le plus rentable et le plus souvent sacrifié. Une licence sans formation finit inutilisée au bout de quelques semaines. Comptez une demi-journée de prise en main par équipe, puis des ateliers courts par métier, avec des cas réels de l’entreprise.",
            "[Le Baromètre France Num 2026 indique que la formation figure parmi les priorités numériques de 21 % des TPE et PME pour 2026-2027, et l’intelligence artificielle de 18 %](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence).",
            "Une partie de la formation peut être prise en charge par votre opérateur de compétences, selon la branche et la taille de l’entreprise. Vérifiez les conditions avant de budgéter le plein tarif.",
          ],
        },
      ],
    },
    {
      title: "Quel est le prix d’une IA ?",
      paragraphs: [
        "Le prix d’une IA dépend de ce qu’on achète : un accès à un modèle, un logiciel qui l’embarque, ou un service construit autour. Pour une PME, trois modèles de facturation coexistent, parfois sur le même projet.",
        "L’abonnement par utilisateur couvre les assistants et les modules des logiciels. Le paiement à l’usage concerne les appels au modèle quand un agent travaille pour vous : on paie le volume traité, pas le nombre de personnes. Le projet au forfait, enfin, paie la conception et l’intégration.",
        "Notre article [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme) détaille le coût des appels aux modèles et la façon de les estimer.",
      ],
      bullets: [
        "Abonnement par utilisateur : prévisible, adapté aux assistants",
        "Paiement à l’usage : proportionnel au volume, adapté aux agents",
        "Projet au forfait : conception, intégration, tests, puis maintenance mensuelle",
      ],
    },
    {
      title: "Combien coûte la création d’une IA ?",
      paragraphs: [
        "Une PME ne crée pas une IA au sens d’un nouveau modèle : ce travail relève des laboratoires qui entraînent les modèles. Ce qu’une PME crée, c’est un assistant ou un agent construit sur un modèle existant, relié à ses données et à ses outils.",
        "Le coût de cette création se décompose en conception des règles, connexion aux logiciels, préparation d’une base de connaissances, tests et mise en production. La part de développement pur est souvent plus faible que la part de cadrage et de tests.",
        "C’est pourquoi un agent sur mesure se chiffre d’abord en jours de travail, les vôtres et ceux du prestataire, avant de se chiffrer en licences. Notre page [agents IA pour PME](/agents-ia) décrit ce que recouvre un tel projet et ce que nous livrons.",
      ],
      subsections: [
        {
          title: "Quel repère public pour le coût d’une journée d’expert IA ?",
          paragraphs: [
            "[Le plan national Osez l’IA décrit les Diagnostics Data IA comme une prestation de 8 jours-hommes au coût de 10 000 euros HT, avec une prise en charge de 40 % par France 2030](https://www.entreprises.gouv.fr/osez-lia), soit 1 250 euros HT par jour-homme et un reste à charge de 6 000 euros HT pour l’entreprise.",
            "Ce repère public donne un ordre de grandeur du tarif journalier d’un expert sélectionné par l’État.",
          ],
        },
      ],
    },
    {
      title: "Quel budget IA prévoir selon la taille de la PME ?",
      paragraphs: [
        "Le budget IA se construit en partant des licences par personne, puis en ajoutant la formation, puis le projet d’agent si un processus le justifie. Les calculs ci-dessous appliquent les prix publics cités plus haut ; ils donnent un ordre de grandeur, pas un devis.",
        "[Au prix annuel de 21 euros par mois affiché pour un poste Standard ChatGPT Business](https://chatgpt.com/fr-FR/pricing/), cinq postes représentent 105 euros par mois et vingt postes 420 euros par mois. [Au tarif de 15,60 euros HT par utilisateur et par mois de Microsoft 365 Copilot Business](https://www.microsoft.com/fr-fr/microsoft-365/copilot/business), vingt postes représentent 312 euros HT par mois.",
        "À ces licences s’ajoute la formation, ponctuelle, puis l’éventuel agent. Pour une TPE, le budget tient dans les licences et une demi-journée de formation. Pour une PME de 50 personnes, le poste principal devient le projet d’agent et son suivi, pas les abonnements.",
      ],
      table: {
        caption: "Repères de construction du budget IA selon la taille (ordre de grandeur, à partir des prix publics cités)",
        headers: ["Taille", "Licences", "Formation", "Agent sur mesure", "Poste dominant"],
        rows: [
          ["TPE, 1 à 10 salariés", "Quelques postes d’assistant, moins de 100 € par mois pour 4 postes au tarif annuel ChatGPT Business", "Une demi-journée collective", "Rarement au départ", "Licences et temps du dirigeant"],
          ["PME, 10 à 50 salariés", "10 à 20 postes, de 210 à 420 € par mois au même tarif", "Ateliers par métier", "Un premier agent sur un processus mesuré", "Projet et suivi de l’agent"],
          ["PME, 50 à 250 salariés", "Licences par équipe, pas pour tous", "Référents internes formés", "Plusieurs agents, gouvernance des données", "Intégration, conformité, suivi"],
        ],
      },
    },
    {
      title: "Quels sont les coûts cachés d’une intégration IA ?",
      paragraphs: [
        "Les coûts cachés d’une intégration IA sont le temps interne, la qualité des données, la conformité et les usages non encadrés. Aucun n’apparaît sur la facture de l’éditeur, et chacun peut doubler le coût réel d’un projet mal cadré.",
        "Le temps interne vient en premier : décrire les processus, valider les règles, relire les premières semaines de résultats. Puis les données : un agent qui lit des fiches clients incomplètes produit des réponses incomplètes, et le nettoyage se paie en jours.",
        "La conformité est un coût réel mais maîtrisable. [France Num rappelle que les obligations de transparence de l’article 50 du règlement européen sur l’IA s’appliquent depuis le 2 août 2026 : les personnes doivent être informées qu’elles interagissent avec une IA](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/regles-juridiques-ia-commercants-artisans). Nous détaillons les obligations dans [agent IA, RGPD et AI Act](/blog/agent-ia-rgpd-ai-act-pme).",
        "Enfin, les usages non encadrés : des salariés qui collent des données clients dans un outil gratuit créent un risque sans aucune ligne budgétaire.",
      ],
      bullets: [
        "Temps interne de cadrage, de validation et de relecture",
        "Nettoyage des données et gestion des droits d’accès",
        "Information des clients, registre des traitements, clauses avec le prestataire",
        "Licences achetées mais inutilisées faute de formation",
        "Outils gratuits utilisés avec des données sensibles",
      ],
    },
    {
      title: "Quelles aides publiques réduisent la facture ?",
      paragraphs: [
        "Les aides publiques couvrent surtout le diagnostic et l’accompagnement, pas les licences. [Le plan Osez l’IA, lancé en juillet 2025, vise un taux de diffusion de l’IA à l’horizon 2030 dans 100 % des grandes entreprises, 80 % des PME et ETI et 50 % des TPE](https://www.entreprises.gouv.fr/osez-lia).",
        "[Les Diagnostics Data IA du plan sont ouverts aux PME et ETI de 10 à 2 000 salariés immatriculées au RCS, avec un expert qui réalise un état des lieux, identifie des cas d’usage et les priorise selon leur valeur](https://www.entreprises.gouv.fr/osez-lia). Pour une PME qui hésite, c’est le point d’entrée le moins risqué.",
        "Les régions, les chambres consulaires et les opérateurs de compétences complètent ce dispositif avec des aides à la formation ou au conseil, variables selon le territoire.",
      ],
      bullets: [
        "Diagnostic subventionné : état des lieux, cas d’usage, priorisation",
        "Formation : prise en charge possible selon la branche",
        "Conseil : aides régionales variables, à vérifier avant le devis",
      ],
    },
    {
      title: "Comment maîtriser le budget d’un projet IA en PME ?",
      paragraphs: [
        "On maîtrise un budget IA en partant d’un problème mesuré, pas d’un outil. Six étapes suffisent pour passer de l’intention à un coût mensuel connu, avec un indicateur qui dit si la dépense est justifiée.",
        "Notre guide [comment utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise) détaille la méthode côté usages ; voici la version côté budget.",
        "Pour un agent IA sur mesure, répondez à nos [7 questions pour chiffrer votre agent IA](/chiffrage-agent-ia?src=guide) : vous voyez ce qui fera varier son coût.",
      ],
      bullets: [
        "1. Chiffrer le problème : heures perdues, relances oubliées, appels manqués par mois",
        "2. Choisir un seul cas d’usage et un indicateur de réussite avant tout achat",
        "3. Équiper uniquement les personnes formées, au tarif annuel si l’usage est acquis",
        "4. Demander à chaque prestataire le nombre de jours, le modèle de facturation et le coût mensuel après livraison",
        "5. Prévoir la conformité dès le cadrage : information des clients, données traitées, clauses",
        "6. Relire chaque mois les usages réels et couper ce qui ne sert pas",
      ],
      subsections: [
        {
          title: "Faut-il un prestataire ou un référent interne ?",
          paragraphs: [
            "Les deux, à des moments différents. Un référent interne porte les usages quotidiens et la formation ; un prestataire intervient pour l’intégration et le cadrage. Notre guide pour [choisir une agence d’agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) liste les questions à poser avant de signer.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : une PME de négoce de 35 salariés",
      paragraphs: [
        "Le scénario suivant est illustratif : il montre une progression plausible sur huit semaines, pas un résultat garanti. Une PME de négoce de 35 salariés, 6 personnes à l’administration des ventes, veut réduire le temps passé sur les demandes de devis et les relances, sans recruter.",
        "Semaines 1 et 2 : mesure du temps consacré aux devis et aux relances, inventaire des outils, choix d’un premier cas d’usage, la qualification des demandes entrantes. Douze licences d’assistant au tarif annuel pour les équipes commerciales et administratives, une demi-journée de formation.",
        "Semaines 3 à 5 : cadrage d’un agent relié à la boîte mail et au CRM, règles écrites avec l’équipe, information des clients, tests sur un mois de demandes passées.",
        "Semaines 6 à 8 : mise en production sur les demandes entrantes, relecture quotidienne par l’administration des ventes, premier bilan : temps de réponse réduit, relances plus régulières, licences inutilisées retirées.",
      ],
      bullets: [
        "Les licences sont le plus petit poste ; le projet d’agent et le temps interne dominent",
        "La formation précède l’équipement, ce qui évite les abonnements dormants",
        "Le bilan à huit semaines fixe le coût mensuel réel et décide de la suite",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Le coût d’intégration de l’IA dans une PME se pilote comme n’importe quel budget : par poste, par mois et par résultat. Voici l’essentiel avant de signer.",
      ],
      bullets: [
        "Six postes : licences, formation, données, intégration, conformité, suivi ; seuls les deux premiers concernent toutes les PME",
        "Les offres professionnelles des grands assistants se facturent par utilisateur et par mois, avec remise annuelle ; comparez l’intégration et les garanties, pas seulement le prix",
        "Une PME ne crée pas un modèle : elle construit un agent sur un modèle existant, et le coût se compte en jours de cadrage et d’intégration",
        "Les coûts cachés sont le temps interne, les données, la conformité et les usages non encadrés",
        "Le diagnostic est en partie subventionné pour les PME éligibles ; commencez par là si le projet dépasse l’abonnement",
        "Un seul cas d’usage mesuré, un indicateur, un bilan mensuel : [nos agents IA pour PME](/agents-ia) suivent cette méthode, et notre offre démarre toujours par un cadrage",
      ],
    },
  ],
};

const agentIaImmobilier: ArticleWithTables = {
  slug: "agent-ia-agence-immobiliere-contacts-visites",
  title: "Agent IA pour agence immobilière : contacts, visites, relances",
  seoTitle: "Agent IA immobilier : ce qu’il fait pour une agence",
  description:
    "Agent IA pour agence immobilière : qualification des contacts, rendez-vous de visite, relances vendeurs, annonces et règles en France.",
  date: "19 novembre 2026",
  dateModified: "19 novembre 2026",
  readingTime: "12 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA agence immobilière",
    "agent IA immobilier",
    "IA pour agent immobilier",
    "qualification acquéreurs IA",
    "prise de rendez-vous visite IA",
    "relance vendeurs IA",
    "annonce immobilière IA",
    "agent IA PME",
  ],
  intro:
    "Un agent IA pour agence immobilière répond aux demandes de contact, qualifie les acquéreurs et les locataires, propose des créneaux de visite et relance les vendeurs sans mandat. Il prépare aussi les annonces et les comptes rendus, dans le respect des mentions obligatoires. Voici ce qu’il sait faire pour une agence indépendante, où il s’arrête et quelles règles françaises encadrent son usage.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA pour agence immobilière ?",
    answer:
      "Un agent IA pour agence immobilière est un programme relié au téléphone, à la messagerie, au logiciel de transaction et à l’agenda de l’agence. Il répond aux demandes sur une annonce, pose les questions de qualification, projet, budget, financement, délai, propose un créneau de visite, relance les vendeurs et prépare annonces et comptes rendus. Il travaille à toute heure, transfère au négociateur ce qu’il ne sait pas traiter, annonce qu’il est une IA et ne démarche jamais sans consentement.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "l’agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "l’agent IA téléphonique", href: "/blog/agent-ia-telephonique-pme" },
    { label: "l’agent IA de prospection commerciale", href: "/blog/agent-ia-prospection-commerciale-pme" },
    { label: "agent IA, RGPD et AI Act", href: "/blog/agent-ia-rgpd-ai-act-pme" },
  ],
  bodyCta: {
    intro: "Vos négociateurs passent leurs soirées à répondre aux mêmes demandes de visite ?",
    linkLabel: "Parlons de votre agence",
    href: "/contact",
    outro: ", on regarde vos canaux de contact, votre logiciel et ce qu’un agent peut prendre en charge en premier.",
  },
  relatedSlugs: [
    "agent-ia-telephonique-pme",
    "agent-ia-sur-mesure-pme",
    "agent-ia-prospection-commerciale-pme",
    "agent-ia-service-client-pme",
    "cout-integration-ia-pme-budget",
  ],
  faqTitle: "FAQ : agent IA pour agence immobilière",
  faqItems: [
    {
      question: "Un agent IA peut-il répondre aux appels sur une annonce ?",
      answer:
        "Oui. Un agent vocal relié à votre logiciel reconnaît l’annonce concernée, répond aux questions factuelles, pose les questions de qualification et propose un créneau de visite dans l’agenda du négociateur. Il transfère à l’équipe toute demande inhabituelle ou toute négociation.",
    },
    {
      question: "L’agent IA remplace-t-il le logiciel de transaction ?",
      answer:
        "Non. Il s’appuie sur lui. Le logiciel reste la source des biens, des contacts et des rendez-vous ; l’agent ajoute un canal de prise en charge par téléphone, messagerie ou site, et automatise les relances et les comptes rendus.",
    },
    {
      question: "L’agent peut-il démarcher des propriétaires pour rentrer des mandats ?",
      answer:
        "Pas par téléphone sans accord préalable : le démarchage téléphonique non consenti est désormais interdit en France. L’agent peut en revanche relancer les propriétaires qui vous ont sollicités, répondre à ceux qui demandent une estimation et nourrir vos contenus de prospection.",
    },
    {
      question: "Que se passe-t-il si l’agent ne sait pas répondre ?",
      answer:
        "Il doit le dire et proposer une solution : transfert vers un négociateur, rappel à un horaire précis ou prise de message. Un agent bien réglé ne devine jamais une surface, un prix, une charge ou une classe énergie.",
    },
    {
      question: "Une agence indépendante à trois personnes peut-elle s’équiper ?",
      answer:
        "Oui, en commençant par un seul canal, souvent le téléphone et les demandes de contact des portails, avec le module IA de son logiciel ou un agent téléphonique. L’agent sur mesure vient ensuite, quand plusieurs outils doivent être reliés.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA pour agence immobilière ?",
      paragraphs: [
        "Un agent IA pour agence immobilière est un programme qui comprend une demande en langage naturel, consulte vos outils et agit dans un cadre défini. Il qualifie un acquéreur, enregistre un rendez-vous de visite, relance un vendeur ou rédige la première version d’un compte rendu.",
        "La différence avec un simple chatbot tient à l’action. Le chatbot répond à partir d’un script ; l’agent consulte la fiche du bien, vérifie l’agenda du négociateur, enregistre le créneau et met à jour le contact. Nous détaillons cette distinction dans [agent IA vs chatbot](/blog/agent-ia-vs-chatbot-difference-pme).",
        "[Anthropic distingue les workflows, où les étapes sont prédéfinies dans le code, des agents, où le modèle dirige lui-même ses actions et ses outils](https://www.anthropic.com/engineering/building-effective-agents). Dans une agence, les deux coexistent : un rappel automatique avant une visite est un workflow, une conversation de qualification est un agent.",
      ],
      bullets: [
        "Il lit : annonces, fiches de biens, agendas, historique des contacts",
        "Il agit : qualification, prise de rendez-vous, relance, rédaction de brouillons",
        "Il s’arrête : estimation chiffrée, négociation, engagement contractuel, données sensibles",
      ],
    },
    {
      title: "Comment utiliser l’IA pour l’immobilier ?",
      paragraphs: [
        "On utilise l’IA dans une agence immobilière sur cinq tâches répétitives : la réponse aux demandes de contact, la qualification des acquéreurs et des locataires, la prise de rendez-vous de visite, les relances et la rédaction. Chacune se mesure en heures gagnées par semaine.",
        "Le volume justifie l’effort. [D’après la note de conjoncture des Notaires de France de juillet 2026, le nombre de transactions de logements anciens sur douze mois atteint 949 000 ventes à fin mai 2026, en hausse de 5,7 % sur un an, avec des prix quasi stables, +0,2 % au premier trimestre 2026](https://acte3.notaires.fr/wp-content/uploads/2026/09/Note-de-conjoncture-n°72-Juillet-2026.pdf). Plus de transactions, c’est plus de demandes à trier.",
        "[Le Baromètre France Num 2026 indique que 40 % des TPE et PME utilisent désormais des solutions d’IA, 14 points de plus en un an](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence). Les agences qui s’équipent le font d’abord pour l’accueil et la rédaction, puis pour la relance.",
      ],
      subsections: [
        {
          title: "Répondre aux demandes de contact et qualifier les acquéreurs",
          paragraphs: [
            "Chaque annonce génère des demandes par portail, formulaire, e-mail et téléphone, souvent le soir et le week-end. L’agent répond dans la minute, confirme la disponibilité du bien et pose les questions utiles : projet, budget, financement, secteur, délai, situation actuelle.",
            "Le négociateur reçoit une fiche qualifiée au lieu d’un message brut. Les demandes hors critères, bien déjà sous offre ou budget trop éloigné, reçoivent une réponse polie et une proposition de biens proches, sans mobiliser l’équipe.",
          ],
        },
        {
          title: "Proposer et confirmer les rendez-vous de visite",
          paragraphs: [
            "Relié à l’agenda du négociateur, l’agent propose deux ou trois créneaux, enregistre la visite, envoie la confirmation avec l’adresse de rendez-vous et un rappel la veille. Il gère les reports et prévient l’équipe en cas d’annulation.",
            "C’est le même mécanisme que pour un [agent IA téléphonique](/blog/agent-ia-telephonique-pme), appliqué aux visites : moins d’allers-retours, moins de visites manquées, un agenda qui reste la seule source de vérité.",
          ],
        },
        {
          title: "Relancer les vendeurs et les contacts sans réponse",
          paragraphs: [
            "Un propriétaire qui a demandé une estimation, un acquéreur qui n’a pas donné suite après une visite, un vendeur dont le mandat arrive à échéance : l’agent relance au bon moment, avec un message adapté, et remonte au négociateur ceux qui répondent.",
            "Ces relances concernent des personnes qui vous ont déjà sollicités. Pour la prospection de nouveaux contacts, les règles sont différentes et nous les détaillons plus bas, ainsi que dans notre guide de [l’agent IA de prospection commerciale](/blog/agent-ia-prospection-commerciale-pme).",
          ],
        },
        {
          title: "Rédiger annonces, comptes rendus et courriers",
          paragraphs: [
            "À partir de la fiche du bien et des notes de visite, l’agent prépare une première version d’annonce, un compte rendu de visite pour le vendeur ou une réponse à une question de gestion locative. Le négociateur relit, corrige et publie.",
            "La règle est de ne jamais laisser l’agent inventer une information absente de la fiche : surface, charges, travaux, diagnostics. Ce qui manque est signalé, pas comblé.",
          ],
        },
      ],
    },
    {
      title: "Quelle IA pour un agent immobilier ?",
      paragraphs: [
        "Le choix se fait entre trois niveaux : le module IA de votre logiciel de transaction, un assistant généraliste pour la rédaction, et un agent sur mesure relié à l’ensemble de vos outils. Le bon niveau dépend du volume de demandes et du nombre d’outils à faire dialoguer.",
        "Le module du logiciel s’active vite et couvre souvent la rédaction d’annonces et les réponses automatiques. L’assistant généraliste aide à écrire, sans accès à vos données. L’agent sur mesure, décrit dans notre guide de [l’agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme), relie téléphone, portails, logiciel et agenda.",
      ],
      table: {
        caption: "Module du logiciel, assistant généraliste ou agent sur mesure : repères pour une agence",
        headers: ["Besoin", "Module IA du logiciel", "Assistant généraliste", "Agent sur mesure"],
        rows: [
          ["Rédiger annonces et comptes rendus", "Souvent inclus, à relire", "Oui, sans accès aux fiches", "Oui, à partir des fiches et des notes"],
          ["Répondre aux demandes des portails", "Réponses types", "Non", "Réponse qualifiée, dans la minute, tous canaux"],
          ["Répondre au téléphone", "Rarement", "Non", "Agent vocal relié à l’agenda"],
          ["Prendre les rendez-vous de visite", "Parfois, sur le site", "Non", "Oui, avec confirmation et rappel"],
          ["Relancer vendeurs et acquéreurs", "Scénarios simples", "Brouillons à envoyer soi-même", "Relances déclenchées par les événements du logiciel"],
          ["Mise en place", "Quelques jours", "Immédiate", "Projet de quelques semaines, puis suivi"],
        ],
      },
      subsections: [
        {
          title: "Quel est l’impact de l’IA dans le secteur de l’immobilier ?",
          paragraphs: [
            "L’impact le plus net se joue sur le premier contact et sur la découverte des agences. Les acquéreurs posent leurs questions à des assistants IA avant d’appeler, et une partie des demandes arrive déjà préqualifiée. L’agence qui répond en premier, et bien, garde l’avantage.",
            "Être recommandée par ces assistants devient un enjeu à part entière, distinct de l’agent IA interne. Nous l’abordons dans notre guide sur le [référencement local dans ChatGPT](/blog/referencement-local-chatgpt-apparaitre-ville). Côté métier, l’IA ne remplace ni l’estimation, ni la visite, ni la négociation : elle libère du temps pour les trois.",
          ],
        },
      ],
    },
    {
      title: "Quelles règles respecter en France pour un agent IA en agence immobilière ?",
      paragraphs: [
        "Un agent IA qui parle à vos clients relève de quatre cadres : l’interdiction du démarchage téléphonique non consenti, les mentions obligatoires des annonces, le règlement européen sur l’IA et le RGPD. Aucun n’interdit l’agent ; tous encadrent ce qu’il a le droit de faire.",
        "[Service-Public précise que, depuis le 11 août 2026, le démarchage téléphonique commercial est interdit sauf accord préalable exprimé par un acte positif clair, valable au plus un an, ou lorsque l’appel concerne un contrat en cours, et que même avec accord les appels ne sont permis que du lundi au vendredi, de 10 h à 13 h et de 14 h à 20 h](https://entreprendre.service-public.gouv.fr/actualites/A18384?lang=fr). Un agent vocal ne peut donc pas appeler des propriétaires à froid pour rentrer des mandats.",
        "[Service-Public rappelle aussi qu’une annonce de vente ou de location doit mentionner les classes énergie et climat du bien, sous peine d’une amende pouvant atteindre 3 000 euros, portée à 15 000 euros pour une personne morale, et que les DPE réalisés depuis le 1er juillet 2021 sont valables 10 ans](https://www.service-public.gouv.fr/particuliers/vosdroits/F16096). Une annonce rédigée par l’agent doit donc partir d’une fiche complète et relue.",
        "[France Num précise que les obligations de transparence de l’article 50 du règlement européen sur l’IA s’appliquent depuis le 2 août 2026 : les personnes doivent être informées qu’elles interagissent avec une IA](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/regles-juridiques-ia-commercants-artisans). L’agent l’annonce dès la première phrase, au téléphone comme par écrit.",
      ],
      bullets: [
        "Pas d’appel sortant sans consentement préalable daté, hors contrat en cours",
        "Annonce de l’IA au début de chaque appel ou conversation",
        "Mentions obligatoires des annonces issues de la fiche du bien, jamais improvisées",
        "Données de qualification limitées au nécessaire : projet, budget, délai, coordonnées",
        "Journal des conversations conservé pour vérifier et corriger",
      ],
      subsections: [
        {
          title: "Quelles données un agent de qualification peut-il traiter ?",
          paragraphs: [
            "Le strict nécessaire pour qualifier : coordonnées, projet, budget, mode de financement, délai, secteur. La situation familiale ou professionnelle détaillée n’a pas sa place à ce stade, et les pièces d’un dossier de location se traitent dans un outil sécurisé, pas dans une conversation. Le cadre complet est dans notre article [agent IA, RGPD et AI Act](/blog/agent-ia-rgpd-ai-act-pme).",
          ],
        },
      ],
    },
    {
      title: "Quel est le tarif d’un agent IA ?",
      paragraphs: [
        "Le tarif d’un agent IA pour agence immobilière dépend de trois choses : les canaux couverts, téléphone, portails, messagerie, le volume mensuel de demandes et le niveau d’intégration avec votre logiciel de transaction. Un module de logiciel se paie à l’abonnement ; un agent sur mesure se chiffre en projet, puis en suivi mensuel.",
        "Avant de comparer des prix, comparez ce qui est inclus : minutes d’appel, nombre de conversations, connexion au logiciel et à l’agenda, transfert vers un négociateur, journal des échanges. Le bon repère reste le coût d’un contact perdu ou d’une visite manquée un samedi.",
        "Nous détaillons les modèles de facturation dans [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme), et le budget complet d’une intégration, licences, formation, conformité, dans [coût d’intégration de l’IA dans une PME](/blog/cout-integration-ia-pme-budget).",
      ],
    },
    {
      title: "Comment mettre en place un agent IA dans son agence ?",
      paragraphs: [
        "La mise en place suit six étapes, du canal prioritaire au suivi hebdomadaire. [Anthropic conseille de chercher la solution la plus simple possible et de n’ajouter de la complexité que lorsqu’elle améliore nettement les résultats](https://www.anthropic.com/engineering/building-effective-agents). Une agence commence donc par un seul canal, souvent les demandes des portails.",
      ],
      bullets: [
        "1. Mesurer deux semaines : demandes reçues par canal, délai de première réponse, appels manqués, visites annulées",
        "2. Choisir un seul cas d’usage, souvent la réponse et la qualification des demandes de portails",
        "3. Écrire les règles : questions de qualification, créneaux de visite, ce qui est transféré, ce que l’agent ne dit jamais",
        "4. Connecter l’agent au logiciel de transaction et à l’agenda, tester en interne sur un mois de demandes passées",
        "5. Ouvrir au public avec annonce de l’IA et relecture quotidienne des conversations par un négociateur",
        "6. Ajouter un canal par mois : téléphone, relances, comptes rendus, puis mesurer à nouveau",
      ],
      subsections: [
        {
          title: "Quelles erreurs éviter au démarrage ?",
          paragraphs: [
            "La première erreur est de laisser l’agent estimer un bien ou annoncer un prix de négociation : ces sujets reviennent au négociateur. La deuxième est de l’ouvrir sans transfert humain prévu. La troisième est de ne jamais relire ses conversations, alors que c’est là que se corrigent le ton et les règles.",
            "Évitez aussi de brancher tous les canaux le premier mois. Un agent qui traite bien les demandes de portails vaut mieux qu’un agent moyen partout. Notre guide pour [choisir une agence d’agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) liste les questions à poser, et notre offre démarre toujours par un audit des flux.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : une agence indépendante de 5 personnes",
      paragraphs: [
        "Le scénario suivant est illustratif : il montre une progression plausible sur huit semaines, pas un résultat garanti. Une agence indépendante de 5 personnes, 60 mandats en portefeuille, reçoit la plupart de ses demandes le soir et le week-end, et répond souvent le lendemain, quand l’acquéreur a déjà visité ailleurs.",
        "Semaines 1 et 2 : relevé des demandes par canal et des délais de réponse, choix du cas d’usage prioritaire, la réponse et la qualification des demandes de portails. Rédaction des questions de qualification et des règles de transfert avec les négociateurs.",
        "Semaines 3 à 5 : connexion de l’agent au logiciel de transaction et aux agendas, tests sur les demandes du mois précédent, ouverture au public avec annonce de l’IA. Les négociateurs relisent chaque matin les conversations de la veille et ajustent le ton.",
        "Semaines 6 à 8 : la majorité des demandes de portails reçoivent une réponse qualifiée dans la minute, les visites sont posées directement dans les agendas, les rappels de la veille réduisent les absences. L’équipe garde la main sur les estimations, les offres et les dossiers de location. Le téléphone est le canal suivant.",
      ],
      bullets: [
        "Les premiers gains viennent du délai de première réponse, le soir et le week-end",
        "Les rappels de visite produisent un effet dès la troisième semaine",
        "La relecture quotidienne reste nécessaire pendant tout le déploiement",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Un agent IA pour agence immobilière ne remplace pas le négociateur, il protège son temps. Voici l’essentiel avant de choisir un outil ou un prestataire.",
      ],
      bullets: [
        "Un agent agit dans vos outils : qualification, rendez-vous, relances, brouillons ; un chatbot ne fait que répondre",
        "Commencez par les demandes de portails, puis ajoutez le téléphone, les relances et les comptes rendus",
        "Le module IA de votre logiciel suffit souvent au départ ; l’agent sur mesure vient quand plusieurs outils doivent dialoguer",
        "Pas de démarchage téléphonique sans consentement, annonce de l’IA dès la première phrase, mentions des annonces issues de la fiche du bien",
        "Relisez les conversations chaque jour le premier mois et mesurez délai de réponse, visites posées et absences",
        "Un [audit de vos flux](/contact) fixe le point de départ, et [nos agents IA pour PME](/agents-ia) couvrent la mise en place",
      ],
    },
  ],
};

const etreCiteParChatgpt: ArticleWithTables = {
  slug: "etre-cite-par-chatgpt-devenir-source",
  title: "Être cité par ChatGPT : comment devenir une de ses sources",
  seoTitle: "Comment être cité par ChatGPT et les IA en 2026",
  description:
    "Comment être cité par ChatGPT : fonctionnement des citations, critères observés, robots.txt et OAI-SearchBot, sources tierces et suivi.",
  date: "24 novembre 2026",
  dateModified: "24 novembre 2026",
  readingTime: "12 min",
  category: "SEO IA",
  articleSection: "SEO IA",
  keywords: [
    "être cité par ChatGPT",
    "comment être cité par ChatGPT",
    "cité par les IA",
    "source citée par IA",
    "citation ChatGPT",
    "OAI-SearchBot",
    "robots.txt ChatGPT",
    "Business Hub ChatGPT",
    "GEO",
    "référencement ChatGPT",
  ],
  intro:
    "Être cité par ChatGPT, c’est voir son site apparaître parmi les liens numérotés qui appuient une réponse, ou son entreprise nommée comme solution à la question posée. Ce n’est ni une position ni un classement, mais le résultat d’un tri que ChatGPT opère entre des dizaines de pages lues en quelques secondes. Voici ce que l’on sait de ce tri, ce qui se vérifie avec des données publiques, et la méthode GEO pour devenir une source citée.",
  quickAnswer: {
    question: "Comment être cité par ChatGPT ?",
    answer:
      "Pour être cité par ChatGPT, une page doit d’abord être accessible à son robot de recherche OAI-SearchBot et bien indexée, puis répondre directement à une question précise avec un titre et une URL explicites, des faits datés et vérifiables. ChatGPT lit des dizaines de pages par requête et n’en cite qu’une partie, en privilégiant son index de recherche, les contenus récents et les entreprises décrites de façon cohérente par des sources tierces. On mesure ensuite les citations avec Business Hub et un jeu de questions suivi chaque semaine.",
  },
  contextualLinks: [
    { label: "se référencer sur ChatGPT", href: "/blog/apparaitre-chatgpt-client-cherche-entreprise" },
    { label: "apparaître sur ChatGPT et les autres IA", href: "/blog/referencement-chatgpt-apparaitre-ia" },
    { label: "les sources citées par les IA", href: "/blog/sources-citees-ia-site-ne-suffit-pas" },
    { label: "suivre sa visibilité dans ChatGPT", href: "/blog/suivre-visibilite-chatgpt-ia" },
    { label: "le fichier llms.txt", href: "/blog/llms-txt-guide-pratique" },
  ],
  bodyCta: {
    intro: "Vous voulez savoir si ChatGPT vous cite déjà, et sur quelles questions ?",
    linkLabel: "Demandez un audit de visibilité IA",
    href: "/contact",
    outro: ", on relève vos citations, celles de vos concurrents et les sources qu’il utilise.",
  },
  relatedSlugs: [
    "apparaitre-chatgpt-client-cherche-entreprise",
    "referencement-chatgpt-apparaitre-ia",
    "sources-citees-ia-site-ne-suffit-pas",
    "suivre-visibilite-chatgpt-ia",
    "chatgpt-recommande-concurrent-pourquoi",
  ],
  faqTitle: "FAQ : être cité par ChatGPT",
  faqItems: [
    {
      question: "Peut-on payer pour être cité par ChatGPT ?",
      answer:
        "Non. Les citations qui accompagnent une réponse ne s’achètent pas. Les emplacements sponsorisés annoncés par OpenAI sont identifiés comme tels et séparés des réponses. Une page devient une source citée parce qu’elle est accessible, pertinente, récente et corroborée par d’autres sites, pas parce qu’elle a été payée.",
    },
    {
      question: "Combien de temps faut-il pour être cité par ChatGPT ?",
      answer:
        "Il faut d’abord que la page soit explorée et indexée, ce qui prend de quelques jours à quelques semaines selon le site. Les premières citations sur des questions précises arrivent souvent dans les deux mois qui suivent la publication d’un contenu répondant directement à ces questions. Les questions concurrentielles demandent plus de temps et plus de sources externes.",
    },
    {
      question: "Un petit site peut-il être cité par ChatGPT ?",
      answer:
        "Oui, surtout sur des questions précises et locales où les grands médias n’ont rien publié. Un site de dix pages qui répond clairement à une question de métier peut être cité devant un site de mille pages qui l’évoque vaguement. La condition est d’être trouvable, clair et cohérent avec les autres sources qui parlent de vous.",
    },
    {
      question: "Faut-il un fichier llms.txt pour être cité par ChatGPT ?",
      answer:
        "Ce n’est pas une condition. OpenAI documente ses robots et le fichier robots.txt, pas le fichier llms.txt. Il reste un complément peu coûteux pour présenter vos pages clés aux moteurs IA, à condition que le reste du site soit déjà accessible et bien structuré.",
    },
    {
      question: "Être cité par ChatGPT remplace-t-il le référencement Google ?",
      answer:
        "Non, les deux se renforcent. ChatGPT s’appuie sur un index de recherche pour trouver ses sources, et une page bien référencée sur Google et Bing a plus de chances d’être lue puis citée. Le travail de contenu, de structure et de sources externes sert aux deux moteurs à la fois.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’être cité par ChatGPT ?",
      paragraphs: [
        "Être cité par ChatGPT signifie que votre page apparaît comme source dans une réponse, sous la forme d’un lien numéroté, ou que votre entreprise est nommée dans le texte comme réponse à la question posée.",
        "Les deux cas ne se travaillent pas tout à fait de la même façon. La citation d’une page récompense un contenu qui répond à une question. La mention d’une entreprise récompense une entité connue et décrite de façon cohérente sur le web.",
        "Dans les deux cas, ChatGPT ne consulte pas un annuaire. Il lance une recherche, lit des pages, puis décide lesquelles méritent d’apparaître. Notre guide pour [se référencer sur ChatGPT](/blog/apparaitre-chatgpt-client-cherche-entreprise) détaille la partie entreprise ; cet article se concentre sur la citation des pages.",
      ],
      subsections: [
        {
          title: "Mention, citation, recommandation : quelle différence ?",
          paragraphs: [
            "Une mention, c’est votre nom dans la réponse. Une citation, c’est votre page dans la liste des sources. Une recommandation, c’est votre entreprise présentée comme un choix à retenir pour le besoin exprimé.",
            "Une entreprise peut être citée sans être recommandée, par exemple quand son article explique un sujet. Elle peut aussi être recommandée sans que son site soit cité, parce que ChatGPT s’est appuyé sur un annuaire ou un média.",
          ],
          bullets: [
            "Mention : votre nom apparaît dans le texte de la réponse",
            "Citation : votre URL figure parmi les sources numérotées",
            "Recommandation : votre entreprise est proposée comme solution",
          ],
        },
      ],
    },
    {
      title: "Comment ChatGPT choisit-il les sources qu’il cite ?",
      paragraphs: [
        "ChatGPT choisit ses sources en deux temps : il interroge un index de recherche pour collecter des pages, puis il ne retient qu’une partie de ce qu’il a lu pour appuyer sa réponse.",
        "[Une étude d’Ahrefs portant sur 1,4 million de prompts montre que ChatGPT parcourt des dizaines de pages pour une seule requête mais n’en cite qu’environ 50 %, et que 88 % des URL finalement citées proviennent directement de son index de recherche](https://ahrefs.com/blog/fr/pourquoi-chatgpt-cite-pages/).",
        "Ce point change la stratégie. Être lu ne suffit pas, il faut être retenu. [La même étude relève que Reddit, pourtant très présent dans les pages récupérées, n’est cité qu’à un taux de 1,93 % et représente 67,8 % des URL non citées](https://ahrefs.com/blog/fr/pourquoi-chatgpt-cite-pages/).",
        "La recherche elle-même passe par un robot dédié. [OpenAI explique que OAI-SearchBot sert à faire remonter les sites dans les résultats de recherche de ChatGPT, et que les sites qui le bloquent n’apparaissent pas dans ses réponses de recherche](https://developers.openai.com/api/docs/bots).",
      ],
      subsections: [
        {
          title: "Quels sites ChatGPT cite-t-il le plus ?",
          paragraphs: [
            "Les sources de référence dominent, mais leur poids reste limité en volume. [D’après Ahrefs, Wikipédia est en tête des domaines les plus cités par ChatGPT en France avec 4,88 % des mentions, sur un échantillon de 957 000 prompts ChatGPT](https://ahrefs.com/blog/fr/top-domaines-cites-par-ia/).",
            "Autrement dit, plus de 95 % des citations vont à d’autres sites, dont des médias, des annuaires, des sites d’entreprises et des blogs spécialisés. La place existe pour une PME qui publie des réponses précises sur son métier.",
            "[La même analyse note que ChatGPT montre une nette préférence pour les sites d’actualité, avec des parts comprises entre 4 % et 2,6 % pour des médias comme Reuters](https://ahrefs.com/blog/fr/top-domaines-cites-par-ia/). Être repris par un média de votre secteur compte donc deux fois : pour la notoriété et pour la citation.",
          ],
        },
      ],
    },
    {
      title: "Comment être cité par les IA ?",
      paragraphs: [
        "Pour être cité par les IA, il faut réunir trois conditions dans cet ordre : être accessible aux robots des moteurs IA, répondre directement aux questions que posent vos clients, et être confirmé par des sources extérieures à votre site.",
        "Chaque condition a ses actions concrètes, c’est le cœur du GEO, le référencement pour les moteurs IA. Les trois sous-sections qui suivent reprennent les questions les plus posées à Google sur le sujet, avec la réponse pratique pour une PME.",
      ],
      subsections: [
        {
          title: "Comment se faire référencer par ChatGPT ?",
          paragraphs: [
            "Se faire référencer par ChatGPT commence par le fichier robots.txt. [OpenAI recommande d’autoriser OAI-SearchBot dans ce fichier et d’accepter les requêtes venant de ses plages d’adresses IP publiées pour que le site apparaisse dans les résultats de recherche](https://developers.openai.com/api/docs/bots).",
            "La prise en compte n’est pas immédiate. [OpenAI précise qu’il faut compter environ 24 heures après une modification du robots.txt pour que ses systèmes s’ajustent](https://developers.openai.com/api/docs/bots). Vérifiez ensuite que vos pages clés répondent vite et sans erreur.",
            "Il faut aussi être présent dans les index de recherche classiques, puisque ChatGPT s’appuie sur une recherche web avant de répondre. Un site bien indexé sur Google et Bing, avec un sitemap à jour, part avec une longueur d’avance.",
          ],
          bullets: [
            "Autoriser OAI-SearchBot dans le robots.txt et ne pas bloquer ses adresses IP",
            "Garder un sitemap à jour et des pages qui répondent en moins d’une seconde",
            "Publier le contenu dans le HTML, pas uniquement dans des scripts ou des images",
          ],
        },
        {
          title: "Comment apparaître dans ChatGPT ?",
          paragraphs: [
            "Apparaître dans ChatGPT demande des pages qui répondent à une question précise dès les premières lignes, puis développent avec des faits datés, des chiffres sourcés et des listes claires.",
            "Le titre compte autant que le texte. [Ahrefs observe que la pertinence du titre par rapport aux requêtes dérivées est un facteur important de citation, et que les pages dont l’URL est rédigée en langage naturel obtiennent un taux de citation de 89,78 % contre 81,11 % pour les autres](https://ahrefs.com/blog/fr/pourquoi-chatgpt-cite-pages/).",
            "La fraîcheur pèse aussi. [Selon Ahrefs, ChatGPT cite des URL vieilles de 458 jours de moins que les résultats organiques de Google, et l’âge médian des pages citées est tombé à 500 jours](https://ahrefs.com/blog/fr/pourquoi-chatgpt-cite-pages/). Mettre à jour un guide vaut souvent mieux qu’en écrire un nouveau.",
            "Notre article sur la façon d’[apparaître sur ChatGPT et les autres IA](/blog/referencement-chatgpt-apparaitre-ia) détaille la structure answer-first et le rôle du [fichier llms.txt](/blog/llms-txt-guide-pratique).",
          ],
        },
        {
          title: "Comment se faire référencer par les IA ?",
          paragraphs: [
            "Se faire référencer par les IA, au-delà de ChatGPT, repose sur la cohérence de votre entité. Nom, adresse, activité, dirigeants et profils doivent se retrouver identiques sur votre site, vos annuaires, vos réseaux et la presse.",
            "Les moteurs IA cherchent de la convergence entre plusieurs sources avant de nommer une entreprise. Notre analyse des [sources citées par les IA](/blog/sources-citees-ia-site-ne-suffit-pas) montre pourquoi un site seul, même excellent, ne suffit pas.",
            "Pour Google, le message officiel est clair. [Google écrit que les bonnes pratiques SEO restent pertinentes pour les Aperçus IA et le Mode IA, et qu’aucune exigence supplémentaire ni optimisation spéciale n’est requise pour y apparaître](https://developers.google.com/search/docs/appearance/ai-features?hl=fr).",
            "Un balisage [Schema.org Organization](/blog/schema-org-organization-baliser-entreprise) propre, des avis récents et quelques articles dans des médias de votre secteur forment le socle commun à tous les moteurs.",
          ],
        },
      ],
    },
    {
      title: "Quel contenu ChatGPT cite-t-il en priorité ?",
      paragraphs: [
        "ChatGPT cite en priorité les pages dont le titre colle à la question, dont l’URL est lisible, dont le contenu est récent et qui proviennent de son index de recherche plutôt que de forums ou de plateformes vidéo.",
        "[L’étude d’Ahrefs indique que les verticales spécialisées comme YouTube ou les archives académiques sont intégrées à grande échelle mais ne remontent presque jamais en tant que citations réelles](https://ahrefs.com/blog/fr/pourquoi-chatgpt-cite-pages/). Une page web classique reste le format le plus cité.",
        "Le tableau ci-dessous résume les critères observés et l’action correspondante pour une PME.",
      ],
      table: {
        caption: "Critères de citation observés et actions pour une PME",
        headers: ["Critère observé", "Ce que montrent les données", "Action concrète"],
        rows: [
          ["Origine de la page", "La majorité des citations vient de l’index de recherche", "Être indexé sur Google et Bing, autoriser OAI-SearchBot"],
          ["Titre et URL", "Titre proche de la question, URL en langage naturel", "Un titre en question, une URL courte avec les mots du sujet"],
          ["Fraîcheur", "Pages citées plus récentes que les résultats Google", "Mettre à jour les guides clés et afficher la date de modification"],
          ["Format", "Pages web citées, vidéos et forums rarement", "Publier des articles de fond en HTML, pas seulement des vidéos"],
          ["Réponse directe", "Les pages retenues répondent à la requête dérivée", "Une réponse de 60 à 90 mots en tête de page, puis le détail"],
          ["Cohérence de l’entité", "Les IA cherchent la convergence entre sources", "Mêmes informations partout, balisage Organization, avis"],
        ],
      },
    },
    {
      title: "Faut-il bloquer ou autoriser les robots d’OpenAI ?",
      paragraphs: [
        "Il faut autoriser le robot de recherche si vous voulez être cité, et décider séparément pour le robot d’entraînement. OpenAI distingue ses robots précisément pour permettre ce choix.",
        "[OpenAI indique que chaque réglage est indépendant : un site peut autoriser OAI-SearchBot pour apparaître dans les résultats de recherche tout en bloquant GPTBot pour signaler que son contenu ne doit pas servir à l’entraînement des modèles](https://developers.openai.com/api/docs/bots).",
        "Un troisième agent intervient quand un utilisateur demande à ChatGPT de lire une page. [OpenAI précise que ChatGPT-User n’explore pas le web de façon automatique, que les règles du robots.txt peuvent ne pas s’appliquer à ses actions, et qu’il ne sert pas à décider si un contenu apparaît dans la recherche](https://developers.openai.com/api/docs/bots).",
        "Pour une PME qui cherche des clients, bloquer OAI-SearchBot revient à fermer la porte. Le blocage de GPTBot est un choix éditorial qui n’empêche pas la citation.",
      ],
      bullets: [
        "OAI-SearchBot : à autoriser pour être cité dans les réponses de recherche",
        "GPTBot : concerne l’entraînement des modèles, choix indépendant",
        "ChatGPT-User : visites déclenchées par un utilisateur, hors robots.txt",
      ],
    },
    {
      title: "Comment savoir si ChatGPT vous cite ?",
      paragraphs: [
        "On sait si ChatGPT vous cite en combinant trois relevés : les statistiques officielles de Business Hub, un jeu de questions posé chaque semaine, et les visites venant de ChatGPT dans votre outil d’analyse.",
        "[OpenAI a lancé Entreprises dans ChatGPT en version bêta et indique que Business Hub fournit des statistiques agrégées incluant le nombre de mentions de l’entreprise, les clics vers son site et les sujets de découverte, c’est-à-dire les thèmes des conversations où le site est cité](https://openai.com/fr-FR/index/introducing-businesses-chatgpt/).",
        "L’enjeu justifie l’effort. [OpenAI présente ce service comme un moyen d’entrer en contact avec les 1,2 milliard de personnes qui utilisent ChatGPT chaque semaine](https://openai.com/fr-FR/index/introducing-businesses-chatgpt/).",
        "Le relevé manuel reste utile pour les questions sans votre nom. [France Num propose un test en dix minutes : noter cinq questions qu’un prospect poserait sans citer votre entreprise, puis les poser à ChatGPT, au Mode IA de Google et à Mistral](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia).",
        "Notre méthode pour [suivre sa visibilité dans ChatGPT](/blog/suivre-visibilite-chatgpt-ia) transforme ce test en relevé hebdomadaire, avec une part de présence comparable dans le temps et face aux concurrents.",
      ],
    },
    {
      title: "Une petite entreprise peut-elle être citée par ChatGPT ?",
      paragraphs: [
        "Oui, une petite entreprise peut être citée par ChatGPT, surtout sur des questions précises, locales ou de niche où les grands sites n’ont rien publié de clair.",
        "Le public est là. [France Num rapporte que près d’un Français sur deux utilise désormais l’IA générative, 48 % selon le Baromètre du numérique 2026, contre 20 % en 2023](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia). Une partie de ces usages concerne le choix d’un professionnel.",
        "La difficulté n’est pas la taille mais la méthode. Beaucoup de PME publient des pages de présentation qui ne répondent à aucune question. ChatGPT ne peut pas citer une page qui n’affirme rien de précis.",
        "Si vous confiez ce travail à un prestataire, [France Num conseille de demander la liste des services d’IA étudiés et le corpus de questions retenu, et signale comme alerte une évaluation reposant surtout sur des questions contenant déjà le nom de votre entreprise](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/etre-visible-dans-les-reponses-des-ia). Notre guide pour [choisir une agence de référencement ChatGPT](/blog/agence-referencement-chatgpt-comment-choisir) reprend ces critères.",
      ],
      subsections: [
        {
          title: "Que faire quand ChatGPT cite un concurrent et pas vous ?",
          paragraphs: [
            "Commencez par lire la source que ChatGPT a citée pour le concurrent. Souvent, ce n’est pas son site mais un annuaire, un comparatif ou un média où vous n’êtes pas présent.",
            "Ensuite, publiez la page qui manque : la réponse directe à la question posée, avec vos éléments de preuve. Notre article sur [ChatGPT qui recommande un concurrent](/blog/chatgpt-recommande-concurrent-pourquoi) décrit les causes les plus fréquentes et les corrections.",
          ],
        },
      ],
    },
    {
      title: "Scénario illustratif : un cabinet de conseil RH de 8 personnes",
      paragraphs: [
        "Ce scénario est illustratif. Il ne décrit pas un client réel mais une trajectoire crédible sur huit semaines pour un cabinet de conseil RH de huit personnes, basé à Nantes, absent des réponses de ChatGPT au départ.",
        "Semaine 1 : relevé initial sur 25 questions sans le nom du cabinet. Le cabinet n’est ni mentionné ni cité. Trois concurrents apparaissent, sourcés par deux annuaires professionnels et un média RH.",
        "Semaines 2 et 3 : le robots.txt autorise OAI-SearchBot, le sitemap est corrigé, le balisage Organization est posé. Quatre pages de services sont réécrites avec une réponse directe en tête et une FAQ.",
        "Semaines 4 à 6 : publication de trois guides qui répondent mot pour mot aux questions relevées, mise à jour datée de deux anciens articles, inscription sur les deux annuaires cités et proposition d’une tribune au média RH.",
        "Semaines 7 et 8 : nouveau relevé. Le cabinet est cité comme source sur 4 des 25 questions, mentionné sur 2, et Business Hub commence à afficher des mentions. Les questions les plus concurrentielles restent dominées par les médias nationaux.",
        "Ce résultat est modeste et c’est normal. Les citations arrivent d’abord sur les questions précises, puis s’étendent avec les sources externes. Notre offre de référencement IA suit ce rythme, sans promesse de miracle.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Être cité par ChatGPT se travaille avec des données publiques, une méthode GEO et de la patience. Voici l’essentiel.",
      ],
      bullets: [
        "ChatGPT lit des dizaines de pages par requête et n’en cite qu’une partie, surtout issues de son index de recherche",
        "Autorisez OAI-SearchBot dans le robots.txt ; le blocage de GPTBot est un choix séparé qui n’empêche pas la citation",
        "Un titre en question, une URL lisible, une réponse directe en tête et une date récente augmentent les chances d’être retenu",
        "Les pages web classiques sont citées, les vidéos et les forums très rarement",
        "Votre site ne suffit pas : annuaires, médias et avis doivent confirmer la même entité",
        "Mesurez avec Business Hub, un jeu de questions hebdomadaire et les visites venant de ChatGPT, puis [demandez un audit](/contact) pour fixer le point de départ",
      ],
    },
  ],
};

const agentVocalTransfertHumain: ArticleWithTables = {
  slug: "agent-vocal-ia-transfert-conseiller-humain-comparer",
  title: "Agent vocal IA et transfert vers un humain : comparer les offres",
  seoTitle: "Agent vocal IA avec transfert humain : le comparatif 2026",
  description:
    "Comparer les fournisseurs d’agents vocaux IA avec transfert vers un conseiller humain : fonctionnement, critères, questions et règles en France.",
  date: "24 novembre 2026",
  dateModified: "24 novembre 2026",
  readingTime: "12 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent vocal IA transfert humain",
    "comparer fournisseurs agents vocaux IA",
    "agent vocal IA conseiller humain",
    "transfert d’appel agent IA",
    "escalade vers un humain",
    "agents vocaux IA",
    "standard téléphonique IA",
    "agent IA téléphonique PME",
    "warm transfer",
    "agent conversationnel vocal",
  ],
  intro:
    "Un agent vocal IA qui ne sait pas passer la main à un humain finit par agacer vos clients et par vous faire perdre des appels. La capacité de transfert vers un conseiller, avec le contexte de la conversation, est donc le premier critère à comparer entre fournisseurs. Voici comment fonctionne ce transfert, les critères qui séparent une offre sérieuse d’une démonstration, et les règles à respecter en France.",
  quickAnswer: {
    question: "Comment comparer les fournisseurs d’agents vocaux IA avec transfert vers un conseiller humain ?",
    answer:
      "Comparez d’abord la qualité du transfert : l’agent vocal IA doit détecter quand passer la main, transférer l’appel vers le bon conseiller en gardant le client en ligne, et transmettre un résumé de la conversation. Vérifiez ensuite la latence, la compréhension du français et des accents, la connexion à votre téléphonie et à votre agenda ou CRM, l’hébergement des données en Europe, l’annonce de l’IA en début d’appel et le mode de facturation. Testez chaque offre avec de vrais appels avant de signer.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent vocal IA sur mesure", href: "/agents-ia/agent-vocal" },
    { label: "un agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "ce qu’un agent IA téléphonique fait pour une PME", href: "/blog/agent-ia-telephonique-pme" },
    { label: "la différence entre agent IA et chatbot", href: "/blog/agent-ia-vs-chatbot-difference-pme" },
    { label: "le coût d’un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
    { label: "les obligations RGPD et AI Act", href: "/blog/agent-ia-rgpd-ai-act-pme" },
  ],
  bodyCta: {
    intro: "Vous hésitez entre plusieurs fournisseurs d’agents vocaux IA ?",
    linkLabel: "Demandez un audit de vos appels",
    href: "/contact",
    outro: ", on relève vos motifs d’appel, vos règles de transfert et on teste les offres avec vous.",
  },
  relatedSlugs: [
    "agent-ia-telephonique-pme",
    "agent-ia-sur-mesure-pme",
    "agent-ia-vs-chatbot-difference-pme",
    "combien-coute-agent-ia-pme",
    "agent-ia-rgpd-ai-act-pme",
  ],
  faqTitle: "FAQ : agent vocal IA et transfert vers un conseiller humain",
  faqItems: [
    {
      question: "Un agent vocal IA peut-il transférer un appel vers un conseiller humain ?",
      answer:
        "Oui, c’est une fonction de base des plateformes sérieuses. L’agent détecte le besoin de transfert, met le client en attente ou le prévient, puis bascule l’appel vers un numéro, une file d’attente ou un conseiller précis. Les meilleures offres transmettent aussi un résumé de la conversation pour que le client ne se répète pas.",
    },
    {
      question: "Quelle différence entre un transfert à froid et un transfert accompagné ?",
      answer:
        "Dans un transfert à froid, l’agent IA bascule l’appel et disparaît : le conseiller décroche sans contexte. Dans un transfert accompagné, l’agent reste en ligne le temps de présenter le client au conseiller, ou lui envoie un résumé écrit avant de raccrocher. Le second coûte un peu plus cher et évite de faire répéter le client.",
    },
    {
      question: "Que se passe-t-il si aucun conseiller n’est disponible ?",
      answer:
        "Un bon agent vocal IA a un plan de repli : proposer un rappel à une heure précise, prendre un message structuré, créer une tâche dans votre outil ou envoyer un SMS de confirmation. Ce scénario doit être testé avant la mise en service, car il concerne les soirs, les week-ends et les pics d’appels.",
    },
    {
      question: "Faut-il annoncer au client qu’il parle à une IA ?",
      answer:
        "Oui. Le règlement européen sur l’IA impose d’informer les personnes qu’elles interagissent avec un système d’IA dès le début de la première interaction, sauf si c’est évident. Une phrase claire en ouverture d’appel suffit, et elle rassure plus qu’elle n’effraie quand l’agent propose tout de suite un conseiller si besoin.",
    },
    {
      question: "Combien de temps faut-il pour mettre en place un agent vocal IA avec transfert ?",
      answer:
        "Une offre clé en main se configure en quelques jours pour un motif d’appel simple, comme la prise de rendez-vous. Un agent relié à votre téléphonie, votre agenda et votre CRM, avec des règles de transfert par équipe et un repli en cas d’absence, demande plutôt quelques semaines de projet et un mois de réglages après le lancement.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent vocal IA avec transfert vers un conseiller humain ?",
      paragraphs: [
        "Un agent vocal IA avec transfert vers un conseiller humain est un programme qui répond au téléphone, comprend la demande, la traite quand il le peut, et passe l’appel à une personne de votre équipe quand la situation le demande.",
        "La différence avec un serveur vocal classique tient en deux points. L’agent comprend des phrases libres au lieu de proposer un menu à touches, et il décide lui-même du moment où un humain doit reprendre la main.",
        "Pour une PME, cette fonction de transfert est ce qui rend l’outil acceptable par les clients. Elle évite l’impasse du robot qui tourne en rond, et elle protège les cas sensibles : réclamation, urgence, client mécontent, demande hors périmètre.",
        "Notre guide sur [ce qu’un agent IA téléphonique fait pour une PME](/blog/agent-ia-telephonique-pme) décrit les cas d’usage ; cet article se concentre sur le transfert et sur la comparaison des fournisseurs.",
      ],
      subsections: [
        {
          title: "Qu’est-ce qu’un agent conversationnel vocal ?",
          paragraphs: [
            "Un agent conversationnel vocal est un système qui tient une conversation parlée en temps réel. Il transcrit la voix du client, comprend l’intention, génère une réponse, puis la prononce avec une voix de synthèse, le tout en moins d’une seconde pour rester naturel.",
            "Il devient un agent IA au sens plein quand il agit : consulter un agenda, créer une fiche, envoyer un SMS, transférer l’appel. Notre article sur [la différence entre agent IA et chatbot](/blog/agent-ia-vs-chatbot-difference-pme) détaille cette frontière.",
          ],
        },
      ],
    },
    {
      title: "Comment fonctionne le transfert ?",
      paragraphs: [
        "Le transfert fonctionne en trois temps : l’agent vocal IA détecte un motif de transfert, choisit la destination selon vos règles, puis bascule l’appel sur votre téléphonie en transmettant ce qu’il a compris de la demande.",
        "Techniquement, l’appel arrive par une ligne SIP, c’est-à-dire une ligne téléphonique qui passe par internet, et l’agent demande à cette ligne de rediriger la communication. [OpenAI documente par exemple un point d’accès qui transfère un appel en cours vers un numéro de téléphone ou une adresse SIP, après quoi le système en aval gère la suite de l’appel](https://developers.openai.com/api/docs/guides/realtime-sip).",
        "Ce mécanisme de base correspond au transfert à froid. Le conseiller reçoit l’appel comme n’importe quel autre, sans savoir ce qui a été dit. C’est le transfert accompagné qui fait la différence entre les fournisseurs.",
      ],
      subsections: [
        {
          title: "Transfert à froid ou transfert accompagné : lequel choisir ?",
          paragraphs: [
            "Le transfert à froid convient aux cas simples : le client demande explicitement un humain, et n’importe quel conseiller peut répondre. Il est rapide et disponible chez presque tous les fournisseurs.",
            "Le transfert accompagné ajoute le contexte. L’agent envoie au conseiller un résumé écrit, le nom du client, le motif et ce qui a déjà été vérifié, ou reste en ligne quelques secondes pour faire les présentations. Le client ne répète rien.",
            "Pour une PME qui reçoit des appels variés, le transfert accompagné est le bon choix dès que plusieurs personnes peuvent décrocher. C’est aussi le critère le plus souvent absent des démonstrations commerciales.",
          ],
          bullets: [
            "À froid : bascule immédiate, aucun contexte, adapté aux demandes explicites d’un humain",
            "Accompagné : résumé transmis ou présentation en ligne, adapté aux réclamations et aux dossiers en cours",
            "Repli : rappel programmé ou message structuré quand personne ne peut décrocher",
          ],
        },
        {
          title: "Quand l’agent vocal IA doit-il passer la main à un humain ?",
          paragraphs: [
            "L’agent doit passer la main quand le client le demande, quand il ne comprend pas deux fois de suite, quand la demande sort de son périmètre, quand le ton monte, ou quand la décision engage de l’argent ou une responsabilité.",
            "Ces règles s’écrivent noir sur blanc avant la mise en service. Un fournisseur sérieux vous demande cette liste et la fait évoluer avec vous le premier mois, à partir des appels réellement transférés.",
          ],
          bullets: [
            "Demande explicite : « je veux parler à quelqu’un »",
            "Incompréhension répétée ou silence prolongé",
            "Sujet hors périmètre : litige, devis complexe, question juridique",
            "Signes d’agacement ou urgence déclarée",
            "Décision engageante : annulation, remboursement, engagement contractuel",
          ],
        },
      ],
    },
    {
      title: "Quels critères pour comparer les fournisseurs d’agents vocaux IA ?",
      paragraphs: [
        "Pour comparer les fournisseurs d’agents vocaux IA, il faut noter chaque offre sur dix critères, en commençant par le transfert, puis tester les trois meilleures avec de vrais appels de vos clients.",
        "Le tableau ci-dessous résume les critères, ce qu’il faut vérifier et le test à faire. Il vaut pour une offre clé en main comme pour [un agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme).",
      ],
      table: {
        caption: "Dix critères pour comparer les fournisseurs d’agents vocaux IA avec transfert",
        headers: ["Critère", "Ce qu’il faut vérifier", "Test à faire"],
        rows: [
          ["Transfert accompagné", "Résumé transmis au conseiller, présentation en ligne, règles par équipe", "Demander un humain en milieu de conversation et vérifier ce que reçoit le conseiller"],
          ["Repli sans conseiller", "Rappel programmé, message structuré, SMS de confirmation", "Appeler hors horaires et vérifier la trace laissée dans vos outils"],
          ["Latence", "Temps entre la fin de votre phrase et le début de la réponse", "Poser cinq questions courtes et chronométrer les silences"],
          ["Français et accents", "Compréhension du vocabulaire métier, des noms propres, des accents régionaux", "Faire appeler trois personnes différentes, dont une avec du bruit de fond"],
          ["Connexion téléphonie", "Compatibilité avec votre opérateur ou votre standard, ligne SIP, portage du numéro", "Demander la liste des opérateurs et standards déjà connectés"],
          ["Connexion métier", "Agenda, CRM, logiciel de gestion, prise de rendez-vous réelle", "Faire poser un rendez-vous et vérifier qu’il apparaît dans l’agenda"],
          ["Annonce de l’IA", "Phrase d’ouverture claire, possibilité de demander un humain à tout moment", "Écouter l’ouverture d’appel et tester la demande d’humain dès la première seconde"],
          ["Données", "Hébergement en Europe, durée de conservation, accès aux enregistrements", "Demander où sont stockés audio et transcriptions, et pour combien de temps"],
          ["Pilotage", "Tableau de bord, transcriptions, taux de transfert, motifs d’appel", "Demander une capture du tableau de bord d’un client existant"],
          ["Facturation", "À la minute, à l’appel, abonnement ; frais de mise en place ; engagement", "Faire chiffrer votre volume d’appels réel sur un mois"],
        ],
      },
      subsections: [
        {
          title: "Quelle IA peut parler en vocal ?",
          paragraphs: [
            "Plusieurs familles de modèles savent parler en vocal : les modèles de conversation en temps réel qui écoutent et répondent directement, et les chaînes classiques qui assemblent une transcription, un modèle de langage et une synthèse vocale.",
            "Pour une PME, la question n’est pas quel modèle, mais qui l’exploite. Le fournisseur assemble ces briques, les relie à votre téléphonie et règle le transfert. Deux offres bâties sur le même modèle peuvent donner des résultats très différents.",
            "Le marché bouge vite. [OpenAI propose ainsi un point d’accès SIP dédié à la résidence des données en Europe pour les appels téléphoniques traités par son API temps réel](https://developers.openai.com/api/docs/guides/realtime-sip). Demandez à chaque fournisseur quel modèle il utilise, où il est hébergé et comment il le remplace si besoin.",
          ],
        },
        {
          title: "Quel est le meilleur assistant vocal IA ?",
          paragraphs: [
            "Il n’existe pas de meilleur assistant vocal IA dans l’absolu. Le meilleur est celui qui traite vos motifs d’appel les plus fréquents, transfère proprement le reste et se connecte à vos outils sans développement lourd.",
            "On distingue trois familles. Le standard téléphonique IA clé en main, rapide à mettre en place pour un ou deux motifs d’appel. La plateforme de construction, qui demande des compétences techniques mais s’adapte à tout. L’agent sur mesure, conçu et exploité par un prestataire à partir de vos règles.",
            "Notre guide pour [choisir une agence d’agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) aide à départager ces trois voies selon la taille de l’équipe et le volume d’appels.",
          ],
        },
      ],
    },
    {
      title: "Quelles questions poser à un fournisseur avant de signer ?",
      paragraphs: [
        "Avant de signer, posez à chaque fournisseur d’agents vocaux IA les mêmes douze questions, par écrit, et comparez les réponses. Une réponse vague sur le transfert ou sur les données est un signal d’alerte.",
      ],
      bullets: [
        "Que reçoit exactement le conseiller au moment du transfert : résumé, transcription, fiche client ?",
        "L’agent peut-il transférer vers une personne précise, une équipe ou une file selon le motif ?",
        "Que fait l’agent si personne ne décroche après le transfert ?",
        "Quel est le taux de transfert moyen observé chez vos clients de mon secteur ?",
        "Quelle latence moyenne mesurez-vous en français sur une ligne mobile ?",
        "Comment l’agent gère-t-il un client qui coupe la parole ou qui parle vite ?",
        "Avec quels opérateurs, standards et agendas êtes-vous déjà connectés ?",
        "Où sont hébergés les enregistrements et les transcriptions, et pendant combien de temps ?",
        "Comment est formulée l’annonce de l’IA en début d’appel, et peut-on la modifier ?",
        "Qui écrit et fait évoluer les règles de transfert, et à quel rythme ?",
        "Que comprend le prix : minutes, numéro, mise en place, modifications, support ?",
        "Puis-je écouter dix appels réels, transferts compris, d’un client qui vous autorise à les partager ?",
      ],
    },
    {
      title: "Quelles règles respecter en France pour un agent vocal IA ?",
      paragraphs: [
        "Un agent vocal IA doit respecter quatre règles en France : annoncer qu’il est une IA, ne pas démarcher sans consentement, limiter l’enregistrement des appels à ce qui est nécessaire, et protéger les données personnelles.",
        "[La Commission européenne rappelle que l’article 50 du règlement sur l’IA impose que les personnes soient informées qu’elles interagissent avec un système d’IA dès le début de la première interaction, de manière claire et distincte, sauf si c’est évident](https://digital-strategy.ec.europa.eu/fr/faqs/transparency-obligations-under-article-50-ai-act). L’annonce en ouverture d’appel n’est donc pas une option.",
        "Pour les appels sortants, la règle a changé. [Service-Public indique que depuis le 11 août 2026, le démarchage téléphonique est interdit par principe pour tous les secteurs, sauf accord préalable du consommateur exprimé par un acte positif clair, pour une durée qui ne peut pas dépasser un an](https://entreprendre.service-public.gouv.fr/actualites/A18384). Un agent vocal qui rappelle vos clients doit s’appuyer sur ce consentement.",
        "L’enregistrement des conversations est encadré. [La CNIL précise que l’écoute et l’enregistrement des appels sur le lieu de travail doivent répondre à une nécessité reconnue, rester proportionnés, et qu’un dispositif permanent ou systématique n’est pas admis sauf texte légal](https://www.cnil.fr/fr/lecoute-et-lenregistrement-des-appels-sur-le-lieu-de-travail). Demandez au fournisseur comment il applique cette règle aux transcriptions.",
        "Notre article sur [les obligations RGPD et AI Act](/blog/agent-ia-rgpd-ai-act-pme) détaille le registre, l’information des clients et le contrat avec le prestataire.",
      ],
    },
    {
      title: "Quel est le prix d’un agent IA ?",
      paragraphs: [
        "Le prix d’un agent vocal IA dépend de trois choses : le mode de facturation, le volume d’appels et le niveau d’intégration. Les offres se facturent à la minute, à l’appel ou par abonnement, avec parfois des frais de mise en place.",
        "Les comparaisons de prix affichés trompent souvent. Une minute bon marché peut cacher le coût du numéro, de la ligne SIP, du modèle de langage, de la synthèse vocale et des minutes de transfert vers vos conseillers. Faites chiffrer votre volume réel, transferts compris.",
        "L’adoption progresse et les budgets suivent. [Le Baromètre France Num 2026 indique que 40 % des TPE et PME utilisent des solutions d’intelligence artificielle, que 24 % utilisent des chatbots, assistants ou outils de ce type, et que 19 % utilisent des solutions payantes](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence).",
        "Notre guide sur [le coût d’un agent IA](/blog/combien-coute-agent-ia-pme) donne les ordres de grandeur par famille d’offre et la méthode pour calculer le retour sur investissement à partir des appels manqués.",
      ],
    },
    {
      title: "Scénario illustratif : un cabinet de courtage en assurance de 12 personnes",
      paragraphs: [
        "Ce scénario est illustratif. Il ne décrit pas un client réel mais une trajectoire crédible sur huit semaines pour un cabinet de courtage en assurance de douze personnes qui manque un appel sur quatre aux heures de pointe.",
        "Semaine 1 : relevé des motifs d’appel sur deux semaines d’historique. Trois motifs font 70 % du volume : attestation, suivi de sinistre, prise de rendez-vous. Les règles de transfert sont écrites : sinistre en cours et réclamation vont toujours à un conseiller.",
        "Semaines 2 et 3 : trois fournisseurs sont testés avec les mêmes dix appels joués par l’équipe. Deux offres transfèrent à froid sans résumé ; une seule envoie le motif et le nom du client au conseiller. Elle est retenue.",
        "Semaines 4 et 5 : connexion à la téléphonie et à l’agenda, annonce de l’IA en ouverture, repli par rappel programmé quand personne ne décroche. Mise en service sur le débordement uniquement, c’est-à-dire les appels non décrochés après vingt secondes.",
        "Semaines 6 à 8 : l’équipe relit les transcriptions chaque matin. Les règles de transfert sont ajustées deux fois. Au bout de huit semaines, les appels manqués ont nettement baissé, un tiers des appels pris par l’agent sont transférés avec contexte, et les conseillers ne font plus répéter les clients.",
        "Le gain n’est pas le remplacement des conseillers. C’est le temps rendu aux dossiers complexes et les appels qui ne se perdent plus. [Nos agents IA pour PME](/agents-ia) suivent cette méthode, débordement d’abord, extension ensuite.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Comparer des fournisseurs d’agents vocaux IA revient à comparer leur façon de passer la main. Voici l’essentiel.",
      ],
      bullets: [
        "Le transfert accompagné, avec résumé transmis au conseiller, est le premier critère ; le transfert à froid existe partout",
        "Écrivez vos règles de transfert avant de tester : demande explicite, incompréhension, hors périmètre, agacement, décision engageante",
        "Testez chaque offre avec de vrais appels : latence, accents, rendez-vous réellement posé, repli hors horaires",
        "Annonce de l’IA en début d’appel, consentement pour les appels sortants, enregistrement limité et données hébergées en Europe",
        "Faites chiffrer votre volume réel, transferts compris, plutôt que de comparer des prix à la minute",
        "Commencez par le débordement, relisez les transcriptions le premier mois, puis [demandez un audit](/contact) pour élargir le périmètre",
      ],
    },
  ],
};

const agentIaRecrutement: ArticleWithTables = {
  slug: "agent-ia-recrutement-pme-trier-candidatures",
  title: "Agent IA recrutement PME : trier, répondre, planifier sans dérive",
  seoTitle: "Agent IA pour le recrutement en PME : le guide 2026",
  description:
    "Ce qu’un agent IA de recrutement fait pour une PME : tri des candidatures, réponses, entretiens, limites, règles Code du travail, CNIL et AI Act.",
  date: "26 novembre 2026",
  dateModified: "26 novembre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA recrutement",
    "agent IA recrutement PME",
    "IA recrutement PME",
    "trier les candidatures avec l’IA",
    "préqualification des candidats",
    "IA dans les RH",
    "AI Act recrutement",
    "CNIL recrutement",
    "ATS PME",
    "automatiser le recrutement",
  ],
  intro:
    "Recruter dans une PME, c’est souvent le dirigeant ou l’assistante qui trie des dizaines de candidatures le soir, répond en retard et perd les meilleurs profils en route. Un agent IA de recrutement reprend ces tâches répétitives : lecture des candidatures, réponses, prise de rendez-vous, préparation des entretiens. Il ne choisit pas pour vous, et c’est précisément ce qui le rend légal et utile.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA de recrutement pour une PME ?",
    answer:
      "Un agent IA de recrutement est un programme qui lit les candidatures reçues, les compare aux critères du poste, répond aux candidats, propose des créneaux d’entretien et prépare une grille de questions, en se connectant à votre boîte mail, votre agenda et votre outil de suivi. Dans une PME, il fait gagner les heures passées à trier et à relancer, mais la décision de retenir ou d’écarter un candidat reste humaine : le tri automatisé des CV est classé à haut risque par le règlement européen sur l’IA.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent IA de recrutement sur mesure", href: "/agents-ia/agent-recrutement" },
    { label: "un agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "les obligations RGPD et AI Act d’un agent IA", href: "/blog/agent-ia-rgpd-ai-act-pme" },
    { label: "la différence entre agent IA et chatbot", href: "/blog/agent-ia-vs-chatbot-difference-pme" },
    { label: "le coût d’un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
    { label: "comment choisir une agence agents IA", href: "/blog/agence-agents-ia-comment-choisir-prestataire" },
    { label: "agent IA ou embauche", href: "/blog/agent-ia-ou-embauche-pme" },
  ],
  bodyCta: {
    intro: "Vous recrutez sans service RH et les candidatures s’empilent ?",
    linkLabel: "Demandez un diagnostic de votre processus de recrutement",
    href: "/contact",
    outro: ", on liste les tâches qu’un agent IA peut reprendre chez vous et celles qui doivent rester humaines.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-rgpd-ai-act-pme",
    "agent-ia-outlook-gestion-emails-pme",
    "combien-coute-agent-ia-pme",
    "agence-agents-ia-comment-choisir-prestataire",
  ],
  faqTitle: "FAQ : agent IA et recrutement en PME",
  faqItems: [
    {
      question: "Un agent IA peut-il refuser un candidat à ma place ?",
      answer:
        "Non, et il ne doit pas le faire. Le tri automatisé des candidatures figure parmi les usages à haut risque du règlement européen sur l’IA, et le Code du travail impose des méthodes pertinentes et annoncées aux candidats. L’agent prépare un classement argumenté, signale les critères manquants et rédige les réponses ; une personne valide chaque refus et chaque convocation.",
    },
    {
      question: "Faut-il prévenir les candidats qu’une IA traite leur candidature ?",
      answer:
        "Oui. Le Code du travail prévoit que le candidat soit informé, avant leur mise en œuvre, des méthodes et techniques d’aide au recrutement utilisées à son égard. Une phrase claire dans l’annonce et dans l’accusé de réception suffit, en précisant qu’une personne prend la décision finale.",
    },
    {
      question: "Quelles données un agent IA de recrutement a-t-il le droit de lire ?",
      answer:
        "Uniquement celles qui servent à évaluer la capacité à occuper le poste : parcours, compétences, disponibilités, autorisation de travailler. La CNIL rappelle que la situation familiale, le lieu de naissance ou les salaires passés n’ont pas à être collectés. Configurez l’agent pour ignorer ces informations, même si le candidat les mentionne.",
    },
    {
      question: "Une PME sans service RH peut-elle utiliser un agent IA de recrutement ?",
      answer:
        "Oui, c’est même le cas le plus fréquent. L’agent se branche sur la boîte mail de recrutement, l’agenda et, s’il existe, l’outil de suivi des candidatures. Le dirigeant ou l’assistante garde la main sur les décisions et consacre son temps aux entretiens plutôt qu’au tri.",
    },
    {
      question: "Combien de temps faut-il pour mettre en place un agent IA de recrutement ?",
      answer:
        "Pour un poste type et une boîte mail dédiée, comptez quelques jours de configuration et deux à trois semaines de rodage avec relecture humaine systématique. Un agent relié à un ATS, à plusieurs agendas et à des grilles d’entretien par métier demande plutôt un à deux mois, le temps de fiabiliser chaque étape.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA de recrutement pour une PME ?",
      paragraphs: [
        "Un agent IA de recrutement est un programme qui exécute, à votre place, les étapes répétitives d’un recrutement : lire les candidatures, les rapprocher de la fiche de poste, répondre aux candidats, proposer des créneaux, préparer les entretiens et rédiger les comptes rendus.",
        "Il se distingue d’un simple assistant conversationnel par sa capacité à agir dans vos outils. Il ouvre les mails reçus sur recrutement@votre-entreprise.fr, crée une fiche dans votre tableau de suivi, pose un rendez-vous dans l’agenda et envoie la confirmation. Notre article sur [la différence entre agent IA et chatbot](/blog/agent-ia-vs-chatbot-difference-pme) détaille cette frontière.",
        "Ce qu’il ne fait pas compte autant que ce qu’il fait. Il ne décide pas de retenir ou d’écarter une personne, il ne note pas la voix ni le visage d’un candidat, et il ne collecte pas plus de données que le poste ne l’exige. Ces trois limites viennent du droit, pas d’une prudence excessive, et nous y revenons plus bas.",
        "Pour une PME, l’intérêt est simple : le tri et les relances absorbent des heures que personne n’a, alors que les entretiens et la décision demandent justement du temps humain. Un [agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme) déplace le temps du premier bloc vers le second.",
      ],
    },
    {
      title: "Quelle est la relation entre l’intelligence artificielle et les PME ?",
      paragraphs: [
        "Les PME françaises recrutent beaucoup et recrutent difficilement. [D’après l’enquête Besoins en main-d’œuvre 2026 de France Travail, les entreprises déclarent 2,275 millions d’intentions de recrutement, dont deux sur trois dans les PME et TPE, et 43,8 % des projets sont jugés difficiles](https://www.francetravail.org/accueil/actualites/2026/enquete-bmo-2026-france-travail-deploie-sa-strategie-sectorielle-face-a-pres-de-2-3-millions-de-projets-de-recrutement.html?type=article).",
        "Les difficultés varient selon les métiers. [La même enquête note 54 % de projets jugés difficiles dans la santé, le social et les services à la personne, et 44 % dans l’hôtellerie-restauration](https://www.francetravail.org/accueil/actualites/2026/enquete-bmo-2026-france-travail-deploie-sa-strategie-sectorielle-face-a-pres-de-2-3-millions-de-projets-de-recrutement.html?type=article). Dans ces secteurs, répondre vite à chaque candidat devient un avantage concurrentiel.",
        "Côté outils, l’IA s’installe. [Le Baromètre France Num 2026 de la Direction générale des entreprises indique que 40 % des TPE et PME utilisent des solutions d’intelligence artificielle, soit 14 points de plus en un an, et 53 % des PME](https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence). Le recrutement est l’un des premiers usages qui justifie un agent plutôt qu’un simple assistant.",
        "La relation reste pourtant asymétrique : la PME a le besoin, mais rarement le temps de cadrer un projet IA. D’où l’importance de partir d’un processus précis, le recrutement, plutôt que d’un outil générique. Notre guide sur [comment utiliser l’IA en entreprise](/blog/comment-utiliser-ia-entreprise) décrit cette approche par usage.",
      ],
    },
    {
      title: "Comment utiliser l’IA dans les RH ?",
      paragraphs: [
        "Dans une PME, l’IA en ressources humaines commence presque toujours par le recrutement, parce que c’est la tâche la plus répétitive et la plus urgente. Voici les cinq étapes qu’un agent IA peut prendre en charge, dans l’ordre où elles se présentent.",
      ],
      subsections: [
        {
          title: "Rédiger et diffuser l’annonce",
          paragraphs: [
            "L’agent part de votre fiche de poste et de deux ou trois annonces précédentes pour rédiger un texte clair, sans jargon ni critère discriminant. Il adapte le format aux sites d’emploi que vous utilisez et prépare la version courte pour LinkedIn ou votre site.",
            "Vous relisez et vous publiez. Le gain se situe surtout dans la cohérence : chaque annonce rappelle les mêmes informations sur le poste, le lieu, les horaires et la rémunération, ce qui réduit les candidatures hors cible.",
          ],
        },
        {
          title: "Trier et préqualifier les candidatures",
          paragraphs: [
            "C’est le cœur de l’agent IA de recrutement. Il lit chaque candidature reçue, vérifie les critères objectifs du poste (diplôme exigé, permis, disponibilité, zone géographique, autorisation de travailler) et produit un tableau avec, pour chaque candidat, les critères remplis, les critères manquants et les points à vérifier en entretien.",
            "Il ne classe pas les personnes par un score opaque. Il présente les faits et vous laisse décider qui rencontrer. Cette règle, « l’agent prépare, l’humain décide », est celle qui tient face au Code du travail et au règlement européen sur l’IA, et nous la détaillons dans la partie sur les règles.",
            "En pratique, l’agent envoie chaque matin la liste des nouvelles candidatures avec son tableau, et vous cochez celles à convoquer. Notre article sur [un agent IA pour gérer les emails dans Outlook](/blog/agent-ia-outlook-gestion-emails-pme) montre comment cette lecture de boîte mail fonctionne.",
          ],
        },
        {
          title: "Répondre aux candidats et planifier les entretiens",
          paragraphs: [
            "Chaque candidat reçoit un accusé de réception le jour même, qui indique les étapes et le délai de réponse. Pour les profils que vous avez retenus, l’agent propose des créneaux à partir de votre agenda, confirme le rendez-vous, envoie l’adresse ou le lien de visioconférence et rappelle la veille.",
            "Pour les candidats non retenus, l’agent prépare une réponse personnalisée que vous validez avant envoi. Répondre à tout le monde, vite et poliment, protège votre réputation d’employeur dans un bassin d’emploi où tout le monde se connaît.",
          ],
        },
        {
          title: "Préparer l’entretien",
          paragraphs: [
            "À partir de la fiche de poste et du tableau de préqualification, l’agent rédige une grille d’entretien : mêmes questions pour tous les candidats, points à creuser propres à chaque parcours, mises en situation liées au poste. Après l’entretien, il met au propre vos notes dictées et les range dans la fiche du candidat.",
            "La limite est nette : l’agent n’écoute pas l’entretien pour évaluer le ton, la confiance ou les émotions du candidat. Ce type d’analyse relève des usages à haut risque, voire interdits, du règlement européen sur l’IA, et n’apporte rien de fiable à une PME.",
          ],
        },
        {
          title: "Préparer l’intégration",
          paragraphs: [
            "Une fois le contrat signé, le même agent prépare la liste des documents à demander, les accès à créer, le planning de la première semaine et le message de bienvenue à l’équipe. Il relance les personnes concernées si un élément manque la veille de l’arrivée.",
            "Cette étape est souvent oubliée alors qu’elle conditionne la période d’essai. Un nouvel arrivant qui trouve son poste, ses accès et un programme le premier jour reste plus volontiers.",
          ],
        },
      ],
    },
    {
      title: "Que doit faire l’agent, et que doit garder l’humain ?",
      paragraphs: [
        "Le partage des rôles n’est pas une question de confort, c’est ce qui rend le dispositif conforme. Le tableau suivant résume, pour chaque tâche, ce que l’agent IA de recrutement peut prendre en charge et ce qui reste à une personne de l’entreprise.",
      ],
      table: {
        caption: "Répartition des tâches entre l’agent IA et l’équipe dans un recrutement de PME.",
        headers: ["Tâche", "Ce que fait l’agent IA", "Ce que garde l’humain", "Point de vigilance"],
        rows: [
          ["Annonce", "Rédige, adapte aux sites d’emploi, vérifie l’absence de critère discriminant", "Valide le contenu et publie", "Rémunération et conditions réelles, pas de promesse floue"],
          ["Tri des candidatures", "Vérifie les critères objectifs, produit un tableau par candidat", "Décide qui convoquer et qui écarter", "Aucun score opaque, aucune donnée hors poste"],
          ["Réponses aux candidats", "Accusé de réception, relances, réponses négatives préparées", "Valide les refus avant envoi", "Informer que des outils d’aide au recrutement sont utilisés"],
          ["Entretiens", "Propose les créneaux, confirme, prépare la grille, met les notes au propre", "Conduit l’entretien et évalue", "Pas d’analyse de la voix, du visage ou des émotions"],
          ["Décision", "Rassemble les éléments factuels dans un dossier", "Prend la décision et la motive", "Garder une trace des critères utilisés"],
          ["Intégration", "Liste des documents, accès, planning, relances", "Accueille et accompagne", "Données du salarié limitées au nécessaire"],
        ],
      },
      closing: [
        "Si vous hésitez entre recruter et confier une partie de ce travail à un agent, notre page [agent IA ou embauche](/blog/agent-ia-ou-embauche-pme) donne les critères pour décider, tâche par tâche.",
      ],
    },
    {
      title: "Quelles règles s’appliquent à un agent IA de recrutement en 2026 ?",
      paragraphs: [
        "Trois textes encadrent l’usage d’un agent IA dans un recrutement en France : le Code du travail, le RGPD tel que la CNIL l’applique au recrutement, et le règlement européen sur l’IA. Aucun n’interdit l’agent ; tous imposent la façon de s’en servir.",
      ],
      subsections: [
        {
          title: "Le Code du travail : informer les candidats et rester pertinent",
          paragraphs: [
            "[L’article L1221-8 du Code du travail prévoit que le candidat à un emploi est expressément informé, préalablement à leur mise en œuvre, des méthodes et techniques d’aide au recrutement utilisées à son égard, et que ces méthodes doivent être pertinentes au regard de la finalité poursuivie](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006900847).",
            "Concrètement, votre annonce et votre accusé de réception mentionnent qu’un outil d’aide au recrutement trie les critères objectifs et prépare les échanges, et qu’une personne prend les décisions. La pertinence interdit les critères sans lien avec le poste, par exemple un test de personnalité pour un poste de préparateur de commandes.",
          ],
        },
        {
          title: "Le RGPD et la CNIL : collecter le minimum",
          paragraphs: [
            "[La CNIL publie un guide du recrutement en 19 fiches et rappelle que seules des données adéquates, pertinentes et strictement nécessaires à la sélection du candidat et au déroulement de l’entretien peuvent être collectées](https://www.cnil.fr/fr/le-guide-du-recrutement). L’agent doit donc être configuré pour ne retenir que ces données, même si une candidature en contient davantage.",
            "La CNIL contrôle ce point. [Dans une mise en demeure publiée sur son site, elle a rappelé qu’un recruteur ne peut pas exiger le lieu de naissance, les informations sur la famille ou le montant des salaires passés d’un candidat](https://www.cnil.fr/fr/recrutement-la-cnil-met-en-demeure-une-societe-de-minimiser-la-collecte-de-donnees-personnelles-de). Un agent qui résume une candidature doit ignorer ces éléments, et la durée de conservation des dossiers doit être fixée à l’avance.",
            "Notre article sur [les obligations RGPD et AI Act d’un agent IA](/blog/agent-ia-rgpd-ai-act-pme) donne la liste des documents à préparer : registre des traitements, information des candidats, contrat avec le prestataire, durée de conservation.",
          ],
        },
        {
          title: "L’AI Act : le tri des CV est un usage à haut risque",
          paragraphs: [
            "[La Commission européenne classe parmi les usages à haut risque les outils d’IA pour l’emploi et la gestion des travailleurs, en citant les logiciels de tri de CV pour le recrutement](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Ces systèmes devront respecter des obligations d’évaluation des risques, de qualité des données, de traçabilité, de documentation et de supervision humaine.",
            "Le calendrier a bougé. [D’après la même page de la Commission, le règlement de simplification dit « AI Omnibus » est entré en vigueur le 27 juillet 2026, et les règles pour les systèmes à haut risque dans l’emploi s’appliquent à partir du 2 décembre 2027](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Les obligations de transparence, elles, s’appliquent depuis août 2026, et l’obligation de formation à l’IA depuis février 2025.",
            "Pour une PME, la conclusion est pratique : un agent qui prépare et qui informe, sans décider ni noter les personnes, reste hors du cœur du haut risque, et les règles du Code du travail et du RGPD s’appliquent déjà. Un agent qui classerait seul les candidats devrait, lui, respecter les obligations complètes fin 2027.",
          ],
        },
      ],
    },
    {
      title: "Quel outil choisir : ATS avec IA, assistant généraliste ou agent sur mesure ?",
      paragraphs: [
        "Trois options existent, et le bon choix dépend du volume de recrutements et des outils déjà en place. Un logiciel de suivi des candidatures (ATS) avec fonctions IA convient si vous recrutez chaque mois et acceptez de changer vos habitudes. Un assistant généraliste suffit pour rédiger une annonce ou une grille, mais il n’agit pas dans vos outils.",
        "L’agent sur mesure se justifie quand vous voulez garder votre boîte mail, votre agenda et votre tableau de suivi, et relier le recrutement au reste : planning, paie, intégration. Il coûte plus cher au départ, mais il s’adapte à vos règles plutôt que l’inverse. Notre guide sur [le coût d’un agent IA pour une PME](/blog/combien-coute-agent-ia-pme) détaille les postes de dépense.",
        "Dans tous les cas, exigez du fournisseur trois garanties écrites : où sont hébergées les données des candidats, quelles données l’outil lit et ignore, et comment une personne garde la main sur chaque décision. Notre article sur [comment choisir une agence agents IA](/blog/agence-agents-ia-comment-choisir-prestataire) donne la liste complète des questions à poser.",
      ],
      bullets: [
        "Hébergement et sous-traitants : localisation des données des candidats, durée de conservation, suppression sur demande",
        "Périmètre de lecture : critères objectifs du poste uniquement, exclusion des données familiales, de santé ou de nationalité détaillée",
        "Supervision : chaque refus et chaque convocation validés par une personne, trace des critères utilisés",
        "Information des candidats : texte prêt à insérer dans l’annonce et l’accusé de réception",
        "Réversibilité : export des dossiers et arrêt de l’agent sans perte de l’historique",
      ],
    },
    {
      title: "Scénario illustratif : une PME industrielle recrute trois techniciens en huit semaines",
      paragraphs: [
        "Ce scénario est illustratif : il décrit une mise en place type, pas un résultat garanti. Une PME de mécanique de 35 salariés doit recruter trois techniciens de maintenance. Le dirigeant et son assistante gèrent seuls les candidatures, qui arrivent par mail et par un site d’emploi.",
        "Semaines 1 et 2 : cadrage. On liste les critères objectifs du poste (habilitation électrique, permis, horaires en équipe), on rédige l’information des candidats, on fixe la durée de conservation des dossiers et on branche l’agent sur la boîte recrutement et l’agenda du dirigeant.",
        "Semaines 3 à 5 : rodage. L’agent lit 84 candidatures, produit chaque matin un tableau par candidat et des accusés de réception. L’assistante relit tout la première semaine, corrige deux erreurs de lecture sur les habilitations, puis passe à une relecture par échantillon. 19 candidats sont convoqués, les créneaux sont posés sans échange de mails.",
        "Semaines 6 à 8 : entretiens et décision. Le dirigeant conduit les entretiens avec une grille commune, dicte ses notes que l’agent met au propre. Trois techniciens sont retenus, deux acceptent, le troisième poste est relancé avec une annonce ajustée sur les horaires, point remonté par plusieurs candidats.",
        "Bilan à huit semaines : le délai moyen de première réponse passe de six jours à moins d’un jour, le temps de tri de l’assistante tombe d’environ cinq heures à une heure par semaine, et chaque refus a été envoyé avec une réponse personnalisée. Le troisième poste n’est pas pourvu : l’agent accélère le processus, il ne crée pas de candidats.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "Un agent IA de recrutement est un bon premier projet IA pour une PME, à condition de tracer la frontière dès le départ. Voici l’essentiel.",
      ],
      bullets: [
        "L’agent lit, trie sur critères objectifs, répond, planifie et prépare ; une personne décide, conduit les entretiens et motive les refus",
        "Informez les candidats des outils utilisés dès l’annonce, comme le Code du travail l’impose, et limitez les données lues à ce que le poste exige",
        "Le tri automatisé des CV est un usage à haut risque du règlement européen sur l’IA, avec des obligations complètes à partir de décembre 2027 ; un agent qui prépare sans décider reste en dehors de ce cœur",
        "Aucune analyse de la voix, du visage ou des émotions : inutile pour une PME et juridiquement risqué",
        "Commencez par un poste et une boîte mail, relisez tout pendant deux semaines, puis élargissez",
        "Exigez du prestataire l’hébergement, le périmètre de lecture, la supervision et la réversibilité par écrit ; [nos agents IA pour PME](/agents-ia) sont construits sur ces quatre garanties",
      ],
    },
  ],
};

const agentIaWhatsapp: ArticleWithTables = {
  slug: "agent-ia-whatsapp-business-pme",
  title: "Agent IA WhatsApp Business : ce que Meta propose aux PME",
  seoTitle: "Agent IA sur WhatsApp Business pour PME : guide 2026",
  description:
    "Meta Business Agent, l’agent IA de WhatsApp Business : fonctions, coût, limites, règles RGPD et AI Act, et quand préférer un agent sur mesure.",
  date: "3 décembre 2026",
  dateModified: "3 décembre 2026",
  readingTime: "10 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA WhatsApp",
    "agent IA WhatsApp Business",
    "Meta Business Agent",
    "WhatsApp Business IA",
    "chatbot WhatsApp PME",
    "répondre automatiquement sur WhatsApp",
    "WhatsApp Business Platform tarifs",
    "agent IA PME",
    "automatiser WhatsApp",
    "service client WhatsApp IA",
  ],
  intro:
    "Pour beaucoup de commerces, d’artisans et de petites entreprises, WhatsApp est devenu le premier canal de contact avec les clients, avant le téléphone et l’e-mail. Meta y a ajouté un agent IA, Meta Business Agent, qui répond à votre place depuis l’application WhatsApp Business. Cet article explique ce qu’il fait, ce qu’il coûte, ce qu’il ne fait pas, et quand un agent IA sur mesure devient préférable.",
  quickAnswer: {
    question: "Qu’est-ce qu’un agent IA WhatsApp Business ?",
    answer:
      "Un agent IA WhatsApp Business est un programme qui lit les messages reçus sur le numéro WhatsApp de l’entreprise et y répond automatiquement : horaires, prix, disponibilités, prise de rendez-vous, recommandation de produits. Meta propose le sien, Meta Business Agent, configurable sans code dans l’application WhatsApp Business et entraîné sur vos anciennes discussions, votre site et votre catalogue. Un agent sur mesure, connecté par l’API WhatsApp Business Platform, va plus loin en agissant dans vos outils : agenda, devis, logiciel de caisse ou CRM.",
  },
  contextualLinks: [
    { label: "nos agents IA pour PME", href: "/agents-ia" },
    { label: "notre agent IA service client sur mesure", href: "/agents-ia/agent-service-client" },
    { label: "un agent IA sur mesure pour PME", href: "/blog/agent-ia-sur-mesure-pme" },
    { label: "un agent IA pour le service client", href: "/blog/agent-ia-service-client-pme" },
    { label: "la différence entre agent IA et chatbot", href: "/blog/agent-ia-vs-chatbot-difference-pme" },
    { label: "les obligations RGPD et AI Act d’un agent IA", href: "/blog/agent-ia-rgpd-ai-act-pme" },
    { label: "le coût d’un agent IA", href: "/blog/combien-coute-agent-ia-pme" },
  ],
  bodyCta: {
    intro: "Vos clients vous écrivent sur WhatsApp et vous répondez le soir, entre deux chantiers ou deux services ?",
    linkLabel: "Demandez un diagnostic de vos conversations clients",
    href: "/contact",
    outro: ", on regarde ce qu’un agent IA peut reprendre sur WhatsApp et ce qui doit rester entre vos mains.",
  },
  relatedSlugs: [
    "agent-ia-sur-mesure-pme",
    "agent-ia-service-client-pme",
    "agent-ia-vs-chatbot-difference-pme",
    "agent-ia-rgpd-ai-act-pme",
    "combien-coute-agent-ia-pme",
  ],
  faqTitle: "FAQ : agent IA et WhatsApp Business",
  faqItems: [
    {
      question: "Meta Business Agent est-il disponible en France ?",
      answer:
        "Meta indique que son agent est disponible pour les entreprises éligibles sur certains marchés et que de nouveaux marchés arrivent. Vérifiez dans l’application WhatsApp Business, menu Outils, si l’option vous est proposée. Si ce n’est pas le cas, un agent IA tiers connecté à WhatsApp Business Platform reste possible dès maintenant.",
    },
    {
      question: "Un agent IA sur WhatsApp peut-il prendre des rendez-vous ?",
      answer:
        "Oui. Meta Business Agent prend des rendez-vous et qualifie les prospects à partir des informations que vous lui donnez. Un agent sur mesure va plus loin : il consulte votre agenda réel, pose le créneau, envoie la confirmation et le rappel, et prévient l’équipe en cas d’annulation.",
    },
    {
      question: "Faut-il prévenir les clients qu’ils parlent à une IA ?",
      answer:
        "Oui. Le règlement européen sur l’IA impose d’informer une personne qu’elle interagit avec une machine, et les règles de transparence s’appliquent depuis août 2026. Une phrase en début de conversation suffit, avec la possibilité de demander une personne à tout moment.",
    },
    {
      question: "Un agent IA WhatsApp remplace-t-il le téléphone ?",
      answer:
        "Non, il le complète. Les clients qui écrivent sur WhatsApp obtiennent une réponse immédiate, ce qui réduit les appels pour des questions simples. Les demandes complexes, les réclamations et les négociations restent mieux traitées par une personne, et l’agent doit savoir transférer.",
    },
    {
      question: "Quelle différence entre l’application WhatsApp Business et WhatsApp Business Platform ?",
      answer:
        "L’application est gratuite et conçue pour une petite équipe qui répond depuis un téléphone ; c’est là que Meta propose son agent sans code. La Platform est l’API de WhatsApp, facturée par message, qui permet de connecter un agent IA sur mesure, un CRM ou un logiciel métier et de gérer de gros volumes.",
    },
  ],
  sections: [
    {
      title: "Qu’est-ce qu’un agent IA sur WhatsApp Business ?",
      paragraphs: [
        "Un agent IA sur WhatsApp Business est un programme qui lit chaque message reçu sur le numéro de l’entreprise, comprend la demande et répond en langage naturel, à toute heure. Il connaît vos horaires, vos tarifs, vos produits et vos conditions, parce que vous les lui avez donnés.",
        "Il se distingue du chatbot à boutons que l’on trouvait sur les messageries jusqu’ici. Il n’oblige pas le client à choisir une option dans un menu, il comprend une phrase écrite vite depuis un téléphone, fautes comprises. Notre article sur [la différence entre agent IA et chatbot](/blog/agent-ia-vs-chatbot-difference-pme) détaille cette frontière.",
        "Deux familles existent. La première est l’agent intégré par Meta dans l’application WhatsApp Business, Meta Business Agent, que l’on active sans code. La seconde est l’agent sur mesure, construit par un prestataire et connecté par l’API WhatsApp Business Platform, qui agit dans vos outils.",
      ],
    },
    {
      title: "Que fait Meta Business Agent dans l’application WhatsApp Business ?",
      paragraphs: [
        "Meta a présenté son agent lors de sa conférence Conversations 2026. [D’après l’annonce officielle, plus d’un million d’entreprises utilisent déjà Meta Business Agent sur WhatsApp et Messenger, et plus d’un milliard de fils de discussion actifs impliquent des entreprises chaque jour sur WhatsApp, Messenger et Instagram](https://www.whatsappbusiness.com/fr/blog/introducing-meta-business-agent-ai/).",
        "[La même annonce liste ce que fait l’agent : répondre aux questions propres à l’entreprise, recommander des produits à partir du catalogue, prendre rendez-vous, qualifier les prospects entrants, et laisser l’entreprise décider quand un membre de l’équipe intervient](https://www.whatsappbusiness.com/fr/blog/introducing-meta-business-agent-ai/). Meta y annonce aussi un briefing matinal qui résume les conversations de la nuit.",
        "[Sur sa page produit, Meta précise que l’agent apprend de la Page Facebook, des anciennes discussions et du site web de l’entreprise, qu’on peut importer un catalogue ou une liste de prix, choisir à qui il répond, et signaler les sujets à transférer à une personne](https://www.whatsappbusiness.com/fr/products/business-app-ai-agent/).",
        "La configuration se fait dans l’application WhatsApp Business, en trois étapes : activer l’agent, le laisser apprendre de vos discussions et de votre site, le tester puis l’activer. Aucun développeur n’est nécessaire, ce qui en fait la porte d’entrée la plus simple vers un agent IA pour un commerce ou un artisan.",
      ],
      bullets: [
        "Réponses aux questions fréquentes : horaires, adresse, délais, tarifs, conditions",
        "Recommandations de produits à partir du catalogue importé",
        "Prise de rendez-vous et qualification des demandes entrantes",
        "Choix des contacts auxquels l’agent répond : tout le monde, nouveaux clients, clients venus des publicités",
        "Transfert à une personne sur les sujets que vous signalez, avec apprentissage de vos réponses",
      ],
    },
    {
      title: "Combien coûte un agent IA sur WhatsApp Business ?",
      paragraphs: [
        "Deux niveaux de coût existent : l’agent lui-même et les messages WhatsApp. [Meta indique que l’on peut commencer à utiliser Business Agent gratuitement et que l’accès passera dans les mois à venir par des offres d’abonnement payantes, avec des options pour les entreprises de toutes tailles](https://www.whatsappbusiness.com/fr/blog/introducing-meta-business-agent-ai/).",
        "Sur la Platform, c’est-à-dire l’API utilisée par les agents tiers et les gros volumes, Meta facture par message distribué. [Sa documentation tarifaire précise que Meta ne facture que les messages envoyés par l’entreprise, jamais ceux des utilisateurs, et que chaque numéro professionnel dispose depuis le 1er octobre 2026 de 1 000 messages de service gratuits par mois](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).",
        "Les messages produits par l’agent de Meta ont leur propre catégorie. [D’après la même documentation, un message Meta Business Agent est facturé au token, à un tarif mondial de 2 dollars par million de tokens, et un message consomme généralement entre 20 000 et 25 000 tokens, soit environ 4 à 5 cents par message](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).",
        "Pour un agent sur mesure, il faut ajouter la conception, la connexion à vos outils et le suivi, facturés par le prestataire. Notre guide sur [le coût d’un agent IA pour une PME](/blog/combien-coute-agent-ia-pme) détaille ces postes. Pulseo AI ne publie pas de grille tarifaire : chaque agent dépend des outils à connecter.",
      ],
      table: {
        caption: "Repères de coût d’un agent IA sur WhatsApp, d’après la documentation Meta citée ci-dessus. Hors coût du prestataire pour un agent sur mesure.",
        headers: ["Poste", "Application WhatsApp Business avec Meta Business Agent", "WhatsApp Business Platform avec agent sur mesure"],
        rows: [
          ["Agent IA", "Gratuit au lancement, abonnement annoncé", "Conception et suivi par le prestataire, modèle IA à la consommation"],
          ["Messages de réponse", "Inclus dans l’application", "1 000 messages de service gratuits par mois, puis facturation par message"],
          ["Messages de l’agent Meta", "Sans objet", "Environ 4 à 5 cents par message, facturés au token"],
          ["Messages sortants (rappels, relances)", "Manuels", "Modèles de messages utilitaires ou marketing, facturés selon le marché"],
        ],
      },
    },
    {
      title: "Quelles sont les limites de l’agent IA de Meta pour une PME ?",
      paragraphs: [
        "La première limite est la disponibilité. [Meta indique que le service est disponible pour les entreprises éligibles sur certains marchés et que de nouveaux marchés seront bientôt accessibles](https://www.whatsappbusiness.com/fr/products/business-app-ai-agent/). Une PME française doit donc vérifier dans son application si l’option lui est proposée.",
        "La deuxième limite est le périmètre d’action. L’agent de Meta répond, recommande et prend rendez-vous à partir des informations que vous lui donnez. Il ne consulte pas votre agenda en temps réel, ne crée pas un devis dans votre logiciel, ne vérifie pas un stock et n’écrit pas dans votre CRM.",
        "La troisième limite est la maîtrise. L’agent apprend de vos discussions et de votre site, ce qui est pratique, mais il faut relire ce qu’il dit sur les prix, les délais et les garanties. Une réponse erronée envoyée depuis votre numéro engage votre entreprise, pas Meta.",
        "La quatrième limite est le canal unique. Un client qui écrit sur WhatsApp, puis appelle, puis envoie un e-mail, n’est pas suivi d’un canal à l’autre. Un agent sur mesure relie ces canaux dans un même dossier client, comme nous le décrivons pour [un agent IA de service client](/blog/agent-ia-service-client-pme).",
      ],
    },
    {
      title: "Agent de Meta ou agent IA sur mesure : lequel choisir ?",
      paragraphs: [
        "Le bon choix dépend de ce que vos clients vous demandent sur WhatsApp. Si la majorité des messages portent sur des questions simples et des rendez-vous, l’agent de Meta, s’il est disponible pour votre compte, répond au besoin sans projet technique.",
        "Si vos conversations déclenchent des actions, devis, réservation, suivi de commande, dépannage, relance de paiement, un [agent IA sur mesure pour PME](/blog/agent-ia-sur-mesure-pme) connecté à WhatsApp Business Platform est plus adapté. Il lit le message, agit dans vos outils, répond, et transfère à une personne quand il le faut.",
        "Le tableau suivant compare les deux options sur les critères qui comptent pour un dirigeant de PME.",
      ],
      table: {
        caption: "Comparaison de l’agent intégré de Meta et d’un agent IA sur mesure connecté à WhatsApp.",
        headers: ["Critère", "Meta Business Agent (application)", "Agent IA sur mesure (Platform)"],
        rows: [
          ["Mise en place", "Quelques minutes, sans code", "Quelques semaines, avec un prestataire"],
          ["Sources de connaissance", "Discussions, site, catalogue, instructions", "Vos documents, vos règles métier, vos bases de données"],
          ["Actions dans vos outils", "Non", "Agenda, devis, caisse, CRM, logiciel métier"],
          ["Autres canaux", "WhatsApp, Messenger, Instagram", "WhatsApp, téléphone, e-mail, site, selon le projet"],
          ["Transfert à l’équipe", "Sujets signalés, reprise manuelle", "Règles précises, résumé transmis, horaires"],
          ["Hébergement des données", "Meta", "Choisi avec le prestataire, en Europe si vous l’exigez"],
          ["Coût", "Gratuit au lancement, abonnement annoncé", "Conception, suivi, messages Platform"],
        ],
      },
    },
    {
      title: "Quelles règles s’appliquent à un agent IA sur WhatsApp en France ?",
      paragraphs: [
        "Trois textes encadrent un agent IA qui parle à vos clients : le RGPD tel que la CNIL l’applique aux agents conversationnels, le règlement européen sur l’IA, et le droit de la consommation. Aucun n’interdit l’agent ; tous imposent la façon de s’en servir.",
      ],
      subsections: [
        {
          title: "Le RGPD et la CNIL : données, durée et décisions",
          paragraphs: [
            "[La CNIL rappelle qu’un agent conversationnel traite souvent des données personnelles, ne serait-ce que pour conserver une trace de la conversation, et qu’il faut distinguer les données à effacer dès la fin de l’échange de celles que l’entreprise peut légitimement garder plus longtemps, par exemple pour une réclamation](https://www.cnil.fr/fr/chatbots-les-conseils-de-la-cnil-pour-respecter-les-droits-des-personnes).",
            "[La même page précise qu’une conversation avec un agent ne peut conduire à elle seule à une décision importante pour la personne, comme un refus ou un tarif plus élevé, sauf à prévoir une intervention humaine significative](https://www.cnil.fr/fr/chatbots-les-conseils-de-la-cnil-pour-respecter-les-droits-des-personnes). Un agent WhatsApp qui qualifie une demande prépare donc la décision, il ne la prend pas.",
            "Notre article sur [les obligations RGPD et AI Act d’un agent IA](/blog/agent-ia-rgpd-ai-act-pme) donne la liste des documents à préparer : registre, information des clients, contrat avec le prestataire, durée de conservation.",
          ],
        },
        {
          title: "L’AI Act : dire que c’est une IA",
          paragraphs: [
            "[La Commission européenne indique que, lors de l’utilisation de systèmes d’IA tels que les chatbots, les humains doivent être informés qu’ils interagissent avec une machine, et que les règles de transparence du règlement sur l’IA entrent en vigueur en août 2026](https://digital-strategy.ec.europa.eu/fr/policies/regulatory-framework-ai).",
            "Concrètement, la première réponse de votre agent WhatsApp annonce qu’un assistant automatique répond et qu’une personne peut prendre le relais sur demande. C’est aussi ce que les clients préfèrent : ils acceptent une réponse immédiate d’une IA, pas une IA qui se fait passer pour vous.",
          ],
        },
        {
          title: "Le droit de la consommation : ce que l’agent promet vous engage",
          paragraphs: [
            "[France Num rappelle que l’usage de l’IA par un commerçant ou un artisan doit respecter le RGPD, le règlement européen sur l’IA et les règles du droit de la consommation et de la responsabilité contractuelle, et conseille d’informer clairement les clients sur la façon dont leurs données sont traitées](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/regles-juridiques-ia-commercants-artisans).",
            "Un prix, un délai ou une garantie annoncés par l’agent sur WhatsApp valent engagement de votre part. Limitez l’agent aux informations vérifiées et faites-le transférer dès qu’une demande sort du cadre.",
          ],
        },
      ],
    },
    {
      title: "Comment mettre en place un agent IA WhatsApp dans une PME ?",
      paragraphs: [
        "Que vous choisissiez l’agent de Meta ou un agent sur mesure, la méthode est la même et tient en six étapes. Elle part de vos conversations réelles, pas d’une liste de fonctionnalités.",
      ],
      bullets: [
        "Relire un mois de conversations WhatsApp et classer les demandes : questions simples, rendez-vous, devis, réclamations, hors sujet",
        "Écrire les réponses de référence sur les dix demandes les plus fréquentes, avec les prix et délais vérifiés",
        "Fixer les règles de transfert : sujets, horaires, mots qui déclenchent une reprise humaine",
        "Rédiger le message d’annonce de l’IA et l’information sur les données, puis fixer la durée de conservation",
        "Tester deux semaines avec relecture de chaque réponse, corriger, puis passer à une relecture par échantillon",
        "Mesurer chaque mois le délai de première réponse, la part de conversations transférées et les erreurs relevées",
      ],
    },
    {
      title: "Scénario illustratif : un salon de coiffure et un plombier en six semaines",
      paragraphs: [
        "Ce scénario est illustratif : il décrit une mise en place type, pas un résultat garanti. Deux entreprises activent un agent IA sur WhatsApp. Un salon de coiffure de quatre personnes reçoit surtout des demandes de créneau. Un plombier indépendant reçoit des photos de fuites et des demandes de devis.",
        "Semaines 1 et 2 : cadrage. Le salon active l’agent de Meta, importe sa grille de prix et ses horaires, et rédige l’annonce de l’IA. Le plombier choisit un agent sur mesure connecté à WhatsApp Business Platform, à son agenda et à son logiciel de devis, avec un prestataire.",
        "Semaines 3 et 4 : rodage. Au salon, l’agent répond aux questions d’horaires et de tarifs et propose des créneaux ; la gérante relit chaque réponse la première semaine et corrige deux prix. Chez le plombier, l’agent demande la photo, l’adresse et l’urgence, pose un créneau de visite et prépare un brouillon de devis que l’artisan valide.",
        "Semaines 5 et 6 : exploitation. Le salon constate que la plupart des demandes de créneau sont traitées sans intervention, mais que les demandes de couleur complexes passent toujours par une personne. Le plombier répond aux urgences en quelques minutes au lieu de le faire le soir, et les devis partent le jour même.",
        "Bilan à six semaines : les deux entreprises ont réduit le temps passé à répondre, sans augmentation visible du nombre de clients. L’agent a absorbé les demandes simples ; les ventes supplémentaires dépendent toujours de la qualité du service rendu ensuite.",
      ],
    },
    {
      title: "Ce qu’il faut retenir",
      paragraphs: [
        "WhatsApp est devenu un canal commercial à part entière, et l’agent IA y répond à un vrai problème : le délai de réponse. Voici l’essentiel.",
      ],
      bullets: [
        "Meta Business Agent répond, recommande et prend rendez-vous depuis l’application WhatsApp Business, sans code, sur les marchés où il est disponible",
        "Il est gratuit au lancement, avec un abonnement annoncé ; sur la Platform, les messages sont facturés à l’unité après 1 000 messages de service gratuits par mois",
        "Il n’agit pas dans vos outils : un agent sur mesure est nécessaire pour les devis, l’agenda réel, le stock ou le CRM",
        "Annoncez l’IA dès le premier message, limitez les données conservées et gardez une personne pour toute décision importante",
        "Partez de vos conversations réelles, testez deux semaines avec relecture, puis mesurez le délai de réponse et les transferts",
        "[Nos agents IA pour PME](/agents-ia) se connectent à WhatsApp, au téléphone et à l’e-mail, avec des règles de transfert écrites avec vous",
      ],
    },
  ],
};

const premierAgentIa: ArticleWithTables = {
  // Page de comparaison : brief Semchat du 5 décembre 2026. Aucun chiffre hors ceux déjà publiés sur le site.
  slug: "premier-agent-ia-quelle-tache-confier",
  title: "Premier agent IA en PME : par quelle tâche commencer ?",
  seoTitle: "Premier agent IA : quelle tâche lui confier en premier ?",
  titleWithoutBrand: true,
  description:
    "Relances, e-mails, appels ou administratif : comparez quatre tâches à confier à un agent IA et choisissez la première selon le temps perdu et le risque.",
  date: "5 décembre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "6 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "premier agent IA",
    "par où commencer agent IA",
    "quelle tâche automatiser PME",
    "premier agent IA entreprise",
    "agent IA relances",
    "agent IA e-mails",
    "agent vocal IA",
    "agent IA administratif",
  ],
  intro:
    "Pour un premier agent IA, commencez par la tâche qui revient chaque semaine, dont les informations existent déjà dans un outil que vous utilisez, et dont une erreur se voit avant l’envoi. Cette page compare quatre tâches par lesquelles une PME peut commencer : les relances, les e-mails, les appels et l’administratif. Des critères simples vous aident ensuite à choisir la vôtre.",
  relatedSlugs: ["comment-utiliser-ia-entreprise", "combien-coute-agent-ia-pme", "agent-ia-sur-mesure-pme"],
  faqTitle: "Questions fréquentes",
  faqItems: [
    {
      question: "Un agent IA peut-il se tromper ?",
      answer:
        "Oui, comme tout système automatisé. C’est pour cette raison que l’on définit dès le cadrage ce que l’agent fait seul et ce qu’il vous soumet avant envoi. Au démarrage, les actions sensibles passent par une validation humaine ; l’agent gagne en autonomie une fois que vous êtes en confiance.",
    },
    {
      question: "Que se passe-t-il pendant la mise en place ?",
      answer:
        "Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils. On commence par le cadrage : on choisit la tâche et on définit ce que l’agent fait seul. Viennent ensuite les accès aux outils, la construction, puis les tests sur vos vrais dossiers. Vous relisez ses premières sorties avant qu’il prenne la main.",
    },
    {
      question: "Faut-il des compétences techniques ?",
      answer:
        "Non. Il suffit de nous décrire votre quotidien et ce qui vous fait perdre du temps. Nous nous chargeons de la construction de l’agent et de sa connexion à vos outils.",
    },
  ],
  sections: [
    {
      title: "Les quatre premières tâches à comparer",
      paragraphs: [
        "Voici les quatre tâches comparées : ce que l’agent fait pour chacune, les informations dont il a besoin et le principal risque à surveiller. La dernière colonne renvoie vers la page de l’agent concerné.",
      ],
      table: {
        caption: "Quatre tâches pour un premier agent IA, comparées",
        headers: ["Tâche", "Ce que l’agent fait", "Informations nécessaires", "Risque principal (notre appréciation)", "Page à lire"],
        rows: [
          [
            "Relances (devis et factures)",
            "Relance un devis resté sans réponse ou une facture impayée, avec un ton adapté au retard ; au démarrage, vous validez chaque envoi",
            "CRM (Pipedrive, Sellsy, Axonaut, HubSpot…) ou outil de facturation (Pennylane, Qonto, Stripe…)",
            "Un ton mal choisi auprès d’un client",
            "[Agent commercial](/agents-ia/agent-commercial) pour les devis, [agent administratif](/agents-ia/agent-administratif) pour les factures",
          ],
          [
            "E-mails",
            "Trie et priorise les messages, résume la boîte, prépare les réponses ; au démarrage, vous validez avant envoi",
            "Messagerie (Gmail, Outlook…)",
            "Une réponse partie au mauvais interlocuteur si l’envoi n’est pas relu",
            "[Agent e-mails](/agents-ia/agent-emails)",
          ],
          [
            "Appels",
            "Décroche à la place du standard, comprend la demande, prend un rendez-vous ou transfère vers la bonne personne ; se présente comme une IA",
            "Standard téléphonique et agenda (Aircall, Ringover…)",
            "Le client parle directement à l’agent : une erreur est entendue sur le moment",
            "[Agent vocal](/agents-ia/agent-vocal), [guide de l’agent vocal](/blog/agent-ia-telephonique-pme)",
          ],
          [
            "Administratif",
            "Ressaisie entre deux logiciels, classement de documents, facturation récurrente et suivi des acomptes",
            "Outils de compta et de facturation",
            "Une donnée recopiée de travers dans le logiciel de compta",
            "[Agent administratif](/agents-ia/agent-administratif)",
          ],
        ],
      },
      closing: [
        "Les relances conviennent quand vos devis et vos factures sont suivis dans un outil : l’agent se charge de la [relance d’un devis resté sans réponse](/agents-ia/agent-commercial) comme de la [relance des factures impayées](/agents-ia/agent-administratif).",
        "Les e-mails conviennent quand la boîte se remplit de messages qui se ressemblent : un agent de [tri et réponses aux e-mails](/agents-ia/agent-emails) travaille directement dans votre messagerie.",
        "Les appels demandent plus de préparation, car l’appelant parle directement à l’[agent vocal IA](/agents-ia/agent-vocal). Notre [guide de l’agent vocal](/blog/agent-ia-telephonique-pme) détaille ce qu’il sait faire et ses limites.",
        "L’administratif est le plus discret : une erreur reste interne, et vous la repérez en relisant ce que l’agent a saisi.",
      ],
    },
    {
      title: "Quatre critères pour choisir",
      paragraphs: ["Passez chaque tâche au crible de ces quatre questions."],
      bullets: [
        "Elle revient chaque semaine. Un agent se rentabilise sur ce qui se répète et vous fait perdre du temps chaque semaine.",
        "Ses informations existent déjà dans un outil que vous utilisez : messagerie, CRM, facturation. Si l’information vit sur des bouts de papier, il faut d’abord la remettre au bon endroit.",
        "Une erreur se voit avant l’envoi. Au démarrage, l’agent prépare et vous validez, notamment sur un envoi client, un devis ou un paiement ; il gagne en autonomie une fois que vous êtes en confiance.",
        "Le client ne parle pas directement à l’agent dès le premier jour.",
      ],
      closing: [
        "Règle de choix : une tâche qui coche les trois premiers critères et dont l’erreur reste interne est un bon premier cas. Si deux tâches se valent, prenez celle où une erreur serait la moins visible pour vos clients.",
      ],
    },
    {
      title: "Quand il vaut mieux attendre",
      paragraphs: [
        "Un agent n’est pas toujours la bonne réponse, et mieux vaut le savoir avant de commencer. Trois situations invitent à attendre.",
      ],
      bullets: [
        "L’organisation est floue et l’information n’existe nulle part : si les devis vivent sur des bouts de papier et que rien n’est tracé, l’agent n’a rien à lire. On commence alors par remettre les données au bon endroit.",
        "Votre entreprise change de modèle dans les semaines qui viennent : l’agent serait construit sur des règles qui vont changer.",
        "La tâche visée ne revient pas chaque semaine : un agent se rentabilise sur ce qui se répète.",
      ],
    },
    {
      title: "Pourquoi les relances viennent souvent en premier",
      paragraphs: [
        "Les relances cochent souvent les trois premiers critères : elles reviennent chaque semaine, l’information existe déjà dans votre CRM ou votre outil de facturation, et chaque message peut être relu avant l’envoi au démarrage. Notre guide [comment utiliser l’IA dans son entreprise](/blog/comment-utiliser-ia-entreprise) range d’ailleurs la relance des factures impayées parmi les cas les plus fréquents et les plus rentables.",
        "C’est un point de départ fréquent, pas une règle. Si vos appels manqués vous coûtent plus que vos devis oubliés, ce sont eux qu’il faut regarder en premier : ce sont les critères ci-dessus qui décident. Pour estimer ce que vous coûte une tâche aujourd’hui et ce qu’un agent changerait, lisez notre article [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme).",
      ],
    },
    {
      title: "Et après le premier agent ?",
      paragraphs: [
        "On commence par une seule tâche. Une fois que le premier agent est en service et que vous êtes en confiance, on passe à la suivante, avec la même méthode : cadrage, accès aux outils, tests sur vos dossiers réels.",
        "Chaque agent est conçu sur mesure, et la liste complète est sur notre page [Agents IA pour PME](/agents-ia). [Dites-nous quelle tâche vous prend le plus de temps](/contact) : nous vous répondons sous 48 h maximum, souvent plus vite.",
      ],
    },
  ],
};

const agentIaOuEmbauche: ArticleWithTables = {
  // Page de décision : brief Semchat du 5 décembre 2026. Aucun chiffre ni montant.
  slug: "agent-ia-ou-embauche-pme",
  title: "Agent IA ou embauche : quand automatiser, quand recruter",
  seoTitle: "Agent IA ou embauche : comment décider pour votre PME",
  titleWithoutBrand: true,
  description:
    "Recruter ou automatiser ? Les tâches où l’humain reste préférable, celles où un agent IA aide, et les critères pour décider dans votre PME.",
  date: "5 décembre 2026",
  dateModified: "5 décembre 2026",
  readingTime: "7 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "agent IA ou embauche",
    "agent IA ou salarié",
    "recruter ou automatiser",
    "automatiser ou embaucher",
    "agent IA PME",
  ],
  intro:
    "Un agent IA n’est pas une personne qui décide : il exécute des tâches répétitives à partir de règles écrites. Une embauche reste préférable quand la tâche demande du jugement, de la relation ou une présence. Cette page donne les critères pour trancher tâche par tâche, avant de parler de budget.\n\nSi vous hésitez aussi entre [agent IA ou chatbot](/blog/agent-ia-vs-chatbot-difference-pme), nous l’expliquons dans un article dédié.",
  relatedSlugs: ["combien-coute-agent-ia-pme", "agent-ia-recrutement-pme-trier-candidatures", "premier-agent-ia-quelle-tache-confier"],
  faqTitle: "Questions fréquentes",
  faqItems: [
    {
      question: "Un agent IA peut-il remplacer un salarié ?",
      answer:
        "Non pour la décision : il exécute des tâches répétitives selon des règles écrites. Les relations, les arbitrages et les responsabilités restent humains.",
    },
    {
      question: "Quelle tâche confier en premier ?",
      answer:
        "Une tâche répétitive, à règle claire, peu risquée si elle se trompe, dans un outil déjà utilisé. Notre comparatif [par quelle tâche commencer](/blog/premier-agent-ia-quelle-tache-confier) vous aide à choisir.",
    },
    {
      question: "Faut-il recruter avant d’automatiser ?",
      answer: "Pas forcément : on décide tâche par tâche, pas poste par poste.",
    },
    {
      question: "Peut-on confier le tri des candidatures à un agent ?",
      answer:
        "L’agent peut préparer le tri ; la décision de retenir ou d’écarter un candidat reste humaine. Notre guide de l’[agent IA de recrutement](/blog/agent-ia-recrutement-pme-trier-candidatures) détaille ce partage.",
    },
    {
      question: "Comment comparer le prix d’un agent à celui d’un salarié ?",
      answer:
        "Sur la même tâche : d’un côté le coût employeur du poste, que le simulateur de l’Urssaf calcule à partir d’un salaire, de l’autre le budget de l’agent, détaillé dans notre article sur [le budget d’un agent IA pour une PME](/blog/combien-coute-agent-ia-pme).",
    },
  ],
  sections: [
    {
      title: "Ce qu’un agent IA fait mieux qu’un salarié, et ce qu’il ne fait pas",
      paragraphs: ["Les deux ne font pas le même travail. Le tableau compare leurs points forts, critère par critère."],
      table: {
        caption: "Agent IA ou salarié : qui fait quoi le mieux",
        headers: ["Critère", "Agent IA", "Salarié"],
        rows: [
          ["Disponibilité sur les demandes entrantes", "Traite les demandes à toute heure, dès leur arrivée", "Traite les demandes pendant ses heures de travail"],
          ["Régularité d’une règle appliquée", "Applique la même règle à chaque cas, sans variation", "Peut varier selon la charge et la fatigue"],
          ["Montée en compétence sur la culture de l’entreprise", "Suit les règles qu’on lui a écrites, sans les dépasser", "Apprend les usages, les clients et les non-dits de l’entreprise"],
          ["Jugement sur une exception", "Remonte le cas imprévu à une personne", "Tranche un cas que personne n’avait prévu"],
          ["Négociation et relation", "Prépare un échange factuel", "Négocie, rassure et entretient la relation"],
          ["Responsabilité d’une décision", "N’engage pas l’entreprise à sa place", "Porte la décision et en répond"],
        ],
      },
    },
    {
      title: "Les quatre questions pour décider, tâche par tâche",
      paragraphs: ["Pour chaque tâche, posez ces quatre questions."],
      bullets: [
        "La tâche revient-elle souvent, avec une règle que l’on peut écrire ?",
        "Une erreur est-elle coûteuse ou difficile à corriger ?",
        "La tâche demande-t-elle du jugement, de la relation ou une présence physique ?",
        "Les outils où elle se passe (e-mail, CRM, agenda, devis) sont-ils accessibles ?",
      ],
      closing: [
        "Règle de lecture : si la tâche revient avec une règle écrite et se passe dans des outils accessibles, sans demander de jugement ni de relation, confiez-la à un agent. Si elle demande du jugement, de la relation ou une présence, gardez-la à une personne. Entre les deux, l’agent prépare et la personne valide.",
      ],
    },
    {
      title: "Quand l’humain reste préférable",
      paragraphs: ["Certaines tâches restent humaines, quel que soit l’outil."],
      bullets: [
        "Négocier un prix ou conclure une vente.",
        "Décider d’un recrutement : retenir ou écarter un candidat. Le tri automatisé de CV est classé à haut risque par l’AI Act ; notre guide de l’[agent IA de recrutement](/blog/agent-ia-recrutement-pme-trier-candidatures) détaille ce partage.",
        "Gérer un client mécontent, un litige ou une situation sensible.",
        "Manager une équipe et arbitrer les priorités.",
        "Traiter une situation sans règle écrite.",
        "Être présent : chantier, accueil sur place.",
      ],
    },
    {
      title: "Quand un agent IA aide",
      paragraphs: ["Un agent prend le relais sur les tâches répétitives, qui se passent dans vos outils."],
      bullets: [
        "[Relancer les devis en attente](/blog/agent-ia-artisan-devis-relances).",
        "[Trier et répondre aux e-mails](/blog/agent-ia-outlook-gestion-emails-pme) courants.",
        "Recevoir les demandes entrantes et [qualifier les prospects](/blog/agent-ia-prospection-commerciale-pme).",
        "[Répondre aux questions fréquentes](/blog/agent-ia-service-client-pme) de vos clients.",
        "Saisir des informations entre deux outils, préparer des comptes rendus, suivre des dossiers et prendre des rendez-vous.",
      ],
    },
    {
      title: "Le cas le plus fréquent : l’agent prépare, la personne valide",
      paragraphs: [
        "La réponse n’est souvent ni l’un ni l’autre, mais les deux. Par exemple, un agent prépare un devis à partir d’une demande, puis un collaborateur le relit et l’envoie.",
        "Cette validation peut être progressive : au démarrage, la personne relit tout ; à mesure que la fiabilité de l’agent est vérifiée, elle lui laisse les envois les plus simples.",
      ],
    },
    {
      title: "Ce que coûte chaque option",
      paragraphs: [
        "Le coût d’un poste ne se limite pas au salaire brut : il comprend les cotisations patronales, le temps de recrutement et d’intégration, et l’encadrement. Le [simulateur de l’Urssaf](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net) calcule le coût employeur à partir d’un salaire.",
        "Le coût d’un agent dépend du processus à automatiser : nous le détaillons dans notre article sur [le budget d’un agent IA pour une PME](/blog/combien-coute-agent-ia-pme).",
        "La bonne méthode compare les deux sur la même tâche : le temps que la personne y passe, face à ce que coûte l’agent pour la prendre en charge. Comparer le prix d’un agent au salaire complet d’un poste fausse la décision, car un poste couvre bien plus qu’une tâche.",
      ],
    },
    {
      title: "Comment trancher en une semaine",
      paragraphs: ["Une méthode simple, à suivre dans cet ordre."],
      bullets: [
        "Listez les tâches du poste ou du processus en question.",
        "Passez chaque tâche au crible des quatre questions.",
        "Gardez à une personne les tâches marquées « jugement » ou « relation ».",
        "Testez une seule tâche avec un agent, et mesurez le temps passé avant et après.",
      ],
    },
    {
      title: "Vous hésitez sur une tâche précise ?",
      paragraphs: [
        "Vous avez une tâche en tête ? Décrivez-la en quelques lignes : on vous dit si elle relève d’un agent, d’une personne, ou des deux. [Parler de mon projet](/contact), ou découvrir [nos agents IA pour PME](/agents-ia).",
      ],
    },
  ],
};

const assistantIaDirigeant: ArticleWithTables = {
  // Article sur le modèle Semchat du 6 décembre 2026. Cas réel fourni par Sofiane (client anonyme, PME en Suisse) ; aucun autre chiffre.
  slug: "assistant-ia-dirigeant-pme",
  title: "Assistant IA du dirigeant : ce qu’il peut vraiment prendre en charge",
  seoTitle: "Assistant IA du dirigeant : ce qu’il prend en charge",
  titleWithoutBrand: true,
  description:
    "Agenda, e-mails, comptes rendus, suivi des projets, répartition des tâches : ce qu’un assistant IA du dirigeant prend en charge, avec un cas réel en Suisse.",
  date: "6 décembre 2026",
  dateModified: "6 décembre 2026",
  readingTime: "5 min",
  category: "Agents IA",
  articleSection: "Agents IA",
  keywords: [
    "assistant IA du dirigeant",
    "assistant IA dirigeant PME",
    "assistant IA chef d’entreprise",
    "assistant IA Outlook Teams",
    "agent IA dirigeant",
  ],
  intro:
    "Un assistant IA du dirigeant prend en charge les tâches qui morcellent la journée : l’agenda, le tri des e-mails, les comptes rendus de réunion, le suivi des dossiers et des projets, les relances et la répartition des tâches dans l’équipe. Les décisions et les engagements restent les vôtres. Nous concevons ces assistants sur mesure pour les PME, à Nantes, en Loire-Atlantique, partout en France et en Suisse.",
  relatedSlugs: ["agent-ia-outlook-gestion-emails-pme", "agent-ia-vs-chatbot-difference-pme", "agent-ia-ou-embauche-pme"],
  faqTitle: "Questions fréquentes",
  faqItems: [
    {
      question: "Un assistant IA peut-il envoyer des e-mails à ma place ?",
      answer:
        "Oui, quand vous l’avez décidé. Au démarrage, il prépare les messages qui engagent l’entreprise et vous les validez ; une fois que vous êtes en confiance, vous choisissez ceux qu’il envoie seul.",
    },
    {
      question: "Fonctionne-t-il avec Microsoft 365 et Teams ?",
      answer:
        "Oui. Dans le cas décrit sur cette page, l’assistant travaille dans Outlook, le calendrier et Teams. Il peut aussi travailler avec Gmail et Google Agenda.",
    },
    {
      question: "Combien de temps faut-il pour le mettre en place ?",
      answer:
        "Comptez environ un mois entre le premier échange et un assistant qui tourne dans vos outils : cadrage, accès, construction, puis tests sur vos vrais dossiers.",
    },
    {
      question: "Quelle différence avec ChatGPT ?",
      answer:
        "ChatGPT attend votre message. L’assistant IA du dirigeant est un agent : il se déclenche quand un e-mail arrive, qu’une réunion se termine ou qu’une échéance approche, et il agit dans vos outils. Voir [agent IA ou chatbot](/blog/agent-ia-vs-chatbot-difference-pme).",
    },
    {
      question: "Combien coûte un assistant IA du dirigeant ?",
      answer:
        "Le budget est fixé sur devis, après l’étude du projet, puis un abonnement mensuel couvre la maintenance, les mises à jour et les modifications. Les postes de coût sont détaillés dans notre guide [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme).",
    },
  ],
  sections: [
    {
      title: "Ce qu’un assistant IA du dirigeant prend en charge",
      paragraphs: [
        "Ce sont les tâches qui reviennent chaque jour et qui coupent la journée d’un dirigeant en petits morceaux. L’assistant les prend en charge dans vos outils, selon les règles écrites avec vous.",
      ],
      bullets: [
        "L’agenda : il prépare la semaine, repère les conflits entre deux rendez-vous et rassemble les documents utiles avant chaque réunion.",
        "Le tri des e-mails : il classe les messages qui arrivent, résume ceux qui demandent une décision et prépare les réponses.",
        "Les comptes rendus de réunion : il les rédige et les transmet aux personnes concernées.",
        "La répartition des tâches : à partir des e-mails qui arrivent, il attribue chaque tâche à la bonne personne de l’équipe.",
        "Le suivi des dossiers et des projets : il tient la liste des sujets ouverts et signale ceux qui attendent une réponse.",
        "Les relances : il prépare et envoie les relances sur les sujets restés sans réponse.",
      ],
      closing: [
        "Le détail de sa journée, heure par heure, est sur la page de [l’assistant IA du dirigeant](/agents-ia/assistant-dirigeant).",
      ],
    },
    {
      title: "Un cas réel : l’assistant d’un dirigeant de PME en Suisse",
      paragraphs: [
        "Un dirigeant de PME en Suisse nous a confié une grande partie de ces tâches. Son entreprise travaille avec les outils Microsoft : Outlook pour les e-mails, le calendrier, et Teams pour l’équipe. L’assistant a été branché sur ces outils.",
      ],
      bullets: [
        "Ce que l’assistant fait seul : les résumés, les comptes rendus de réunion, le tri des e-mails, et l’attribution des tâches à chaque membre de l’équipe à partir des seuls e-mails qui arrivent.",
        "Ce qu’il prend aussi en charge : l’agenda, le suivi des dossiers et des projets, les relances et l’envoi des e-mails.",
        "La mise en place : environ un mois entre le premier échange et l’assistant en service.",
        "Le temps gagné : une vingtaine d’heures par semaine, selon l’estimation faite avec le dirigeant.",
      ],
      closing: [
        "Ce que le dirigeant en retient : il a pu se libérer du temps pour se concentrer sur les tâches à plus forte valeur ajoutée.",
        "Pour un projet en Suisse, notre page [agent IA pour PME en Suisse](/agent-ia-pme-suisse) liste ce qu’il faut vérifier avant de démarrer : données, langue et règles locales.",
      ],
    },
    {
      title: "Ce qui reste humain",
      paragraphs: [
        "L’assistant prépare et exécute, mais certaines décisions ne lui reviennent pas. On les écrit dès le cadrage.",
      ],
      bullets: [
        "Les décisions qui engagent l’entreprise : un devis, un prix, un contrat.",
        "Les paiements : il n’en valide aucun sans votre accord.",
        "Les réponses sensibles : un client mécontent, un litige, un sujet confidentiel.",
        "Le management de l’équipe et les arbitrages entre priorités.",
      ],
      closing: [
        "Au démarrage, les actions sensibles passent par votre validation ; une fois que vous êtes en confiance, vous choisissez ce que l’assistant fait seul.",
      ],
    },
    {
      title: "Les outils dans lesquels il travaille",
      paragraphs: [
        "L’assistant ne vous fait pas changer d’outils : il travaille dans ceux de votre entreprise, avec les accès que vous lui donnez et que vous pouvez retirer à tout moment.",
      ],
      bullets: [
        "La messagerie : Outlook ou Gmail.",
        "L’agenda : le calendrier Outlook ou Google Agenda.",
        "La messagerie d’équipe : Teams, comme dans le cas décrit plus haut.",
        "Le suivi des dossiers : votre CRM ou un tableur.",
      ],
      closing: [
        "La liste des logiciels compatibles est sur notre page [agent IA et vos outils](/agents-ia/outils-connectes). Pour la boîte mail seule, voir notre guide de l’[agent IA pour Outlook](/blog/agent-ia-outlook-gestion-emails-pme).",
      ],
    },
    {
      title: "Combien coûte un assistant IA du dirigeant",
      paragraphs: [
        "Le budget est fixé sur devis, après l’étude du projet, avant tout lancement. Un abonnement mensuel couvre ensuite la maintenance, les mises à jour et les modifications. Il n’y a pas de prix catalogue : le budget dépend des tâches confiées et des outils à brancher.",
        "Les postes de coût sont détaillés dans notre guide [combien coûte un agent IA pour une PME](/blog/combien-coute-agent-ia-pme). Si vous hésitez entre un assistant et un recrutement, lisez [agent IA ou embauche](/blog/agent-ia-ou-embauche-pme).",
      ],
    },
    {
      title: "Par où commencer",
      paragraphs: [
        "Listez les tâches qui vous prennent le plus de temps chaque semaine, puis commencez par une seule, par exemple le tri des e-mails ou les comptes rendus. On peut le faire ensemble pendant l’[audit IA gratuit](/audit-ia-gratuit), un échange d’environ 30 minutes, en visio ou par téléphone.",
        "Vous préférez décrire votre besoin directement ? [Parler de mon projet](/contact), ou découvrir [nos agents IA pour PME](/agents-ia).",
      ],
    },
  ],
};

export const septemberArticles: Record<string, BlogArticle> = {
  [suivreVisibilite.slug]: suivreVisibilite,
  [agentIaSurMesure.slug]: agentIaSurMesure,
  [veilleSeo.slug]: veilleSeo,
  [agenceReferencementChatgpt.slug]: agenceReferencementChatgpt,
  [referencementLocalChatgpt.slug]: referencementLocalChatgpt,
  [agenceAgentsIa.slug]: agenceAgentsIa,
  [suiviAiMode.slug]: suiviAiMode,
  [outilGeoSuiteSeo.slug]: outilGeoSuiteSeo,
  [dotsOpenai.slug]: dotsOpenai,
  [referencementSearchgpt.slug]: referencementSearchgpt,
  [chatgptRecommandeConcurrent.slug]: chatgptRecommandeConcurrent,
  [visibiliteAiOverviews.slug]: visibiliteAiOverviews,
  [agentIaTelephonique.slug]: agentIaTelephonique,
  [agentIaArtisan.slug]: agentIaArtisan,
  [testerSchemaOrg.slug]: testerSchemaOrg,
  [agentIaVsChatbot.slug]: agentIaVsChatbot,
  [coutAgentIa.slug]: coutAgentIa,
  [chatgptPourLeSeo.slug]: chatgptPourLeSeo,
  [agentIaServiceClient.slug]: agentIaServiceClient,
  [agentIaRgpd.slug]: agentIaRgpd,
  [consultantGeo.slug]: consultantGeo,
  [agentIaProspection.slug]: agentIaProspection,
  [agentIaComptabilite.slug]: agentIaComptabilite,
  [serpLocale.slug]: serpLocale,
  [agentIaOutlook.slug]: agentIaOutlook,
  [agentIaRestaurant.slug]: agentIaRestaurant,
  [schemaOrganization.slug]: schemaOrganization,
  [coutIntegrationIa.slug]: coutIntegrationIa,
  [agentIaImmobilier.slug]: agentIaImmobilier,
  [etreCiteParChatgpt.slug]: etreCiteParChatgpt,
  [agentVocalTransfertHumain.slug]: agentVocalTransfertHumain,
  [agentIaRecrutement.slug]: agentIaRecrutement,
  [agentIaWhatsapp.slug]: agentIaWhatsapp,
  [premierAgentIa.slug]: premierAgentIa,
  [agentIaOuEmbauche.slug]: agentIaOuEmbauche,
  [assistantIaDirigeant.slug]: assistantIaDirigeant,
};

export const septemberPosts: BlogPostMeta[] = [
  {
    slug: assistantIaDirigeant.slug,
    title: assistantIaDirigeant.title,
    seoTitle: assistantIaDirigeant.seoTitle,
    description: assistantIaDirigeant.description,
    date: assistantIaDirigeant.date,
    readingTime: assistantIaDirigeant.readingTime,
    category: assistantIaDirigeant.category,
  },
  {
    slug: agentIaOuEmbauche.slug,
    title: agentIaOuEmbauche.title,
    seoTitle: agentIaOuEmbauche.seoTitle,
    description: agentIaOuEmbauche.description,
    date: agentIaOuEmbauche.date,
    readingTime: agentIaOuEmbauche.readingTime,
    category: agentIaOuEmbauche.category,
  },
  {
    slug: premierAgentIa.slug,
    title: premierAgentIa.title,
    seoTitle: premierAgentIa.seoTitle,
    description: premierAgentIa.description,
    date: premierAgentIa.date,
    readingTime: premierAgentIa.readingTime,
    category: premierAgentIa.category,
  },
  {
    slug: suivreVisibilite.slug,
    title: suivreVisibilite.title,
    seoTitle: suivreVisibilite.seoTitle,
    description: suivreVisibilite.description,
    date: suivreVisibilite.date,
    readingTime: suivreVisibilite.readingTime,
    category: suivreVisibilite.category,
  },
  {
    slug: agentIaSurMesure.slug,
    title: agentIaSurMesure.title,
    seoTitle: agentIaSurMesure.seoTitle,
    description: agentIaSurMesure.description,
    date: agentIaSurMesure.date,
    readingTime: agentIaSurMesure.readingTime,
    category: agentIaSurMesure.category,
  },
  {
    slug: veilleSeo.slug,
    title: veilleSeo.title,
    seoTitle: veilleSeo.seoTitle,
    description: veilleSeo.description,
    date: veilleSeo.date,
    readingTime: veilleSeo.readingTime,
    category: veilleSeo.category,
  },
  {
    slug: agenceReferencementChatgpt.slug,
    title: agenceReferencementChatgpt.title,
    seoTitle: agenceReferencementChatgpt.seoTitle,
    description: agenceReferencementChatgpt.description,
    date: agenceReferencementChatgpt.date,
    readingTime: agenceReferencementChatgpt.readingTime,
    category: agenceReferencementChatgpt.category,
  },
  {
    slug: referencementLocalChatgpt.slug,
    title: referencementLocalChatgpt.title,
    seoTitle: referencementLocalChatgpt.seoTitle,
    description: referencementLocalChatgpt.description,
    date: referencementLocalChatgpt.date,
    readingTime: referencementLocalChatgpt.readingTime,
    category: referencementLocalChatgpt.category,
  },
  {
    slug: agenceAgentsIa.slug,
    title: agenceAgentsIa.title,
    seoTitle: agenceAgentsIa.seoTitle,
    description: agenceAgentsIa.description,
    date: agenceAgentsIa.date,
    readingTime: agenceAgentsIa.readingTime,
    category: agenceAgentsIa.category,
  },
  {
    slug: suiviAiMode.slug,
    title: suiviAiMode.title,
    seoTitle: suiviAiMode.seoTitle,
    description: suiviAiMode.description,
    date: suiviAiMode.date,
    readingTime: suiviAiMode.readingTime,
    category: suiviAiMode.category,
  },
  {
    slug: outilGeoSuiteSeo.slug,
    title: outilGeoSuiteSeo.title,
    seoTitle: outilGeoSuiteSeo.seoTitle,
    description: outilGeoSuiteSeo.description,
    date: outilGeoSuiteSeo.date,
    readingTime: outilGeoSuiteSeo.readingTime,
    category: outilGeoSuiteSeo.category,
  },
  {
    slug: dotsOpenai.slug,
    title: dotsOpenai.title,
    seoTitle: dotsOpenai.seoTitle,
    description: dotsOpenai.description,
    date: dotsOpenai.date,
    readingTime: dotsOpenai.readingTime,
    category: dotsOpenai.category,
  },
  {
    slug: referencementSearchgpt.slug,
    title: referencementSearchgpt.title,
    seoTitle: referencementSearchgpt.seoTitle,
    description: referencementSearchgpt.description,
    date: referencementSearchgpt.date,
    readingTime: referencementSearchgpt.readingTime,
    category: referencementSearchgpt.category,
  },
  {
    slug: chatgptRecommandeConcurrent.slug,
    title: chatgptRecommandeConcurrent.title,
    seoTitle: chatgptRecommandeConcurrent.seoTitle,
    description: chatgptRecommandeConcurrent.description,
    date: chatgptRecommandeConcurrent.date,
    readingTime: chatgptRecommandeConcurrent.readingTime,
    category: chatgptRecommandeConcurrent.category,
  },
  {
    slug: visibiliteAiOverviews.slug,
    title: visibiliteAiOverviews.title,
    seoTitle: visibiliteAiOverviews.seoTitle,
    description: visibiliteAiOverviews.description,
    date: visibiliteAiOverviews.date,
    readingTime: visibiliteAiOverviews.readingTime,
    category: visibiliteAiOverviews.category,
  },
  {
    slug: agentIaTelephonique.slug,
    title: agentIaTelephonique.title,
    seoTitle: agentIaTelephonique.seoTitle,
    description: agentIaTelephonique.description,
    date: agentIaTelephonique.date,
    readingTime: agentIaTelephonique.readingTime,
    category: agentIaTelephonique.category,
  },
  {
    slug: agentIaArtisan.slug,
    title: agentIaArtisan.title,
    seoTitle: agentIaArtisan.seoTitle,
    description: agentIaArtisan.description,
    date: agentIaArtisan.date,
    readingTime: agentIaArtisan.readingTime,
    category: agentIaArtisan.category,
  },
  {
    slug: testerSchemaOrg.slug,
    title: testerSchemaOrg.title,
    seoTitle: testerSchemaOrg.seoTitle,
    description: testerSchemaOrg.description,
    date: testerSchemaOrg.date,
    readingTime: testerSchemaOrg.readingTime,
    category: testerSchemaOrg.category,
  },
  {
    slug: agentIaVsChatbot.slug,
    title: agentIaVsChatbot.title,
    seoTitle: agentIaVsChatbot.seoTitle,
    description: agentIaVsChatbot.description,
    date: agentIaVsChatbot.date,
    readingTime: agentIaVsChatbot.readingTime,
    category: agentIaVsChatbot.category,
  },
  {
    slug: coutAgentIa.slug,
    title: coutAgentIa.title,
    seoTitle: coutAgentIa.seoTitle,
    description: coutAgentIa.description,
    date: coutAgentIa.date,
    readingTime: coutAgentIa.readingTime,
    category: coutAgentIa.category,
  },
  {
    slug: chatgptPourLeSeo.slug,
    title: chatgptPourLeSeo.title,
    seoTitle: chatgptPourLeSeo.seoTitle,
    description: chatgptPourLeSeo.description,
    date: chatgptPourLeSeo.date,
    readingTime: chatgptPourLeSeo.readingTime,
    category: chatgptPourLeSeo.category,
  },
  {
    slug: agentIaServiceClient.slug,
    title: agentIaServiceClient.title,
    seoTitle: agentIaServiceClient.seoTitle,
    description: agentIaServiceClient.description,
    date: agentIaServiceClient.date,
    readingTime: agentIaServiceClient.readingTime,
    category: agentIaServiceClient.category,
  },
  {
    slug: agentIaRgpd.slug,
    title: agentIaRgpd.title,
    seoTitle: agentIaRgpd.seoTitle,
    description: agentIaRgpd.description,
    date: agentIaRgpd.date,
    readingTime: agentIaRgpd.readingTime,
    category: agentIaRgpd.category,
  },
  {
    slug: consultantGeo.slug,
    title: consultantGeo.title,
    seoTitle: consultantGeo.seoTitle,
    description: consultantGeo.description,
    date: consultantGeo.date,
    readingTime: consultantGeo.readingTime,
    category: consultantGeo.category,
  },
  {
    slug: agentIaProspection.slug,
    title: agentIaProspection.title,
    seoTitle: agentIaProspection.seoTitle,
    description: agentIaProspection.description,
    date: agentIaProspection.date,
    readingTime: agentIaProspection.readingTime,
    category: agentIaProspection.category,
  },
  {
    slug: agentIaComptabilite.slug,
    title: agentIaComptabilite.title,
    seoTitle: agentIaComptabilite.seoTitle,
    description: agentIaComptabilite.description,
    date: agentIaComptabilite.date,
    readingTime: agentIaComptabilite.readingTime,
    category: agentIaComptabilite.category,
  },
  {
    slug: serpLocale.slug,
    title: serpLocale.title,
    seoTitle: serpLocale.seoTitle,
    description: serpLocale.description,
    date: serpLocale.date,
    readingTime: serpLocale.readingTime,
    category: serpLocale.category,
  },
  {
    slug: agentIaOutlook.slug,
    title: agentIaOutlook.title,
    seoTitle: agentIaOutlook.seoTitle,
    description: agentIaOutlook.description,
    date: agentIaOutlook.date,
    readingTime: agentIaOutlook.readingTime,
    category: agentIaOutlook.category,
  },
  {
    slug: agentIaRestaurant.slug,
    title: agentIaRestaurant.title,
    seoTitle: agentIaRestaurant.seoTitle,
    description: agentIaRestaurant.description,
    date: agentIaRestaurant.date,
    readingTime: agentIaRestaurant.readingTime,
    category: agentIaRestaurant.category,
  },
  {
    slug: schemaOrganization.slug,
    title: schemaOrganization.title,
    seoTitle: schemaOrganization.seoTitle,
    description: schemaOrganization.description,
    date: schemaOrganization.date,
    readingTime: schemaOrganization.readingTime,
    category: schemaOrganization.category,
  },
  {
    slug: coutIntegrationIa.slug,
    title: coutIntegrationIa.title,
    seoTitle: coutIntegrationIa.seoTitle,
    description: coutIntegrationIa.description,
    date: coutIntegrationIa.date,
    readingTime: coutIntegrationIa.readingTime,
    category: coutIntegrationIa.category,
  },
  {
    slug: agentIaImmobilier.slug,
    title: agentIaImmobilier.title,
    seoTitle: agentIaImmobilier.seoTitle,
    description: agentIaImmobilier.description,
    date: agentIaImmobilier.date,
    readingTime: agentIaImmobilier.readingTime,
    category: agentIaImmobilier.category,
  },
  {
    slug: etreCiteParChatgpt.slug,
    title: etreCiteParChatgpt.title,
    seoTitle: etreCiteParChatgpt.seoTitle,
    description: etreCiteParChatgpt.description,
    date: etreCiteParChatgpt.date,
    readingTime: etreCiteParChatgpt.readingTime,
    category: etreCiteParChatgpt.category,
  },
  {
    slug: agentVocalTransfertHumain.slug,
    title: agentVocalTransfertHumain.title,
    seoTitle: agentVocalTransfertHumain.seoTitle,
    description: agentVocalTransfertHumain.description,
    date: agentVocalTransfertHumain.date,
    readingTime: agentVocalTransfertHumain.readingTime,
    category: agentVocalTransfertHumain.category,
  },
  {
    slug: agentIaRecrutement.slug,
    title: agentIaRecrutement.title,
    seoTitle: agentIaRecrutement.seoTitle,
    description: agentIaRecrutement.description,
    date: agentIaRecrutement.date,
    readingTime: agentIaRecrutement.readingTime,
    category: agentIaRecrutement.category,
  },
  {
    slug: agentIaWhatsapp.slug,
    title: agentIaWhatsapp.title,
    seoTitle: agentIaWhatsapp.seoTitle,
    description: agentIaWhatsapp.description,
    date: agentIaWhatsapp.date,
    readingTime: agentIaWhatsapp.readingTime,
    category: agentIaWhatsapp.category,
  },
];
