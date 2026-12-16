"use client";

import Link from "next/link";
import { waitMinFill } from "@/components/lion/min-fill";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import "@/styles/lion/forms.css";

/**
 * Questionnaire de chiffrage (brief Semchat du 5 décembre 2026, choix du propriétaire) :
 * aucun prix affiché, uniquement des agents sur mesure. Le visiteur répond à 7 questions,
 * voit ce qui fera varier le coût de son agent, puis envoie sa demande par le même circuit
 * que /contact (POST /api/contact, même filtre anti-spam, non modifié).
 */

type Answers = {
  tache?: string;
  frequence?: string;
  volume?: string;
  outils?: string;
  autonomie?: string;
  donnees?: string;
  heures?: string;
};

type Option = { value: string; label: string; href?: string };
type Question = { id: keyof Answers; legend: string; hint?: string; options: Option[]; optional?: boolean };

const QUESTIONS: Question[] = [
  {
    id: "tache",
    legend: "Quelle tâche voulez-vous confier à un agent IA ?",
    options: [
      { value: "prospection", label: "Prospection et qualification de contacts", href: "/agents-ia/agent-prospection" },
      { value: "commercial", label: "Suivi commercial : relances et devis", href: "/agents-ia/agent-commercial" },
      { value: "service-client", label: "Service client", href: "/agents-ia/agent-service-client" },
      { value: "vocal", label: "Appels téléphoniques", href: "/agents-ia/agent-vocal" },
      { value: "emails", label: "Gestion des e-mails", href: "/agents-ia/agent-emails" },
      { value: "administratif", label: "Tâches administratives", href: "/agents-ia/agent-administratif" },
      { value: "recrutement", label: "Recrutement : tri des candidatures", href: "/agents-ia/agent-recrutement" },
      { value: "dirigeant", label: "Assistant du dirigeant : agenda, comptes rendus, suivi", href: "/agents-ia/assistant-dirigeant" },
      { value: "autre", label: "Une autre tâche" },
    ],
  },
  {
    id: "frequence",
    legend: "À quelle fréquence cette tâche revient-elle ?",
    options: [
      { value: "plusieurs-jour", label: "Plusieurs fois par jour" },
      { value: "jour", label: "Chaque jour" },
      { value: "semaine", label: "Chaque semaine" },
      { value: "mois", label: "Chaque mois" },
    ],
  },
  {
    id: "volume",
    legend: "Combien de fois par mois, environ ?",
    hint: "Par exemple, le nombre de demandes, d’e-mails ou de dossiers traités.",
    options: [
      { value: "moins-100", label: "Moins de 100 fois" },
      { value: "100-1000", label: "De 100 à 1 000 fois" },
      { value: "plus-1000", label: "Plus de 1 000 fois" },
    ],
  },
  {
    id: "outils",
    legend: "Combien d’outils l’agent doit-il relier ?",
    hint: "Messagerie, agenda, CRM, logiciel de devis ou de facturation, tableur…",
    options: [
      { value: "un", label: "Aucun ou un seul, votre messagerie par exemple" },
      { value: "deux", label: "Deux" },
      { value: "trois", label: "Trois ou plus, ou un logiciel métier spécifique" },
    ],
  },
  {
    id: "autonomie",
    legend: "À terme, que doit faire l’agent ?",
    hint: "Au démarrage, les actions sensibles passent toujours par votre validation.",
    options: [
      { value: "propose", label: "Proposer, et une personne valide" },
      { value: "seul", label: "Agir seul, une fois que vous êtes en confiance" },
    ],
  },
  {
    id: "donnees",
    legend: "La tâche touche-t-elle des données sensibles ?",
    hint: "Candidatures, données de santé, dossiers clients…",
    options: [
      { value: "oui", label: "Oui" },
      { value: "non", label: "Non" },
      { value: "ne-sais-pas", label: "Je ne sais pas" },
    ],
  },
  {
    id: "heures",
    legend: "Combien d’heures par semaine cette tâche prend-elle aujourd’hui ?",
    hint: "Question facultative.",
    optional: true,
    options: [
      { value: "moins-2", label: "Moins de 2 h" },
      { value: "2-5", label: "De 2 à 5 h" },
      { value: "5-10", label: "De 5 à 10 h" },
      { value: "plus-10", label: "Plus de 10 h" },
    ],
  },
];

