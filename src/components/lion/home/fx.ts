/**
 * Interactions de l'accueil sous le hero (chargées à part, après le premier affichage) :
 * mur « bruit vers ordonné », schéma parcouru par un jeton, visuels des étapes, rail / pastille / barre d'étapes /
 * filets / signe infini, carte Google, dégradé de l'appel final, halo des cartes d'agents.
 * Rien de lourd au chargement : chaque effet s'initialise seul, quand sa section approche de l'écran,
 * dans une tâche libre (sched.ts) ; ses boucles s'arrêtent hors écran et onglet caché.
 * Les révélations ([data-reveal], .px-lit, [data-stat], .viz) sont gérées par le socle (Reveal).
 * initHome() renvoie une fonction qui retire tout (navigation Next côté client).
 */
import { fragments, readPalette, reducedMotion } from "./palette";
import { idle, whenNear, type Stop } from "./sched";
import { initWall } from "./wall";
import { initChain } from "./chain";
import { initViz3, initViz4 } from "./steps";
import { initFlow } from "./flow";
import { initFlowGrad } from "./flowgrad";

function initMap(mapEl: HTMLElement): () => void {
  const fr = mapEl.querySelector("iframe");
  if (!fr) return () => {};
  // hors ligne : on ne charge rien, le fond neutre (trame et repère) reste propre
  if (navigator.onLine === false) {
    fr.removeAttribute("src");
    mapEl.classList.add("is-off");
    return () => {};
  }
  // déjà proche de l'écran (chargement possible avant ce script) : affichée tout de suite
  if (fr.getBoundingClientRect().top < innerHeight * 2) {
    mapEl.classList.add("is-ok");
    return () => {};
  }
  // sinon l'iframe apparaît en fondu à son chargement (filet : 3 s après son arrivée à l'écran)
  mapEl.classList.add("is-wait");
  let t = 0;
  const ok = () => {
    clearTimeout(t);
    mapEl.classList.remove("is-wait");
    mapEl.classList.add("is-ok");
  };
  const ko = () => mapEl.classList.add("is-off");
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    t = window.setTimeout(ok, 3000);
  });
  io.observe(mapEl);
  fr.addEventListener("load", ok);
  fr.addEventListener("error", ko);
  return () => {
    clearTimeout(t);
    io.disconnect();
    fr.removeEventListener("load", ok);
    fr.removeEventListener("error", ko);
    mapEl.classList.remove("is-wait");
  };
}

function initHalo(root: HTMLElement): () => void {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const offs: Array<() => void> = [];
  root.querySelectorAll<HTMLElement>(".agent").forEach((a) => {
    const mv = (e: PointerEvent) => {
      const r = a.getBoundingClientRect();
      a.style.setProperty("--mx", e.clientX - r.left + "px");
      a.style.setProperty("--my", e.clientY - r.top + "px");
    };
    a.addEventListener("pointermove", mv);
    offs.push(() => a.removeEventListener("pointermove", mv));
  });
  return () => offs.forEach((f) => f());
}

/** Traits animés des visuels (CSS, stroke-dashoffset) : en pause quand le visuel est hors écran. */
function initVizPause(root: HTMLElement): () => void {
  const els = root.querySelectorAll<HTMLElement>(".viz");
  if (!els.length) return () => {};
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.target as HTMLElement).classList.toggle("is-loin", !e.isIntersecting));
  }, { rootMargin: "40px" });
  els.forEach((e) => io.observe(e));
  return () => {
    io.disconnect();
    els.forEach((e) => e.classList.remove("is-loin"));
  };
}

export function initHome(root: HTMLElement): () => void {
  const RM = reducedMotion();
  const stops: Stop[] = [];
  const safe = (f: () => Stop): Stop => {
    try {
      return f();
    } catch (e) {
      if (window.console) console.info("[accueil]", (e as Error).message);
      return () => {};
    }
  };
  // effet lancé à l'approche de sa section (marge d'un écran), en tâche libre
  const near = (sel: string, init: (el: HTMLElement) => Stop, margin?: string) => {
    const el = root.querySelector<HTMLElement>(sel);
    if (el) stops.push(whenNear(el, () => safe(() => init(el)), margin));
  };

  near("[data-wall]", (el) => initWall(el, readPalette(), fragments(root), RM));
  near("[data-chain]", (el) => initChain(el, RM));
  near('[data-viz="3"]', (el) => initViz3(el, RM));
  near('[data-viz="4"]', (el) => initViz4(el, RM));
  near("[data-flow]", (el) => initFlow(el, root, RM));
  // petits réglages sans calcul lourd : au premier moment libre (le dégradé final pose seulement son
  // observateur : sa toile n'est créée qu'à 600 px de la section)
  const cancelIdle = idle(() => {
    const fg = root.querySelector<HTMLElement>("[data-flowgrad]");
    if (fg) stops.push(safe(() => initFlowGrad(fg, RM)));
    const map = root.querySelector<HTMLElement>("[data-map]");
    if (map) stops.push(safe(() => initMap(map)));
    stops.push(safe(() => initHalo(root)));
    if (!RM) stops.push(safe(() => initVizPause(root)));
  });

  return () => {
    cancelIdle();
    stops.splice(0).forEach((f) => {
      try {
        f();
      } catch {
        /* rien */
      }
    });
  };
}
