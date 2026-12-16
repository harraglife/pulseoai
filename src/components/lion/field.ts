/**
 * Champ de lettres (« mur de texte machine » du hero de la maquette 8-lion), sans dépendance.
 *
 * initField(canvas, opts) → { shock(x, y, dx?, dy?), setAlive(on), resize(), destroy() }
 *
 * - Lignes de texte machine qui défilent et grésillent (fragments neutres, dessinés dans le canvas :
 *   aucun texte dans le DOM).
 * - Vivant (setAlive(true)) : trame ordonnée cachée révélée par une lumière diagonale (10 s),
 *   loupe sous le curseur ou le doigt, réaction à la vitesse de défilement, grain qui frémit
 *   (classe grain-vif sur <html>, seulement tant que le champ est à l'écran).
 * - shock(x, y) : onde de choc qui projette le texte, puis marques pixel (coordonnées en px
 *   depuis le coin haut gauche de l'hôte, le parent du canvas par défaut).
 * - Couleurs lues dans les jetons CSS (--ink-rgb, --acc-rgb, --glow-rgb, --vio-rgb).
 * - Mouvement réduit : trame figée dessinée une fois, rien ne bouge.
 *
 * Coût (même rendu, beaucoup moins d'appels canvas) :
 * - boucle arrêtée pour de bon hors écran et onglet caché (aucun rappel d'image en attente),
 *   30 images par seconde au calme, 24 au doigt (pleine cadence seulement pendant l'onde de choc) ;
 * - chaque ligne garde en calque les caractères à l'écran (plus une marge) et n'est plus que posée à
 *   chaque image ; seul le caractère qui grésille est redessiné, la fenêtre l'est quand la ligne a
 *   glissé de 12 caractères (police à chasse fixe : un caractère = une case) ;
 * - la trame est dessinée une fois dans un calque, puis posée en un seul appel et modulée par un
 *   dégradé qui reproduit le profil de la lumière ;
 * - la réserve autour du texte de la page est un masque préparé une fois (à chaque mesure).
 * Densité de pixels plafonnée à 1,5.
 */

export type FieldOptions = {
  /** Élément qui donne la taille et le repère du champ (parent du canvas par défaut). */
  host?: HTMLElement | null;
  /** Vivant dès le départ (bandeau des pages intérieures). */
  alive?: boolean;
  /** Fragments de texte des lignes (noms de tâches neutres par défaut). */
  fragments?: string[];
  /** Sélecteur (dans l'hôte) des éléments dont les boîtes restent dégagées (maquette : mots du H1, accroche, boutons). */
  reserve?: string;
  /** Sélecteur (dans l'hôte) des éléments dont les lignes de texte restent dégagées (au plus près du texte). */
  reserveText?: string;
  /** Faire frémir le grain du site tant que le champ est vivant et à l'écran (vrai par défaut). */
  grain?: boolean;
};

export type FieldApi = {
  shock: (x: number, y: number, dx?: number, dy?: number) => void;
  setAlive: (on: boolean) => void;
  resize: () => void;
  destroy: () => void;
};

type RGB = [number, number, number];
type Row = { base: string; cur: string[]; str: string; dirty: boolean; x: number; v: number; y: number; glitch: [number, number][]; slide: number; delay: number; k0: number; ok: boolean };
type Group = { x: number; y: number; k: string[]; born: number; life: number; heal: number; cyan: boolean; dir: number };
type Part = { x: number; y: number; vx: number; vy: number; age: number; c: string };
type Box = [number, number, number, number];

const SYM = "<>/\\{}[]#$%&@*+=~^|";
const SEPS = ["  ", " · ", " / ", " -> ", " :: ", " { ", " } ", " | "];
const DEFAULT_FRAGS = [
  "prospection", "relances et devis", "service client", "appels", "e-mails", "administratif", "recrutement",
  "autre tâche", "relancer les devis", "répondre aux mêmes questions", "trier les e-mails",
  "saisir les mêmes informations", "agent ia de prospection commerciale", "agent ia commercial",
  "agent ia service client", "agent vocal ia pour entreprise", "agent ia de gestion des e-mails",
  "agent ia administratif", "agent ia de recrutement", "assistant ia du dirigeant",
];
const KINDS: Record<string, string[]> = {
  ring: ["#####", "#...#", "#...#", "#...#", "#####"],
  plus: ["..#..", "..#..", "#####", "..#..", "..#.."],
  block: [".....", ".###.", ".###.", ".###.", "....."],
  dot: ["#...#", ".....", "..#..", ".....", "#...#"],
  cross: ["#...#", ".#.#.", "..#..", ".#.#.", "#...#"],
  check: [".....", "....#", "...#.", "#.#..", ".#..."],
};
/* Réserve autour du texte : passes de marges décroissantes, chacune efface 34 % de ce qui reste */
const RESERVE_PASSES = [18, 12, 7, 3];
const RESERVE_A = 0.34;
/* Fenêtre de chaque ligne gardée en calque : les caractères à l'écran plus 12 de chaque côté */
const WIN_K = 12;