const TOTAL = QUESTIONS.length;
const SOURCES = ["guide", "agents-ia"];
const HEURES_PHRASE: Record<string, string> = {
  "moins-2": "moins de 2 h",
  "2-5": "entre 2 et 5 h",
  "5-10": "entre 5 et 10 h",
  "plus-10": "plus de 10 h",
};
const TAILLES = ["1 à 9 salariés", "10 à 49 salariés", "50 à 249 salariés", "250 salariés et plus"];

const labelOf = (id: keyof Answers, value?: string) =>
  QUESTIONS.find((q) => q.id === id)?.options.find((o) => o.value === value);

/** Ce qui fera varier le coût, d'après les réponses (termes du guide de prix, aucun chiffre). */
function facteurs(a: Answers): string[] {
  const out: string[] = [];
  if (a.outils === "un")
    out.push("Votre agent se branche sur un seul outil : la construction reste centrée sur une connexion.");
  if (a.outils === "deux")
    out.push("Votre agent relie deux outils : la construction couvre les deux connexions et le passage des données de l’un à l’autre.");
  if (a.outils === "trois")
    out.push("Votre agent relie trois outils ou plus, ou un logiciel métier : c’est la construction qui pèsera le plus, car son coût dépend surtout du nombre d’outils à relier et de la qualité de leurs interfaces.");
  if (a.volume === "moins-100")
    out.push("Moins de 100 fois par mois : les appels au modèle, facturés selon le volume de texte traité, pèseront peu.");
  if (a.volume === "100-1000")
    out.push("De 100 à 1 000 fois par mois : les appels au modèle suivent le volume traité chaque mois.");
  if (a.volume === "plus-1000")
    out.push("Plus de 1 000 fois par mois : les appels au modèle, facturés selon le volume de texte traité, deviennent un poste à suivre chaque mois.");
  if (a.autonomie === "propose")
    out.push("L’agent propose et une personne valide : le cadrage fixe ce qu’il prépare et qui relit.");
  if (a.autonomie === "seul")
    out.push("L’agent agira seul une fois que vous serez en confiance : le cadrage décrit plus en détail les règles de décision et les exceptions, et les tests sur des cas réels sont plus poussés.");
  if (a.donnees === "oui")
    out.push("Des données sensibles sont en jeu : le cadrage précise ce que l’agent peut lire, et où les données sont hébergées.");
  if (a.donnees === "ne-sais-pas")
    out.push("Nous vérifierons ensemble, au cadrage, si des données sensibles sont en jeu.");
  if (a.frequence === "mois")
    out.push("La tâche revient chaque mois : nous vérifierons ensemble que le temps libéré justifie un agent. Si ce n’est pas le cas, nous vous le dirons.");
  return out;
}

