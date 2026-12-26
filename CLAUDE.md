# Site pulseoai.fr

Site de PulseoAI, agence IA à Nantes (agents IA pour PME). Next.js 15, mis en ligne par Vercel. Le référencement (Google et visibilité dans les IA) est l'actif principal du site : un titre, un lien ou une page cassés font perdre des mois de travail.

## Vérifier un changement

- `npm run lint` puis `npm run build` avant de rendre la main.
- Accessibilité : `npm run build && npm start`, puis `npm run a11y` dans un autre terminal (scanne toutes les pages du sitemap, résultat dans `a11y-report.json`).
- Pour un changement de page, comparer le HTML avant et après : titres h1/h2/h3, liens, JSON-LD et mots-clés restent identiques sauf demande.

## Ce qui part en ligne

- Ce qui arrive sur `main` est mis en ligne sur pulseoai.fr. Donc aucun commit ni push sans mon accord explicite (« pousse »), à redemander à chaque fois.
- `main` est verrouillée sur GitHub : on travaille sur une branche, puis une pull request, et le check `check` doit être vert avant que je fusionne.
- Avant d'ouvrir une pull request qui touche au code du site, lance `/code-review` sur la branche, corrige ce qui tient dans la branche, liste le reste dans la PR avec la raison, et demande-moi avant de pousser. Un seul tour, parce qu'un relecteur neuf voit ce que l'auteur ne voit plus.
- D'autres sessions poussent aussi sur ce dépôt : faire `git fetch` et se caler sur origin/main avant de travailler.
- `npm run indexnow` signale les pages aux moteurs de recherche : seulement quand je le demande.

## Rédaction

- Pas de tiret long et pas de `&apos;` visible dans les pages, parce que les deux se sont déjà affichés en production.
- Écrire « agent IA », jamais « automatisation » ou « workflow » pour ce que vend PulseoAI, parce que c'est le positionnement.
- Ne jamais afficher de forme juridique, de SIREN ni de capital dans les pages, sauf dans les mentions légales et les données structurées, où Sofiane a voulu « exploitée par Sofiane Aiche, entrepreneur individuel (EI) » et le SIREN (26/12/2026). L'adresse affichée reste partout le 17 rue Océane, aucune autre. Ne pas écrire « reprise » ni « fermée » à propos de l'entreprise. Romain Duclos a été retiré des mentions légales, de la page « À propos » et des données structurées du site à la demande de Sofiane (26/12/2026) : ne pas l'y remettre.
- Les étiquettes de section sont du vrai texte HTML, jamais du `content:` CSS, pour que Google les lise.

## À ne pas toucher sans demande

- Le filtre anti-spam des formulaires (`src/lib/contact-spam.ts`, `src/lib/email-domain.ts`, BotID, `src/components/lion/min-fill.ts`) : il a été ajouté après de vraies attaques, et un agent IA répondra bientôt aux demandes. Ne jamais l'assouplir.
- Ne modifier que ce qui est demandé. Avant de supprimer une page ou une section, vérifier que ses mots-clés et ses liens existent ailleurs et prévoir une redirection 301.
