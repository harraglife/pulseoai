"use client";

import { track } from "@/lib/analytics";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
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
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value.trim(),
      hotel: (form.elements.namedItem("hotel") as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim(),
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Erreur lors de l'envoi.");
      }

      track("generate_lead", { source: "contact", page: window.location.pathname });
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
      <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8 text-green-500" />
        </div>
        <h3 className="text-xl font-bold text-navy">Demande envoy&eacute;e !</h3>
        <p className="mt-3 text-navy/70 leading-relaxed">
          Merci. Nous vous répondons sous 48&nbsp;h maximum, souvent plus
          vite.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:grid-cols-2 sm:gap-6 sm:p-10"
    >
      {/* Error banner */}
      {status === "error" && errorMessage && (
        <div className="flex items-start gap-3 rounded-lg bg-red-50 border border-red-200 p-4 sm:col-span-2">
          <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{errorMessage}</p>
        </div>
      )}

      {/* Piège à robots : invisible pour un humain, rempli par les robots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="company_website">Ne pas remplir</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Nom et prénom */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-navy">
          Nom et prénom <span className="text-red-500">*</span>
        </Label>
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          placeholder="Jean Dupont"
          className="h-12 rounded-lg border-gray-200 text-base focus-visible:border-cyan focus-visible:ring-cyan/30"
        />
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email" className="text-navy">
          Email <span className="text-red-500">*</span>
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="jean@monentreprise.fr"
          className="h-12 rounded-lg border-gray-200 text-base focus-visible:border-cyan focus-visible:ring-cyan/30"
        />
      </div>

      {/* Téléphone */}
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-navy">
          Téléphone
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="06 12 34 56 78"
          className="h-12 rounded-lg border-gray-200 text-base focus-visible:border-cyan focus-visible:ring-cyan/30"
        />
      </div>

      {/* Entreprise */}
      <div className="space-y-2">
        <Label htmlFor="hotel" className="text-navy">
          Entreprise <span className="text-red-500">*</span>
        </Label>
        <Input
          id="hotel"
          name="hotel"
          required
          autoComplete="organization"
          placeholder="Mon entreprise"
          className="h-12 rounded-lg border-gray-200 text-base focus-visible:border-cyan focus-visible:ring-cyan/30"
        />
      </div>

      {/* Tâche à confier */}
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="message" className="text-navy">
          Quelle tâche vous fait perdre le plus de temps aujourd’hui ?
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Les relances de devis, le tri des mails, la préparation des dossiers…"
          className="rounded-lg border-gray-200 text-base focus-visible:border-cyan focus-visible:ring-cyan/30"
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-cyan hover:bg-cyan-dark text-white font-semibold h-14 sm:h-12 rounded-full text-base sm:col-span-2"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            Envoyer ma demande
            <Send className="ml-2 h-5 w-5" />
          </>
        )}
      </Button>
    </form>
  );
}
