import { Resend } from "resend";
import { NextResponse } from "next/server";
import { checkBotId } from "botid/server";
import {
  checkContact,
  isAllowedOrigin,
  isEmailRateLimited,
  isFlooding,
  isRateLimited,
  safeForConfirmation,
  type ContactPayload,
} from "@/lib/contact-spam";
import { emailDomainAcceptsMail } from "@/lib/email-domain";

/** Taille maximale d’une demande : le formulaire le plus long pèse quelques kilo-octets. */
const MAX_BODY_BYTES = 16 * 1024;

const SECTOR_LABELS: Record<string, string> = {
  hotellerie: "Hôtellerie",
  restauration: "Restauration",
  commerce: "Commerce",
  "services-b2b": "Services B2B",
  "tourisme-loisirs": "Tourisme et loisirs",
  autre: "Autre",
};

export async function POST(request: Request) {
  try {
    // 0. Anti-spam : format, origine, anti-robot Vercel, fréquence, piège à robots, délai et contenu.
    if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
      return NextResponse.json({ error: "Requête invalide." }, { status: 415 });
    }
    const declaredLength = Number(request.headers.get("content-length") ?? "0");
    if (declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 });
    }
    if (!isAllowedOrigin(request)) {
      console.warn("[Contact] Rejected: bad origin", request.headers.get("origin"), request.headers.get("referer"));
      return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
    }
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    // Vercel BotID : contrôle invisible fait par le navigateur (voir src/instrumentation-client.ts).
    // Un script qui poste directement sur l’API, sans passer par une vraie page du site, est arrêté ici.
    const botCheck = await checkBotId();
    if (botCheck.isBot) {
      console.warn("[Contact] Rejected: BotID", ip);
      return NextResponse.json(
        { error: "Votre demande n'a pas pu être vérifiée. Merci de réessayer, ou écrivez-nous à contact@pulseoai.fr." },
        { status: 403 }
      );
    }
    if (isRateLimited(ip)) {
      console.warn("[Contact] Rejected: rate limit", ip);
      return NextResponse.json(
        { error: "Trop de demandes envoyées. Merci de réessayer dans quelques minutes." },
        { status: 429 }
      );
    }
    const text = await request.text().catch(() => "");
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 });
    }
    let raw: ContactPayload | null = null;
    try {
      raw = JSON.parse(text) as ContactPayload;
    } catch {
      raw = null;
    }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
    }
    const verdict = checkContact(raw);
    if (verdict.decision === "silent") {
      // Robot très probable : on ne renvoie rien, mais on répond comme si tout allait bien.
      console.warn("[Contact] Dropped as spam:", verdict.reason, ip);
      return NextResponse.json({ success: true });
    }
    if (verdict.decision === "reject") {
      console.warn("[Contact] Rejected:", verdict.reason, ip);
      return NextResponse.json({ error: verdict.error }, { status: 400 });
    }
    const body = verdict.data;

    // Une même adresse ne reçoit pas plus de 2 confirmations par jour (boîte d’une victime inondée, boucle d’agent).
    if (isEmailRateLimited(body.email)) {
      console.warn("[Contact] Dropped: same email too often", ip);
      return NextResponse.json({ success: true });
    }
    // Rafale anormale sur tout le site : on coupe pendant quelques minutes.
    if (isFlooding()) {
      console.warn("[Contact] Rejected: flood", ip);
      return NextResponse.json(
        { error: "Le service est très sollicité. Merci de réessayer dans quelques minutes, ou écrivez-nous à contact@pulseoai.fr." },
        { status: 429 }
      );
    }
    // Le domaine de l’adresse doit pouvoir recevoir des e-mails (pas d’adresse inventée).
    if ((await emailDomainAcceptsMail(body.email)) === false) {
      console.warn("[Contact] Rejected: email domain without MX", ip);
      return NextResponse.json(
        { error: "Cette adresse e-mail ne peut pas recevoir de messages. Merci de vérifier l'adresse saisie." },
        { status: 400 }
      );
    }
    if (body.alerts.length) {
      console.warn("[Contact] Flagged for review:", body.alerts.join(" | "), ip);
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL ?? "contact@pulseoai.fr";
    const contactFromEmail = process.env.CONTACT_FROM_EMAIL ?? "PulseoAI <contact@pulseoai.fr>";

    if (!resendApiKey) {
      console.error("[Resend] Missing RESEND_API_KEY");
      return NextResponse.json(
        { error: "Le service email n'est pas configuré." },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);

    // Ce qui est recopié dans l’e-mail envoyé au prospect est nettoyé (aucun lien, longueur bornée).
    const safeFirstName = safeForConfirmation(body.name.split(" ")[0], 30);
    const safeCompany = safeForConfirmation(body.hotel, 60);

    const isAgent = body.type === "agent";
    const sectorLabel = body.sector ? (SECTOR_LABELS[body.sector] ?? body.sector) : "Non renseigné";

    // 1. Email to PulseoAI
    const notificationHtml = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:#0B0F1E;padding:32px 40px;">
              <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">
                ${isAgent ? "Nouvelle demande agent IA" : "Nouvelle demande de contact"}
              </h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.7);font-size:14px;">
                ${isAgent ? "Via le formulaire agents IA de pulseoai.fr" : "Via le formulaire pulseoai.fr/contact"}
              </p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                ${body.alerts.length ? `
                <tr>
                  <td style="padding:16px;background:#FFF7E6;border:1px solid #F5C26B;border-radius:8px;">
                    <span style="color:#8A5A00;font-size:13px;font-weight:700;display:block;margin-bottom:4px;">À vérifier avant toute réponse automatique</span>
                    <span style="color:#8A5A00;font-size:13px;">${body.alerts.map(escapeHtml).join("<br />")}</span>
                  </td>
                </tr>` : ""}
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <span style="color:#6b7280;font-size:13px;display:block;">Nom</span>
                    <span style="color:#0B0F1E;font-size:15px;font-weight:600;">${escapeHtml(body.name)}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <span style="color:#6b7280;font-size:13px;display:block;">Email</span>
                    <a href="mailto:${escapeHtml(body.email)}" style="color:#2547D0;font-size:15px;font-weight:600;text-decoration:none;">${escapeHtml(body.email)}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <span style="color:#6b7280;font-size:13px;display:block;">Téléphone</span>
                    <span style="color:#0B0F1E;font-size:15px;font-weight:600;">${body.phone ? escapeHtml(body.phone) : "Non renseigné"}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <span style="color:#6b7280;font-size:13px;display:block;">Entreprise</span>
                    <span style="color:#0B0F1E;font-size:15px;font-weight:600;">${escapeHtml(body.hotel)}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <span style="color:#6b7280;font-size:13px;display:block;">Site web</span>
                    <span style="color:#0B0F1E;font-size:15px;font-weight:600;">${body.website ? escapeHtml(body.website) : "Non renseigné"}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <span style="color:#6b7280;font-size:13px;display:block;">Ville</span>
                    <span style="color:#0B0F1E;font-size:15px;font-weight:600;">${body.city ? escapeHtml(body.city) : "Non renseigné"}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <span style="color:#6b7280;font-size:13px;display:block;">Secteur d'activité</span>
                    <span style="color:#0B0F1E;font-size:15px;font-weight:600;">${escapeHtml(sectorLabel)}</span>
                  </td>
                </tr>
                ${body.message ? `
                <tr>
                  <td style="padding:12px 0;">
                    <span style="color:#6b7280;font-size:13px;display:block;margin-bottom:6px;">Message</span>
                    <div style="background:#f8f9fa;border-radius:8px;padding:16px;color:#0B0F1E;font-size:14px;line-height:1.6;">
                      ${escapeHtml(body.message).replace(/\n/g, "<br />")}
                    </div>
                  </td>
                </tr>
                ` : ""}
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fa;padding:20px 40px;text-align:center;">
              <p style="margin:0;color:#6b7280;font-size:12px;">
                PulseoAI · Agence IA · Nantes, France
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    // 2. Confirmation email to prospect
    const confirmationHtml = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:#0B0F1E;padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;">
                Pulseo<span style="color:#2547D0;">AI</span>
              </h1>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 16px;color:#0B0F1E;font-size:20px;font-weight:700;">
                Merci pour votre demande, ${escapeHtml(safeFirstName)}&nbsp;!
              </h2>
${isAgent ? `
              <p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.7;">
                Nous avons bien reçu votre demande concernant un agent IA pour <strong>${escapeHtml(safeCompany)}</strong>.
              </p>
              <p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.7;">
                Nous revenons vers vous <strong>sous 48&nbsp;heures maximum</strong>, souvent plus vite, pour échanger sur la tâche que vous souhaitez confier à un agent.
              </p>` : `
              <p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.7;">
                Nous avons bien reçu votre demande pour <strong>${escapeHtml(safeCompany)}</strong>.
              </p>
              <p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.7;">
                Nous revenons vers vous <strong>sous 48&nbsp;heures maximum</strong>, souvent plus vite, pour parler de votre projet.
              </p>`}
              <p style="margin:24px 0 0;color:#374151;font-size:15px;line-height:1.7;">
                D'ici là, n'hésitez pas à nous contacter si vous avez des questions.
              </p>
              <p style="margin:24px 0 0;color:#374151;font-size:15px;line-height:1.7;">
                À très vite,<br />
                <strong>L'équipe PulseoAI</strong>
              </p>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fa;padding:20px 40px;text-align:center;">
              <p style="margin:0 0 4px;color:#6b7280;font-size:12px;">
                PulseoAI · Agence IA · Nantes, France
              </p>
              <a href="https://www.pulseoai.fr" style="color:#2547D0;font-size:12px;text-decoration:none;">
                www.pulseoai.fr
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    // Send both emails in parallel
    const [notification, confirmation] = await Promise.all([
      resend.emails.send({
        from: contactFromEmail,
        to: contactToEmail,
        subject: `${body.alerts.length ? "[À vérifier] " : ""}${isAgent ? `Nouvelle demande agent IA · ${body.hotel}` : `Nouvelle demande de contact · ${body.hotel}`}`,
        html: notificationHtml,
        replyTo: body.email,
      }),
      resend.emails.send({
        from: contactFromEmail,
        to: body.email,
        subject: isAgent ? "Votre demande d'agent IA a bien été reçue · PulseoAI" : "Votre demande a bien été reçue · PulseoAI",
        html: confirmationHtml,
      }),
    ]);

    if (notification.error) {
      console.error("[Resend] Notification email failed:", JSON.stringify(notification.error));
    }
    if (confirmation.error) {
      console.error("[Resend] Confirmation email failed:", JSON.stringify(confirmation.error));
    }

    if (notification.error || confirmation.error) {
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de l'email." },
        { status: 500 }
      );
    }

    console.log("[Resend] Emails sent successfully:", {
      notification: notification.data?.id,
      confirmation: confirmation.data?.id,
      to: body.email,
      company: body.hotel,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Une erreur est survenue. Veuillez réessayer." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
