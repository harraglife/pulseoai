/**
 * Délai minimal avant l'envoi d'un formulaire.
 * Le filtre anti-spam du serveur (src/lib/contact-spam.ts, MIN_FILL_MS = 2000 depuis le 16/12/2026) ignore sans le dire tout envoi
 * fait moins de 2 s après l'ouverture du formulaire : un humain qui remplit avec la saisie automatique du
 * navigateur pouvait être pris pour un robot (« Demande envoyée » affiché, mais aucun e-mail).
 * Ici, côté page, on attend simplement que ce délai soit passé avant d'envoyer (le bouton affiche
 * « Envoi en cours… »). Le filtre du serveur, lui, ne change pas : un robot qui poste directement reste bloqué.
 */
export async function waitMinFill(openedAt: number, minMs = 2400): Promise<void> {
  if (!openedAt) return;
  const wait = minMs - (Date.now() - openedAt);
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
}
