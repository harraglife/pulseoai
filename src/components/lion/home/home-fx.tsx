"use client";

import { useEffect, useRef } from "react";
import { idle } from "./sched";

/** Gestes qui lancent les interactions sans attendre la fin du chargement (la page va bouger). */
const GESTES = ["pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;

/**
 * Lance les interactions de l'accueil sous le hero et les retire au démontage (navigation Next côté client :
 * aucun écouteur, rAF ou contexte WebGL ne traîne).
 * Le module (fx.ts) est chargé à part, hors du chemin du premier affichage : après l'événement load, au premier
 * moment libre, ou dès le premier geste (défilement, toucher, clavier) s'il arrive avant. Tous ses effets
 * attendent de toute façon l'approche de leur section : rien ne change à l'écran.
 */
export function HomeFx() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>(".home");
    if (!root) return;
    let stop: (() => void) | null = null;
    let cancelled = false, started = false;
    let cancelIdle: (() => void) | null = null;
    const offGestes = () => GESTES.forEach((g) => window.removeEventListener(g, start, true));
    function start() {
      if (started || cancelled) return;
      started = true;
      offGestes();
      cancelIdle?.();
      import("./fx")
        .then((m) => {
          if (!cancelled) stop = m.initHome(root as HTMLElement);
        })
        .catch(() => {
          /* décor seulement : la page reste complète */
        });
    }
    const onLoad = () => {
      cancelIdle = idle(start, 1500);
    };
    GESTES.forEach((g) => window.addEventListener(g, start, { capture: true, passive: true }));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      cancelled = true;
      offGestes();
      window.removeEventListener("load", onLoad);
      cancelIdle?.();
      stop?.();
      stop = null;
    };
  }, []);
  return <span ref={ref} hidden aria-hidden="true" />;
}
