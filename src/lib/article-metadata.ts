export type ArticleMention = {
  "@type": "Thing";
  name: string;
  url?: string;
};

export type ArticleAbout = {
  "@type": "Thing";
  name: string;
  description: string;
};

export type ArticleHowTo = {
  "@context": "https://schema.org";
  "@type": "HowTo";
  name: string;
  description: string;
  totalTime: string;
  inLanguage: "fr-FR";
  step: Array<{
    "@type": "HowToStep";
    position: number;
    name: string;
    text: string;
  }>;
};

export type ArticleSchemaEnhancement = {
  about?: ArticleAbout;
  mentions?: ArticleMention[];
  howTo?: ArticleHowTo;
};

const mentionUrls = {
  ChatGPT: "https://chat.openai.com",
  OpenAI: "https://openai.com",
  Google: "https://www.google.com",
  "Google AI Overviews": "https://www.google.com/search/howsearchworks/",
  Gemini: "https://gemini.google.com",
  Claude: "https://claude.ai",
  Anthropic: "https://www.anthropic.com",
  "Mistral AI": "https://mistral.ai",
  Microsoft: "https://www.microsoft.com",
  "Microsoft Copilot": "https://copilot.microsoft.com",
  Outlook: "https://outlook.office.com",
  Gmail: "https://mail.google.com",
  Bpifrance: "https://www.bpifrance.fr",
  Perplexity: "https://www.perplexity.ai",
  // Pages PulseoAI supprimees (offre SEO / GEO arretee) : mention sans URL.
  "SEO IA": "",
  GEO: "",
  "SEO local": "",
  "Schema.org": "https://schema.org",
  "JSON-LD": "https://json-ld.org",
  Wikipedia: "https://www.wikipedia.org",
  Reddit: "https://www.reddit.com",
  "Google Maps": "https://www.google.com/maps",
  TripAdvisor: "https://www.tripadvisor.com",
  Booking: "https://www.booking.com",
  "Google Hotels": "https://www.google.com/travel/hotels",
  "robots.txt":
    "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
  "llms.txt": "https://llmstxt.org",
  marketplaces: "https://en.wikipedia.org/wiki/Online_marketplace",
  OTA: "https://en.wikipedia.org/wiki/Online_travel_agency",
  WhatsApp: "https://www.whatsapp.com",
  Meta: "https://www.meta.com",
} as const;

function buildMentions(names: Array<keyof typeof mentionUrls>): ArticleMention[] {
  return names.map((name) => ({
    "@type": "Thing",
    name,
    ...(mentionUrls[name] ? { url: mentionUrls[name] } : {}),
  }));
}

