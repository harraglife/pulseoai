"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LionField, type LionFieldApi } from "@/components/lion/lion-field";
import { idle } from "@/components/lion/home/sched";
import { runEntrance } from "./entrance";
import type { LionApi } from "./lion";

/** Boîtes du hero que le champ de lettres garde dégagées (mots du H1, accroche, boutons). */
const RESERVE = ".stage__copy .h1 .w, .stage__copy .h1, .hero__lead, .hero__actions .btn, .hero__aside";

/** Gestes qui lancent le lion WebGL sans attendre le premier moment libre. */
const GESTES = ["pointerdown", "pointermove", "touchstart", "wheel", "scroll", "keydown"] as const;

type ImpactDetail = { x?: number; y?: number; dx?: number; dy?: number };

/** Après l'événement load (tout de suite si la page est déjà chargée), puis au premier moment libre. */
function afterLoadIdle(fn: () => void): () => void {
  let cancelIdle: (() => void) | null = null;
  const onLoad = () => {
    cancelIdle = idle(fn, 2500);
  };
  if (document.readyState === "complete") onLoad();
  else window.addEventListener("load", onLoad, { once: true });
  return () => {
    window.removeEventListener("load", onLoad);
    cancelIdle?.();
  };
}

/**
 * Pilote du lion du hero (composant client, rendu dans la scène .stage).
 * - Lion fixe (image et lunettes SVG, dans le HTML du serveur) affiché dès le premier rendu.
 * - Lion WebGL (import dynamique) lancé après le chargement : au premier geste (pointeur, toucher, défilement,
 *   clavier) ou au premier moment libre après load ; sa mise en route est découpée (lion.ts), puis il prend
 *   le relais du lion fixe en fondu, dans le même état.
 * - Champ de lettres du socle (variante hero) derrière le lion, monté lui aussi après le chargement :
 *   vivant quand les lunettes sont posées, onde de choc au claquement.
 * - Poignée invisible des lunettes et indice (texte en CSS content:, aucun nœud texte).
 * - Entrée du H1 mot à mot après une navigation Next (au premier chargement, le script en ligne l'a déjà fait).
 * - Démontage : moteur détruit (écouteurs, rAF, minuteries, contexte WebGL), rien ne traîne.
 */
export function HeroLion() {
  const grabRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<LionFieldApi | null>(null);
  const [field, setField] = useState(false);

  // avant l'affichage : mot à mot et mode du lion (seulement si le script en ligne n'est pas passé)
  useLayoutEffect(() => {
    const stage = grabRef.current?.closest<HTMLElement>("[data-stage]");
    if (stage) runEntrance(stage);
  }, []);

  // champ de lettres : après le chargement, au premier moment libre
  useEffect(() => afterLoadIdle(() => setField(true)), []);

  useEffect(() => {
    const grab = grabRef.current;
    const stage = grab?.closest<HTMLElement>("[data-stage]");
    if (!grab || !stage) return;
    const box = stage.querySelector<HTMLElement>("[data-lion-box]");
    const statEl = stage.querySelector<HTMLElement>("[data-lion-static]");
    if (!box || !statEl) return;

    // lunettes et champ de lettres : claquement = onde de choc (le champ devient vivant), saisie ou retrait = calme
    const onImpact = (e: Event) => {
      const d = ((e as CustomEvent<ImpactDetail>).detail || {}) as ImpactDetail;
      fieldRef.current?.shock(d.x ?? 0, d.y ?? 0, d.dx ?? 0, d.dy ?? 0);
      fieldRef.current?.setAlive(true);
    };
    const onCalm = () => fieldRef.current?.setAlive(false);
    stage.addEventListener("lion:impact", onImpact);
    stage.addEventListener("lion:grab", onCalm);
    stage.addEventListener("lion:off", onCalm);

    let api: LionApi | null = null;
    let cancelled = false, started = false;
    const offGestes = () => GESTES.forEach((g) => window.removeEventListener(g, start, true));
    let cancelIdle: (() => void) | null = null;
    function start(e?: Event) {
      // un mouvement de doigt est un toucher (déjà compté) ; seule la souris compte comme « pointeur qui bouge »
      if (e && e.type === "pointermove" && (e as PointerEvent).pointerType === "touch") return;
      if (started || cancelled) return;
      started = true;
      offGestes();
      cancelIdle?.();
      import("./lion")
        .then((m) => {
          if (cancelled || !stage || !box || !statEl || !grab) return;
          api = m.initLion({
            stage,
            box,
            grab,
            hint: hintRef.current,
            flash: stage.querySelector<HTMLElement>("[data-flash]"),
            statEl,
          });
        })
        .catch(() => {
          /* le lion fixe reste affiché (CSS) */
        });
    }
    GESTES.forEach((g) => window.addEventListener(g, start, { capture: true, passive: true }));
    cancelIdle = afterLoadIdle(() => start());
    return () => {
      cancelled = true;
      offGestes();
      cancelIdle?.();
      api?.destroy();
      api = null;
      stage.removeEventListener("lion:impact", onImpact);
      stage.removeEventListener("lion:grab", onCalm);
      stage.removeEventListener("lion:off", onCalm);
    };
  }, []);

  return (
    <>
      {field ? <LionField variant="hero" ref={fieldRef} reserve={RESERVE} /> : null}
      <div className="grab" aria-hidden="true" data-grab ref={grabRef} />
      <div className="hint" aria-hidden="true" data-hint ref={hintRef}>
        <svg viewBox="0 0 46 46" aria-hidden="true" focusable="false">
          <path className="h-line" d="M6 4 C 30 2, 40 16, 34 38" />
          <path className="h-tip" d="M27 31 L34 39 L41 31" />
        </svg>
      </div>
    </>
  );
}
