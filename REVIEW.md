# Consignes de relecture

Ici, « grave » veut dire que le site perd des demandes de contact ou du référencement. C'est toujours Important :

- le formulaire de contact n'envoie plus, ou le filtre anti-spam est assoupli (`src/lib/contact-spam.ts`, `src/lib/email-domain.ts`, BotID, `src/components/lion/min-fill.ts`) ;
- une URL change ou disparaît sans redirection 301, ou une page passe en noindex, alors que la PR ne le demande pas (les 410 et noindex voulus, comme pour les anciens articles, sont corrects) ;
- un titre h1/h2/h3, un lien interne ou le JSON-LD change alors que la PR ne le demande pas ;
- une forme juridique, un SIREN ou un capital apparaît dans une page, en dehors des mentions légales et des données structurées (`src/components/json-ld.tsx`), ou une autre adresse que le 17 rue Océane apparaît quelque part.

Pour le reste :

- Chaque remarque sur un comportement cite un fichier et une ligne.
- Si un bug fait partie d'une série, dis-le, pour que tous les cas soient corrigés.
- Quand le texte d'une page change : pas de tiret long, pas de `&apos;` visible, « agent IA » et jamais « automatisation ».
- Ignore `package-lock.json`, les fichiers générés et ce que `scripts/check.sh` vérifie déjà (lint, build).
- Style et nommage sont des remarques mineures (Nit) : cinq au maximum.
