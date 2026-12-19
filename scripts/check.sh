#!/bin/bash
# Vérifications à passer avant qu'un changement parte en ligne.
# Lancé par le robot GitHub (CI) sur chaque pull request, par le hook Stop de Claude Code,
# et à la main :
#   bash scripts/check.sh
# Sort avec une erreur si une vérification échoue. Il faut Node 24 ou plus.

cd "$(dirname "$0")/.." || exit 1
echecs=()
PORT=3123

# Dépendances : seulement si elles manquent (cas du robot GitHub, qui part de zéro).
if [ ! -d node_modules ]; then
  echo "== Installation des dépendances"
  npm ci || { echo "Échec : npm ci"; exit 1; }
fi

echo "== Lint"
npm run lint || echecs+=("lint")

echo "== Tests anti-spam"
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/acceptance/anti-spam.test.mjs || echecs+=("anti-spam")

echo "== Build"
if npm run build; then
  echo "== Tests des pages (site lancé sur le port $PORT)"
  npx next start -p "$PORT" > /tmp/pulseoai-next-start.log 2>&1 &
  serveur=$!
  trap 'kill "$serveur" 2>/dev/null' EXIT
  for _ in $(seq 1 60); do
    curl -s -o /dev/null "http://localhost:$PORT/" && break
    sleep 1
  done
  BASE_URL="http://localhost:$PORT" node --test tests/acceptance/pages.test.mjs || echecs+=("pages")
  kill "$serveur" 2>/dev/null
else
  echecs+=("build")
fi

echo
if [ ${#echecs[@]} -eq 0 ]; then
  echo "Tout est bon."
  exit 0
fi
echo "Échec : ${echecs[*]}"
exit 1
