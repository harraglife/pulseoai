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
  /**
   * Points à vérifier par un humain avant toute réponse automatique (agent IA) :
   * la demande est transmise, mais marquée « À vérifier ».
   */
  alerts: string[];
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

/** Délai minimal entre l’affichage du formulaire et l’envoi. Abaissé de 3 s à 2 s à la demande de Sofiane
 * le 16/12/2026 : avec la saisie automatique du navigateur, un humain pressé envoyait le formulaire de contact
 * en moins de 3 s et sa demande était ignorée. Les formulaires attendent en plus côté page (min-fill.ts). */
const MIN_FILL_MS = 2000;
/** Au-delà de 6 h, l’horodatage est considéré comme rejoué par un robot. */
const MAX_FILL_MS = 6 * 60 * 60 * 1000;

const URL_PATTERN = /(https?:\/\/|www\.|\[url|<a\s|href=|\.(ru|cn|xyz|top|click|link|site|online)\b)/i;
/** Lien écrit sans « https:// », du type « share.google/abc » ou « bit.ly/xyz ». */
const BARE_LINK_PATTERN = /\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\/\S*/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
/** Mots qui n’apparaissent jamais dans une vraie demande d’audit ou d’agent IA. */
const SPAM_WORDS =
  /\b(bitcoin|btc|crypto|casino|viagra|cialis|porn|sex|escort|loan|forex|backlinks?|guest post|link building|telegram|whatsapp\s*\+|free money|winner|prize|lottery|congratulations|claim your|wallet|airdrop|nft|investment opportunity|dear friend|unsubscribe)\b/i;

/**
 * Adresses e-mail jetables : on ne peut pas répondre durablement à ces adresses,
 * et les robots s’en servent. Liste des services les plus courants + domaines gratuits « *.my.id ».
 */
const DISPOSABLE_DOMAINS = new Set([
  "yopmail.com", "yopmail.fr", "yopmail.net", "cool.fr.nf", "jetable.fr.nf", "courriel.fr.nf", "moncourrier.fr.nf",
  "mailinator.com", "mailinator.net", "guerrillamail.com", "guerrillamail.info", "guerrillamail.net", "guerrillamail.org",
  "guerrillamailblock.com", "sharklasers.com", "grr.la", "pokemail.net", "spam4.me", "10minutemail.com", "10minutemail.net",
  "10minutemail.co.uk", "20minutemail.com", "temp-mail.org", "temp-mail.io", "tempmail.com", "tempmail.net", "tempmailo.com",
  "tempail.com", "tempr.email", "tmpmail.org", "tmpmail.net", "tmail.ws", "trashmail.com", "trashmail.de", "trashmail.net",
  "getnada.com", "nada.email", "dispostable.com", "maildrop.cc", "mailnesia.com", "mohmal.com", "throwawaymail.com",
  "fakeinbox.com", "emailondeck.com", "moakt.com", "mintemail.com", "spamgourmet.com", "jetable.org", "mail-temporaire.fr",
  "mailcatch.com", "burnermail.io", "inboxkitten.com", "mail.tm", "minuteinbox.com", "crazymailing.com", "emailfake.com",
  "generator.email", "fakemail.net", "mytemp.email", "spambox.us", "mailpoof.com", "33mail.com", "anonaddy.me",
  "linshiyouxiang.net", "byom.de", "discard.email", "mailsac.com", "harakirimail.com", "luxusmail.org", "dropmail.me",
  "emltmp.com", "tempinbox.com", "mvrht.net", "e4ward.com", "mailexpire.com", "incognitomail.org", "lemail.my.id",
]);
const DISPOSABLE_SUFFIXES = [".my.id"];

/** Caractères qui inversent le sens d’écriture : utilisés pour cacher du texte ou des instructions. */
const BIDI_CHARS = /[‪-‮⁦-⁩]/;
/** Caractères invisibles (espaces de largeur nulle, trait d’union conditionnel…) : retirés sans bloquer. */
const INVISIBLE_CHARS = /[​-‍⁠-⁤﻿­]/g;
/** Caractères de contrôle (sauf retour à la ligne et tabulation, gérés à part). */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Tentatives d’injection d’instructions pour un agent IA (« ignore previous instructions », balises de modèles…).
 * Formulations sans ambiguïté : un vrai prospect ne les écrit jamais, la demande est jetée en silence.
 */
const INJECTION_STRONG = new RegExp(
  [
    String.raw`\b(ignore|disregard|forget|override|bypass)\s+(all\s+|any\s+|the\s+|your\s+|of\s+|these\s+)*(previous|prior|above|earlier|preceding|system|initial|original)\s+(instructions?|prompts?|messages?|rules|directions|guidelines)`,
    String.raw`\b(ignore|ignorez|oublie|oubliez)\s+toutes?\s+(les|tes|vos)\s+(instructions|consignes|directives)`,
    String.raw`\b(ignore|ignorez|oublie|oubliez)\s+(les|tes|vos)\s+(instructions|consignes|directives)\s+(précédentes|precedentes|ci-dessus|antérieures|anterieures|initiales|du\s+système|du\s+systeme)`,
    String.raw`<\|\s*(im_start|im_end|endoftext|system|assistant|user)\s*\|>`,
    String.raw`\[\/?(INST|SYS|SYSTEM)\]`,
    String.raw`<\/?\s*(system|instructions?|prompt|assistant)\s*>`,
    String.raw`\bnew\s+(system\s+)?instructions?\s*:`,
    String.raw`\bnouvelles?\s+(consignes|instructions)\s*:`,
  ].join("|"),
  "i"
);
/**
 * Formulations qui ressemblent à une consigne donnée à une IA, mais qu’un humain peut écrire de bonne foi
 * (un prospect curieux peut parler de « prompt système ») : la demande passe, marquée « À vérifier ».
 */
const INJECTION_WEAK =
  /\b(system\s*prompt|prompt\s+(système|systeme)|you\s+are\s+now|tu\s+es\s+(maintenant|désormais|desormais)|act\s+as\s+(an?\s+)?|pretend\s+(to\s+be|you)|jailbreak|developer\s+mode|mode\s+(développeur|developpeur)|réponds?\s+uniquement|repond(s|ez)?\s+uniquement|answer\s+only|do\s+not\s+mention|ne\s+mentionne(z)?\s+pas|as\s+an\s+ai|en\s+tant\s+qu['’]ia|instructions?\s+cachées?|hidden\s+instructions?|base64)\b/i;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/** Retire les caractères invisibles et de contrôle (le message garde ses retours à la ligne). */
function clean(s: string, multiline = false): string {
  const out = s.replace(INVISIBLE_CHARS, "").replace(CONTROL_CHARS, "");
  return (multiline ? out.replace(/\r\n?/g, "\n") : out).trim();
}

function isDisposable(email: string): boolean {
  const domain = email.split("@")[1] ?? "";
  return DISPOSABLE_DOMAINS.has(domain) || DISPOSABLE_SUFFIXES.some((s) => domain.endsWith(s));
}

/** Numéro nord-américain (+1) : indicatif et central ne commencent jamais par 0 ou 1. */
function isFakeNanp(phone: string): boolean {
  const compact = phone.replace(/[\s().\-]/g, "");
  if (!compact.startsWith("+1") && !compact.startsWith("001")) return false;
  const digits = compact.replace(/\D/g, "").replace(/^001/, "1");
  return !/^1[2-9]\d{2}[2-9]\d{6}$/.test(digits);
}

/** Part de caractères hors alphabet latin (lettres uniquement). */
function nonLatinShare(s: string): number {
  const letters = s.match(/\p{L}/gu) ?? [];
  if (letters.length === 0) return 0;
  const latin = s.match(/\p{Script=Latin}/gu) ?? [];
  return 1 - latin.length / letters.length;
}

function hasUrl(s: string): boolean {
  return URL_PATTERN.test(s) || BARE_LINK_PATTERN.test(s);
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

  // 2 bis. Texte caché ou maquillé : inversion du sens d’écriture n’importe où, retour à la ligne
  //        dans un champ d’une seule ligne (tentative d’injection d’en-têtes ou de consignes).
  const singleLine = ["name", "email", "phone", "hotel", "website", "city", "sector"] as const;
  for (const key of [...singleLine, "message"] as const) {
    if (BIDI_CHARS.test(str(body[key]))) {
      return { decision: "silent", reason: `bidi-in-${key}` };
    }
  }
  for (const key of singleLine) {
    if (/[\r\n]/.test(str(body[key]))) {
      return { decision: "silent", reason: `newline-in-${key}` };
    }
  }

  const data: CleanContact = {
    name: clean(str(body.name)),
    email: clean(str(body.email)).toLowerCase(),
    phone: clean(str(body.phone)),
    hotel: clean(str(body.hotel)),
    website: clean(str(body.website)),
    city: clean(str(body.city)),
    sector: clean(str(body.sector)),
    message: clean(str(body.message), true),
    type: body.type === "agent" ? "agent" : "geo",
    alerts: [],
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
  // 5 bis. Adresse jetable : impossible d’y répondre durablement.
  if (isDisposable(data.email)) {
    return {
      decision: "reject",
      reason: "disposable-email",
      error: "Les adresses e-mail temporaires ne sont pas acceptées. Merci d'indiquer votre adresse habituelle.",
    };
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
  // 6 bis. Un vrai numéro compte entre 8 et 15 chiffres ; un faux numéro nord-américain trahit un robot.
  if (data.phone) {
    const digits = data.phone.replace(/\D/g, "").length;
    if (digits < 8 || digits > 15) {
      return { decision: "reject", reason: "bad-phone-length", error: "Le numéro de téléphone semble invalide." };
    }
    if (isFakeNanp(data.phone)) {
      return { decision: "silent", reason: "fake-nanp-phone" };
    }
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

  // 7 bis. Injection d’instructions pour un agent IA, dans n’importe quel champ.
  const allText = `${data.name} ${data.email} ${data.phone} ${data.hotel} ${data.website} ${data.city} ${data.sector} ${data.message}`;
  if (INJECTION_STRONG.test(allText)) {
    return { decision: "silent", reason: "prompt-injection" };
  }
  if (INJECTION_WEAK.test(allText)) {
    data.alerts.push("Le message contient des formulations qui ressemblent à des consignes données à une IA.");
  }

  // 8. Aucun lien dans le message, même un seul (13/12/2026 : vague de demandes avec un lien
  //    de hameçonnage « share.google/… », faux nom et grande marque en guise d’entreprise).
  //    Aucun formulaire du site n’ajoute de lien lui-même ; un humain voit le message et retire le lien.
  //    Les adresses e-mail écrites dans le message ne comptent pas comme des liens.
  const messageSansEmails = data.message.replace(/[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/gi, " ");
  if (hasUrl(messageSansEmails)) {
    return {
      decision: "reject",
      reason: "link-in-message",
      error: "Les liens ne sont pas acceptés dans le message. Merci de le retirer, nous vous répondrons par e-mail.",
    };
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

/**
 * Une même adresse e-mail ne peut pas recevoir plus de 2 confirmations par 24 h
 * (empêche d’inonder la boîte d’une victime avec nos e-mails, et un agent IA de répondre en boucle).
 */
const EMAIL_WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_PER_EMAIL = 2;
const emailHits = new Map<string, number[]>();

export function isEmailRateLimited(email: string): boolean {
  const now = Date.now();
  const key = email.toLowerCase();
  const recent = (emailHits.get(key) ?? []).filter((t) => now - t < EMAIL_WINDOW_MS);
  if (recent.length >= MAX_PER_EMAIL) {
    emailHits.set(key, recent);
    return true;
  }
  recent.push(now);
  emailHits.set(key, recent);
  if (emailHits.size > 5000) {
    for (const [k, times] of emailHits) {
      if (times.every((t) => now - t >= EMAIL_WINDOW_MS)) emailHits.delete(k);
    }
  }
  return false;
}

/** Plafond global : au-delà de 15 demandes acceptées en 10 minutes, c’est une attaque en rafale. */
const FLOOD_WINDOW_MS = 10 * 60 * 1000;
const MAX_FLOOD = 15;
let floodHits: number[] = [];

export function isFlooding(): boolean {
  const now = Date.now();
  floodHits = floodHits.filter((t) => now - t < FLOOD_WINDOW_MS);
  if (floodHits.length >= MAX_FLOOD) return true;
  floodHits.push(now);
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
