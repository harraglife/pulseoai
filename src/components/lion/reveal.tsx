"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __lionReveal?: boolean;
  }
}

/** Éléments révélés à l'entrée dans l'écran (mêmes cibles que la maquette). */
const SELECTOR = "[data-reveal], .px-lit, [data-stat], .viz";

/**
 * Révélations au défilement, pour tout le site.
 * Rien n'est caché par le CSS seul : c'est ce script qui décide, élément par élément, au montage.
 * - Déjà à l'écran (ou au-dessus) : visible tout de suite, sans animation (le premier écran
 *   s'affiche dès le premier rendu, sans attendre JavaScript).
 * - Plus bas : masqué à ce moment-là (il est hors écran, donc sans flash, attribut data-rv),
 *   puis révélé à son entrée dans l'écran.
 * - Sans JavaScript ou en mouvement réduit : tout est visible, rien ne bouge.
 * - Navigation Next côté client : un MutationObserver classe de la même façon les nouveaux éléments.
 * - Filet de secours : si l'observateur ne répond pas en 4 s (onglet en arrière-plan, robot),
 *   tout s'affiche (classe reveal-off).
 * L'état « vu » est posé deux fois : classe is-in (CSS de la maquette) et attribut data-in,
 * que React ne réécrit jamais (une classe peut sauter si le className de l'élément change).
 */
export function Reveal() {
  useEffect(() => {
    window.__lionReveal = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();
    let answered = false;
    let safety = 0;

    const show = (el: Element) => {
      el.classList.add("is-in");
      el.setAttribute("data-in", "");
    };

    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              answered = true;
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  show(entry.target);
                  io?.unobserve(entry.target);
                }
              });
            },
            { rootMargin: "0px", threshold: 0 },
          );

    // Balayage de secours : tout élément en attente qui est déjà dans la fenêtre est révélé, même si
    // l'observateur ne tourne pas (onglet en arrière-plan, fenêtre agrandie d'un coup comme le rendu de Google).
    const sweep = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll("[data-rv]:not([data-in])").forEach((el) => {
        const r = el.getBoundingClientRect();
        if ((r.width || r.height) && r.top < vh && r.bottom > 0) {
          show(el);
          io?.unobserve(el);
        }
      });
    };
    let sweepFrame = 0;
    const onResize = () => {
      if (sweepFrame) return;
      sweepFrame = window.requestAnimationFrame(() => {
        sweepFrame = 0;
        sweep();
      });
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") sweep();
    };
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisible);

    // Classement : toutes les positions sont lues d'abord, puis les attributs sont posés (une seule mise en page)
    const classify = (els: Element[]) => {
      if (!els.length) return;
      if (reduced || !io) {
        els.forEach(show);
        return;
      }
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const below = els.map((el) => {
        const r = el.getBoundingClientRect();
        // caché (display: none) : traité comme plus bas, révélé quand il apparaît à l'écran
        return r.width === 0 && r.height === 0 ? true : r.top >= vh;
      });
      els.forEach((el, i) => {
        if (!below[i]) {
          show(el);
          return;
        }
        el.setAttribute("data-rv", "");
        io.observe(el);
        if (!safety) {
          safety = window.setTimeout(() => {
            if (!answered) document.documentElement.classList.add("reveal-off");
            else sweep();
          }, 4000);
        }
      });
    };

    const collect = (root: ParentNode, out: Element[]) => {
      if (root instanceof Element && root.matches(SELECTOR) && !seen.has(root)) {
        seen.add(root);
        out.push(root);
      }
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        out.push(el);
      });
    };

    const first: Element[] = [];
    collect(document, first);
    classify(first);

    const mo = new MutationObserver((mutations) => {
      const added: Element[] = [];
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) collect(node as Element, added);
        });
      }
      classify(added);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(safety);
      window.cancelAnimationFrame(sweepFrame);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisible);
      io?.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
