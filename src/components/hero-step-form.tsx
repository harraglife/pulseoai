"use client";

import { track } from "@/lib/analytics";
import { useEffect, useRef, useState, type FormEvent } from "react";

/**
 * Formulaire en 3 étapes du haut de l'accueil (direction papier, classes .hf-).
 * Envoi par /api/contact, comme les autres formulaires : même piège à robots
 * (company_website), même horodatage (ts) et même filtre anti-spam côté serveur.
 */

const TACHES = [
  { value: "prospection", label: "Prospection" },
  { value: "relances", label: "Relances et devis" },
  { value: "service-client", label: "Service client" },
  { value: "appels", label: "Appels" },
  { value: "emails", label: "E-mails" },
  { value: "administratif", label: "Administratif" },
  { value: "recrutement", label: "Recrutement" },
  { value: "autre", label: "Autre tâche" },
] as const;

const STEPS = ["Votre besoin", "Votre entreprise", "Vos coordonnées"] as const;

type Status = "idle" | "submitting" | "success";

export function HeroStepForm() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [tache, setTache] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [details, setDetails] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");

  // Anti-spam : horodatage posé à l'affichage (un robot soumet en moins de 3 s ou sans ce champ).
  const openedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const legendRef = useRef<HTMLLegendElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  // Le focus suit l'étape, mais jamais au premier affichage de la page.
  useEffect(() => {
    if (moved.current) legendRef.current?.focus({ preventScroll: true });
  }, [step]);

  function goTo(next: number) {
    moved.current = true;
    setError("");
    setStep(next);
  }

  function next() {
    if (step === 0 && !tache) {
      setError("Choisissez la tâche à confier.");
      return;
    }
    if (step === 1 && !entreprise.trim()) {
      setError("Indiquez le nom de votre entreprise.");
      return;
    }
    goTo(step + 1);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    if (!nom.trim() || !email.trim()) {
      setError("Indiquez votre nom et votre e-mail.");
      return;
    }

    setStatus("submitting");
    setError("");
    const tacheLabel = TACHES.find((t) => t.value === tache)?.label ?? tache;
    const message = [
      `Tâche à confier : ${tacheLabel}`,
      details.trim() ? `Précisions : ${details.trim()}` : "",
      "Provenance : formulaire du haut de l'accueil",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nom.trim(),
          email: email.trim(),
          phone: telephone.trim(),
          hotel: entreprise.trim(),
          message,
          type: "agent",
          company_website: honeypot.current?.value ?? "",
          ts: openedAt.current,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Erreur lors de l'envoi.");
      }
      track("generate_lead", { source: "accueil", page: window.location.pathname });
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Veuillez réessayer.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div className="hf" aria-live="polite">
        <p className="hf-kicker">Demande envoyée</p>
        <p className="hf-done-title">Merci, c’est bien reçu.</p>
        <p className="hf-done-text">Nous vous répondons sous 48&nbsp;h maximum, souvent plus vite.</p>
      </div>
    );
  }

  return (
    <form className="hf" onSubmit={handleSubmit} noValidate>
      <p className="hf-title">
        Parlons de votre{" "}
        <span className="th-mark">
          <span>projet</span>
        </span>
      </p>

      <div className="hf-progress" aria-hidden="true">
        {STEPS.map((s, i) => (
          <span key={s} className={i <= step ? "hf-bar hf-bar-on" : "hf-bar"} />
        ))}
      </div>
      <p className="hf-kicker">
        Étape {step + 1} sur {STEPS.length} · {STEPS[step]}
      </p>

      {/* Piège à robots : invisible pour un humain, rempli par les robots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="hf-company_website">Ne pas remplir</label>
        <input ref={honeypot} id="hf-company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {step === 0 && (
        <fieldset className="hf-fieldset">
          <legend ref={legendRef} tabIndex={-1} className="hf-legend">
            Quelle tâche voulez-vous confier à un agent IA&nbsp;?
          </legend>
          <div className="hf-options">
            {TACHES.map((t) => (
              <label key={t.value} className="hf-option">
                <input
                  type="radio"
                  name="tache"
                  value={t.value}
                  checked={tache === t.value}
                  onChange={() => {
                    setTache(t.value);
                    setError("");
                  }}
                />
                <span>{t.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="hf-fieldset">
          <legend ref={legendRef} tabIndex={-1} className="hf-legend">
            Parlez-nous de votre entreprise
          </legend>
          <div className="hf-field">
            <label htmlFor="hf-entreprise">Nom de l’entreprise</label>
            <input
              id="hf-entreprise"
              value={entreprise}
              onChange={(e) => setEntreprise(e.target.value)}
              autoComplete="organization"
              placeholder="Mon entreprise"
              required
            />
          </div>
          <div className="hf-field">
            <label htmlFor="hf-details">
              La tâche en une phrase <span>(facultatif)</span>
            </label>
            <textarea
              id="hf-details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              placeholder="Par exemple : relancer les devis restés sans réponse"
            />
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="hf-fieldset">
          <legend ref={legendRef} tabIndex={-1} className="hf-legend">
            Où vous répondre&nbsp;?
          </legend>
          <div className="hf-field">
            <label htmlFor="hf-nom">Nom et prénom</label>
            <input
              id="hf-nom"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              autoComplete="name"
              placeholder="Jean Dupont"
              required
            />
          </div>
          <div className="hf-field">
            <label htmlFor="hf-email">E-mail</label>
            <input
              id="hf-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="jean@monentreprise.fr"
              required
            />
          </div>
          <div className="hf-field">
            <label htmlFor="hf-telephone">
              Téléphone <span>(facultatif)</span>
            </label>
            <input
              id="hf-telephone"
              type="tel"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              autoComplete="tel"
              placeholder="06 12 34 56 78"
            />
          </div>
        </fieldset>
      )}

      <div aria-live="assertive">{error && <p className="hf-error">{error}</p>}</div>

      <div className="hf-nav">
        {step > 0 ? (
          <button type="button" className="hf-back" onClick={() => goTo(step - 1)}>
            Retour
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="th-btn th-btn-primary hf-submit" disabled={status === "submitting"}>
          <span>
            {step < STEPS.length - 1
              ? "Continuer"
              : status === "submitting"
                ? "Envoi en cours…"
                : "Envoyer ma demande"}
          </span>
        </button>
      </div>
    </form>
  );
}
