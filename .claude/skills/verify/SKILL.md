---
name: verify
description: Vérifier un changement du site pulseoai.fr en le lançant vraiment et en le parcourant comme un visiteur, avant de dire que c'est fini ou d'ouvrir une pull request.
---

# Vérifier un changement du site

But : montrer que le changement marche pour un visiteur et pour Google, avec des preuves (sortie des commandes, captures). Ça doit marcher depuis une copie neuve du dépôt, sur Mac ou en session cloud, sans écran et sans vraies données.

## 1. Les vérifications automatiques

```bash
bash scripts/check.sh
```

Il installe les dépendances si besoin, puis lance le lint, les tests anti-spam, le build et les tests des pages (sur le port 3123). Il faut Node 24 ou plus. Montre la fin de la sortie. S'il échoue, corrige avant d'aller plus loin.

## 2. Parcourir ce qui a changé

```bash
npm run build && npx next start -p 3123
```

- Ouvre chaque page touchée par le changement sur http://localhost:3123, en largeur ordinateur puis téléphone (375 px), et fais une capture de chacune.
- Compare avec la version en ligne sur https://www.pulseoai.fr : titres h1/h2/h3, liens et texte identiques, sauf ce que la demande change.
- Pour un changement de texte : pas de tiret long, pas de « &apos; » visible, « agent IA » et jamais « automatisation ».

## 3. Essayer ce qui doit échouer

Si le changement touche un formulaire ou `/api/contact` : sur http://localhost:3123/contact, remplis le formulaire avec un lien dans le message (par exemple `share.google/test`). Le site doit afficher le message qui refuse les liens. N'envoie jamais de vraie demande depuis le site en ligne sans accord : elle arrive dans la boîte de contact.

En local, un envoi valide finit en erreur faute de clé Resend : c'est normal, ce qui compte est que le filtre réagisse comme prévu.

## 4. Rendre compte

Dis ce que tu as lancé, ce que tu as vu (sorties, captures), et ce qui est lent ou instable si tu l'as remarqué.