export function Questionnaire() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const source = useRef("direct");
  const formOpened = useRef(false);
  const touched = useRef(false);
  const headingRef = useRef<HTMLElement | null>(null);
  // Anti-spam : horodatage posé à l’affichage du formulaire (même règle que /contact).
  const formShownAt = useRef(0);

  const done = step >= TOTAL;
  const question = QUESTIONS[Math.min(step, TOTAL - 1)];

  // Premier affichage du questionnaire : provenance lue dans ?src (« direct » sans paramètre).
  useEffect(() => {
    const src = new URLSearchParams(window.location.search).get("src");
    source.current = !src ? "direct" : SOURCES.includes(src) ? src : "autre";
    track("simulateur_debut", { source: source.current });
    track("simulateur_etape", { numero: 1 });
  }, []);

  // Après une action du visiteur, le focus va sur la nouvelle question ou le résultat.
  useEffect(() => {
    if (!touched.current) return;
    headingRef.current?.focus();
    if (done) {
      formShownAt.current = Date.now();
      track("simulateur_resultat", { tache: answers.tache ?? "" });
    } else {
      track("simulateur_etape", { numero: step + 1 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  function choose(id: keyof Answers, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function go(next: number) {
    touched.current = true;
    setStep(next);
  }

  function onFormFocus() {
    if (formOpened.current) return;
    formOpened.current = true;
    track("simulateur_formulaire_ouvert", { tache: answers.tache ?? "" });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    const f = e.currentTarget;
    const val = (name: string) => (f.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? "";
    const prenom = val("prenom");
    const nom = val("nom");
    const taille = val("taille");
    const entreprise = val("hotel");
    const email = val("email");
    if (!prenom || !nom || !email || !entreprise || !taille) {
      setErrorMessage("Veuillez remplir les champs obligatoires (prénom, nom, e-mail, entreprise, nombre de salariés).");
      setStatus("error");
      return;
    }
    const lignes = [
      "Questionnaire de chiffrage :",
      `Tâche : ${labelOf("tache", answers.tache)?.label ?? "Non renseigné"}`,
      `Fréquence : ${labelOf("frequence", answers.frequence)?.label ?? "Non renseigné"}`,
      `Volume par mois : ${labelOf("volume", answers.volume)?.label ?? "Non renseigné"}`,
      `Outils à relier : ${labelOf("outils", answers.outils)?.label ?? "Non renseigné"}`,
      `À terme : ${labelOf("autonomie", answers.autonomie)?.label ?? "Non renseigné"}`,
      `Données sensibles : ${labelOf("donnees", answers.donnees)?.label ?? "Non renseigné"}`,
      `Temps passé par semaine : ${labelOf("heures", answers.heures)?.label ?? "Non renseigné"}`,
      `Nombre de salariés : ${taille}`,
      `Provenance : ${source.current}`,
    ].join("\n");
    const libre = val("message");
    const data = {
      name: `${prenom} ${nom}`,
      email,
      phone: val("phone"),
      hotel: entreprise,
      website: "",
      city: "",
      sector: "",
      message: libre ? `${libre}\n\n${lignes}` : lignes,
      type: "agent",
      // Piège à robots : vide pour un humain.
      company_website: val("company_website"),
      ts: formShownAt.current,
    };
    try {
      await waitMinFill(formShownAt.current);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Erreur lors de l'envoi.");
      }
      track("generate_lead", { source: "simulateur", origine: source.current, tache: answers.tache ?? "" });
      setStatus("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Une erreur est survenue. Veuillez réessayer.");
      setStatus("error");
    }
  }

  if (!done) {
    const value = answers[question.id];
    return (
      <div className="qf lf lf-card lf-quiz">
        <div className="qf__head">
          <p className="qf__step">
            Question {step + 1} sur {TOTAL}
          </p>
          <div className="qf__dots" aria-hidden="true">
            {QUESTIONS.map((q, i) => (
              <span key={q.id} className={i <= step ? "is-on" : undefined} />
            ))}
          </div>
        </div>
        <fieldset className="qf__set">
          <legend ref={(el) => { headingRef.current = el; }} tabIndex={-1} className="qf__legend">
            {question.legend}
          </legend>
          {question.hint ? <p className="lf__hint">{question.hint}</p> : null}
          <div className="chips chips--list">
            {question.options.map((o) => (
              <label key={o.value} className="chip">
                <input
                  type="radio"
                  name={question.id}
                  value={o.value}
                  checked={value === o.value}
                  onChange={() => choose(question.id, o.value)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="qf__foot">
          {step > 0 ? (
            <button type="button" className="btn btn--ghost no-arrow lf__back" onClick={() => go(step - 1)}>
              Retour
            </button>
          ) : (
            <span className="qf__count" aria-hidden="true" />
          )}
          <div className="lf__actions">
            {question.optional && !value ? (
              <button type="button" className="btn btn--ghost lf__skip" onClick={() => go(step + 1)}>
                Passer cette question
              </button>
            ) : null}
            <button
              type="button"
              className="btn btn--acc"
              disabled={!value}
              onClick={() => go(step + 1)}
            >
              <span>{step === TOTAL - 1 ? "Voir mon résultat" : "Question suivante"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tache = labelOf("tache", answers.tache);
  const heures = labelOf("heures", answers.heures);
  const resume: [string, string | undefined][] = [
    ["Tâche", tache?.label],
    ["Fréquence", labelOf("frequence", answers.frequence)?.label],
    ["Volume par mois", labelOf("volume", answers.volume)?.label],
    ["Outils à relier", labelOf("outils", answers.outils)?.label],
    ["À terme", labelOf("autonomie", answers.autonomie)?.label],
    ["Données sensibles", labelOf("donnees", answers.donnees)?.label],
    ["Temps passé par semaine", heures?.label],
  ];

  return (
    <div className="qf lf lf-card lf-quiz lf-quiz--result">
      <h2 ref={(el) => { headingRef.current = el; }} tabIndex={-1}>
        Votre résultat
      </h2>

      <h3 className="lf-quiz__h3">Votre projet en bref</h3>
      <ul className="lf-sum">
        {resume
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <li key={k}>
              <strong>{k} :</strong> {v}
            </li>
          ))}
      </ul>
      <p className="lf-quiz__txt">
        {tache?.href ? (
          <>
            Pour voir ce que fait cet agent, consultez sa page : <Link href={tache.href}>{tache.label}</Link>.
          </>
        ) : (
          "Construit sur mesure, l’agent s’adapte à votre tâche : décrivez-la dans le message ci-dessous."
        )}
      </p>

      <h3 className="lf-quiz__h3">Ce qui fera varier le coût de votre agent</h3>
      <ul className="bul lf-quiz__list">
        {facteurs(answers).map((t) => (
          <li key={t}>{t}</li>
        ))}
        <li>
          {heures
            ? `Vous estimez cette tâche à ${HEURES_PHRASE[answers.heures ?? ""] ?? heures.label} par semaine : mesurez ce temps précisément avant le projet, c’est votre point de comparaison.`
            : "Mesurez, avant le projet, le temps que cette tâche prend chaque semaine : c’est votre point de comparaison."}
        </li>
      </ul>

      <h3 className="lf-quiz__h3">Comment se passe le chiffrage</h3>
      <p className="lf-quiz__txt">
        Il n’y a pas de prix catalogue : chaque agent est construit pour votre tâche. Le budget est fixé avec vous
        sur devis, avant le lancement, puis un abonnement mensuel couvre la maintenance, les mises à jour et les
        modifications. Comptez environ un mois entre le premier échange et un agent qui tourne dans vos outils.
      </p>
      <p className="lf-quiz__txt lf-quiz__edit">
        <button type="button" className="btn btn--ghost no-arrow lf__back" onClick={() => go(0)}>
          Modifier mes réponses
        </button>
      </p>

      <h3 className="lf-quiz__h3">Recevoir mon chiffrage</h3>
      {status === "success" ? (
        <div className="lf lf-done lf-done--inset" role="status">
          <span className="lf-done__ico" aria-hidden="true" />
          <p className="lf-done__title">Demande envoyée.</p>
          <p className="lf-done__text">
            Merci. Nous vous répondons sous 48 h maximum, souvent plus vite, pour chiffrer votre agent.
          </p>
        </div>
      ) : (
        <>
          <p className="lf-quiz__txt">
            Laissez vos coordonnées : vos réponses sont jointes à votre demande. Nous vous répondons sous 48 h
            maximum, souvent plus vite, pour chiffrer votre agent.
          </p>
          <form onSubmit={onSubmit} onFocus={onFormFocus} className="lf lf__grid lf-quiz__form" noValidate>
            <div aria-live="assertive" className="lf__live lf__full">
              {status === "error" && errorMessage ? <p className="lf__alert">{errorMessage}</p> : null}
            </div>

            {/* Piège à robots : invisible pour un humain, rempli par les robots */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
              <label htmlFor="ch-company-website">Ne pas remplir</label>
              <input id="ch-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" readOnly />
            </div>

            <div className="lf__field">
              <label htmlFor="ch-prenom" className="label">
                Prénom <span className="lf__req" aria-hidden>*</span>
              </label>
              <input id="ch-prenom" className="input" name="prenom" type="text" required autoComplete="given-name" />
            </div>
            <div className="lf__field">
              <label htmlFor="ch-nom" className="label">
                Nom <span className="lf__req" aria-hidden>*</span>
              </label>
              <input id="ch-nom" className="input" name="nom" type="text" required autoComplete="family-name" />
            </div>
            <div className="lf__field">
              <label htmlFor="ch-email" className="label">
                E-mail <span className="lf__req" aria-hidden>*</span>
              </label>
              <input id="ch-email" className="input" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="lf__field">
              <label htmlFor="ch-phone" className="label">
                Téléphone <span className="lf__opt">(facultatif)</span>
              </label>
              <input id="ch-phone" className="input" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="lf__field">
              <label htmlFor="ch-hotel" className="label">
                Entreprise <span className="lf__req" aria-hidden>*</span>
              </label>
              <input id="ch-hotel" className="input" name="hotel" type="text" required autoComplete="organization" />
            </div>
            <div className="lf__field">
              <label htmlFor="ch-taille" className="label">
                Nombre de salariés <span className="lf__req" aria-hidden>*</span>
              </label>
              <select id="ch-taille" className="select" name="taille" required defaultValue="">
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
            <div className="lf__field lf__full">
              <label htmlFor="ch-message" className="label">
                Ce que vous voulez automatiser, en une ou deux phrases <span className="lf__opt">(facultatif)</span>
              </label>
              <textarea id="ch-message" className="textarea" name="message" rows={3} maxLength={1200} />
            </div>

            <div className="lf__foot lf__full">
              <button type="submit" disabled={status === "submitting"} className="btn btn--acc btn--lg lf__submit">
                <span>{status === "submitting" ? "Envoi en cours…" : "Recevoir mon chiffrage"}</span>
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
