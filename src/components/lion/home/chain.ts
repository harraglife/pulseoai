/**
 * Schéma « Comment ça marche ? » parcouru par un jeton (SVG construit ici, décoratif, sans texte :
 * les numéros d'étape sont des span vides dont le texte vient de CSS content).
 * Horizontal au-delà de 700 px de large, vertical en dessous. Construit à l'approche de la section (fx.ts) ;
 * boucle arrêtée hors écran et onglet caché ; immobile en mouvement réduit.
 */
import { cl } from "./palette";
import { visLoop } from "./sched";

const NS = "http://www.w3.org/2000/svg";
function el(tag: string, attrs: Record<string, string | number>, parent?: Element): SVGElement {
  const e = document.createElementNS(NS, tag) as SVGElement;
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (parent) parent.appendChild(e);
  return e;
}

const ICO: Record<string, string[]> = {
  chat: [".#####.", "#.....#", "#.#.#.#", "#.....#", ".##.##.", "...#...", "......."],
  pencil: ["......#", ".....##", "....###", "...###.", "..###..", ".###...", "##....."],
  plug: [".#...#.", ".#...#.", "#######", "#######", ".#####.", "..###..", "...#..."],
  eye: [".......", "..###..", ".#...#.", "#..#..#", ".#...#.", "..###..", "......."],
  person: ["..###..", "..###..", ".......", ".#####.", "#######", "#######", "......."],
  plus: ["...#...", "...#...", "...#...", "#######", "...#...", "...#...", "...#..."],
  mail: [".......", "#######", "##...##", "#.#.#.#", "#..#..#", "#.....#", "#######"],
  phone: ["##.....", "###....", ".##....", "..##...", "...##..", "....###", ".....##"],
  doc: ["####...", "#..##..", "#...##.", "#.###.#", "#.....#", "#.###.#", "#######"],
  agenda: [".#...#.", "#######", "#.....#", "#.#.#.#", "#.....#", "#.#.#.#", "#######"],
};

/** lut : points du parcours tous les STEP (x, y), relevés une seule fois, au premier passage du jeton */
type Route = { p: SVGPathElement; len: number; lut: Float32Array };
const STEP = 4;
type Pt = { x: number; y: number };

