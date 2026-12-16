"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { waitMinFill } from "@/components/lion/min-fill";
import { track } from "@/lib/analytics";
import "@/styles/lion/forms.css";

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
      className="btn btn--acc"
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
      await waitMinFill(openedAt.current);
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
      <div className="lf lf-card lf-done" role="status">
        <span className="lf-done__ico" aria-hidden="true" />
        <p className="lf-done__title">Demande envoyée.</p>
        <p className="lf-done__text">
          Merci. Sofiane vous recontacte sous 48 h maximum, souvent plus vite, pour caler votre échange.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="lf lf-card lf__grid" noValidate>
      <div aria-live="assertive" className="lf__live lf__full">
        {status === "error" && errorMessage ? <p className="lf__alert">{errorMessage}</p> : null}
      </div>

      {/* Piège à robots : invisible pour un humain, rempli par les robots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="au-company-website">Ne pas remplir</label>
        <input id="au-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" readOnly />
      </div>

      <div className="lf__field lf__full">
        <label htmlFor="au-activite" className="label">
          Votre activité <span className="lf__opt">(facultatif)</span>
        </label>
        <input id="au-activite" className="input" name="activite" type="text" maxLength={200} placeholder="Ex. : cabinet comptable, artisan du bâtiment, e-commerce…" />
      </div>
      <div className="lf__field lf__full">
        <label htmlFor="au-outils" className="label">
          Les outils que vous utilisez <span className="lf__opt">(facultatif)</span>
        </label>
        <input id="au-outils" className="input" name="outils" type="text" maxLength={300} placeholder="Ex. : Gmail, un CRM, Excel, un logiciel de facturation…" />
      </div>
      <div className="lf__field lf__full">
        <label htmlFor="au-taches" className="label">
          Les tâches qui vous prennent le plus de temps <span className="lf__opt">(facultatif)</span>
        </label>
        <textarea id="au-taches" className="textarea" name="taches" rows={3} maxLength={1000} />
      </div>
      <div className="lf__field">
        <label htmlFor="au-taille" className="label">
          Nombre de salariés <span className="lf__req" aria-hidden>*</span>
        </label>
        <select id="au-taille" className="select" name="taille" required defaultValue="">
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
      <div className="lf__field">
        <label htmlFor="au-hotel" className="label">
          Entreprise <span className="lf__req" aria-hidden>*</span>
        </label>
        <input id="au-hotel" className="input" name="hotel" type="text" required autoComplete="organization" />
      </div>
      <div className="lf__field">
        <label htmlFor="au-prenom" className="label">
          Prénom <span className="lf__req" aria-hidden>*</span>
        </label>
        <input id="au-prenom" className="input" name="prenom" type="text" required autoComplete="given-name" />
      </div>
      <div className="lf__field">
        <label htmlFor="au-nom" className="label">
          Nom <span className="lf__req" aria-hidden>*</span>
        </label>
        <input id="au-nom" className="input" name="nom" type="text" required autoComplete="family-name" />
      </div>
      <div className="lf__field">
        <label htmlFor="au-email" className="label">
          E-mail <span className="lf__req" aria-hidden>*</span>
        </label>
        <input id="au-email" className="input" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="lf__field">
        <label htmlFor="au-phone" className="label">
          Téléphone <span className="lf__opt">(facultatif)</span>
        </label>
        <input id="au-phone" className="input" name="phone" type="tel" autoComplete="tel" />
      </div>

      <div className="lf__foot lf__full">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn--acc btn--lg lf__submit"
          onClick={() => track("audit_cta_click", { location: "final" })}
        >
          <span>{status === "submitting" ? "Envoi en cours…" : "Réserver mon échange"}</span>
        </button>
      </div>
    </form>
  );
}