/* Grain partagé : la classe reste posée tant qu'au moins un champ la demande */
const grainWanted = new Set<object>();
function setGrain(owner: object, on: boolean) {
  if (on === grainWanted.has(owner)) return;
  if (on) grainWanted.add(owner);
  else grainWanted.delete(owner);
  document.documentElement.classList.toggle("grain-vif", grainWanted.size > 0);
}

const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const ease = (t: number) => 1 - Math.pow(1 - cl(t, 0, 1), 3);
const rnd = (n: number) => (Math.random() * n) | 0;

export function initField(canvas: HTMLCanvasElement, opts: FieldOptions = {}): FieldApi {
  const noop: FieldApi = { shock() {}, setAlive() {}, resize() {}, destroy() {} };
  const host = opts.host ?? canvas.parentElement;
  const ctx = canvas.getContext("2d");
  if (!host || !ctx) return noop;
  const hostEl: HTMLElement = host;
  const c2d: CanvasRenderingContext2D = ctx;

  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Cadence au calme : 30 images par seconde ; 24 au doigt (téléphone, tablette), la lumière et les lignes
  // y avancent de quelques pixels par image et le processeur est plus faible
  const CALM_MS = 1000 / (window.matchMedia("(pointer: coarse)").matches ? 24 : 30);
  const FRAGS = opts.fragments && opts.fragments.length ? opts.fragments : DEFAULT_FRAGS;
  const wantGrain = opts.grain !== false;
  const owner = {};

  /* Palette lue dans les jetons (une seule source de vérité) */
  const css = getComputedStyle(document.documentElement);
  const rgbOf = (name: string, d: RGB): RGB => {
    const v = css.getPropertyValue(name).trim().split(",").map(Number);
    return v.length === 3 && !v.some(isNaN) ? [v[0], v[1], v[2]] : d;
  };
  const PAL = {
    ink: rgbOf("--ink-rgb", [21, 23, 31]),
    acc: rgbOf("--acc-rgb", [37, 71, 208]),
    glow: rgbOf("--glow-rgb", [78, 96, 250]),
    vio: rgbOf("--vio-rgb", [86, 48, 198]),
  };
  const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${(+a).toFixed(3)})`;
  const hexOf = (c: RGB) => "#" + c.map((v) => ("0" + Math.round(v).toString(16)).slice(-2)).join("");
  const KF = 1.12; // teinte claire : encre un peu plus présente
  const INK = hexOf(PAL.ink), ACC = hexOf(PAL.acc), GLOW = hexOf(PAL.glow), HEAL = hexOf(PAL.vio);
  // police des lignes : relue à chaque recalcul (Geist Mono n'est activée qu'après le chargement de la page)
  const monoFont = () => `12px ${getComputedStyle(document.documentElement).getPropertyValue("--f-mono").trim() || "ui-monospace, monospace"}`;
  let FONT = monoFont();

  let W = 0, H = 0, dpr = 1, cw = 7.2, t = 0;
  const ROW = 19, CELL = 19, R = 96, BAND = 190;
  let rows: Row[] = [];
  let mode: "text" | "calm" | "boom" | "marks" = "text";
  let boom: { x: number; y: number; dx: number; dy: number; t0: number; r: number } | null = null;
  const parts: Part[] = [];
  let marks: Group[] = [];
  let textA = 1, marksA = 0;
  let reserve: Box[] = [];
  let reserveKey = "";
  let sprites: Record<string, HTMLCanvasElement> = {};
  let lens = !!opts.alive, lz = 0, sOff = 0, sv = 0, svT = 0, sy0 = window.scrollY, st0 = 0;
  const ptr = { cx: -9999, cy: -9999, x: -9999, y: -9999, a: 0, at: -10, touch: false };
  let visible = true, hidden = document.hidden, dead = false;
  let raf = 0, tmo = 0, lastDraw = 0;

  /* Calques préparés : trame (toutes les cases, opaques), masque de la réserve, dégradé de la lumière */
  let lattice: HTMLCanvasElement | null = null;
  let latticeOx = 0; // décalage (px réels) de l'origine du champ dans le calque de trame
  let clipEven: Path2D | null = null, clipOdd: Path2D | null = null;
  let mask: HTMLCanvasElement | null = null;
  let maskX = 0, maskY = 0; // position (px réels) du masque dans le canvas
  let bandGrad: CanvasGradient | null = null;
  let atlas: HTMLCanvasElement | null = null, actx: CanvasRenderingContext2D | null = null;
  let nwin = 0; // caractères par fenêtre de ligne

  const sym = (n: number) => { let s = ""; for (let i = 0; i < n; i++) s += SYM[rnd(SYM.length)]; return s; };
  const layer = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };

  function sprite(kind: string, color: string) {
    const key = kind + color;
    if (sprites[key]) return sprites[key];
    const c = document.createElement("canvas"), s = 2 * dpr;
    c.width = c.height = Math.ceil(5 * s);
    const x = c.getContext("2d");
    if (x) {
      x.fillStyle = color;
      KINDS[kind].forEach((row, r) => { for (let k = 0; k < 5; k++) if (row[k] === "#") x.fillRect(Math.round(k * s), Math.round(r * s), Math.ceil(s), Math.ceil(s)); });
    }
    return (sprites[key] = c);
  }

  function makeRow(i: number): Row {
    let s = "";
    const need = Math.ceil((W / cw) * 1.5) + 30;
    while (s.length < need) {
      s += Math.random() < 0.58 ? FRAGS[rnd(FRAGS.length)] : sym(2 + rnd(6));
      s += SEPS[rnd(SEPS.length)];
    }
    return { base: s, cur: s.split(""), str: s, dirty: false, x: -Math.random() * s.length * cw, v: 7 + Math.random() * 15, y: i * ROW + 14, glitch: [], slide: 0, delay: 0, k0: 0, ok: false };
  }

  /* Trame : toutes les cases dessinées une fois, à leur position exacte (mêmes pixels qu'un dessin direct) */
  function buildLattice() {
    lattice = null; clipEven = clipOdd = null;
    if (RM || !lens) return; // jamais visible en mouvement réduit ; préparée au premier setAlive(true) sinon
    latticeOx = Math.round(CELL * dpr);
    const cols = Math.ceil(W / CELL) + 2, nr = Math.ceil(H / CELL) + 1;
    const c = layer(Math.round(W * dpr) + 2 * latticeOx, Math.round(H * dpr));
    const x = c.getContext("2d");
    if (!x) return;
    x.setTransform(dpr, 0, 0, dpr, latticeOx, 0);
    x.fillStyle = INK;
    // cases de la trame au repos (décalage nul), une colonne de plus de chaque côté pour le glissement
    for (let j = 0; j <= nr; j++) {
      const y = j * CELL + 10;
      for (let i = -1; i <= cols + 1; i++) x.fillRect(3 - CELL + i * CELL - 1, y - 1, 2, 2);
    }
    lattice = c;
    // bandes horizontales des lignes paires et impaires (en px réels), pour le glissement en sens alternés
    clipEven = new Path2D(); clipOdd = new Path2D();
    for (let j = 0; j <= nr; j++) {
      const y0 = Math.floor((j * CELL + 10 - CELL / 2) * dpr), y1 = Math.floor((j * CELL + 10 + CELL / 2) * dpr);
      (j % 2 ? clipOdd : clipEven).rect(0, y0, canvas.width, y1 - y0);
    }
    // profil de la lumière (1 - d²) sur ±190 px, le long de la diagonale x + 0,4 y
    const k = (2 * BAND) / 1.16;
    const g = c2d.createLinearGradient(-BAND, 0, -BAND + k, 0.4 * k);
    for (let s = 0; s <= 16; s++) {
      const q = s / 16, b = 1 - (2 * q - 1) * (2 * q - 1);
      g.addColorStop(q, rgba(PAL.ink, b * 0.2 * KF));
    }
    bandGrad = g;
  }

  /* Masque de la réserve, préparé à chaque mesure qui change (même effacement que les passes successives) */
  function buildMask() {
    mask = null;
    if (!reserve.length) return;
    const m = RESERVE_PASSES[0];
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const q of reserve) { x0 = Math.min(x0, q[0] - m); y0 = Math.min(y0, q[1] - m); x1 = Math.max(x1, q[0] + q[2] + m); y1 = Math.max(y1, q[1] + q[3] + m); }
    x0 = Math.max(x0, -m); y0 = Math.max(y0, -m); x1 = Math.min(x1, W + m); y1 = Math.min(y1, H + m);
    if (x1 <= x0 || y1 <= y0) return;
    maskX = Math.floor(x0 * dpr); maskY = Math.floor(y0 * dpr);
    const c = layer(Math.ceil(x1 * dpr) - maskX + 1, Math.ceil(y1 * dpr) - maskY + 1);
    const x = c.getContext("2d");
    if (!x) return;
    x.setTransform(dpr, 0, 0, dpr, -maskX, -maskY);
    x.fillStyle = `rgba(0,0,0,${RESERVE_A})`;
    for (const p of RESERVE_PASSES) for (const q of reserve) x.fillRect(q[0] - p, q[1] - p, q[2] + 2 * p, q[3] + 2 * p);
    mask = c;
  }

  function measure() {
    const hr = hostEl.getBoundingClientRect();
    const next: Box[] = [];
    const push = (rs: DOMRectList) => {
      for (let i = 0; i < rs.length; i++) if (rs[i].width > 0 && rs[i].height > 0) next.push([rs[i].left - hr.left, rs[i].top - hr.top, rs[i].width, rs[i].height]);
    };
    if (opts.reserve) hostEl.querySelectorAll(opts.reserve).forEach((e) => push(e.getClientRects()));
    if (opts.reserveText) {
      const range = document.createRange();
      hostEl.querySelectorAll(opts.reserveText).forEach((e) => { range.selectNodeContents(e); push(range.getClientRects()); });
      range.detach?.();
    }
    const key = next.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(";") + "|" + W + "x" + H + "@" + dpr;
    if (key === reserveKey) return;
    reserveKey = key;
    reserve = next;
    buildMask();
  }

  function resize(force?: boolean) {
    if (dead) return;
    const r = hostEl.getBoundingClientRect();
    const nd = Math.min(window.devicePixelRatio || 1, 1.5);
    const nW = Math.round(r.width), nH = Math.round(r.height);
    if (force !== true && nW === W && nH === H && nd === dpr && rows.length) { measure(); if (RM) frame(0); return; }
    dpr = nd; W = nW; H = nH;
    FONT = monoFont();
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2d.font = FONT;
    cw = c2d.measureText("MMMMMMMMMM").width / 10 || 7.2;
    rows = [];
    const n = Math.ceil(H / ROW) + 1;
    for (let i = 0; i < n; i++) rows.push(makeRow(i));
    sprites = {};
    reserveKey = "";
    buildAtlas();
    buildLattice();
    measure();
    if (RM) frame(0);
  }

  /* bande de lumière diagonale qui traverse le champ en ~10 s */
  const bandC = () => { const ph = (t % 10) / 10; return -W * 0.45 + ph * (W * 1.9); };
  const bandX = (y: number) => bandC() - y * 0.4;
  const band = (x: number, y: number) => { const d = Math.abs(x - bandX(y)) / BAND; return d >= 1 ? 0 : 1 - d * d; };

  /* Calque des lignes : même hauteur que le canvas (chaque ligne à sa place), largeur d'une fenêtre */
  function buildAtlas() {
    nwin = Math.ceil(W / cw) + 2 * WIN_K + 3;
    atlas = layer(Math.ceil(nwin * cw * dpr) + 2, canvas.height);
    actx = atlas.getContext("2d");
    if (actx) { actx.setTransform(dpr, 0, 0, dpr, 0, 0); actx.font = FONT; actx.textBaseline = "alphabetic"; actx.fillStyle = INK; }
  }
  /* bande (px réels) d'une ligne : du haut de sa case au haut de la suivante */
  const rowTop = (i: number) => Math.floor((i * ROW + 1) * dpr);
  /* caractère de rang u (deux copies de la ligne bout à bout, comme le dessin d'origine) */
  const chars = (r: Row, u0: number, u1: number) => {
    const len = r.cur.length, a = Math.max(0, u0), b = Math.min(2 * len, u1);
    if (b <= a) return { s: "", from: a };
    if (r.dirty) { r.str = r.cur.join(""); r.dirty = false; }
    let s = "";
    for (let u = a; u < b;) { const k = u % len, n = Math.min(b - u, len - k); s += r.str.substring(k, k + n); u += n; }
    return { s, from: a };
  };
  /* dessine dans le calque la fenêtre de la ligne i à partir du rang k0 */
  function renderWindow(i: number, r: Row, k0: number) {
    if (!actx || !atlas) return;
    const y0 = rowTop(i), y1 = rowTop(i + 1);
    actx.save(); actx.setTransform(1, 0, 0, 1, 0, 0); actx.clearRect(0, y0, atlas.width, y1 - y0); actx.restore();
    const { s, from } = chars(r, k0, k0 + nwin);
    if (s) actx.fillText(s, (from - k0) * cw, r.y);
    r.k0 = k0; r.ok = true;
  }
  /* redessine dans le calque la case du rang u (avec ses voisins, découpés à la case : mêmes pixels) */
  function renderCell(i: number, r: Row, u: number) {
    if (!actx) return;
    const j = u - r.k0;
    if (j < 0 || j >= nwin) return;
    const x0 = Math.floor(j * cw * dpr), x1 = Math.ceil((j + 1) * cw * dpr), y0 = rowTop(i), y1 = rowTop(i + 1);
    actx.save();
    actx.setTransform(1, 0, 0, 1, 0, 0);
    actx.clearRect(x0, y0, x1 - x0, y1 - y0);
    actx.beginPath(); actx.rect(x0, y0, x1 - x0, y1 - y0); actx.clip();
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { s, from } = chars(r, u - 1, u + 2);
    if (s) actx.fillText(s, (from - r.k0) * cw, r.y);
    actx.restore();
  }

  /* Lignes : chaque ligne est posée depuis sa fenêtre en calque (police à chasse fixe : position = rang x chasse).
     Toutes les mises à jour du calque d'abord, puis toutes les poses : une seule copie du calque par image. */
  const drawList: number[] = [];
  function drawRows(dt: number) {
    drawList.length = 0;
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (!RM) r.x -= r.v * dt;
      const len = r.cur.length, wpx = len * cw;
      if (r.x < -wpx) { r.x += wpx; r.k0 -= len; }
      // grésillement : un caractère remplacé par un symbole, puis rendu
      let k1 = -1, k2 = -1, kn = 0;
      if (!RM && Math.random() < 0.6 / 6) { const k = rnd(len); r.glitch.push([k, t + 0.25 + Math.random() * 0.7]); r.cur[k] = SYM[rnd(SYM.length)]; r.dirty = true; k1 = k; kn++; }
      for (let gi = r.glitch.length - 1; gi >= 0; gi--) if (r.glitch[gi][1] < t) { const k = r.glitch[gi][0]; r.cur[k] = r.base[k]; r.glitch.splice(gi, 1); r.dirty = true; if (kn++ === 0) k1 = k; else if (kn === 2) k2 = k; else r.ok = false; }
      let a = (0.12 + 0.05 * Math.sin(r.y * 0.011 + t * 0.5)) * textA * KF;
      let sl = 0;
      if (r.slide > 0) { r.delay -= dt; if (r.delay <= 0) r.slide = Math.max(0, r.slide - dt * 1.6); sl = -ease(r.slide) * 140; a *= 1 - r.slide; }
      if (a < 0.004) { if (kn) r.ok = false; continue; }
      // vivant : les lignes glissent en sens alternés selon la vitesse de défilement
      const x0 = r.x + sl + (i % 2 ? 1 : -1) * sOff;
      const v0 = Math.max(0, Math.floor(-x0 / cw) - 1), v1 = Math.min(2 * len, Math.ceil((W - x0) / cw) + 1);
      if (v1 <= v0) { if (kn) r.ok = false; continue; }
      if (!r.ok || v0 < r.k0 || v1 > r.k0 + nwin) renderWindow(i, r, Math.max(0, v0 - WIN_K));
      else if (kn) {
        for (const k of [k1, k2]) if (k >= 0) { renderCell(i, r, k); renderCell(i, r, k + len); }
      }
      drawList.push(i, a, Math.round((x0 + r.k0 * cw) * dpr));
    }
    if (!atlas || !drawList.length) return;
    c2d.save();
    c2d.setTransform(1, 0, 0, 1, 0, 0);
    for (let n = 0; n < drawList.length; n += 3) {
      const i = drawList[n], y0 = rowTop(i), h = rowTop(i + 1) - y0;
      c2d.globalAlpha = drawList[n + 1];
      c2d.drawImage(atlas, 0, y0, atlas.width, h, drawList[n + 2], y0, atlas.width, h);
    }
    c2d.restore();
  }

  /* trame ordonnée cachée : la lumière la révèle en passant (calque + dégradé), la loupe l'agrandit et l'éclaire */
  function drawLattice() {
    if (lz < 0.01) return;
    const lp = lz * ptr.a;
    if (!lattice || !bandGrad || !clipEven || !clipOdd) { drawLatticeDots(); return; }
    // 1. cases sous la bande de lumière (le calque est posé seul : le canvas vient d'être effacé)
    c2d.save();
    c2d.setTransform(1, 0, 0, 1, 0, 0);
    const sh = sOff * dpr;
    if (Math.abs(sh) < 0.01) c2d.drawImage(lattice, -latticeOx, 0);
    else {
      c2d.save(); c2d.clip(clipEven); c2d.drawImage(lattice, -latticeOx - sh, 0); c2d.restore();
      c2d.save(); c2d.clip(clipOdd); c2d.drawImage(lattice, -latticeOx + sh, 0); c2d.restore();
    }
    // 2. intensité : profil de la lumière, à l'échelle de l'apparition
    c2d.globalCompositeOperation = "destination-in";
    c2d.globalAlpha = lz;
    const c = bandC();
    c2d.setTransform(dpr, 0, 0, dpr, c * dpr, 0);
    c2d.fillStyle = bandGrad;
    c2d.fillRect(-c - 2, -2, W + 4, H + 4);
    // 3. sous la loupe, les cases sont dessinées par la loupe
    if (lp > 0.02) {
      c2d.globalCompositeOperation = "destination-out";
      c2d.globalAlpha = 1;
      c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      c2d.beginPath(); c2d.arc(ptr.x, ptr.y, R, 0, Math.PI * 2); c2d.fill();
    }
    c2d.restore();
  }

  /* Repli case par case (pendant l'onde de choc, où la trame passe par-dessus le texte projeté) */
  function drawLatticeDots() {
    const cols = Math.ceil(W / CELL) + 2, nr = Math.ceil(H / CELL) + 1, lp = lz * ptr.a, R2 = R * R;
    for (let j = 0; j < nr; j++) {
      const y = j * CELL + 10, off = (j % 2 ? 1 : -1) * sOff, x0 = (((off % CELL) + CELL) % CELL) + 3 - CELL;
      const bx = bandX(y), i0 = Math.max(0, Math.floor((bx - BAND - x0) / CELL)), i1 = Math.min(cols, Math.ceil((bx + BAND - x0) / CELL));
      for (let i = i0; i <= i1; i++) {
        const x = x0 + i * CELL, b = band(x, y);
        if (b <= 0) continue;
        const dx = x - ptr.x, dy = y - ptr.y;
        if (lp > 0.02 && dx * dx + dy * dy < R2) continue; // dessiné par la loupe
        c2d.fillStyle = rgba(PAL.ink, b * 0.2 * lz * KF);
        c2d.fillRect(x - 1, y - 1, 2, 2);
      }
    }
  }

  function drawLens() {
    const lp = lz * ptr.a;
    if (lz < 0.01 || lp <= 0.02) return;
    const cols = Math.ceil(W / CELL) + 2, nr = Math.ceil(H / CELL) + 1;
    const jy0 = Math.max(0, Math.floor((ptr.y - R - 10) / CELL)), jy1 = Math.min(nr, Math.ceil((ptr.y + R - 10) / CELL));
    for (let j = jy0; j <= jy1; j++) {
      const y = j * CELL + 10, off = (j % 2 ? 1 : -1) * sOff, x0 = (((off % CELL) + CELL) % CELL) + 3 - CELL;
      const ix0 = Math.max(0, Math.floor((ptr.x - R - x0) / CELL)), ix1 = Math.min(cols, Math.ceil((ptr.x + R - x0) / CELL));
      for (let i = ix0; i <= ix1; i++) {
        const x = x0 + i * CELL, dx = x - ptr.x, dy = y - ptr.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d >= R) continue;
        const q = 1 - d / R, push = q * (1 - q) * R * 0.5 * lp, ux = d > 0.5 ? dx / d : 0, uy = d > 0.5 ? dy / d : 0;
        const sz = 2 + 2.6 * q * q * lp, al = (0.1 + 0.62 * q * q) * lp;
        c2d.fillStyle = rgba(q > 0.35 ? PAL.acc : PAL.ink, al);
        c2d.fillRect(x + ux * push - sz / 2, y + uy * push - sz / 2, sz, sz);
      }
    }
  }

  function newGroup(cx: number | null, cy: number | null, wave: boolean): Group {
    const kinds = ["ring", "plus", "block", "dot", "cross"];
    const len = 2 + rnd(6), arr: string[] = [];
    for (let i = 0; i < len; i++) arr.push(kinds[rnd(kinds.length)]);
    const x = Math.random() * W, y = Math.round(Math.random() * (H / ROW)) * ROW + 6;
    const d = cx != null && cy != null ? Math.hypot(x - cx, y - cy) : 0;
    return { x, y, k: arr, born: t + (wave ? d / 1700 + 0.25 : Math.random() * 0.6), life: 5 + Math.random() * 5, heal: Math.random() < 0.3 ? rnd(len) : -1, cyan: Math.random() < 0.4, dir: Math.random() < 0.5 ? -1 : 1 };
  }
  function spawnMarks(cx: number, cy: number) {
    marks = [];
    const n = Math.round(cl(((W * H) / (1440 * 900)) * 46, 18, 72));
    for (let i = 0; i < n; i++) marks.push(newGroup(cx, cy, true));
  }
  function drawMarks() {
    const s = 2, step = 5 * s + 8, lp = lz * ptr.a, RL = R * 1.15;
    for (let i = 0; i < marks.length; i++) {
      const g = marks[i], age = t - g.born;
      if (age < 0) continue;
      if (age > g.life) { marks[i] = newGroup(null, null, false); continue; }
      const a = Math.min(1, age / 0.3) * Math.min(1, (g.life - age) / 0.6) * marksA;
      if (a < 0.01) continue;
      const w = g.k.length * step;
      if (g.x + w > W) g.x = W - w - 8;
      const gx = g.x + g.dir * sOff * 0.8;
      for (let k = 0; k < g.k.length; k++) {
        let kind = g.k[k], col = g.cyan ? ACC : INK, ha = 0;
        if (k === g.heal) { kind = age > 1.6 ? "check" : "cross"; col = age > 1.6 ? GLOW : HEAL; ha = age > 1.6 ? Math.max(0, 1 - (age - 1.6) / 0.5) : 0; }
        let x = gx + k * step, y = g.y, sz = 10, lift = 0;
        if (lz > 0.01) lift = band(x, y) * 0.5 * lz;
        if (lp > 0.02) {
          const dx = x + 5 - ptr.x, dy = y + 5 - ptr.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < RL) {
            const q = 1 - d / RL, push = q * (1 - q) * RL * 0.45 * lp;
            x += (d > 0.5 ? dx / d : 0) * push; y += (d > 0.5 ? dy / d : 0) * push;
            sz = 10 + 6 * q * q * lp; lift += q * q * 1.1 * lp;
            if (q > 0.3 && k !== g.heal) col = ACC;
          }
        }
        c2d.globalAlpha = Math.min(1, a * (g.cyan ? 0.55 : 0.34) * KF * (1 + lift) + ha * 0.5);
        c2d.drawImage(sprite(kind, col), x - (sz - 10) / 2, y - (sz - 10) / 2, sz, sz);
        if (k < g.k.length - 1) { c2d.fillStyle = col; c2d.fillRect(x + 12.5, y + 3, 1.6, 1.6); c2d.fillRect(x + 12.5, y + 6.4, 1.6, 1.6); }
      }
      c2d.globalAlpha = 1;
    }
  }
  function drawParts(dt: number) {
    c2d.font = FONT;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt;
      if (p.age > 0.75) { parts.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(0.18, dt); p.vy *= Math.pow(0.18, dt);
      const a = (1 - p.age / 0.75) * 0.8;
      c2d.fillStyle = p.age < 0.14 ? rgba(PAL.acc, a) : rgba(PAL.ink, a * 0.7);
      c2d.fillText(p.c, p.x, p.y);
    }
  }

  function frame(dt: number) {
    t += dt;
    // vivant : apparition progressive, position du pointeur, vitesse de défilement
    lz += ((lens && !RM ? 1 : 0) - lz) * (1 - Math.exp(-dt * 2));
    if (lz > 0.005) {
      if (!lattice && !RM) buildLattice();
      // position de l'hôte lue seulement si le pointeur a bougé récemment (aucune mise en page forcée au repos)
      if (t - ptr.at < 8 || ptr.a > 0.001) {
        const hr = hostEl.getBoundingClientRect();
        ptr.x = ptr.cx - hr.left; ptr.y = ptr.cy - hr.top;
      }
      const inside = ptr.x > -R && ptr.y > -R && ptr.x < W + R && ptr.y < H + R;
      const actT = inside && (ptr.touch ? t - ptr.at < 1.6 : t - ptr.at < 8) ? 1 : 0;
      ptr.a += (actT - ptr.a) * (1 - Math.exp(-dt * (actT ? 7 : 2.2)));
      svT *= Math.exp(-dt * 6);
      sv += (svT - sv) * (1 - Math.exp(-dt * 8));
      sOff = cl(sv * 0.012, -18, 18) * lz;
    }
    c2d.clearRect(0, 0, W, H);
    if (mode === "text" || mode === "calm") { textA = Math.min(1, textA + dt * 2); marksA = Math.max(0, marksA - dt * 2.5); }
    if (mode === "marks") { textA = 0; marksA = Math.min(1, marksA + dt * 2); }
    // la trame lumineuse est posée la première (canvas vide), sauf pendant l'onde qui découpe le texte
    if (!boom) drawLattice();
    if (textA > 0.01) drawRows(dt);
    if (boom) {
      const age = t - boom.t0, R0b = boom.r, Rb = age * 1700;
      // le texte touché par l'onde est projeté
      if (Rb > R0b) {
        const nsp = Math.min(260, (Rb * Rb - R0b * R0b) * 0.0009);
        for (let i = 0; i < nsp && parts.length < 1400; i++) {
          const an = Math.random() * Math.PI * 2, rr = R0b + Math.random() * (Rb - R0b);
          const x = boom.x + Math.cos(an) * rr, y = boom.y + Math.sin(an) * rr;
          if (x < 0 || y < 0 || x > W || y > H) continue;
          const sp = 260 + Math.random() * 760, bias = Math.random() * 520;
          parts.push({ x, y, vx: Math.cos(an) * sp + boom.dx * bias, vy: Math.sin(an) * sp + boom.dy * bias, age: 0, c: Math.random() < 0.5 ? SYM[rnd(SYM.length)] : "abcdefghijklmnopqrstuvwxyz"[rnd(26)] });
        }
        boom.r = Rb;
      }
      if (textA > 0.01) {
        c2d.save(); c2d.globalCompositeOperation = "destination-out";
        c2d.beginPath(); c2d.arc(boom.x, boom.y, Math.max(0, Rb), 0, Math.PI * 2); c2d.fill(); c2d.restore();
      }
      if (lz >= 0.01) drawLatticeDots();
      if (Rb > Math.hypot(W, H) * 1.05) { boom = null; mode = "marks"; }
    }
    drawLens();
    if (marksA > 0.01) drawMarks();
    if (parts.length) drawParts(dt);
    // réserve autour du texte de la page (masque préparé à la mesure)
    if (mask) {
      c2d.save();
      c2d.setTransform(1, 0, 0, 1, 0, 0);
      c2d.globalCompositeOperation = "destination-out";
      c2d.drawImage(mask, maskX, maskY);
      c2d.restore();
    }
  }

  /* Boucle : 30 i/s au calme (24 au doigt), pleine cadence pendant l'onde ; arrêtée hors écran et onglet caché */
  const running = () => !dead && !RM && visible && !hidden;
  function schedule() {
    if (raf || tmo || !running()) return;
    if (boom || parts.length) { raf = window.requestAnimationFrame(loop); return; }
    // au calme : on attend presque une période avant de demander l'image suivante (pas de rappels à vide)
    const wait = Math.max(0, CALM_MS - 6 - (performance.now() - lastDraw));
    tmo = window.setTimeout(() => { tmo = 0; if (running()) raf = window.requestAnimationFrame(loop); }, wait);
  }
  function loop(now: number) {
    raf = 0;
    if (!running()) return;
    const fast = !!(boom || parts.length);
    if (!fast && lastDraw && now - lastDraw < CALM_MS - 4) { raf = window.requestAnimationFrame(loop); return; }
    const dt = lastDraw ? Math.min(0.1, (now - lastDraw) / 1000) : 1 / 30;
    lastDraw = now;
    frame(dt);
    setGrain(owner, wantGrain && lz > 0.02);
    schedule();
  }
  function start() {
    if (!running()) return;
    measure();
    schedule();
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    if (tmo) window.clearTimeout(tmo);
    raf = tmo = 0;
    lastDraw = 0;
    setGrain(owner, false);
  }
  const sync = () => { if (running()) start(); else stop(); };

  /* Écoutes */
  const onPtr = (cx: number, cy: number, touch: boolean) => { ptr.cx = cx; ptr.cy = cy; ptr.at = t; ptr.touch = touch; };
  const onMove = (e: PointerEvent) => { if (e.pointerType !== "touch") onPtr(e.clientX, e.clientY, false); };
  const onTouch = (e: TouchEvent) => { const q = e.touches && e.touches[0]; if (q) onPtr(q.clientX, q.clientY, true); };
  const onScroll = () => {
    const now = performance.now(), y = window.scrollY, gap = now - st0;
    svT = gap < 160 ? cl(((y - sy0) / Math.max(8, gap)) * 1000, -3000, 3000) : 0;
    sy0 = y; st0 = now;
  };
  const onVis = () => { hidden = document.hidden; sync(); };

  let rzT = 0;
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { window.clearTimeout(rzT); rzT = window.setTimeout(() => resize(), 150); }) : null;
  const io = typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver((es) => { const e = es[es.length - 1]; visible = e ? e.isIntersecting : true; sync(); }, { rootMargin: "60px" })
    : null;
  let mT = 0, mN = 0;

  resize(true);
  ro?.observe(hostEl);
  io?.observe(hostEl);
  document.addEventListener("visibilitychange", onVis);
  if (!RM) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    schedule();
    // mesures tardives de la réserve (polices, images) pendant les premières secondes ;
    // ensuite la taille de l'hôte (ResizeObserver), les polices et chaque retour à l'écran s'en chargent
    mT = window.setInterval(() => {
      if (++mN > 12) { window.clearInterval(mT); return; }
      if (running()) measure();
    }, 700);
  }
  document.fonts?.ready.then(() => { if (!dead) resize(true); });
  // une police arrivée plus tard (Geist Mono) : nouveau calcul si la police des lignes a changé
  const onFonts = () => { if (!dead && monoFont() !== FONT) resize(true); };
  document.fonts?.addEventListener?.("loadingdone", onFonts);

  return {
    shock(x, y, dx = 0, dy = 0) {
      if (dead || RM) return;
      boom = { x, y, dx, dy, t0: t, r: 0 };
      mode = "boom";
      spawnMarks(x, y);
      marksA = 1;
      lens = true;
      // pleine cadence tout de suite
      if (tmo) { window.clearTimeout(tmo); tmo = 0; }
      schedule();
    },
    setAlive(on) {
      if (dead) return;
      if (on) { lens = true; return; }
      mode = "calm"; boom = null; lens = false;
      rows.forEach((r, i) => { r.slide = 1; r.delay = (i % 12) * 0.03 + Math.random() * 0.12; });
      textA = 1;
      if (RM) frame(0);
    },
    resize() { resize(true); },
    destroy() {
      dead = true;
      stop();
      window.clearInterval(mT);
      window.clearTimeout(rzT);
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      document.fonts?.removeEventListener?.("loadingdone", onFonts);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", onScroll);
      setGrain(owner, false);
      lattice = mask = atlas = null;
      actx = null;
    },
  };
}
