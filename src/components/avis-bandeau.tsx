import type { CSSProperties } from "react";
import { Px } from "@/components/lion/home/pixels";

/**
 * Avis clients de l'accueil, sous la scène du lion : la note affichée par chaque site, puis trois phrases tirées d'avis.
 * Notes recopiées à la main (relevé du 27/12/2026) : les mettre à jour quand un avis arrive.
 * Phrases : extraits d'avis réels, parfois raccourcis, fautes d'accent corrigées. Pas de nom de client.
 */
const NOTES = [
  { site: "Google", note: 5 },
  { site: "Trustpilot", note: 4 },
  { site: "PagesJaunes", note: 5 },
] as const;

const PHRASES = [
  { site: "Trustpilot", texte: "Sofiane est à l’écoute et a parfaitement su répondre à mes besoins." },
  { site: "Trustpilot", texte: "On repart avec des idées concrètes à mettre en pratique rapidement." },
  {
    site: "PagesJaunes",
    texte: "Nous avons eu l’occasion de faire intervenir l’agence IA Pulseo, qui nous a donné entière satisfaction.",
  },
] as const;

export function AvisBandeau() {
  return (
    <div className="avis px-lit" data-reveal>
      <ul className="avis__notes" aria-label="Notes de PulseoAI sur les sites d’avis">
        {NOTES.map(({ site, note }) => (
          <li key={site}>
            <span className="avis__site">{site}</span>
            <span className="avis__stars" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={n > Math.round(note) ? "is-off" : undefined} style={{ "--pd": `${n * 70}ms` } as CSSProperties}>
                  <Px name="star" />
                </span>
              ))}
            </span>
            <span className="avis__val">
              {note.toFixed(1).replace(".", ",")}
              <span className="sr-only"> sur 5</span>
            </span>
          </li>
        ))}
      </ul>
      <ul className="avis__mots" aria-label="Extraits d’avis clients">
        {PHRASES.map(({ site, texte }) => (
          <li key={texte}>
            <blockquote>« {texte} »</blockquote>
            <span className="avis__src">Avis {site}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
