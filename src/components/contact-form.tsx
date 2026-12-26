"use client";

import { track } from "@/lib/analytics";
import { waitMinFill } from "@/components/lion/min-fill";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import "@/styles/lion/forms.css";

type Status = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  /** Objet ajouté en tête du message reçu, pour reconnaître la page d'où vient la demande. */
  sujet?: string;
  /** Source envoyée à la mesure d'audience. */
  source?: string;
  /** Question au-dessus du champ message. */
  question?: string;
  /** Exemple affiché dans le champ message vide. */
  exemple?: string;
};

/** Sans réglage, le formulaire reste celui de /contact et des autres pages. */
export function ContactForm({
  sujet,
  source = "contact",
  question = "Quelle tâche vous fait perdre le plus de temps aujourd’hui ?",
  exemple = "Les relances de devis, le tri des mails, la préparation des dossiers…",
}: ContactFormProps = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // Anti-spam : horodatage posé à l’affichage (un robot soumet en moins de 3 s ou sans ce champ).
  const openedAt = useRef<number>(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value.trim(),
      hotel: (form.elements.namedItem("hotel") as HTMLInputElement).value.trim(),
      message: sujet ? [`[${sujet}]`, message].filter(Boolean).join(" ") : message,
      // Piège à robots : vide pour un humain.
      company_website: (form.elements.namedItem("company_website") as HTMLInputElement).value,
      ts: openedAt.current,
    };

    // Client-side validation
    if (!data.name || !data.email || !data.hotel) {
      setErrorMessage("Veuillez remplir les champs obligatoires (nom, email, entreprise).");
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

      track("generate_lead", { source, page: window.location.pathname });
      setStatus("success");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Une erreur est survenue. Veuillez réessayer."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="lf lf-card lf-done">
        <div className="lf-done__ico">
          <CheckCircle2 />
        </div>
        <h3 className="lf-done__title">Demande envoy&eacute;e !</h3>
        <p className="lf-done__text">
          Merci. Nous vous répondons sous 48&nbsp;h maximum, souvent plus
          vite.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="lf lf-card lf__grid"
    >
      {/* Error banner */}
      {status === "error" && errorMessage && (
        <div className="lf__alert lf__full">
          <AlertCircle />
          <p>{errorMessage}</p>
        </div>
      )}

      {/* Piège à robots : invisible pour un humain, rempli par les robots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="company_website">Ne pas remplir</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" readOnly />
      </div>

      {/* Nom et prénom */}
      <div className="lf__field">
        <Label htmlFor="name">
          Nom et prénom <span className="lf__req">*</span>
        </Label>
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          placeholder="Jean Dupont"
        />
      </div>

      {/* Email */}
      <div className="lf__field">
        <Label htmlFor="email">
          Email <span className="lf__req">*</span>
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="jean@monentreprise.fr"
        />
      </div>

      {/* Téléphone */}
      <div className="lf__field">
        <Label htmlFor="phone">
          Téléphone
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="06 12 34 56 78"
        />
      </div>

      {/* Entreprise */}
      <div className="lf__field">
        <Label htmlFor="hotel">
          Entreprise <span className="lf__req">*</span>
        </Label>
        <Input
          id="hotel"
          name="hotel"
          required
          autoComplete="organization"
          placeholder="Mon entreprise"
        />
      </div>

      {/* Tâche à confier */}
      <div className="lf__field lf__full">
        <Label htmlFor="message">
          {question}
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder={exemple}
          // Le serveur accepte 2000 caractères, sujet compris.
          maxLength={sujet ? 1900 : undefined}
        />
      </div>

      {/* Submit */}
      <div className="lf__foot lf__full">
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="btn--acc btn--lg lf__submit no-arrow"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="lf__spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              Envoyer ma demande
              <Send />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
