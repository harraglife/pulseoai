"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Décalage des ancres sous la navigation fixe (hauteur lue dans le jeton --nav-h). */
function anchorOffset() {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"));
  return (Number.isFinite(v) ? v : 64) + 16;
}

function targetOf(hash: string): HTMLElement | null {
  if (!hash || hash === "#") return null;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    /* identifiant mal encodé : on garde la forme brute */
  }
  return document.getElementById(id);
}

/**
 * Défilement doux du site (Lenis), comme la maquette :
 * - seulement à la souris ou au pavé tactile (pointeur fin), coupé en mouvement réduit ;
 * - ancres de la page (#cadrer, #reserver, #contenu…) posées sous la navigation fixe, avec ou sans Lenis ;
 * - retour en haut à chaque changement de page Next, sauf bouton retour ou avant du navigateur
 *   (le navigateur restaure alors la position) et sauf adresse avec ancre (on va à l'ancre) ;
 * - champs de formulaire, zones qui défilent seules et [data-lenis-prevent] défilent nativement.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const firstRender = useRef(true);
  const fromHistory = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Lenis n'est chargé (import différé) qu'à la souris, hors mouvement réduit : rien de plus à
    // télécharger sur téléphone, et rien sur le chemin du premier affichage.
    let lenis: Lenis | null = null;
    let gone = false;
    if (!reduced && fine) {
      import("lenis")
        .then(({ default: LenisCtor }) => {
          if (gone) return;
          lenis = new LenisCtor({
            autoRaf: true,
            lerp: 0.11,
            wheelMultiplier: 1,
            allowNestedScroll: true,
            stopInertiaOnNavigate: true,
            prevent: (node) =>
              node.matches?.(
                "textarea, select, input, [data-lenis-prevent], [contenteditable], dialog, .tbl-wrap, pre",
              ) ?? false,
          });
          window.__lenis = lenis;
          if (document.hidden) lenis.stop();
        })
        .catch(() => {
          lenis = null;
        });
    }

    // Position calculée une seule fois, ici : 16 px sous la navigation fixe pour toutes les ancres.
    // On passe un nombre à Lenis (et pas l'élément) : sinon il retire en plus le scroll-padding de <html>
    // et le scroll-margin de la cible, et l'ancre arrive trop bas.
    const scrollToEl = (el: HTMLElement, immediate = false) => {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - anchorOffset());
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(top, { immediate, force: true });
      } else {
        window.scrollTo({ top, behavior: reduced || immediate ? "auto" : "smooth" });
      }
    };

    // Ancres de la page courante : on prend la main avant Next (phase de capture)
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (
        !url.hash ||
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search
      )
        return;
      const el = targetOf(url.hash);
      if (!el) return;
      e.preventDefault();
      // l'ancre reste dans l'adresse, comme un lien natif (sans entrée d'historique en plus)
      if (window.location.hash !== url.hash) window.history.replaceState(window.history.state, "", url.hash);
      scrollToEl(el);
      if (url.hash === "#contenu") el.focus({ preventScroll: true });
    };
    window.addEventListener("click", onClick, true);

    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);

    // Halo des cartes cliquables : suit le pointeur (variables --mx / --my lues par base.css)
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as Element | null)?.closest?.("a.card, .card--link") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    const onVis = () => {
      if (!lenis) return;
      if (document.hidden) lenis.stop();
      else lenis.start();
    };
    document.addEventListener("visibilitychange", onVis);

    // Arrivée directe sur une adresse avec ancre : position corrigée sous la navigation
    if (window.location.hash) {
      const el = targetOf(window.location.hash);
      if (el) window.requestAnimationFrame(() => scrollToEl(el, true));
    }

    return () => {
      gone = true;
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("pointermove", onMove);
      lenis?.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  // Changement de page Next
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const lenis = window.__lenis;
    if (fromHistory.current) {
      fromHistory.current = false;
      lenis?.resize();
      return;
    }
    const el = targetOf(window.location.hash);
    window.requestAnimationFrame(() => {
      // la nouvelle page n'a pas la hauteur de l'ancienne : Lenis doit la relire avant de défiler
      lenis?.resize();
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - anchorOffset();
        if (lenis) lenis.scrollTo(Math.max(0, top), { immediate: true, force: true });
        else window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
  }, [pathname]);

  return null;
}
