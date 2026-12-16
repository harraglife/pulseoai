"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import type { FieldApi } from "./field";

export type LionFieldApi = Pick<FieldApi, "shock" | "setAlive" | "resize">;

type Props = {
  /** hero : accueil (calme au départ, piloté par les lunettes) ; band : bandeau des pages intérieures (vivant d'office). */
  variant: "hero" | "band";
  /** Sélecteur (dans le parent du canvas) des boîtes à garder dégagées (hero : mots du H1, accroche, boutons). */
  reserve?: string;
  /** Sélecteur (dans le parent du canvas) dont les lignes de texte restent dégagées (band : .band__inner par défaut). */
  reserveText?: string;
  /** Fragments de texte des lignes (noms de tâches neutres par défaut). */
  fragments?: string[];
  className?: string;
  /** API du champ : shock(x, y, dx?, dy?), setAlive(on), resize(). */
  ref?: Ref<LionFieldApi | null>;
  /** Variante de la ref : appelée avec l'API quand le champ est prêt, puis avec null au démontage. */
  onReady?: (api: LionFieldApi | null) => void;
};

type Call = { name: "shock"; args: [number, number, number?, number?] } | { name: "setAlive"; args: [boolean] } | { name: "resize"; args: [] };

/**
 * Champ de lettres en canvas (fond commun du site). Décoratif : aria-hidden, aucun texte dans le DOM.
 * Le parent doit être positionné (position: relative) : le canvas le couvre entièrement.
 * Le module du champ est chargé après l'affichage (import différé) : il ne pèse pas sur le premier rendu.
 * Les appels faits avant qu'il soit prêt (shock, setAlive, resize) sont rejoués dans l'ordre.
 */
export function LionField({ variant, reserve, reserveText, fragments, className, ref, onReady }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const apiRef = useRef<FieldApi | null>(null);
  const queueRef = useRef<Call[]>([]);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  const fragKey = fragments ? fragments.join("|") : "";
  const textSel = reserveText ?? (variant === "band" ? ".band__inner" : undefined);

  useImperativeHandle(
    ref,
    () => {
      const call = (c: Call) => {
        const api = apiRef.current;
        if (!api) {
          // pas encore prêt : on garde l'appel (au plus quelques-uns, les plus récents)
          queueRef.current = [...queueRef.current, c].slice(-8);
          return;
        }
        if (c.name === "shock") api.shock(...c.args);
        else if (c.name === "setAlive") api.setAlive(...c.args);
        else api.resize();
      };
      return {
        shock: (x, y, dx, dy) => call({ name: "shock", args: [x, y, dx, dy] }),
        setAlive: (on) => call({ name: "setAlive", args: [on] }),
        resize: () => call({ name: "resize", args: [] }),
      };
    },
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let api: FieldApi | null = null;
    let gone = false;
    import("./field").then(({ initField }) => {
      if (gone) return;
      api = initField(canvas, {
        alive: variant === "band",
        reserve,
        reserveText: textSel,
        fragments: fragKey ? fragKey.split("|") : undefined,
      });
      apiRef.current = api;
      const pending = queueRef.current;
      queueRef.current = [];
      for (const c of pending) {
        if (c.name === "shock") api.shock(...c.args);
        else if (c.name === "setAlive") api.setAlive(...c.args);
        else api.resize();
      }
      canvas.classList.add("is-on");
      readyRef.current?.({ shock: api.shock, setAlive: api.setAlive, resize: api.resize });
    });
    return () => {
      gone = true;
      if (api) {
        readyRef.current?.(null);
        api.destroy();
      }
      apiRef.current = null;
      canvas.classList.remove("is-on");
    };
  }, [variant, reserve, textSel, fragKey]);

  return (
    <canvas
      ref={canvasRef}
      className={`lion-field lion-field--${variant}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    />
  );
}
