/**
 * Palette lue dans les jetons CSS (une seule source de vérité, comme la maquette 8-lion).
 * Seule la teinte papier est portée : LIGHT vaut toujours vrai.
 */
export type RGB = [number, number, number];

export type Palette = {
  ink: RGB;
  acc: RGB;
  glow: RGB;
  vio: RGB;
  deep: RGB;
  base: RGB;
  /** couleur des marques « réparées » du fond (violet en papier) */
  heal: RGB;
};

export const LIGHT = true;

function rgbOf(cs: CSSStyleDeclaration, name: string, d: RGB): RGB {
  const v = cs.getPropertyValue(name).trim().split(",").map(Number);
  return v.length === 3 && !v.some((n) => Number.isNaN(n)) ? [v[0], v[1], v[2]] : d;
}

export function readPalette(): Palette {
  const cs = getComputedStyle(document.documentElement);
  const pal = {
    ink: rgbOf(cs, "--ink-rgb", [21, 23, 31]),
    acc: rgbOf(cs, "--acc-rgb", [37, 71, 208]),
    glow: rgbOf(cs, "--glow-rgb", [78, 96, 250]),
    vio: rgbOf(cs, "--vio-rgb", [86, 48, 198]),
    deep: rgbOf(cs, "--deep-rgb", [239, 234, 223]),
    base: rgbOf(cs, "--base-rgb", [243, 239, 230]),
  };
  return { ...pal, heal: pal.vio };
}

export function rgba(c: RGB, a: number): string {
  return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (+a).toFixed(3) + ")";
}

export function hexOf(c: RGB): string {
  return "#" + c.map((v) => ("0" + Math.round(v).toString(16)).slice(-2)).join("");
}

export function cl(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}

export function easeOut3(t: number): number {
  return 1 - Math.pow(1 - cl(t, 0, 1), 3);
}

export const reducedMotion = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isMob = (): boolean => matchMedia("(max-width: 767px)").matches;

/** Symboles du bruit machine (mur de texte, mur de la section 2). */
export const SYM = "<>/\\{}[]#$%&@*+=~^|";
export const SEPS = ["  ", " · ", " / ", " -> ", " :: ", " { ", " } ", " | "];

export function sym(n: number): string {
  let s = "";
  for (let i = 0; i < n; i++) s += SYM[(Math.random() * SYM.length) | 0];
  return s;
}

/** Fragments vrais et neutres tirés de la page (noms de tâches, titres des agents). */
export function fragments(root: ParentNode): string[] {
  const out: string[] = [];
  root.querySelectorAll('.qcard input[name="tache"]').forEach((inp) => {
    const t = (inp.closest("label")?.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (t && t.length < 44) out.push(t);
  });
  const lead = root.querySelector(".pain .lead");
  if (lead)
    (lead.textContent || "").split(/[,:]/).forEach((p) => {
      p = p.replace(/\s+/g, " ").trim();
      if (p.length > 6 && p.length < 44) out.push(p.toLowerCase());
    });
  root.querySelectorAll(".agent h3").forEach((h) => {
    out.push((h.textContent || "").replace(/\s+/g, " ").trim().toLowerCase());
  });
  return out.length ? Array.from(new Set(out)) : ["agent"];
}