function gridPt(r: Route, k: number): Pt {
  const i = 2 * k;
  if (Number.isNaN(r.lut[i])) {
    const q = r.p.getPointAtLength(Math.min(k * STEP, r.len));
    r.lut[i] = q.x;
    r.lut[i + 1] = q.y;
  }
  return { x: r.lut[i], y: r.lut[i + 1] };
}
/** point à l'abscisse s : interpolé entre deux points relevés (écart au tracé exact bien inférieur au pixel) */
function ptAt(r: Route, s: number): Pt {
  const f = Math.max(0, Math.min(s, r.len)) / STEP, k = Math.floor(f), t = f - k;
  const a = gridPt(r, k);
  if (t < 1e-6) return a;
  const b = gridPt(r, k + 1);
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

export function initChain(host: HTMLElement, RM: boolean): () => void {
  let svg: SVGElement | null = null;
  let tiles: SVGElement[] = [], srcs: SVGElement[] = [], routes: Route[] = [], trail: SVGElement[] = [], stops: number[] = [];
  let med: SVGElement | null = null, tok: SVGElement | null = null, tokHead: SVGElement | null = null, tokCheck: SVGElement | null = null;
  let vertical = false, medAt = 0, dead = false;
  const cyc = { t: 0, route: 0, paused: 0, checked: false, pausedOnce: false };
  const timers = new Set<number>();

  function icon(parent: Element, name: string, cx: number, cy: number, size: number) {
    const g = el("g", { class: "ico", transform: "translate(" + (cx - size / 2) + " " + (cy - size / 2) + ") scale(" + size / 7 + ")" }, parent);
    ICO[name].forEach((row, r) => {
      for (let k = 0; k < 7; k++) if (row[k] === "#") el("rect", { x: k, y: r, width: 1.04, height: 1.04 }, g);
    });
    return g;
  }
  function build() {
    vertical = host.clientWidth < 700;
    host.innerHTML = "";
    tiles = []; srcs = []; routes = []; trail = [];
    let vb: string;
    let L: {
      tiles: number[][]; med: number[]; plus: number[]; src: number[][]; main: string; bump: string; dash: string; after: string;
      route: (y?: number) => string; num: (i: number, x: number, y: number) => number[];
      /** abscisses curvilignes, sur le parcours de la première source, des points les plus proches des tuiles
       *  et du médaillon (constantes : le tracé est fixe ; relevées une fois au balayage fin, pas de 4) */
      at: number[]; medAt: number;
    };
    if (!vertical) {
      vb = "0 0 1120 300";
      L = {
        tiles: [[232, 150], [432, 150], [632, 150], [912, 150]], med: [772, 62], plus: [560, 272],
        src: [70, 110, 150, 190, 230].map((y) => [20, y]),
        main: "M200 150 H 664", bump: "M664 150 C 704 150, 712 62, 772 62 C 832 62, 840 150, 880 150", dash: "M664 150 H 880",
        after: "M944 150 H 1040 C 1070 150, 1082 162, 1082 192 V 240 C 1082 262, 1070 272, 1046 272 H 94 C 66 272, 58 262, 58 240 V 248",
        route: (y) => "M40 " + y + " C 120 " + y + ", 118 150, 200 150 H 664 C 704 150, 712 62, 772 62 C 832 62, 840 150, 880 150 H 1040 C 1070 150, 1082 162, 1082 192 V 240 C 1082 262, 1070 272, 1046 272 H 94 C 66 272, 58 262, 58 252",
        num: (i, x, y) => [x, y + 56],
        at: [216, 416, 616, 972], medAt: 796,
      };
    } else {
      vb = "0 0 340 700";
      L = {
        tiles: [[64, 70], [64, 200], [64, 330], [64, 530]], med: [190, 430], plus: [300, 360], src: [],
        main: "M64 0 V 362", bump: "M64 362 C 64 400, 190 384, 190 430 C 190 476, 64 460, 64 498", dash: "M64 362 V 498",
        after: "M64 562 V 620 C 64 650, 80 664, 110 664 H 270 C 296 664, 304 650, 304 620 V 60 C 304 34, 296 20, 270 20 H 120",
        route: () => "M64 0 V 362 C 64 400, 190 384, 190 430 C 190 476, 64 460, 64 498 V 620 C 64 650, 80 664, 110 664 H 270 C 296 664, 304 650, 304 620 V 60 C 304 34, 296 20, 270 20 H 120",
        num: (i, x, y) => [x + 52, y + 5],
        at: [68, 200, 328, 700], medAt: 516,
      };
    }
    const boxEl = document.createElement("div");
    boxEl.className = "chain__box";
    host.appendChild(boxEl);
    svg = el("svg", { viewBox: vb, "aria-hidden": "true", focusable: "false" }, boxEl);
    if (!vertical) L.src.forEach((s) => el("path", { class: "c-soft", d: "M40 " + s[1] + " C 120 " + s[1] + ", 118 150, 200 150" }, svg as Element));
    el("path", { class: "c-line", d: L.main }, svg);
    el("path", { class: "c-line", d: L.bump }, svg);
    el("path", { class: "c-dash", d: L.dash }, svg);
    el("path", { class: "c-soft", d: L.after }, svg);
    if (!vertical) el("path", { class: "c-soft", d: "M52 260 L58 250 L64 260" }, svg);
    else el("path", { class: "c-soft", d: "M128 14 L120 20 L128 26" }, svg);
    const names = ["mail", "phone", "chat", "doc", "agenda"];
    L.src.forEach((s, i) => {
      const g = el("g", { class: "src" }, svg as Element);
      el("rect", { class: "b", x: s[0] - 20 + 0.5, y: s[1] - 14 + 0.5, width: 40, height: 28, rx: 7 }, g);
      icon(g, names[i], s[0], s[1], 14);
      srcs.push(g);
    });
    const tn = ["chat", "pencil", "plug", "eye"];
    const vbw = vertical ? 340 : 1120, vbh = vertical ? 700 : 300;
    L.tiles.forEach((pt, i) => {
      const g = el("g", { class: "tile" }, svg as Element);
      el("rect", { class: "ring", x: pt[0] - 35, y: pt[1] - 35, width: 70, height: 70, rx: 19 }, g);
      el("rect", { class: "bg", x: pt[0] - 32, y: pt[1] - 32, width: 64, height: 64, rx: 16 }, g);
      icon(g, tn[i], pt[0], pt[1], 24);
      // numéro d'étape : CSS content (aucun texte dans le SVG ni dans le HTML)
      const np = L.num(i, pt[0], pt[1]);
      const lab = document.createElement("span");
      lab.className = "chain__n" + (vertical ? " chain__n--v" : "");
      lab.setAttribute("aria-hidden", "true");
      lab.setAttribute("data-n", "0" + (i + 1));
      lab.style.left = (np[0] / vbw) * 100 + "%";
      lab.style.top = (np[1] / vbh) * 100 + "%";
      boxEl.appendChild(lab);
      tiles.push(g);
      g.addEventListener("mouseenter", () => svg?.classList.add("chain-dim"));
      g.addEventListener("mouseleave", () => svg?.classList.remove("chain-dim"));
    });
    med = el("g", { class: "med" }, svg);
    el("circle", { cx: L.med[0], cy: L.med[1], r: 17 }, med);
    icon(med, "person", L.med[0], L.med[1], 14);
    const pl = el("g", { class: "med" }, svg);
    el("circle", { cx: L.plus[0], cy: L.plus[1], r: 13 }, pl);
    icon(pl, "plus", L.plus[0], L.plus[1], 10);
    const rts = vertical ? [L.route()] : L.src.map((s) => L.route(s[1]));
    rts.forEach((dd) => {
      const pth = el("path", { d: dd, fill: "none", stroke: "none" }, svg as Element) as SVGPathElement;
      const len = pth.getTotalLength();
      routes.push({ p: pth, len, lut: new Float32Array(2 * (Math.ceil(len / STEP) + 2)).fill(NaN) });
    });
    // repères le long du parcours : passages des tuiles et du médaillon
    stops = L.at.slice();
    medAt = L.medAt;
    tok = el("g", { class: "token" }, svg);
    trail = [el("rect", { width: 5, height: 5, rx: 1, opacity: 0.5 }, tok), el("rect", { width: 7, height: 7, rx: 1.5, opacity: 0.75 }, tok)];
    tokHead = el("rect", { class: "tk-head", width: 12, height: 12, rx: 3 }, tok);
    tokCheck = el("path", { class: "tk-check", d: "M-3 0 L-1 2.5 L3.5 -2.5", opacity: 0 }, tok);
    tok.setAttribute("opacity", "0");
  }
  const speed = 520;
  function tick(dt: number) {
    if (!routes.length || !med || !tok || !tokHead || !tokCheck) return;
    const r = routes[cyc.route % routes.length];
    const off = vertical ? 0 : r.len - routes[0].len;
    if (cyc.paused > 0) {
      cyc.paused -= dt;
      if (cyc.paused <= 0) cyc.checked = true;
    } else cyc.t += dt * speed;
    let s = cyc.t;
    if (!cyc.checked && s >= medAt + off && cyc.paused <= 0 && !cyc.pausedOnce) {
      cyc.paused = 0.45;
      cyc.pausedOnce = true;
      s = medAt + off;
      cyc.t = s;
      med.classList.add("is-on");
    }
    if (s > r.len + 40) {
      // fin de boucle : les sources se rallument en cascade, nouveau départ
      srcs.forEach((g, i) => {
        const a = window.setTimeout(() => {
          timers.delete(a);
          if (dead) return;
          g.classList.add("is-on");
          const b = window.setTimeout(() => {
            timers.delete(b);
            g.classList.remove("is-on");
          }, 420);
          timers.add(b);
        }, i * 90);
        timers.add(a);
      });
      cyc.t = 0;
      cyc.checked = false;
      cyc.pausedOnce = false;
      cyc.route = (Math.random() * routes.length) | 0;
      med.classList.remove("is-on");
      return;
    }
    const q = ptAt(r, s);
    const a = ptAt(r, Math.min(s, r.len) - 14), b = ptAt(r, Math.min(s, r.len) - 26);
    let big = 1;
    tiles.forEach((g, i) => {
      const near = Math.abs(s - (stops[i] + off)) < 40;
      g.classList.toggle("is-on", near);
      if (i === 2 && near) big = 1.32;
    });
    const hs = 12 * big;
    tokHead.setAttribute("x", String(q.x - hs / 2));
    tokHead.setAttribute("y", String(q.y - hs / 2));
    tokHead.setAttribute("width", String(hs));
    tokHead.setAttribute("height", String(hs));
    tokCheck.setAttribute("transform", "translate(" + q.x + " " + q.y + ")");
    tokCheck.setAttribute("opacity", cyc.checked ? "1" : "0");
    trail[1].setAttribute("x", String(a.x - 3.5));
    trail[1].setAttribute("y", String(a.y - 3.5));
    trail[0].setAttribute("x", String(b.x - 2.5));
    trail[0].setAttribute("y", String(b.y - 2.5));
    tok.setAttribute("opacity", String(s > r.len - 30 ? cl((r.len + 40 - s) / 70, 0, 1) : cl(s / 40, 0, 1)));
  }
  build();
  const loop = visLoop(host, (dt) => tick(dt), { margin: "40px", autostart: !RM });
  let w0 = host.clientWidth;
  const onResize = () => {
    if (Math.abs(host.clientWidth - w0) > 30) {
      w0 = host.clientWidth;
      build();
    }
  };
  window.addEventListener("resize", onResize);
  return () => {
    dead = true;
    loop.stop();
    timers.forEach((id) => clearTimeout(id));
    window.removeEventListener("resize", onResize);
    host.innerHTML = "";
  };
}
