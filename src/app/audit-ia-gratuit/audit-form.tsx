"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";

/**
 * Formulaire de réservation de l'audit IA gratuit (brief Semchat du 5 décembre 2026).
 * Quatre questions + coordonnées, envoyées par le même circuit que /contact
 * (POST /api/contact, filtre anti-spam inchangé). Sofiane rappelle pour caler le créneau.
 */
const TAILLES = ["1 à 9 salariés", "10 à 49 salariés", "50 à 249 salariés", "250 salariés et plus"];

/** Bouton du haut de page : descend vers le formulaire et compte le clic. */
export function ReserverButton() {
  return (
    <a
      href="#reserver"
      className="pa-btn pa-btn-primary"
      onClick={() => track("audit_cta_click", { location: "hero" })}
    >
      <span>Réserver mon échange</span>
    </a>
  );
}

export function AuditForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // Anti-spam : horodatage posé à l’affichage (même règle que /contact).
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    const f = e.currentTarget;
    const val = (name: string) => (f.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? "";
    const prenom = val("prenom");
    const nom = val("nom");
    const email = val("email");
    const entreprise = val("hotel");
    const taille = val("taille");
    if (!prenom || !nom || !email || !entreprise || !taille) {
      setErrorMessage("Veuillez remplir les champs obligatoires (prénom, nom, e-mail, entreprise, nombre de salariés).");
      setStatus("error");
      return;
    }
    const message = [
      "Demande d’audit IA gratuit :",
      `Activité : ${val("activite") || "Non renseigné"}`,
      `Outils utilisés : ${val("outils") || "Non renseigné"}`,
      `Tâches qui prennent le plus de temps : ${val("taches") || "Non renseigné"}`,
      `Nombre de salariés : ${taille}`,
    ].join("\n");
    const data = {
      name: `${prenom} ${nom}`,
      email,
      phone: val("phone"),
      hotel: entreprise,
      website: "",
      city: "",
      sector: "",
      message,
      type: "agent",
      // Piège à robots : vide pour un humain.
      company_website: val("company_website"),
      ts: openedAt.current,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Erreur lors de l'envoi.");
      }
      track("generate_lead", { source: "audit", page: window.location.pathname });
      setStatus("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Une erreur est survenue. Veuillez réessayer.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="pa-form-done" role="status">
        <p className="pa-form-done-title">Demande envoyée.</p>
        <p className="pa-form-done-text">
          Merci. Sofiane vous recontacte sous 48 h maximum, souvent plus vite, pour caler votre échange.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="pa-form" noValidate>
      <div aria-live="assertive" className="pa-field-full">
        {status === "error" && errorMessage ? <p className="pa-form-error">{errorMessage}</p> : null}
      </div>

      {/* Piège à robots : invisible pour un humain, rempli par les robots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="au-company-website">Ne pas remplir</label>
        <input id="au-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="pa-field pa-field-full">
        <label htmlFor="au-activite">
          Votre activité <span>(facultatif)</span>
        </label>
        <input id="au-activite" name="activite" type="text" maxLength={200} placeholder="Ex. : cabinet comptable, artisan du bâtiment, e-commerce…" />
      </div>
      <div className="pa-field pa-field-full">
        <label htmlFor="au-outils">
          Les outils que vous utilisez <span>(facultatif)</span>
        </label>
        <input id="au-outils" name="outils" type="text" maxLength={300} placeholder="Ex. : Gmail, un CRM, Excel, un logiciel de facturation…" />
      </div>
      <div className="pa-field pa-field-full">
        <label htmlFor="au-taches">
          Les tâches qui vous prennent le plus de temps <span>(facultatif)</span>
        </label>
        <textarea id="au-taches" name="taches" rows={3} maxLength={1000} />
      </div>
      <div className="pa-field">
        <label htmlFor="au-taille">
          Nombre de salariés <span aria-hidden>*</span>
        </label>
        <select id="au-taille" name="taille" required defaultValue="">
          <option value="" disabled>
            Choisir
          </option>
          {TAILLES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="pa-field">
        <label htmlFor="au-hotel">
          Entreprise <span aria-hidden>*</span>
        </label>
        <input id="au-hotel" name="hotel" type="text" required autoComplete="organization" />
      </div>
      <div className="pa-field">
        <label htmlFor="au-prenom">
          Prénom <span aria-hidden>*</span>
        </label>
        <input id="au-prenom" name="prenom" type="text" required autoComplete="given-name" />
      </div>
      <div className="pa-field">
        <label htmlFor="au-nom">
          Nom <span aria-hidden>*</span>
        </label>
        <input id="au-nom" name="nom" type="text" required autoComplete="family-name" />
      </div>
      <div className="pa-field">
        <label htmlFor="au-email">
          E-mail <span aria-hidden>*</span>
        </label>
        <input id="au-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="pa-field">
        <label htmlFor="au-phone">
          Téléphone <span>(facultatif)</span>
        </label>
        <input id="au-phone" name="phone" type="tel" autoComplete="tel" />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="pa-btn pa-btn-primary pa-form-submit"
        onClick={() => track("audit_cta_click", { location: "final" })}
      >
        <span>{status === "submitting" ? "Envoi en cours…" : "Réserver mon échange"}</span>
      </button>
    </form>
  );
}
