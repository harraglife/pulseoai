#!/bin/bash
# .claude/hooks/on-stop.sh : lancé par Claude Code chaque fois que Claude veut s'arrêter.
# Exit 0 : Claude peut s'arrêter. Exit 2 : Claude repart corriger ce qui est affiché sur stderr.

cd "$CLAUDE_PROJECT_DIR" || exit 2

# Aucun changement par rapport à main (rien de modifié, rien de commité en plus) : rien à vérifier.
if [ -z "$(git status --porcelain)" ] && [ -z "$(git log origin/main..HEAD --oneline 2>/dev/null)" ]; then
  rm -f /tmp/pulseoai-check.tries
  exit 0
fi

# Les vérifications passent : Claude peut s'arrêter.
if bash scripts/check.sh > /tmp/pulseoai-check.log 2>&1 < /dev/null; then
  rm -f /tmp/pulseoai-check.tries
  exit 0
fi

# Toujours en échec après trois essais : on laisse Claude s'arrêter et on prévient.
echo try >> /tmp/pulseoai-check.tries
if [ "$(wc -l < /tmp/pulseoai-check.tries)" -gt 3 ]; then
  rm -f /tmp/pulseoai-check.tries
  echo '{"systemMessage": "scripts/check.sh échoue toujours après trois essais"}'
  exit 0
fi

# On montre à Claude ce qui a échoué et on le renvoie corriger.
echo "scripts/check.sh a échoué :" >&2
tail -n 80 /tmp/pulseoai-check.log | tail -c 8000 >&2
echo "Si une vérification te semble fausse ou si tu ne peux pas atteindre quelque chose, ne la contourne pas : dis ce qui te bloque." >&2
echo "Vérifications en échec"
exit 2
