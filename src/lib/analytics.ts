/**
 * Événements GA4 (propriété PulseoAI), sans aucune donnée personnelle :
 * jamais de nom, d'e-mail, d'entreprise ni de texte saisi dans les paramètres.
 * Si gtag n'est pas encore chargé (chargement différé), l'événement est mis en file
 * dans dataLayer, comme le fait l'extrait officiel de Google.
 */
type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  if (typeof w.gtag === "function") {
    w.gtag("event", event, params);
    return;
  }
  w.dataLayer = w.dataLayer || [];
  // Même format que gtag() : un objet arguments poussé dans dataLayer.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (function queue(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  })("event", event, params);
}
