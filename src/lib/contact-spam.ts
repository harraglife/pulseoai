/**
 * Filtre anti-spam du formulaire de contact (/api/contact).
 *
 * Objectif : empêcher les robots d’utiliser le site comme relais d’e-mails
 * (l’API renvoie une confirmation à l’adresse saisie, en y recopiant le nom et
 * l’entreprise). Chaque contrôle est volontairement simple et sans dépendance.
 *
 * Décisions possibles :
 * - "ok"     : la demande est légitime, on envoie les deux e-mails.
 * - "silent" : robot très probable, on répond « succès » sans rien envoyer
 *              (pour ne pas lui indiquer ce qui l’a trahi).
 * - "reject" : contenu refusé, on répond 400 avec un message clair pour un humain.
 */

export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  hotel?: unknown;
  website?: unknown;
  city?: unknown;
  sector?: unknown;
  message?: unknown;
  type?: unknown;
  /** Piège à robots : champ invisible, doit rester vide. */
  company_website?: unknown;
  /** Horodatage (ms) posé par le navigateur à l’affichage du formulaire. */
  ts?: unknown;
}

export interface CleanContact {
  name: string;
  email: string;
  phone: string;
  hotel: string;
  website: string;
  city: string;
  sector: string;
  message: string;
  type: "agent" | "geo";
}

export type SpamVerdict =
  | { decision: "ok"; data: CleanContact }
  | { decision: "silent"; reason: string }
  | { decision: "reject"; reason: string; error: string };

const LIMITS = {
  name: 80,
  email: 120,
  phone: 30,
  hotel: 100,
  website: 200,
  city: 80,
  message: 2000,
};

/** Délai minimal entre l’affichage du formulaire et l’envoi (un humain met plus de 3 s). */
const MIN_FILL_MS = 3000;
/** Au-delà de 6 h, l’horodatage est considéré comme rejoué par un robot. */
const MAX_FILL_MS = 6 * 60 * 60 * 1000;

const URL_PATTERN = /(https?:\/\/|www\.|\[url|<a\s|href=|\.(ru|cn|xyz|top|click|link|site|online)\b)/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
/** Mots qui n’apparaissent jamais dans une vraie demande d’audit ou d’agent IA. */
const SPAM_WORDS =
  /\b(bitcoin|btc|crypto|casino|viagra|cialis|porn|sex|escort|loan|forex|backlinks?|guest post|link building|telegram|whatsapp\s*\+|free money|winner|prize|lottery|congratulations|claim your|wallet|airdrop|nft|investment opportunity|dear friend|unsubscribe)\b/i;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/** Part de caractères hors alphabet latin (lettres uniquement). */
function nonLatinShare(s: string): number {
  const letters = s.match(/\p{L}/gu) ?? [];
  if (letters.length === 0) return 0;
  const latin = s.match(/\p{Script=Latin}/gu) ?? [];
  return 1 - latin.length / letters.length;
}

function hasUrl(s: string): boolean {
  return URL_PATTERN.test(s);
}

function looksLikeName(s: string): boolean {
  // Lettres (accents compris), espaces, apostrophes, tirets, points. Pas de chiffres.
  return /^[\p{L}\s'’.\-]+$/u.test(s) && s.length >= 2;
}

export function checkContact(body: ContactPayload): SpamVerdict {
  // 1. Piège à robots : un humain ne voit pas ce champ, un robot le remplit.
  if (str(body.company_website)) {
    return { decision: "silent", reason: "honeypot" };
  }

  // 2. Temps de remplissage : absent, trop court ou trop vieux = robot.
  const ts = typeof body.ts === "number" ? body.ts : Number(str(body.ts));
  if (!Number.isFinite(ts) || ts <= 0) {
    return { decision: "silent", reason: "no-timestamp" };
  }
  const elapsed = Date.now() - ts;
  if (elapsed < MIN_FILL_MS) {
    return { decision: "silent", reason: `too-fast:${elapsed}ms` };
  }
  if (elapsed > MAX_FILL_MS) {
    return { decision: "silent", reason: "stale-timestamp" };
  }

  const data: CleanContact = {
    name: str(body.name),
    email: str(body.email).toLowerCase(),
    phone: str(body.phone),
    hotel: str(body.hotel),
    website: str(body.website),
    city: str(body.city),
    sector: str(body.sector),
    message: str(body.message),
    type: body.type === "agent" ? "agent" : "geo",
  };

  // 3. Champs obligatoires (même règle qu’avant).
  if (!data.name || !data.email || !data.hotel) {
    return {
      decision: "reject",
      reason: "missing-fields",
      error: "Les champs nom, email et nom de l'entreprise sont obligatoires.",
    };
  }

  // 4. Longueurs maximales.
  for (const key of Object.keys(LIMITS) as Array<keyof typeof LIMITS>) {
    if (data[key].length > LIMITS[key]) {
      return {
        decision: "reject",
        reason: `too-long:${key}`,
        error: "Un des champs est trop long. Merci de raccourcir votre message.",
      };
    }
  }

  // 5. Adresse e-mail plausible.
  if (!EMAIL_PATTERN.test(data.email)) {
    return { decision: "reject", reason: "bad-email", error: "L'adresse email semble invalide." };
  }

  // 6. Le nom, l’entreprise, la ville et le téléphone ne contiennent jamais de lien.
  for (const key of ["name", "hotel", "city", "phone"] as const) {
    if (hasUrl(data[key])) {
      return { decision: "silent", reason: `url-in-${key}` };
    }
  }
  if (!looksLikeName(data.name)) {
    return {
      decision: "reject",
      reason: "bad-name",
      error: "Le nom ne doit contenir que des lettres.",
    };
  }
  if (data.phone && !/^[\d\s+().\-]{6,30}$/.test(data.phone)) {
    return { decision: "reject", reason: "bad-phone", error: "Le numéro de téléphone semble invalide." };
  }

  // 7. Message : pas plus d’un lien, pas de vocabulaire de spam, pas d’alphabet étranger majoritaire.
  const everything = `${data.name} ${data.hotel} ${data.city} ${data.message}`;
  const linkCount = (data.message.match(/https?:\/\/|www\./gi) ?? []).length;
  if (linkCount > 1) {
    return { decision: "silent", reason: "too-many-links" };
  }
  if (SPAM_WORDS.test(everything)) {
    return { decision: "silent", reason: "spam-words" };
  }
  if (nonLatinShare(everything) > 0.3) {
    return { decision: "silent", reason: "non-latin" };
  }

  return { decision: "ok", data };
}

/**
 * Limite de fréquence par adresse IP, en mémoire (suffisant sur Vercel : chaque
 * instance garde son compteur quelques minutes, ce qui casse les rafales).
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

/** L’appel doit venir du site lui-même (les robots postent souvent sans Origin). */
export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin") ?? "";
  const referer = request.headers.get("referer") ?? "";
  const source = origin || referer;
  if (!source) return false;
  try {
    const host = new URL(source).hostname;
    return (
      host === "pulseoai.fr" ||
      host.endsWith(".pulseoai.fr") ||
      host === "localhost" ||
      host.endsWith(".vercel.app")
    );
  } catch {
    return false;
  }
}

/** Nettoie un texte avant de le recopier dans l’e-mail de confirmation envoyé au prospect. */
export function safeForConfirmation(s: string, max: number): string {
  return s.replace(/https?:\/\/\S+|www\.\S+/gi, "").replace(/\s+/g, " ").trim().slice(0, max);
}
