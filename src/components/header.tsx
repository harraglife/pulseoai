"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * Header du site en direction papier.
 * Remplace l'ancien Header, masque en CSS par PAPER_CSS.
 * Le menu deroulant « Devenir visible sur les IA » a ete retire avec l'offre SEO / GEO.
 * La FAQ, reecrite autour des agents IA, est un lien direct.
 */

export function Header() {
  const [openMobile, setOpenMobile] = useState(false);

  // fermeture du menu mobile a la touche Echap
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMobile(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="tn">
      <div className="tn-inner">
        <Link href="/" className="tn-logo">
          PulseoAI
        </Link>

        <nav className="tn-nav" aria-label="Navigation principale">
          <Link href="/" className="tn-link tn-l1">
            Accueil
          </Link>

          <Link href="/agents-ia" className="tn-link tn-l5">
            Recruter mon agent IA
          </Link>

          <Link href="/faq" className="tn-link tn-l2">
            FAQ
          </Link>

          <Link href="/a-propos" className="tn-link tn-l3">
            À propos
          </Link>
          <Link href="/blog" className="tn-link tn-l4">
            Blog
          </Link>
        </nav>

        <Link href="/contact" className="tn-cta">
          <span>Parler de mon projet</span>
        </Link>

        <button
          type="button"
          className="tn-burger"
          aria-label="Ouvrir le menu"
          aria-expanded={openMobile}
          onClick={() => setOpenMobile((v) => !v)}
        >
          {openMobile ? "✕" : "☰"}
        </button>
      </div>

      {openMobile && (
        <div className="tn-mobile">
          <Link href="/" onClick={() => setOpenMobile(false)}>
            Accueil
          </Link>
          <Link href="/agents-ia" onClick={() => setOpenMobile(false)}>
            Recruter mon agent IA
          </Link>
          <Link href="/faq" onClick={() => setOpenMobile(false)}>
            FAQ
          </Link>
          <Link href="/a-propos" onClick={() => setOpenMobile(false)}>
            À propos
          </Link>
          <Link href="/blog" onClick={() => setOpenMobile(false)}>
            Blog
          </Link>
        </div>
      )}
    </header>
  );
}