export const articleMetadataBySlug: Record<string, ArticleSchemaEnhancement> = {
  "agent-ia-whatsapp-business-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA sur WhatsApp Business pour PME",
      description:
        "Ce qu’est un agent IA sur WhatsApp Business et ce que fait Meta Business Agent dans l’application WhatsApp Business : réponses aux questions fréquentes, recommandations de produits, prise de rendez-vous, qualification des demandes, transfert à une personne ; coût d’après la documentation Meta (agent gratuit au lancement puis abonnement, 1 000 messages de service gratuits par mois sur WhatsApp Business Platform, messages de l’agent facturés au token) ; limites pour une PME (disponibilité par marché, pas d’action dans les outils, maîtrise des réponses, canal unique) ; comparaison avec un agent IA sur mesure connecté à WhatsApp Business Platform ; règles en France (CNIL sur les agents conversationnels, transparence du règlement européen sur l’IA, droit de la consommation selon France Num) ; méthode en six étapes et scénario illustratif sur six semaines.",
    },
    mentions: buildMentions(["WhatsApp", "Meta", "OpenAI", "ChatGPT", "Anthropic", "Claude", "Mistral AI"]),
  },
  "agent-ia-recrutement-pme-trier-candidatures": {
    about: {
      "@type": "Thing",
      name: "Agent IA pour le recrutement en PME",
      description:
        "Ce qu’un agent IA de recrutement fait pour une PME : rédaction et diffusion de l’annonce, tri et préqualification des candidatures sur critères objectifs, réponses aux candidats et planification des entretiens, préparation des grilles d’entretien et de l’intégration ; partage des rôles entre l’agent et l’humain ; règles en France (information préalable des candidats selon l’article L1221-8 du Code du travail, minimisation des données selon le guide du recrutement de la CNIL, tri des CV classé à haut risque par le règlement européen sur l’IA avec application au 2 décembre 2027) ; choix entre ATS avec IA, assistant généraliste et agent sur mesure ; questions à poser au prestataire et scénario illustratif sur huit semaines.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Anthropic", "Claude", "Mistral AI", "Microsoft", "Outlook"]),
  },
  "agent-vocal-ia-transfert-conseiller-humain-comparer": {
    about: {
      "@type": "Thing",
      name: "Agent vocal IA avec transfert vers un conseiller humain",
      description:
        "Comment comparer les fournisseurs d’agents vocaux IA capables de transférer un appel vers un conseiller humain : définition de l’agent conversationnel vocal, fonctionnement du transfert par ligne SIP, différence entre transfert à froid et transfert accompagné avec résumé transmis au conseiller, règles de déclenchement de l’escalade, dix critères de comparaison (transfert, repli, latence, français et accents, téléphonie, connexion métier, annonce de l’IA, données, pilotage, facturation), douze questions à poser au fournisseur, règles en France (annonce de l’IA selon l’article 50 du règlement européen sur l’IA, démarchage téléphonique soumis au consentement depuis le 11 août 2026, enregistrement des appels selon la CNIL), modes de facturation et scénario illustratif sur huit semaines.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Anthropic", "Claude", "Mistral AI", "Google"]),
  },
  "etre-cite-par-chatgpt-devenir-source": {
    about: {
      "@type": "Thing",
      name: "Être cité par ChatGPT",
      description:
        "Comment être cité par ChatGPT et les moteurs IA : différence entre mention, citation et recommandation ; comment ChatGPT choisit ses sources (index de recherche, part des pages citées, domaines les plus cités en France d’après Ahrefs) ; rôle des robots OAI-SearchBot, GPTBot et ChatGPT-User dans le robots.txt ; critères de citation observés (titre, URL en langage naturel, fraîcheur, format, réponse directe, cohérence de l’entité) ; mesure des citations avec Business Hub d’OpenAI, un jeu de questions hebdomadaire et le test en dix minutes de France Num ; cas des petites entreprises et scénario illustratif sur huit semaines.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "GEO", "SEO IA", "robots.txt", "Google", "Google AI Overviews", "Wikipedia", "Reddit"]),
  },
  "agent-ia-agence-immobiliere-contacts-visites": {
    about: {
      "@type": "Thing",
      name: "Agent IA pour agence immobilière",
      description:
        "Ce qu’un agent IA fait pour une agence immobilière : réponse aux demandes de contact des portails, du site et du téléphone, qualification des acquéreurs et des locataires (projet, budget, financement, délai), proposition et confirmation des rendez-vous de visite dans l’agenda des négociateurs, relances des vendeurs et des contacts sans réponse, rédaction d’annonces et de comptes rendus à partir des fiches de biens ; comparaison du module IA du logiciel de transaction, de l’assistant généraliste et de l’agent sur mesure ; règles en France (interdiction du démarchage téléphonique non consenti depuis le 11 août 2026, mentions DPE obligatoires dans les annonces, transparence AI Act, RGPD) ; repères de tarif, méthode de mise en place en six étapes et scénario illustratif.",
    },
    mentions: buildMentions(["Anthropic", "Claude", "OpenAI", "ChatGPT", "Google"]),
  },
  "cout-integration-ia-pme-budget": {
    about: {
      "@type": "Thing",
      name: "Coût d’intégration de l’IA dans une PME",
      description:
        "Ce que coûte l’intégration de l’IA dans une PME : les trois niveaux (assistants, fonctions IA des logiciels, agent sur mesure), les six postes de coût (licences, formation, données, intégration, conformité, suivi), les prix publics des offres professionnelles ChatGPT Business, Claude Team, Mistral Team et Microsoft 365 Copilot Business, les modèles de facturation, ce que coûte la création d’un agent sur un modèle existant, le budget selon la taille de l’entreprise, les coûts cachés (temps interne, données, AI Act et RGPD, usages non encadrés), les aides du plan Osez l’IA et les Diagnostics Data IA, une méthode en six étapes et un scénario illustratif.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Anthropic", "Claude", "Mistral AI", "Microsoft", "Microsoft Copilot"]),
  },
  "schema-org-organization-baliser-entreprise": {
    about: {
      "@type": "Thing",
      name: "Balisage Schema.org Organization d’une entreprise",
      description:
        "Ce qu’est le balisage Schema.org Organization et à quoi il sert pour une entreprise : identification de l’entité par Google et les moteurs IA, logo et fiche info, limites selon Google pour les Aperçus IA ; choix entre Organization, LocalBusiness, Corporation, ProfessionalService et OnlineStore, cas du siège avec plusieurs établissements ; propriétés à renseigner (name, alternateName, url, logo, description, address, contactPoint, foundingDate, numberOfEmployees, iso6523Code avec le SIREN, vatID, sameAs) ; où placer le bloc JSON-LD et comment relier Organization, WebSite et WebPage avec des @id ; tests avec le Schema Markup Validator, le test des résultats enrichis et la Search Console ; erreurs fréquentes et scénario illustratif.",
    },
    mentions: buildMentions(["Schema.org", "JSON-LD", "Google", "Google AI Overviews", "ChatGPT", "GEO"]),
  },
  "agent-ia-restaurant-reservations-avis": {
    about: {
      "@type": "Thing",
      name: "Agent IA pour restaurant",
      description:
        "Ce qu’un agent IA fait pour un restaurant : réponse aux appels et prise de réservations pendant le service, rappels et liste d’attente contre les no-show, réponses aux avis Google et TripAdvisor, réponses aux questions sur la carte, les allergènes et les horaires, aide au planning et aux achats ; comparaison du module IA de la plateforme de réservation, de l’assistant généraliste et de l’agent sur mesure, où trouver un agent, repères de tarif, règles RGPD et AI Act en France, méthode de mise en place en six étapes et scénario illustratif.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Perplexity", "Anthropic", "Claude", "Mistral AI", "Google", "TripAdvisor"]),
  },
  "agent-ia-outlook-gestion-emails-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA pour Outlook et la boîte mail d’une PME",
      description:
        "Ce qu’un agent IA fait dans Outlook ou Gmail pour une PME : tri de la boîte de réception par priorité, brouillons de réponse dans le style de l’utilisateur, résumés de fils et de pièces jointes, relances, extraction vers le CRM ; comparaison des assistants intégrés (Microsoft Copilot, Claude pour Outlook, Gemini dans Gmail), des assistants connectés et de l’agent sur mesure ; règles de validation humaine, injection de prompt, RGPD et AI Act, méthode de mise en place en six étapes, repères de coût et scénario illustratif.",
    },
    mentions: buildMentions(["Microsoft", "Microsoft Copilot", "Outlook", "Gmail", "Anthropic", "Claude", "Gemini", "Google", "OpenAI", "ChatGPT", "Mistral AI"]),
  },
  "serp-locale-definition-apparaitre": {
    about: {
      "@type": "Thing",
      name: "SERP locale Google",
      description:
        "Ce qu’est une SERP locale : définition de la SERP et de ses fonctionnalités, ce qui déclenche l’affichage local (lieu explicite, service de proximité, géolocalisation de l’internaute), ce que contient la page (pack local, carte, local finder, résultats organiques localisés, aperçu IA), les trois facteurs de classement de Google (pertinence, distance, proéminence), les leviers de SEO local (fiche d’établissement, avis, cohérence des coordonnées, pages locales balisées LocalBusiness), comment voir la SERP d’une autre ville, repères de prix et scénario illustratif.",
    },
    mentions: buildMentions(["Google", "Google Maps", "SEO local", "GEO", "Schema.org", "ChatGPT", "Google AI Overviews"]),
  },
  "agent-ia-comptabilite-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA comptabilité pour une PME",
      description:
        "Ce qu’un agent IA comptabilité automatise dans une PME : lecture et pré-saisie des factures fournisseurs, relance des factures impayées, rapprochement bancaire, préparation de la clôture avec l’expert-comptable ; choix entre IA intégrée au logiciel, assistant généraliste et agent sur mesure, impact de la facturation électronique obligatoire 2026-2027, méthode de mise en place en six étapes, règles RGPD et AI Act, repères de coût et scénario illustratif.",
    },
    mentions: buildMentions(["Anthropic", "Claude", "OpenAI", "ChatGPT", "Gemini", "Mistral AI"]),
  },
  "agent-ia-prospection-commerciale-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA de prospection commerciale pour une PME",
      description:
        "Ce qu’un agent IA de prospection commerciale automatise dans une PME : ciblage sur signaux, qualification des prospects, messages personnalisés, relances, mise à jour du CRM ; différence entre agent, workflow et assistant, méthode de mise en place en six étapes, outils du marché ou sur mesure, règles CNIL de la prospection B2B, transparence AI Act, repères de coût, scénario illustratif et erreurs à éviter.",
    },
    mentions: buildMentions(["Anthropic", "Claude", "OpenAI", "ChatGPT"]),
  },
  "consultant-geo-role-missions-choisir": {
    about: {
      "@type": "Thing",
      name: "Consultant GEO pour une PME",
      description:
        "Le rôle d’un consultant GEO (Generative Engine Optimization) : relevé initial sur un corpus de questions, audit GEO, contenus answer-first, technique, sources externes et suivi ; différence SEO / GEO, faut-il payer une prestation GEO, comparaison consultant freelance, agence et équipe interne, dix questions pour choisir, repères de tarifs, scénario illustratif sur huit semaines.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "Google", "Google AI Overviews", "Gemini", "Perplexity", "GEO"]),
  },
  "agent-ia-rgpd-ai-act-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA et RGPD dans une PME",
      description:
        "Les obligations d’une PME qui déploie un agent IA : principes du RGPD (finalité, base légale, minimisation, conservation, information, droits, sécurité), rôles de responsable et de sous-traitant, choix d’un modèle qui n’entraîne pas sur les données, hébergement, transparence et calendrier de l’AI Act, analyse d’impact, checklist de déploiement en six étapes et scénario illustratif.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Anthropic", "Claude"]),
  },
  "agent-ia-service-client-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA pour le service client d’une PME",
      description:
        "Ce qu’un agent IA service client prend en charge dans une PME : tri et priorisation des demandes, réponses aux questions courantes, brouillons à valider, actions dans les outils, canaux couverts (e-mail, tickets, chat, messageries, téléphone), seuils de transfert à un humain, obligations CNIL et AI Act, méthode de mise en place et scénario illustratif.",
    },
    mentions: buildMentions(["Anthropic", "Claude", "OpenAI", "ChatGPT"]),
  },
  "utiliser-chatgpt-pour-le-seo": {
    about: {
      "@type": "Thing",
      name: "ChatGPT comme outil SEO",
      description:
        "Ce que ChatGPT fait bien pour le référencement d’une PME (regroupement de mots-clés, plans en questions, balises, FAQ, réécriture answer-first), six prompts, ses limites (chiffres inventés, absence de données, entraînement), les règles de Google sur le contenu généré et la différence avec être cité par ChatGPT.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "Google", "Claude", "Gemini", "GEO"]),
  },
  "combien-coute-agent-ia-pme": {
    about: {
      "@type": "Thing",
      name: "Coût d’un agent IA pour une PME",
      description:
        "Les quatre postes de coût d’un agent IA (cadrage, construction, appels au modèle, hébergement et maintenance), les prix publics des modèles, les niveaux no-code, SaaS et sur mesure, les aides du plan Osez l’IA et la méthode de calcul du retour sur investissement.",
    },
    mentions: buildMentions(["Anthropic", "Claude", "Mistral AI", "Bpifrance", "OpenAI"]),
  },
  "agent-ia-vs-chatbot-difference-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA vs chatbot",
      description:
        "Ce qui distingue un chatbot, un assistant IA et un agent IA pour une PME : accès aux outils, autonomie, cas où un chatbot suffit, cas qui demandent un agent, règles de transparence et de protection des données.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Google", "Claude"]),
  },
  "tester-balisage-schema-org-validateur": {
    about: {
      "@type": "Thing",
      name: "Test du balisage Schema.org",
      description:
        "Comment tester et valider un balisage Schema.org avec le Schema Markup Validator, le test des résultats enrichis de Google et les rapports de la Search Console, les erreurs fréquentes et la cohérence avec le texte visible pour les moteurs IA.",
    },
    mentions: buildMentions(["Schema.org", "JSON-LD", "Google", "Google AI Overviews", "ChatGPT", "Perplexity", "GEO"]),
  },
  "agent-ia-artisan-devis-relances": {
    about: {
      "@type": "Thing",
      name: "Agent IA pour artisan",
      description:
        "Ce qu’un agent IA fait pour un artisan ou une entreprise du bâtiment : demandes entrantes, brouillons de devis, relances, suivi de chantier et avis clients, avec ses limites et sa mise en place.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Google"]),
  },
  "agent-ia-telephonique-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA téléphonique pour PME",
      description:
        "Ce qu’un agent IA téléphonique fait pour une PME, son fonctionnement, ses limites, les règles AI Act, RGPD et démarchage en France, et le choix d’une solution.",
    },
    mentions: buildMentions(["OpenAI", "ChatGPT", "Gemini"]),
  },
  "etre-visible-google-ai-overviews": {
    about: {
      "@type": "Thing",
      name: "Visibilité dans Google AI Overviews",
      description:
        "Comment Google choisit les pages citées dans les Aperçus IA, les prérequis techniques, la méthode pour être cité, les pratiques inutiles et le suivi dans la Search Console.",
    },
    mentions: buildMentions(["Google", "Google AI Overviews", "Gemini", "GEO", "SEO IA", "llms.txt"]),
  },
  "chatgpt-recommande-concurrent-pourquoi": {
    about: {
      "@type": "Thing",
      name: "Recommandations de ChatGPT et concurrents",
      description:
        "Pourquoi ChatGPT recommande un concurrent plutôt que votre entreprise, pourquoi ses réponses varient et comment mesurer puis corriger votre visibilité.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "GEO", "SEO IA", "Google", "robots.txt"]),
  },
  "referencement-searchgpt-chatgpt-search": {
    about: {
      "@type": "Thing",
      name: "Référencement SearchGPT",
      description:
        "Comment ChatGPT search, l’ex-SearchGPT, sélectionne ses sources, le rôle du robot OAI-SearchBot et des index tiers, et la méthode pour être référencé et cité.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "GEO", "SEO IA", "robots.txt", "Schema.org"]),
  },
  "dots-openai-agents-ia-pme": {
    about: {
      "@type": "Thing",
      name: "Dots d’OpenAI",
      description:
        "Ce que sont les dots d’OpenAI, leur disponibilité en France, la sécurité des données et quand préférer un agent IA sur mesure pour une PME.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI"]),
  },
  "outil-geo-suite-seo-ou-plateforme-dediee": {
    about: {
      "@type": "Thing",
      name: "Outil GEO et suite SEO",
      description:
        "Comment choisir entre le module IA d’une suite SEO, une plateforme GEO dédiée et les rapports gratuits de Google et Bing pour suivre sa visibilité IA.",
    },
    mentions: buildMentions(["GEO", "SEO IA", "Google", "Google AI Overviews", "ChatGPT", "Perplexity"]),
  },
  "suivre-visibilite-ai-mode-google": {
    about: {
      "@type": "Thing",
      name: "Suivi de visibilité dans le Mode IA de Google",
      description:
        "Méthode pour mesurer la visibilité d’une entreprise dans le Mode IA de Google : rapport Search Console, relevé de questions clients, indicateurs et concurrents.",
    },
    mentions: buildMentions(["Google", "Google AI Overviews", "GEO", "SEO IA", "ChatGPT"]),
  },
  "agence-agents-ia-comment-choisir-prestataire": {
    about: {
      "@type": "Thing",
      name: "Agence agents IA",
      description:
        "Ce qu’une agence agents IA fait pour une PME, les critères pour la choisir, les questions à poser et les obligations RGPD et AI Act.",
    },
    mentions: buildMentions(["ChatGPT", "Claude", "Gemini", "OpenAI"]),
  },
  "referencement-local-chatgpt-apparaitre-ville": {
    about: {
      "@type": "Thing",
      name: "Référencement local ChatGPT",
      description:
        "Comment ChatGPT choisit les entreprises locales qu’il recommande, les sources qu’il cite et les leviers pour être référencé dans sa ville.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "Google", "Google Maps", "Schema.org", "GEO", "SEO local", "Reddit"]),
  },
  "agence-referencement-chatgpt-comment-choisir": {
    about: {
      "@type": "Thing",
      name: "Agence de référencement ChatGPT",
      description:
        "Ce qu’une agence de référencement ChatGPT fait, les critères pour la choisir, les questions à poser et les délais réalistes.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "Perplexity", "Gemini", "Google AI Overviews", "GEO", "SEO IA"]),
  },
  "veille-seo-methode-outils": {
    about: {
      "@type": "Thing",
      name: "Veille SEO",
      description:
        "Méthode, sources et outils pour suivre les changements de Google et des moteurs IA et en mesurer l’effet sur son site.",
    },
    mentions: buildMentions(["Google", "Google AI Overviews", "ChatGPT", "Perplexity", "Gemini", "GEO"]),
  },
  "suivre-visibilite-chatgpt-ia": {
    about: {
      "@type": "Thing",
      name: "Suivi de visibilité IA",
      description:
        "Méthode et outils pour mesurer et suivre la visibilité d’une entreprise dans les réponses de ChatGPT, Perplexity et Gemini.",
    },
    mentions: buildMentions(["ChatGPT", "Perplexity", "Gemini", "Google AI Overviews", "GEO"]),
    howTo: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Comment suivre sa visibilité dans ChatGPT",
      description:
        "Méthode manuelle en trois étapes pour mesurer chaque semaine si une entreprise est mentionnée et citée dans les réponses de ChatGPT, Perplexity et Gemini.",
      totalTime: "PT1H",
      inLanguage: "fr-FR",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Construire un jeu de 20 prompts",
          text: "Rédiger 20 questions telles que les clients les posent : prompts de découverte, de comparaison et de marque.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Relever chaque semaine sur trois moteurs",
          text: "Poser les mêmes prompts dans une session vierge sur ChatGPT, Perplexity et Gemini, le même jour chaque semaine.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Noter mention, citation et concurrents",
          text: "Pour chaque prompt, noter si l’entreprise est mentionnée, si son site est cité comme source, et quels concurrents apparaissent.",
        },
      ],
    },
  },
  "agent-ia-sur-mesure-pme": {
    about: {
      "@type": "Thing",
      name: "Agent IA sur mesure pour PME",
      description:
        "Ce qu’un agent IA sur mesure fait concrètement dans une PME, ses cas d’usage, sa mise en place et les facteurs de coût.",
    },
    mentions: buildMentions(["ChatGPT", "Claude", "Gemini"]),
  },
  "seo-geo-rendre-entreprise-visible-google-chatgpt-gemini": {
    about: {
      "@type": "Thing",
      name: "SEO et GEO",
      description:
        "Comprendre comment le SEO et le GEO se complètent pour rendre une entreprise visible sur Google et dans les moteurs IA.",
    },
    mentions: buildMentions(["ChatGPT", "Gemini", "Google", "Google AI Overviews"]),
  },
  "geo-2026-pourquoi-votre-entreprise-ne-peut-plus-ignorer-les-moteurs-ia": {
    about: {
      "@type": "Thing",
      name: "GEO 2026",
      description:
        "Comprendre pourquoi la visibilité dans les moteurs IA devient un levier d’acquisition stratégique en 2026.",
    },
    mentions: buildMentions(["ChatGPT", "Perplexity", "Gemini", "Claude"]),
  },
  "apparaitre-chatgpt-client-cherche-entreprise": {
    about: {
      "@type": "Thing",
      name: "Référencement ChatGPT",
      description:
        "Comprendre comment se référencer sur ChatGPT pour apparaître quand un client cherche une entreprise ou une solution.",
    },
    mentions: buildMentions(["ChatGPT", "OpenAI", "SEO IA", "GEO", "Schema.org", "Google"]),
  },
  "audit-seo-geo-visibilite-ia": {
    about: {
      "@type": "Thing",
      name: "Audit SEO GEO",
      description:
        "Méthode pour auditer la visibilité d’une entreprise sur Google et dans les moteurs IA.",
    },
    mentions: buildMentions(["Google", "ChatGPT", "Gemini", "Perplexity"]),
    howTo: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Comment auditer sa visibilité SEO et IA",
      description:
        "Méthode en 5 étapes pour évaluer votre visibilité sur Google et dans les moteurs IA comme ChatGPT, Gemini et Perplexity.",
      totalTime: "PT45M",
      inLanguage: "fr-FR",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Analyser les positions Google actuelles",
          text: "Utilisez Google Search Console pour identifier vos requêtes, positions moyennes et pages indexées.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Tester les prompts IA pertinents",
          text: "Posez à ChatGPT, Gemini et Perplexity les questions que vos clients posent. Notez si votre marque est citée.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Vérifier le balisage technique",
          text: "Contrôlez vos schemas JSON-LD, votre fichier llms.txt, votre robots.txt et vos meta descriptions.",
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: "Analyser vos sources de citations",
          text: "Identifiez les plateformes comme LinkedIn, Reddit, annuaires, médias et comparatifs où votre marque est mentionnée.",
        },
        {
          "@type": "HowToStep",
          position: 5,
          name: "Prioriser les actions correctives",
          text: "Classez les opportunités par impact et effort. Commencez par les quick wins : meta descriptions, FAQ, maillage interne et contenu answer-first.",
        },
      ],
    },
  },
  "google-ai-overviews-entreprises-comprendre": {
    about: {
      "@type": "Thing",
      name: "Google AI Overviews",
      description:
        "Comprendre l’impact de Google AI Overviews sur la visibilité des entreprises dans Google.",
    },
    mentions: buildMentions(["Google", "Google AI Overviews"]),
  },
  "seo-ia-ecommerce-recommandation-marketplace": {
    about: {
      "@type": "Thing",
      name: "SEO IA E-commerce",
      description:
        "Comprendre comment les moteurs IA influencent la recommandation de produits et la visibilité des marques e-commerce.",
    },
    mentions: buildMentions(["ChatGPT", "Gemini", "marketplaces"]),
  },
  "schema-org-guide-complet-geo": {
    about: {
      "@type": "Thing",
      name: "Schema.org pour GEO",
      description:
        "Utiliser Schema.org et JSON-LD pour aider Google et les moteurs IA à comprendre un site.",
    },
    mentions: buildMentions(["Schema.org", "JSON-LD", "Google"]),
  },
  "sources-citees-ia-site-ne-suffit-pas": {
    about: {
      "@type": "Thing",
      name: "Sources citées par les IA",
      description:
        "Comprendre pourquoi les moteurs IA s’appuient sur plusieurs sources externes et pas seulement sur le site officiel.",
    },
    mentions: buildMentions(["ChatGPT", "Perplexity", "Wikipedia", "Reddit"]),
  },
  "seo-classique-vs-geo-acquisition-client": {
    about: {
      "@type": "Thing",
      name: "SEO vs GEO",
      description:
        "Comparer le SEO classique et le GEO pour comprendre leur rôle dans l’acquisition client.",
    },
    mentions: buildMentions(["Google", "ChatGPT", "Gemini"]),
  },
  "llms-txt-guide-pratique": {
    about: {
      "@type": "Thing",
      name: "Fichier llms.txt",
      description:
        "Comprendre le rôle du fichier llms.txt dans la lisibilité d’un site par les moteurs IA.",
    },
    mentions: buildMentions(["llms.txt", "ChatGPT", "robots.txt"]),
    howTo: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Comment créer un fichier llms.txt",
      description:
        "Méthode simple pour créer, structurer, déployer et vérifier un fichier llms.txt pour aider les moteurs IA à comprendre un site.",
      totalTime: "PT30M",
      inLanguage: "fr-FR",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Créer le fichier llms.txt",
          text: "Ajoutez un fichier llms.txt à la racine du dossier public afin qu’il soit accessible depuis votre domaine.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Présenter clairement l’entreprise",
          text: "Décrivez le nom de l’entreprise, son activité, ses services, ses secteurs et ses pages importantes.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Ajouter les URLs clés",
          text: "Listez les pages stratégiques, articles importants, fichiers complémentaires et ressources utiles pour les moteurs IA.",
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: "Déployer le fichier en production",
          text: "Déployez le site puis vérifiez que le fichier est accessible à l’adresse /llms.txt.",
        },
        {
          "@type": "HowToStep",
          position: 5,
          name: "Maintenir le fichier à jour",
          text: "Mettez le fichier à jour quand vous ajoutez de nouvelles offres, pages importantes ou ressources éditoriales.",
        },
      ],
    },
  },
  "hotel-invisible-chatgpt": {
    about: {
      "@type": "Thing",
      name: "Hôtels et ChatGPT",
      description:
        "Comprendre pourquoi certains hôtels sont invisibles dans ChatGPT et comment corriger cette invisibilité.",
    },
    mentions: buildMentions(["ChatGPT", "Booking", "OTA"]),
  },
  "booking-vs-reservations-directes-geo": {
    about: {
      "@type": "Thing",
      name: "Réservations directes vs OTA",
      description:
        "Comprendre comment le GEO peut aider les hôtels à réduire leur dépendance aux OTA et à développer les réservations directes.",
    },
    mentions: buildMentions(["Booking", "Google Hotels", "ChatGPT"]),
  },
  "comment-se-referencer-sur-perplexity": {
    about: {
      "@type": "Thing",
      name: "Référencement Perplexity",
      description:
        "Comprendre comment apparaître dans Perplexity en travaillant les sources citées, les contenus answer-first et la cohérence de marque.",
    },
    mentions: buildMentions(["Perplexity", "SEO IA", "GEO", "Google", "Schema.org", "ChatGPT"]),
  },
  "veille-concurrentielle-seo-ia-serp-locales": {
    about: {
      "@type": "Thing",
      name: "Veille concurrentielle SEO et IA",
      description:
        "Comprendre comment suivre les concurrents visibles dans Google, les moteurs IA et les SERP locales pour prioriser les bonnes actions.",
    },
    mentions: buildMentions([
      "Google",
      "ChatGPT",
      "Gemini",
      "Perplexity",
      "Google AI Overviews",
      "Google Maps",
      "SEO local",
      "GEO",
    ]),
  },
};

export function getArticleSchemaEnhancements(slug: string): ArticleSchemaEnhancement | undefined {
  return articleMetadataBySlug[slug];
}
