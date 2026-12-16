"use client";

import { track } from "@/lib/analytics";
import { waitMinFill } from "@/components/lion/min-fill";
import { useKeepInView } from "@/components/lion/use-keep-in-view";
import { useEffect, useRef, useState, type FormEvent } from "react";
import "@/styles/lion/forms.css";

/**
 * Variante COURTE du formulaire de contact, pour la page /agents-ia.
 * Le composant ContactForm existant (home + /contact) n'est pas modifie.
 * Meme logique et MEME endpoint : POST /api/contact.
 * L'API attend name, email et hotel (entreprise) ; phone et message sont
 * optionnels. Les champs non demandes ici sont simplement envoyes vides.
 */

type Status = "idle" | "submitting" | "success" | "error";

export function AgentContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // Anti-spam : horodatage posé à l’affichage (un robot soumet en moins de 3 s ou sans ce champ).
  const openedAt = useRef<number>(0);
  const doneRef = useRef<HTMLDivElement>(null);
  useKeepInView(doneRef, status === "success");
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value.trim(),
      hotel: (form.elements.namedItem("hotel") as HTMLInputElement).value.trim(),
      website: "",
      city: "",
      sector: "",
      message: (
        form.elements.namedItem("message") as HTMLTextAreaElement
      ).value.trim(),
      type: "agent",
      // Piège à robots : vide pour un humain.
      company_website: (form.elements.namedItem("company_website") as HTMLInputElement).value,
      ts: openedAt.current,
    };

    if (!data.name || !data.email || !data.hotel) {
      setErrorMessage(
        "Veuillez remplir les champs obligatoires (nom, email, entreprise)."
      );
      setStatus("error");
      return;
    }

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

      track("generate_lead", { source: "agents-ia", page: window.location.pathname });
      setStatus("success");
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue. Veuillez réessayer."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={doneRef} className="lf lf-card lf-done">
        <span className="lf-done__ico" aria-hidden="true" />
        <p className="lf-done__title">Demande envoyée.</p>
        <p className="lf-done__text">
          Merci. Nous revenons vers vous sous 48 h maximum, souvent plus vite, pour cadrer votre premier agent.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="lf lf-card lf__grid" noValidate>
      {status === "error" && errorMessage && (
        <p className="lf__alert lf__full" role="alert">
          {errorMessage}
        </p>
      )}

      {/* Piège à robots : invisible pour un humain, rempli par les robots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="ag-company-website">Ne pas remplir</label>
        <input id="ag-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" readOnly />
      </div>

      <div className="lf__field">
        <label htmlFor="ag-name" className="label">
          Nom et prénom <span className="lf__req" aria-hidden>*</span>
        </label>
        <input id="ag-name" className="input" name="name" type="text" required autoComplete="name" placeholder="Jean Dupont" />
      </div>

      <div className="lf__field">
        <label htmlFor="ag-email" className="label">
          Email <span className="lf__req" aria-hidden>*</span>
        </label>
        <input id="ag-email" className="input" name="email" type="email" required autoComplete="email" placeholder="jean@monentreprise.fr" />
      </div>

      <div className="lf__field">
        <label htmlFor="ag-phone" className="label">Téléphone</label>
        <input id="ag-phone" className="input" name="phone" type="tel" autoComplete="tel" placeholder="06 12 34 56 78" />
      </div>

      <div className="lf__field">
        <label htmlFor="ag-hotel" className="label">
          Entreprise <span className="lf__req" aria-hidden>*</span>
        </label>
        <input id="ag-hotel" className="input" name="hotel" type="text" required autoComplete="organization" placeholder="Mon entreprise" />
      </div>

      <div className="lf__field lf__full">
        <label htmlFor="ag-message" className="label">
          Quelle tâche vous fait perdre le plus de temps aujourd&apos;hui ?
        </label>
        <textarea
          id="ag-message"
          className="textarea"
          name="message"
          rows={4}
          placeholder="Les relances de devis, le tri des mails, la préparation des dossiers…"
        />
      </div>

      <div className="lf__foot lf__full">
        <button type="submit" disabled={status === "submitting"} className="btn btn--acc btn--lg lf__submit">
          <span>{status === "submitting" ? "Envoi en cours…" : "Cadrer mon agent"}</span>
        </button>
      </div>
    </form>
  );
}
