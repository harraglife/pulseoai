import { initBotId } from "botid/client/core";

/**
 * Vercel BotID : contrôle anti-robot invisible sur l’envoi des formulaires.
 * Le navigateur joint une preuve à chaque POST vers /api/contact ; la route la vérifie avec checkBotId().
 * Tous les formulaires du site (contact, accueil, audit, chiffrage, agents) passent par cette adresse.
 */
initBotId({
  protect: [{ path: "/api/contact", method: "POST" }],
});
