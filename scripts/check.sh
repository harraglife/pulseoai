#!/bin/bash
# Vérifications à passer avant qu'un changement parte en ligne.
# Lancé par le robot GitHub (CI) sur chaque pull request, et à la main :
#   bash scripts/check.sh
# Sort avec une erreur si une vérification échoue.

cd "$(dirname "$0")/.." || exit 1
echecs=()

# Dépendances : seulement si elles manquent (cas du robot GitHub, qui part de zéro).
if [ ! -d node_modules ]; then
  echo "== Installation des dépendances"
  npm ci || { echo "Échec : npm ci"; exit 1; }
fi

echo "== Lint"
npm run lint || echecs+=("lint")

echo "== Build"
npm run build || echecs+=("build")

echo
if [ ${#echecs[@]} -eq 0 ]; then
  echo "Tout est bon."
  exit 0
fi
echo "Échec : ${echecs[*]}"
exit 1
