import { resolve4, resolveMx } from "node:dns/promises";

/**
 * Vérifie que le domaine de l’adresse e-mail peut recevoir du courrier (enregistrement MX dans le DNS).
 * Une adresse inventée sur un domaine qui n’existe pas est refusée avant tout envoi,
 * pour que ni le site ni un agent IA ne répondent dans le vide.
 *
 * Renvoie true (le domaine reçoit), false (il ne peut pas recevoir) ou null (DNS indisponible :
 * dans le doute on laisse passer, pour ne jamais perdre une vraie demande à cause d’une panne).
 */
const DNS_TIMEOUT_MS = 2500;

function withTimeout<T>(p: Promise<T>): Promise<T> {
  return Promise.race([
    p,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("dns-timeout")), DNS_TIMEOUT_MS)),
  ]);
}

function isNotFound(err: unknown): boolean {
  const code = (err as { code?: string } | null)?.code;
  return code === "ENOTFOUND" || code === "ENODATA" || code === "NXDOMAIN";
}

export async function emailDomainAcceptsMail(email: string): Promise<boolean | null> {
  const domain = email.split("@")[1]?.toLowerCase().trim();
  if (!domain) return false;
  try {
    const mx = await withTimeout(resolveMx(domain));
    // « MX nul » (RFC 7505) : le domaine déclare explicitement qu’il ne reçoit aucun e-mail.
    return mx.some((r) => r.exchange && r.exchange !== ".");
  } catch (err) {
    if (!isNotFound(err)) return null;
    // Sans MX, un domaine qui a une adresse IP peut encore recevoir (cas rare mais prévu par la norme).
    try {
      const a = await withTimeout(resolve4(domain));
      return a.length > 0;
    } catch (err2) {
      return isNotFound(err2) ? false : null;
    }
  }
}
