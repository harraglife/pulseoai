"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Navigation du site, style lion (maquette 8-lion v5).
 * Barre fixe, bicolore : une copie claire (aria-hidden, inert, texte en content: attr())
 * est découpée par clip-path au-dessus des sections claires [data-surface="light"].
 * Mêmes liens, mêmes textes et même ordre que l'ancien header ; sous 980 px,
 * la même liste devient le menu mobile (tiroir sous la barre).
 */

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/agents-ia", label: "Recruter mon agent IA" },
  { href: "/faq", label: "FAQ" },
  { href: "/a-propos", label: "À propos" },
  { href: "/blog", label: "Blog" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [openMobile, setOpenMobile] = useState(false);
  const [hovered, setHovered] = useState(-1);
  const navRef = useRef<HTMLElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);

  // découpe de la copie claire au-dessus des sections claires
  const clip = useCallback(() => {
    const nav = navRef.current;
    const light = lightRef.current;
    if (!nav || !light) return;
    const h = nav.offsetHeight;
    let top = h;
    let bot = h;
    // rien de clair à découper menu ouvert, ni pendant la barre d'étapes de l'accueil (html[data-stepbar], comme la maquette)
    if (!openRef.current && !document.documentElement.hasAttribute("data-stepbar")) {
      const lights = document.querySelectorAll('[data-surface="light"]');
      for (let i = 0; i < lights.length; i++) {
        const r = lights[i].getBoundingClientRect();
        if (r.top < h && r.bottom > 0) {
          top = Math.min(top, Math.max(0, r.top));
          bot = Math.min(h, r.bottom);
        }
      }
    }
    light.style.clipPath =
      top >= h ? "inset(0 0 100% 0)" : `inset(${top.toFixed(1)}px 0 ${Math.max(0, h - bot).toFixed(1)}px 0)`;
  }, []);

  useEffect(() => {
    openRef.current = openMobile;
    clip();
    // Menu mobile ouvert au clavier ou au doigt : le focus entre dans le tiroir (les liens sont avant le bouton
    // dans le DOM, Tab les sauterait sinon). Le dernier lien mène ensuite au bouton, qui referme le menu.
    if (!openMobile) return;
    const id = window.setTimeout(() => {
      document.querySelector<HTMLAnchorElement>("#nav-principale a")?.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(id);
  }, [openMobile, clip]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        clip();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("load", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onScroll);
    };
  }, [clip]);

  // changement de page : menu refermé, découpe recalculée une fois la page posée
  useEffect(() => {
    setOpenMobile(false);
    setHovered(-1);
    const id = window.setTimeout(clip, 60);
    return () => window.clearTimeout(id);
  }, [pathname, clip]);

  // fermeture du menu mobile à la touche Échap
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && openRef.current) {
        setOpenMobile(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <header ref={navRef} className={`nav${openMobile ? " is-open" : ""}`} data-nav>
        <div className="nav__bar">
          <Link href="/" className="nav__brand">
            <span className="nav__mark" aria-hidden="true" />
            PulseoAI
          </Link>

          <nav className="nav__links" id="nav-principale" aria-label="Navigation principale">
            {LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(pathname, l.href) ? "page" : undefined}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(-1)}
                onClick={() => setOpenMobile(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="/contact" className="btn btn--acc btn--sm nav__cta">
            <span>Parler de mon projet</span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-label={openMobile ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={openMobile}
            aria-controls="nav-principale"
            onClick={() => setOpenMobile((v) => !v)}
          >
            {/* même pictogramme texte qu'avant (le texte de la page ne change pas) */}
            <span className="nav__glyph">{openMobile ? "✕" : "☰"}</span>
          </button>
        </div>
      </header>

      {/* Copie claire : même mise en page, aucun texte HTML (content: attr(data-t)) */}
      <div ref={lightRef} className="nav nav--light" aria-hidden="true" inert>
        <div className="nav__bar">
          <span className="nav__brand">
            <span className="nav__mark" />
            <span data-t="PulseoAI" />
          </span>
          <span className="nav__links">
            {LINKS.map((l, i) => (
              <span
                key={l.href}
                className={hovered === i ? "is-h" : undefined}
                aria-current={isActive(pathname, l.href) ? "page" : undefined}
              >
                <span data-t={l.label} />
              </span>
            ))}
          </span>
          <span className="btn btn--acc btn--sm nav__cta">
            <span data-t="Parler de mon projet" />
          </span>
          <span className="nav__toggle">
            <span className="nav__glyph" data-t={openMobile ? "✕" : "☰"} />
          </span>
        </div>
      </div>
    </>
  );
}
