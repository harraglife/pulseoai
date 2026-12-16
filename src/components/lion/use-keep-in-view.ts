"use client";

import { useEffect, type RefObject } from "react";

/**
 * Ramène un bloc à l'écran quand il apparaît (ex. confirmation « Demande envoyée ») :
 * le bloc de succès est plus court que le formulaire qu'il remplace, et sur téléphone il finissait
 * au-dessus de l'écran. Ne fait rien si le bloc est déjà entièrement visible.
 */
export function useKeepInView(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const id = window.requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 64;
      if (r.top >= nav && r.bottom <= window.innerHeight) return;
      const top = Math.max(0, r.top + window.scrollY - (window.innerHeight - r.height) / 2);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = (window as Window & { __lenis?: { resize(): void; scrollTo(t: number, o?: object): void } }).__lenis;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(top, { force: true });
      } else {
        window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [ref, active]);
}
