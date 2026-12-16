/**
 * Section « tâches répétitives » : mur « du bruit à l'ordre » (canvas 2D décoratif).
 * Le texte machine s'efface de gauche à droite pendant le défilement, des tâches rangées apparaissent.
 * Initialisé à l'approche de la section (fx.ts) ; boucle arrêtée hors écran et onglet caché ; figé (ordonné)
 * en mouvement réduit.
 */
import { LIGHT, SEPS, SYM, cl, easeOut3, hexOf, rgba, sym, type Palette } from "./palette";
import { visLoop } from "./sched";

type Line = { s: string[]; th: number[]; off: number; y: number };
type Task = { y: number; w: number; k: number; at: number };

const MK = [
  ["#####", "#...#", "#...#", "#...#", "#####"],
  ["..#..", "..#..", "#####", "..#..", "..#.."],
  [".....", ".###.", ".###.", ".###.", "....."],
  ["#...#", ".....", "..#..", ".....", "#...#"],
];

export function initWall(wall: HTMLElement, PAL: Palette, FRAGS: string[], RM: boolean): () => void {
  const c = wall.querySelector("canvas");
  const x = c?.getContext("2d");
  if (!c || !x) return () => {};
  let W = 0, H = 0, dpr = 1, cw = 7.2, p = 0, pT = 0, t = 0, dead = false;
  let lines: Line[] = [], tasks: Task[] = [];

  function build() {
    if (dead || !c || !x) return;
    const r = wall.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(r.width);
    H = Math.round(r.height);
    c.width = W * dpr;
    c.height = H * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.font = '12px "Geist Mono", ui-monospace, monospace';
    cw = x.measureText("MMMMMMMMMM").width / 10 || 7.2;
    lines = [];
    const n = Math.floor((H - 70) / 19);
    for (let i = 0; i < n; i++) {
      let s = "";
      while (s.length < W / cw + 4) {
        s += Math.random() < 0.6 ? FRAGS[(Math.random() * FRAGS.length) | 0] : sym(2 + ((Math.random() * 5) | 0));
        s += SEPS[(Math.random() * SEPS.length) | 0];
      }
      const th: number[] = [];
      for (let k = 0; k < s.length; k++) th.push(0.05 + ((k * cw) / W) * 0.55 + Math.random() * 0.35);
      lines.push({ s: s.split(""), th, off: (Math.random() - 0.5) * 26, y: 46 + i * 19 });
    }
    tasks = [];
    const m = Math.floor((H - 80) / 30);
    for (let j = 0; j < m; j++) tasks.push({ y: 50 + j * 30, w: 0.35 + Math.random() * 0.45, k: (Math.random() * 4) | 0, at: 0.25 + (j / m) * 0.6 });
  }
  function mark(k: number, px: number, py: number, col: string) {
    if (!x) return;
    x.fillStyle = col;
    MK[k].forEach((row, r) => {
      for (let i = 0; i < 5; i++) if (row[i] === "#") x.fillRect(px + i * 2, py + r * 2, 2, 2);
    });
  }
  const ACC = hexOf(PAL.acc), LINE = hexOf(LIGHT ? PAL.acc : PAL.glow);
  function draw(dt: number) {
    if (!x) return;
    t += dt;
    x.clearRect(0, 0, W, H);
    x.font = '12px "Geist Mono", ui-monospace, monospace';
    for (let i = 0; i < lines.length; i++) {
      const L = lines[i];
      if (!RM && Math.random() < 0.25) {
        const k = (Math.random() * L.s.length) | 0;
        L.s[k] = SYM[(Math.random() * SYM.length) | 0];
      }
      for (let j = 0; j < L.s.length; j++) {
        const v2 = 1 - cl((p - L.th[j]) / 0.08, 0, 1);
        if (v2 <= 0.02) continue;
        x.fillStyle = rgba(PAL.ink, 0.32 * v2 * (LIGHT ? 1.15 : 1));
        x.fillText(L.s[j], 16 + L.off + j * cw, L.y + Math.sin(j * 0.7 + i + t * 1.5) * (1 - p) * 2);
      }
    }
    for (let q = 0; q < tasks.length; q++) {
      const T = tasks[q], a = cl((p - T.at) / 0.12, 0, 1);
      if (a <= 0) continue;
      const y = T.y, w = (W - 120) * T.w * easeOut3(a);
      x.globalAlpha = a;
      mark(T.k, 20, y, ACC);
      x.fillStyle = rgba(PAL.ink, 0.16);
      x.fillRect(44, y + 3, W - 120, 4);
      x.fillStyle = rgba(PAL.acc, 0.75);
      x.fillRect(44, y + 3, w, 4);
      if (a >= 1) {
        x.strokeStyle = LINE;
        x.lineWidth = 1.6;
        x.beginPath();
        x.moveTo(W - 56, y + 5);
        x.lineTo(W - 52, y + 9);
        x.lineTo(W - 44, y);
        x.stroke();
      }
      x.globalAlpha = 1;
    }
    const sx = 16 + (W - 32) * cl(p * 1.15 - 0.05, 0, 1);
    if (p > 0.02 && p < 0.98) {
      const g = x.createLinearGradient(sx - 40, 0, sx, 0);
      g.addColorStop(0, rgba(PAL.acc, 0));
      g.addColorStop(1, rgba(PAL.acc, 0.18));
      x.fillStyle = g;
      x.fillRect(sx - 40, 36, 40, H - 72);
      x.fillStyle = LINE;
      x.fillRect(sx, 36, 1, H - 72);
    }
    wall.style.setProperty("--p", (p * 100).toFixed(1) + "%");
    wall.classList.toggle("is-ordered", p > 0.97);
  }
  function progress() {
    const r = wall.getBoundingClientRect(), vh = innerHeight;
    pT = RM ? 1 : cl((vh * 0.92 - r.top) / (r.height * 0.95 + vh * 0.25), 0, 1);
  }
  build();
  // mouvement réduit : une seule image (ordonnée) à chaque entrée dans l'écran, aucune boucle
  const loop = visLoop(wall, (dt) => {
    progress();
    p += (pT - p) * (1 - Math.exp(-dt * 6));
    draw(dt);
  }, {
    margin: "40px",
    autostart: !RM,
    onVis: (v) => {
      if (v && RM) {
        progress();
        p = pT;
        draw(0);
      }
    },
  });
  let rz = 0;
  const onResize = () => {
    clearTimeout(rz);
    rz = window.setTimeout(() => {
      build();
      if (RM) draw(0);
    }, 120);
  };
  window.addEventListener("resize", onResize);
  document.fonts?.ready.then(() => {
    if (dead) return;
    build();
    if (RM) draw(0);
  });
  return () => {
    dead = true;
    loop.stop();
    clearTimeout(rz);
    window.removeEventListener("resize", onResize);
  };
}
