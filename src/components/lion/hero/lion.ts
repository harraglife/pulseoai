/* eslint-disable react-hooks/rules-of-hooks -- gl.useProgram est une méthode WebGL, pas un hook React */
/**
 * Le lion du hero : plaque gravée en relief + lunettes en lancer de rayons (WebGL 2),
 * et son repli, le lion fixe interactif (sans WebGL, mouvement réduit, chargement lent, contexte perdu).
 * Port TypeScript de la maquette 8-lion v5, même logique, mêmes constantes.
 *
 * Chargé à part (import dynamique depuis hero-lion.tsx), lancé après le chargement de la page (premier geste
 * ou premier moment libre). En attendant, le lion fixe (même gravure) est affiché et répond aux gestes.
 * La mise en route est découpée en petites tâches (aucune tâche longue) : compilation des programmes en
 * parallèle (KHR_parallel_shader_compile) suivie sans bloquer, images décodées hors du fil principal,
 * textures envoyées une par une ; le WebGL prend le relais en fondu, dans l'état du lion fixe.
 * Tout ce qui est posé (écouteurs, minuteries, rAF, observateur, contexte WebGL, classes) est retiré par destroy().
 *
 * Événements émis sur la scène : lion:impact { x, y, dx, dy, first }, lion:grab, lion:off, lion:ready.
 */
import { inv, mul, persp, rx, ry, rz, tr, xf, type M4, type V3 } from "./mat4";
import { FS_BLUR, FS_BRIGHT, FS_COMP, FS_PLATE, VS_FULL, VS_PLATE, fsGoggles } from "./shaders";
import { LIGHT, cl, readPalette, type RGB } from "../home/palette";

export type LionEls = {
  stage: HTMLElement;
  box: HTMLElement;
  grab: HTMLElement;
  hint: HTMLElement | null;
  flash: HTMLElement | null;
  statEl: HTMLElement;
};

export type LionApi = { destroy: () => void };

type Prog = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
type Fbo = { t: WebGLTexture; d: WebGLTexture | null; f: WebGLFramebuffer; w: number; h: number; ok: boolean };
type Drag = { id: number; x0: number; y0: number; g0: number[]; from: "eyes" | "front"; target: number[]; h: number };
type PtrLike = { pointerId: number; clientX: number; clientY: number; button: number; timeStamp?: number; preventDefault: () => void };

const IMG_BASE = "/lion/";

declare global {
  interface Window {
    __lion?: unknown;
  }
}

export function initLion(els: LionEls): LionApi {
  const { stage, box, grab, hint, statEl } = els;
  const flashEl = els.flash;
  const D = document;
  const root = D.documentElement;
  const Q = new URLSearchParams(location.search);
  const GLQ = Q.get("gl");
  const FORCE = GLQ === "force";
  const TSCALE = Math.max(0.05, Math.min(4, parseFloat(Q.get("tscale") || "1") || 1));
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MOBILE = matchMedia("(max-width: 767px)").matches;
  const COARSE = matchMedia("(pointer: coarse)").matches;
  const PAL = readPalette();

  /* ---------- Registre de nettoyage ---------- */
  let destroyed = false;
  const offs: Array<() => void> = [];
  const timers = new Set<number>();
  function on<K extends string>(t: EventTarget, type: K, fn: (e: never) => void, opts?: AddEventListenerOptions | boolean) {
    const h = fn as unknown as EventListener;
    t.addEventListener(type, h, opts);
    offs.push(() => t.removeEventListener(type, h, opts));
  }
  function later(fn: () => void, ms: number): number {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!destroyed) fn();
    }, ms);
    timers.add(id);
    return id;
  }
  function clearLater(id: number) {
    if (!id) return;
    clearTimeout(id);
    timers.delete(id);
  }

  // mode de départ : lion fixe (mouvement réduit, ?gl=off) ou attente du WebGL (l'image fixe apparaît d'elle-même à 1,2 s)
  const FIXE = RM || GLQ === "off";
  stage.classList.toggle("lion-fixe", FIXE);
  stage.classList.toggle("lion-attente", !FIXE);
  // scène hors écran : les pointillés de l'indice (animation CSS) se figent, en lion fixe comme en WebGL (home.css)
  const loinIO = new IntersectionObserver((es) => {
    stage.classList.toggle("is-loin", !es[es.length - 1].isIntersecting);
  }, { rootMargin: "80px" });
  loinIO.observe(stage);
  offs.push(() => {
    loinIO.disconnect();
    stage.classList.remove("is-loin");
  });

  function emit(name: string, detail?: unknown) {
    try {
      stage.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
    } catch {
      /* rien */
    }
  }
  const now = () => performance.now();
  // instant de l'événement (et non de son traitement) : un toucher reste un toucher même si une image a pris du retard
  const evT = (e: PtrLike) => (e.timeStamp && e.timeStamp > 0 ? e.timeStamp : now());
  // largeur de l'indice placé à gauche (210 px, 150 px sur mobile) : constante, pour ne pas osciller entre gauche et droite
  const hintLW = () => (matchMedia("(max-width: 767px)").matches ? 150 : 210);
  // calage du carré de la gravure dans son cadre (--ox, --oy du CSS)
  function boxOff(): [number, number] {
    const cs = getComputedStyle(box), ox = parseFloat(cs.getPropertyValue("--ox")), oy = parseFloat(cs.getPropertyValue("--oy"));
    return [isNaN(ox) ? 0.5 : ox, isNaN(oy) ? 0 : oy];
  }

  /* ---------- Lion fixe interactif ---------- */
  let glOn = false, why = "";
  const Static = (() => {
    let isOn = false, timer = 0, hintT = 0, used = false;
    // boîtes des lunettes SVG dans le carré 1254 : relevées sur le front, posées sur les yeux
    const BB = { front: [521, 175, 763, 267], eyes: [516, 281, 769, 397] };
    function geo() {
      const sr = stage.getBoundingClientRect(), br = box.getBoundingClientRect(), bs = Math.max(br.width, br.height), o = boxOff();
      return { x: br.left - sr.left + (br.width - bs) * o[0], y: br.top - sr.top + (br.height - bs) * o[1], k: bs / 1254, w: sr.width };
    }
    function place() {
      if (glOn) return;
      const g = geo(), b = isOn ? BB.eyes : BB.front, pad = COARSE ? 26 : 14;
      const x = g.x + b[0] * g.k - pad, y = g.y + b[1] * g.k - pad, w = (b[2] - b[0]) * g.k + 2 * pad, h = (b[3] - b[1]) * g.k + 2 * pad;
      grab.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      grab.style.width = w.toFixed(1) + "px";
      grab.style.height = h.toFixed(1) + "px";
      if (hint) {
        const hw = hintLW(), right = x - 10 - hw < 8;
        let tx = right ? x + w - 6 : x - 4 - hw;
        const ty = y - 30;
        if (right) tx = Math.min(tx, g.w - 136);
        hint.classList.toggle("hint--r", right);
        hint.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px)";
      }
    }
    function eyes(): [number, number] {
      const g = geo();
      return [g.x + 642 * g.k, g.y + 339 * g.k];
    }
    function flash(a: number) {
      if (RM || !flashEl) return;
      flashEl.style.transition = "none";
      flashEl.style.opacity = String(a);
      void flashEl.offsetWidth;
      flashEl.style.transition = "opacity .5s cubic-bezier(.2,.7,.3,1)";
      flashEl.style.opacity = "0";
    }
    function set(v: boolean, instant?: boolean) {
      isOn = !!v;
      clearLater(timer);
      used = used || !instant;
      if (hint && !instant) hint.classList.remove("is-on");
      statEl.classList.toggle("is-on", isOn);
      statEl.classList.toggle("is-off-fast", !isOn);
      statEl.classList.remove("is-landed");
      if (isOn) {
        if (instant) {
          statEl.classList.add("is-landed");
          stage.classList.add("is-on");
        } else
          timer = later(() => {
            statEl.classList.add("is-landed");
            stage.classList.add("is-on");
            flash(0.32);
            const p = eyes();
            emit("lion:impact", { x: p[0], y: p[1], dx: 0, dy: 1, first: true });
          }, RM ? 0 : 360);
      } else {
        stage.classList.remove("is-on");
        if (!instant) emit("lion:off");
      }
      place();
    }
    function idleHint() {
      clearLater(hintT);
      hintT = later(() => {
        if (!glOn && !used && !isOn && hint && stage.classList.contains("is-tap")) {
          place();
          hint.classList.add("is-on");
        }
      }, 2600);
    }
    on(window, "resize", () => place(), { passive: true });
    return {
      set,
      place,
      idleHint,
      get on() {
        return isOn;
      },
    };
  })();

  function staticMode(reason: string, wasOn: boolean) {
    glOn = false;
    why = reason || why;
    stage.classList.remove("lion-attente", "lion-gl");
    if (!stage.classList.contains("lion-fixe")) stage.classList.add("lion-repli");
    stage.classList.remove("is-gl");
    stage.classList.add("is-tap");
    if (flashEl) flashEl.style.opacity = "0";
    if (hint) hint.classList.remove("is-on", "is-again");
    Static.set(!!wasOn, true);
    Static.idleHint();
  }

  // entrée du lion fixe : toucher ou clic = bascule ; glisser vers le bas les pose, vers le haut les retire
  let sDown: { id: number; x: number; y: number; t: number } | null = null;
  function sPointerDown(x: number, y: number, id: number, t: number) {
    sDown = { id, x, y, t };
  }
  function sPointerUp(x: number, y: number, id: number, t: number) {
    if (!sDown || id !== sDown.id) return;
    const dx = x - sDown.x, dy = y - sDown.y, d = Math.hypot(dx, dy), dt = t - sDown.t;
    sDown = null;
    if (d < 14 && dt < 700) Static.set(!Static.on);
    else if (dy > 36 && !Static.on) Static.set(true);
    else if (dy < -36 && Static.on) Static.set(false);
  }

  function rectApi() {
    const r = grab.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
  }

  /* ---------- Entrées (les deux modes) : touch-action:none et touchstart non passif sur la poignée seulement ---------- */
  // Les gestionnaires WebGL sont posés plus bas, une fois la scène prête.
  let glDown: (e: PtrLike) => void = () => {};
  let glMove: (e: PtrLike) => void = () => {};
  let glUp: (e: PtrLike, cancelled?: boolean) => void = () => {};
  let hoverT: (v: number) => void = () => {};
  let bound = false;
  function bindInput() {
    if (bound) return;
    bound = true;
    function down(e: PtrLike) {
      if (e.button > 0) return;
      e.preventDefault();
      try {
        grab.setPointerCapture(e.pointerId);
      } catch {
        /* rien */
      }
      if (glOn) glDown(e);
      else sPointerDown(e.clientX, e.clientY, e.pointerId, evT(e));
    }
    function move(e: PtrLike) {
      if (glOn) glMove(e);
    }
    function up(e: PtrLike) {
      if (glOn) glUp(e);
      else sPointerUp(e.clientX, e.clientY, e.pointerId, evT(e));
    }
    function cancel(e: PtrLike) {
      if (glOn) glUp(e, true);
      else sDown = null;
    }
    if ("PointerEvent" in window) {
      on(grab, "pointerdown", down);
      on(window, "pointermove", move, { passive: true });
      on(window, "pointerup", up);
      on(window, "pointercancel", cancel);
      on(grab, "touchstart", (e: TouchEvent) => {
        if (e.cancelable) e.preventDefault();
      }, { passive: false });
    } else {
      // très vieux Safari iOS (sans Pointer Events) : mêmes gestes, par les événements tactiles
      let tid: number | null = null;
      const fake = (t: { clientX: number; clientY: number }): PtrLike => ({ pointerId: 1, clientX: t.clientX, clientY: t.clientY, button: 0, preventDefault: () => {} });
      on(grab, "touchstart", (e: TouchEvent) => {
        const t = e.changedTouches[0];
        if (!t) return;
        tid = t.identifier;
        e.preventDefault();
        down(fake(t));
      }, { passive: false });
      on(window, "touchmove", (e: TouchEvent) => {
        if (tid == null) return;
        for (let i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === tid) move(fake(e.changedTouches[i]));
      }, { passive: true });
      on(window, "touchend", (e: TouchEvent) => {
        if (tid == null) return;
        for (let i = 0; i < e.changedTouches.length; i++)
          if (e.changedTouches[i].identifier === tid) {
            up(fake(e.changedTouches[i]));
            tid = null;
          }
      });
      on(window, "touchcancel", (e: TouchEvent) => {
        if (tid != null) {
          cancel(fake(e.changedTouches[0] || { clientX: 0, clientY: 0 }));
          tid = null;
        }
      });
      on(grab, "mousedown", (e: MouseEvent) => down({ pointerId: 1, clientX: e.clientX, clientY: e.clientY, button: e.button, preventDefault: () => e.preventDefault() }));
      on(window, "mousemove", (e: MouseEvent) => move({ pointerId: 1, clientX: e.clientX, clientY: e.clientY, button: e.button, preventDefault: () => {} }));
      on(window, "mouseup", (e: MouseEvent) => up({ pointerId: 1, clientX: e.clientX, clientY: e.clientY, button: e.button, preventDefault: () => {} }));
    }
    on(grab, "pointerenter", () => {
      if (glOn) hoverT(1);
    });
    on(grab, "pointerleave", () => {
      if (glOn) hoverT(0);
    });
  }

  /* ---------- Nettoyage commun ---------- */
  let glCleanup: () => void = () => {};
  const api: LionApi = {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      glCleanup();
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
      offs.splice(0).forEach((f) => f());
      root.removeAttribute("data-drag");
      stage.classList.remove("lion-gl", "lion-repli", "is-gl", "is-tap", "is-on", "is-sweep");
      stage.classList.toggle("lion-fixe", FIXE);
      stage.classList.toggle("lion-attente", !FIXE);
      statEl.classList.remove("is-on", "is-off-fast", "is-landed", "is-wait");
      grab.removeAttribute("style");
      if (hint) {
        hint.removeAttribute("style");
        hint.classList.remove("is-on", "is-again", "hint--r");
      }
      if (flashEl) flashEl.removeAttribute("style");
      if (window.__lion && (window.__lion as { __owner?: unknown }).__owner === api) delete window.__lion;
    },
  };
  function publish(o: Record<string, unknown>) {
    Object.defineProperty(o, "__owner", { value: api, enumerable: false });
    window.__lion = o;
  }
  const staticPublic = () => ({
    get ok() {
      return false;
    },
    get why() {
      return why;
    },
    state: () => ({ mode: Static.on ? "eyes" : "front", gl: false, why }),
    rect: rectApi,
    tap: () => Static.set(!Static.on),
  });

  /* ---------- Contexte WebGL 2 (toile créée ici, retirée au démontage) ---------- */
  let gl: WebGL2RenderingContext | null = null;
  const canvas = D.createElement("canvas");
  canvas.className = "stage__gl";
  canvas.setAttribute("aria-hidden", "true");
  if (!RM && GLQ !== "off") {
    box.after(canvas);
    try {
      gl = canvas.getContext("webgl2", {
        alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
        powerPreference: "high-performance", failIfMajorPerformanceCaveat: !FORCE,
      });
    } catch {
      gl = null;
    }
  }
  if (!gl) {
    canvas.remove();
    staticMode(RM ? "mouvement-reduit" : GLQ === "off" ? "gl=off" : "webgl2-indisponible", false);
    bindInput();
    publish(staticPublic());
    return api;
  }
  const G: WebGL2RenderingContext = gl;

  let ready = false;
  // en attendant le WebGL, le lion fixe (affiché dès le premier rendu) répond déjà aux gestes ;
  // le WebGL prend le relais dès qu'il est prêt, dans le même état
  statEl.classList.add("is-wait");
  stage.classList.add("is-tap");
  Static.place();
  bindInput();
  const safety = later(() => {
    if (!ready) {
      staticMode("delai", Static.on);
    }
  }, 6000);

  /* ---------- Constantes mesurées sur la gravure (1254 x 1254) ---------- */
  const IMG = 1254;
  const EYE = [642.5 / IMG, 338 / IMG];
  const S = 6.2;
  const AMP = 1.8;
  const DEYE = 0.59;
  const GRO = [432 / IMG, 170 / IMG, 420 / IMG, 420 / IMG];
  const FACE = [0.512, 0.334, 0.106, 0.114];
  const LX = 0.34, RR = 0.242, RT = 0.048;
  const POS_EYES: V3 = [0, 0.0, 0.17];
  const POS_FRONT: V3 = [0, 0.57, -0.01];
  const T_EYES = [0.665, 0.03, -0.12], T_FRONT = [0.7, 0.5, -0.26];
  const PITCH_UP = -0.55;
  const PV = [0, -2.3, -1.2];
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const smooth = (t: number) => {
    t = cl(t, 0, 1);
    return t * t * (3 - 2 * t);
  };

  const STEPS = MOBILE ? 56 : 84;
  const FS_GOG = fsGoggles(LX, RR, RT, STEPS);

  // programmes : compilation lancée sans attendre (progStart), résultat lu une fois prête (progEnd)
  type ProgJob = { p: WebGLProgram; vs: WebGLShader; fs: WebGLShader };
  function shader(type: number, src: string): WebGLShader {
    const s = G.createShader(type);
    if (!s) throw new Error("shader");
    G.shaderSource(s, src);
    G.compileShader(s);
    return s;
  }
  function progStart(vs: string, fs: string): ProgJob {
    const p = G.createProgram();
    if (!p) throw new Error("program");
    const v = shader(G.VERTEX_SHADER, vs), f = shader(G.FRAGMENT_SHADER, fs);
    G.attachShader(p, v);
    G.attachShader(p, f);
    G.bindAttribLocation(p, 0, "aUv");
    G.linkProgram(p);
    return { p, vs: v, fs: f };
  }
  function progEnd(j: ProgJob): Prog {
    const { p } = j;
    if (!G.getProgramParameter(p, G.LINK_STATUS)) {
      for (const s of [j.vs, j.fs]) if (!G.getShaderParameter(s, G.COMPILE_STATUS)) throw new Error("shader: " + G.getShaderInfoLog(s));
      throw new Error("link: " + G.getProgramInfoLog(p));
    }
    const u: Prog["u"] = {};
    const n = G.getProgramParameter(p, G.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const info = G.getActiveUniform(p, i);
      if (!info) continue;
      u[info.name.replace(/\[0\]$/, "")] = G.getUniformLocation(p, info.name);
    }
    return { p, u };
  }
  const PROGS: Array<[string, string, string]> = [
    ["plate", VS_PLATE, FS_PLATE], ["gog", VS_FULL, FS_GOG], ["bright", VS_FULL, FS_BRIGHT], ["blur", VS_FULL, FS_BLUR], ["comp", VS_FULL, FS_COMP],
  ];

  let P: Record<string, Prog> = {};

  /* ---------- Maillage de la plaque ---------- */
  const N = MOBILE ? 110 : 170;
  const uvs = new Float32Array((N + 1) * (N + 1) * 2);
  let k = 0;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { uvs[k++] = i / N; uvs[k++] = j / N; }
  const idx = new Uint16Array(N * N * 6);
  k = 0;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const a0 = j * (N + 1) + i, b0 = a0 + 1, c0 = a0 + N + 1, d0 = c0 + 1;
      idx[k++] = a0; idx[k++] = c0; idx[k++] = b0; idx[k++] = b0; idx[k++] = c0; idx[k++] = d0;
    }
  let vao: WebGLVertexArrayObject | null = null, emptyVao: WebGLVertexArrayObject | null = null;
  let T: Record<string, WebGLTexture> = {};
  let IM: HTMLImageElement[] | null = null;

  /* ---------- Textures ---------- */
  function tex(mip: boolean): WebGLTexture {
    const t = G.createTexture();
    if (!t) throw new Error("texture");
    G.bindTexture(G.TEXTURE_2D, t);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, mip ? G.LINEAR_MIPMAP_LINEAR : G.LINEAR);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.LINEAR);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE);
    G.texImage2D(G.TEXTURE_2D, 0, G.RGBA, 1, 1, 0, G.RGBA, G.UNSIGNED_BYTE, new Uint8Array([7, 23, 18, 255]));
    return t;
  }
  function upload(t: WebGLTexture, img: TexImageSource, mip: boolean) {
    G.bindTexture(G.TEXTURE_2D, t);
    G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    G.texImage2D(G.TEXTURE_2D, 0, G.RGBA, G.RGBA, G.UNSIGNED_BYTE, img);
    if (mip) G.generateMipmap(G.TEXTURE_2D);
  }
  function load(url: string): Promise<HTMLImageElement> {
    return new Promise((res, rej) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => res(im);
      im.onerror = () => rej(new Error(url));
      im.src = url;
    });
  }
  const satUrl = IMG_BASE + (MOBILE ? "lion-satisfait-820.webp" : "lion-satisfait-1254.webp");

  /* ---------- Environnement peint (reflets des verres et du laiton), teinte papier ---------- */
  const envC = D.createElement("canvas");
  envC.width = 512;
  envC.height = 256;
  const ex = envC.getContext("2d", { willReadFrequently: true });
  function paintEnv() {
    if (!ex) return;
    const w = 512, h = 256;
    const g = ex.createLinearGradient(0, 0, 0, h);
    const ENV = ["#cfc9bd", "#5f5a52", "#1d1b18"];
    g.addColorStop(0, ENV[0]); g.addColorStop(0.42, ENV[1]); g.addColorStop(1, ENV[2]);
    ex.globalAlpha = 1; ex.fillStyle = g; ex.fillRect(0, 0, w, h);
    // lignes de glyphes neutres, reflet du mur de texte de la page
    ex.font = "7px monospace";
    ex.fillStyle = "rgba(" + PAL.ink.join(",") + ",.16)";
    for (let yy = h * 0.4; yy < h * 0.8; yy += 7) {
      let line = "";
      while (line.length < 110) line += String.fromCharCode(33 + ((Math.random() * 90) | 0)) + (Math.random() < 0.2 ? " " : "");
      ex.fillText(line, 0, yy);
    }
    const sb = ex.createLinearGradient(0, h * 0.1, 0, h * 0.2);
    sb.addColorStop(0, "rgba(255,248,232,0)"); sb.addColorStop(0.5, "rgba(255,248,232,1)"); sb.addColorStop(1, "rgba(255,248,232,0)");
    ex.fillStyle = sb; ex.fillRect(w * 0.3, h * 0.11, w * 0.4, h * 0.07);
    ex.fillStyle = "#f4e9d2"; ex.fillRect(w * 0.15, h * 0.3, w * 0.07, h * 0.15); ex.fillRect(w * 0.78, h * 0.27, w * 0.06, h * 0.17);
    ex.fillStyle = "rgb(" + PAL.glow.join(",") + ")"; ex.fillRect(w * 0.085, h * 0.18, 5, h * 0.5); ex.fillRect(w * 0.915, h * 0.2, 5, h * 0.46);
    ex.fillStyle = "rgb(" + PAL.acc.join(",") + ")"; ex.fillRect(w * 0.44, h * 0.66, w * 0.12, 2);
    ex.fillStyle = "rgb(" + PAL.vio.join(",") + ")"; ex.fillRect(w * 0.26, h * 0.24, 3, h * 0.3);
    ex.strokeStyle = "rgba(255,250,240,.8)"; ex.lineWidth = 3; ex.beginPath(); ex.ellipse(w * 0.5, h * 0.44, w * 0.055, h * 0.1, 0, 0, Math.PI * 2); ex.stroke();
  }
  let envPainted = false;

  let F: { plate?: Fbo; gog?: Fbo; b1?: Fbo; b2?: Fbo } = {};
  // maillage et textures (les programmes sont faits à part) : tout ce qui vit dans le contexte
  function glBuffers() {
    vao = G.createVertexArray();
    G.bindVertexArray(vao);
    const vb = G.createBuffer();
    G.bindBuffer(G.ARRAY_BUFFER, vb);
    G.bufferData(G.ARRAY_BUFFER, uvs, G.STATIC_DRAW);
    G.enableVertexAttribArray(0);
    G.vertexAttribPointer(0, 2, G.FLOAT, false, 0, 0);
    const ib = G.createBuffer();
    G.bindBuffer(G.ELEMENT_ARRAY_BUFFER, ib);
    G.bufferData(G.ELEMENT_ARRAY_BUFFER, idx, G.STATIC_DRAW);
    G.bindVertexArray(null);
    emptyVao = G.createVertexArray();
    T = { sat: tex(true), gro: tex(true), depth: tex(false), env: tex(false) };
    if (!envPainted) {
      paintEnv();
      envPainted = true;
    }
    G.bindTexture(G.TEXTURE_2D, T.env);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.REPEAT);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR_MIPMAP_LINEAR);
    upload(T.env, envC, true);
    F = {};
  }
  // tout recréer d'un coup (contexte rendu par le navigateur après une perte)
  function glSetup() {
    P = {};
    for (const [k, vs, fs] of PROGS) P[k] = progEnd(progStart(vs, fs));
    glBuffers();
    if (IM) { upload(T.depth, IM[0], false); upload(T.sat, IM[1], true); upload(T.gro, IM[2], true); }
  }

  /* ---------- Cibles de rendu ---------- */
  function rt(w: number, h: number, withDepth: boolean): Fbo {
    const t = G.createTexture() as WebGLTexture;
    G.bindTexture(G.TEXTURE_2D, t);
    G.texImage2D(G.TEXTURE_2D, 0, G.RGBA8, w, h, 0, G.RGBA, G.UNSIGNED_BYTE, null);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.LINEAR);
    G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE);
    const f = G.createFramebuffer() as WebGLFramebuffer;
    G.bindFramebuffer(G.FRAMEBUFFER, f);
    G.framebufferTexture2D(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0, G.TEXTURE_2D, t, 0);
    let dt: WebGLTexture | null = null;
    if (withDepth) {
      dt = G.createTexture();
      G.bindTexture(G.TEXTURE_2D, dt);
      G.texImage2D(G.TEXTURE_2D, 0, G.DEPTH_COMPONENT24, w, h, 0, G.DEPTH_COMPONENT, G.UNSIGNED_INT, null);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.NEAREST); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.NEAREST);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE);
      G.framebufferTexture2D(G.FRAMEBUFFER, G.DEPTH_ATTACHMENT, G.TEXTURE_2D, dt, 0);
    }
    const ok = G.checkFramebufferStatus(G.FRAMEBUFFER) === G.FRAMEBUFFER_COMPLETE;
    G.bindFramebuffer(G.FRAMEBUFFER, null);
    return { t, d: dt, f, w, h, ok };
  }
  function freeRt(r?: Fbo) {
    if (!r || G.isContextLost()) return;
    G.deleteTexture(r.t);
    if (r.d) G.deleteTexture(r.d);
    G.deleteFramebuffer(r.f);
  }

  /* ---------- Mise en page : la plaque recopie le carré .lion-box ---------- */
  const L = { cw: 1, ch: 1, dpr: 1, bx: 0, by: 0, bs: 1, ov: 0, med: true };
  let quality = 1;
  const qLevels = [1, 0.85, 0.7, 0.56];
  function layout() {
    const sr = stage.getBoundingClientRect(), br = box.getBoundingClientRect();
    const mob = matchMedia("(max-width: 767px)").matches;
    // téléphone et tablette portrait : axe central, gravure en médaillon ; ailleurs, composition v3 :
    // lion à droite, la toile descend de 13 % sous la scène pour que le lion dépasse du cadre (sauf fenêtre étroite empilée)
    const med = matchMedia("(max-width: 767px), (max-width: 1100px) and (max-aspect-ratio: 4/5)").matches;
    const stacked = med || matchMedia("(max-width: 899px)").matches;
    L.med = med;
    L.ov = stacked ? 0 : Math.round(sr.height * 0.13);
    L.cw = Math.max(1, Math.round(sr.width));
    L.ch = Math.max(1, Math.round(sr.height + L.ov));
    L.bs = Math.max(1, br.width, br.height);
    const o = boxOff();
    L.bx = br.left - sr.left + (br.width - L.bs) * o[0];
    L.by = br.top - sr.top + (br.height - L.bs) * o[1];
    // densité de pixels plafonnée (1,75 ; 1,5 sur téléphone), puis baissée si les images sont en retard
    const cap = FORCE ? 1 : mob ? 1.5 : 1.75;
    L.dpr = Math.min(window.devicePixelRatio || 1, cap) * quality;
    canvas.style.width = L.cw + "px";
    canvas.style.height = L.ch + "px";
    const W = Math.max(2, Math.round(L.cw * L.dpr)), H = Math.max(2, Math.round(L.ch * L.dpr));
    if (canvas.width !== W || canvas.height !== H || !F.plate) {
      canvas.width = W;
      canvas.height = H;
      freeRt(F.plate); freeRt(F.gog); freeRt(F.b1); freeRt(F.b2);
      F.plate = rt(W, H, true);
      F.gog = rt(W, H, false);
      const bw = Math.max(2, W >> 2), bh = Math.max(2, H >> 2);
      F.b1 = rt(bw, bh, false);
      F.b2 = rt(bw, bh, false);
      if (!F.plate.ok || !F.gog.ok) throw new Error("fbo");
    }
  }

  /* ---------- État ---------- */
  const st = {
    mode: "front", g: POS_FRONT.slice() as number[], v: [0, 0, 0] as number[], pitch: PITCH_UP, roll: 0, sq: 0, sqv: 0,
    mood: 0, moodT: 0, moodK: 9, lens: 0, lensT: 0, impacts: 0,
    yaw: 0, yawv: 0, hp: 0, hpv: 0, push: 0, pushv: 0, rec: 0, recv: 0,
    mx: 0, my: 0, tmx: 0, tmy: 0, lastPointer: -10,
    drag: null as Drag | null, freeze: 0, tImpact: -10, tFly: 0, idle: 0, hover: 0, hoverT: 0,
    reveal: 0, t: 0, autoT: -1, shake: 0, flash: 0, flashK: 0.5, expo: 1,
    held: false, lastN: 0, home: 1, homeT: 1, autoDur: 0.8, downT: 0, downX: 0, downY: 0, moved: 0,
    flyFrom: "front" as "eyes" | "front", prevDz: 0, lastDragDir: null as number[] | null,
  };
  hoverT = (v) => {
    st.hoverT = v;
  };

  function eyesAnchors(u: number) {
    return [lerp(T_EYES[0], T_FRONT[0], u), lerp(T_EYES[1], T_FRONT[1], u), lerp(T_EYES[2], T_FRONT[2], u)];
  }

  /* ---------- Physique : ressorts semi-implicites, 4 sous-pas ---------- */
  function spring(target: number[], kk: number, cc: number, dt: number) {
    const h = dt / 4;
    for (let s = 0; s < 4; s++)
      for (let a = 0; a < 3; a++) {
        st.v[a] += (-kk * (st.g[a] - target[a]) - cc * st.v[a]) * h;
        st.g[a] += st.v[a] * h;
      }
  }
  function tugOffset() {
    if (st.mode !== "front" || st.drag || st.idle < 2.6) return 0;
    const p = (st.idle - 2.6) % 4.4;
    if (p < 0.5) return Math.sin((p / 0.5) * Math.PI) * 0.075;
    if (p < 0.85) return Math.sin(((p - 0.5) / 0.35) * Math.PI) * 0.028;
    return 0;
  }

  let autoDone = false, readyAt = 0;
  function release(n: number, tap: boolean) {
    if (!st.drag) return;
    const from = st.drag.from;
    st.flyFrom = from;
    st.drag = null;
    st.held = false;
    root.removeAttribute("data-drag");
    // un simple toucher (ou clic) : posées si elles étaient sur le front, retirées si elles étaient sur les yeux
    if (tap) {
      if (from === "eyes") {
        st.mode = "retFront"; st.moodT = 0; st.moodK = 6; st.lensT = 0;
        stage.classList.remove("is-on");
        emit("lion:off");
      } else {
        st.mode = "auto"; st.autoT = 0; st.autoDur = 0.34; st.idle = 0; autoDone = true;
      }
      return;
    }
    const thr = st.impacts > 0 ? 0.16 : 0.32;
    if (from === "eyes" && st.g[1] > 0.34) {
      // repoussées vers le front : on les enlève
      st.mode = "retFront"; st.moodT = 0; st.moodK = 6; st.lensT = 0;
      stage.classList.remove("is-on");
      emit("lion:off");
    } else if (n > thr || (from === "front" && st.g[1] < 0.18)) {
      st.flyFrom = from;
      fly(n);
    } else if (from === "eyes") {
      st.mode = "retEyes"; st.moodT = 1; st.moodK = 7; st.lensT = 1;
    } else {
      st.mode = "retFront";
    }
  }
  function fly(n: number) {
    st.flyFrom = (st.drag && st.drag.from) || (st.mode === "auto" ? "front" : st.flyFrom || "front");
    st.mode = "fly";
    st.tFly = 0;
    const d = [POS_EYES[0] - st.g[0], POS_EYES[1] - st.g[1], POS_EYES[2] - st.g[2]];
    const len = Math.hypot(d[0], d[1], d[2]) || 1, sp = (3 + 5 * n) * 1.25;
    st.v = [(d[0] / len) * sp, (d[1] / len) * sp, (d[2] / len) * sp];
    st.prevDz = st.g[2] - POS_EYES[2];
  }
  function impact() {
    const first = st.impacts === 0;
    st.impacts++;
    st.mode = "eyes"; st.freeze = 0.1; st.tImpact = st.t;
    st.v = [st.v[0] * -0.12, st.v[1] * -0.12, st.v[2] * -0.12];
    st.sqv = 2.2; st.moodT = 1; st.moodK = 22; st.lensT = 1;
    st.recv = -1.3; st.pushv = -3.6; st.shake = 1; st.flash = first ? 0.5 : 0.32; st.expo = 1.2;
    stage.classList.add("is-on");
    if (first) {
      stage.classList.remove("is-sweep");
      void stage.offsetWidth;
      stage.classList.add("is-sweep");
    }
    const sp = screenOf(POS_EYES);
    const dir = st.lastDragDir || [0, 1];
    emit("lion:impact", { x: sp[0], y: sp[1], dx: dir[0], dy: dir[1], first });
    if (hint) hint.classList.remove("is-on");
  }
  function update(dt: number) {
    st.t += dt;
    const frozen = st.freeze > 0;
    if (frozen) st.freeze -= dt;
    const pdt = frozen ? 0 : dt;
    if (!st.drag && st.mode !== "auto") st.idle += dt;
    else st.idle = 0;

    // mode auto (déclenché par le défilement ou un toucher) : traction scriptée puis lâcher
    if (st.mode === "auto") {
      st.autoT += dt;
      const at = Math.min(1, st.autoT / st.autoDur), e = at < 0.5 ? 4 * at * at * at : 1 - Math.pow(-2 * at + 2, 3) / 2;
      const nA = 1.05 * cl(e, 0, 1) + (at > 0.7 ? 0.012 * Math.sin(47 * st.t) : 0);
      st.lastN = nA;
      const tgtA = [POS_FRONT[0], POS_FRONT[1] - 0.22 * nA, POS_FRONT[2] + nA * 1.5];
      spring(tgtA, 420, 30, pdt);
      if (st.autoT > st.autoDur * 1.17) {
        st.lastDragDir = [0, 1];
        fly(nA);
      }
    }

    if (st.drag) {
      spring(st.drag.target, 650, 40, pdt);
    } else if (st.mode === "front") {
      const tug = tugOffset(), hv = st.hover * 0.03;
      spring([POS_FRONT[0], POS_FRONT[1] + tug + hv, POS_FRONT[2] + tug * 1.4 + hv * 1.5], 200, 16, pdt);
    } else if (st.mode === "retFront") {
      spring(POS_FRONT, 240, 9, pdt);
      if (Math.hypot(st.g[0] - POS_FRONT[0], st.g[1] - POS_FRONT[1], st.g[2] - POS_FRONT[2]) < 0.02 && Math.hypot(st.v[0], st.v[1], st.v[2]) < 0.1) st.mode = "front";
    } else if (st.mode === "fly") {
      st.tFly += pdt;
      spring(POS_EYES, 320, 2, pdt);
      const dz = st.g[2] - POS_EYES[2];
      const dist = Math.hypot(st.g[0] - POS_EYES[0], st.g[1] - POS_EYES[1], dz);
      if ((st.prevDz > 0 && dz <= 0) || dist < 0.05 || st.tFly > 1.2) impact();
      st.prevDz = dz;
    } else if (st.mode === "eyes") {
      spring(POS_EYES, 600, 24, pdt);
    } else if (st.mode === "retEyes") {
      spring(POS_EYES, 240, 9, pdt);
      if (Math.hypot(st.g[0] - POS_EYES[0], st.g[1] - POS_EYES[1], st.g[2] - POS_EYES[2]) < 0.02) st.mode = "eyes";
    }

    // la sangle reste là où elle est posée sur la tête tant que les lunettes n'ont pas claqué
    const fromFront = st.mode === "front" || st.mode === "retFront" || st.mode === "auto" || (!!st.drag && st.drag.from === "front") || (st.mode === "fly" && st.flyFrom === "front");
    st.homeT = fromFront ? 1 : 0;
    st.home += (st.homeT - st.home) * (1 - Math.exp(-dt * (st.homeT < st.home ? 16 : 7)));

    // orientation des lunettes
    const up = cl((st.g[1] - 0.1) / (POS_FRONT[1] - 0.1), 0, 1);
    const pT = st.mode === "front" || st.mode === "retFront" ? PITCH_UP : st.drag ? PITCH_UP * up * 0.8 : st.mode === "auto" ? PITCH_UP * (1 - cl(st.autoT / (st.autoDur * 0.75), 0, 1)) : 0;
    st.pitch += (pT - st.pitch) * (1 - Math.exp(-12 * pdt));
    const rT = cl(-0.12 * st.v[0], -0.45, 0.45);
    st.roll += (rT - st.roll) * (1 - Math.exp(-10 * pdt));
    // écrasement
    for (let s2 = 0; s2 < 4; s2++) {
      const h2 = pdt / 4;
      st.sqv += (-480 * st.sq - 15 * st.sqv) * h2;
      st.sq += st.sqv * h2;
    }

    // humeur, verres, survol
    st.mood += (st.moodT - st.mood) * (1 - Math.exp(-dt * st.moodK));
    st.lens += (st.lensT - st.lens) * (1 - Math.exp(-dt * (st.lensT > st.lens ? 3.3 : 6)));
    st.hover += (st.hoverT - st.hover) * (1 - Math.exp(-dt * 10));

    // regard : la souris (ou le doigt) oriente la tête
    if (st.t - st.lastPointer > 2.5 && !st.drag) {
      st.tmx = Math.sin(st.t * 0.31) * 0.22;
      st.tmy = Math.cos(st.t * 0.23) * 0.14;
    }
    st.mx += (st.tmx - st.mx) * (1 - Math.exp(-dt * 4));
    st.my += (st.tmy - st.my) * (1 - Math.exp(-dt * 4));
    const pull = st.drag ? st.lastN : 0;
    const yT = 0.102 * st.mx, pT2 = 0.06 * st.my + 0.04 * pull; // regard accentué de 20 % (v5)
    st.yawv += (-90 * (st.yaw - yT) - 14 * st.yawv) * pdt;
    st.yaw += st.yawv * pdt;
    st.hpv += (-90 * (st.hp - pT2) - 12 * st.hpv) * pdt;
    st.hp += st.hpv * pdt;
    // recul de la tête à l'impact
    st.recv += (-160 * st.rec - 11 * st.recv) * pdt;
    st.rec += st.recv * pdt;
    st.pushv += (-150 * st.push - 13 * st.pushv) * pdt;
    st.push += st.pushv * pdt;

    st.shake *= Math.exp(-9 * dt);
    st.expo += (1 - st.expo) * (1 - Math.exp(-dt / 0.3));
    if (st.flash > 0) st.flash = Math.max(0, st.flash - dt * (st.flashK / 0.2));
    if (st.reveal < 1) st.reveal = Math.min(1, st.reveal + dt / 1.3);
  }

  /* ---------- Matrices de la frame ---------- */
  const MX: { P?: M4; dist: number; H?: M4; VP?: M4; MVP?: M4; inv?: M4; G?: M4; Ginv?: M4 } = { dist: 1 };
  function matrices() {
    const fov = (34 * Math.PI) / 180, tn = Math.tan(fov / 2);
    const dist = (S * L.ch) / (2 * tn * L.bs);
    const Pm = persp(fov, L.cw / L.ch, Math.max(0.5, dist - 6), dist + 14);
    let ox = ((L.bx + L.bs / 2) / L.cw) * 2 - 1, oy = 1 - ((L.by + L.bs / 2) / L.ch) * 2;
    if (st.shake > 0.002) {
      ox += (Math.random() - 0.5) * 0.006 * st.shake;
      oy += (Math.random() - 0.5) * 0.006 * st.shake;
    }
    Pm[8] -= ox;
    Pm[9] -= oy;
    const pcx = (0.5 - EYE[0]) * S, pcy = (EYE[1] - 0.5) * S;
    const V = tr(-pcx, -pcy, -dist);
    const t = st.t;
    const breath = RM ? 0 : Math.sin(t * 1.6) * 0.018;
    const Hm = mul(tr(0, breath, st.push), mul(tr(PV[0], PV[1], PV[2]), mul(ry(st.yaw), mul(rx(st.hp + st.rec), mul(rz(-0.1 * st.yaw + Math.sin(t * 0.7) * 0.008), tr(-PV[0], -PV[1], -PV[2]))))));
    MX.P = Pm;
    MX.dist = dist;
    MX.H = Hm;
    MX.VP = mul(Pm, V);
    MX.MVP = mul(MX.VP, Hm);
    MX.inv = inv(MX.MVP);
    MX.G = mul(tr(st.g[0], st.g[1], st.g[2]), mul(rx(st.pitch), rz(st.roll)));
    MX.Ginv = inv(MX.G);
  }
  function screenOf(p: number[]): [number, number] {
    const c = xf(MX.MVP as M4, p[0], p[1], p[2]);
    return [((c[0] / c[3]) * 0.5 + 0.5) * L.cw, (1 - ((c[1] / c[3]) * 0.5 + 0.5)) * L.ch];
  }
  function gLocal(x: number, y: number, z: number): number[] {
    const sx = 1 + st.sq, sy = 1 - st.sq;
    const m = MX.G as M4;
    x *= sx;
    y *= sy;
    return [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
  }

  /* ---------- Teinte papier : fond et encre de la gravure, accents des lunettes et de l'onde ---------- */
  const n3 = (c: RGB | number[]) => [c[0] / 255, c[1] / 255, c[2] / 255];
  const TINT = { on: 1, bg: n3([244, 240, 232]), ink: n3([22, 25, 38]), acc: n3(PAL.acc), glw: n3(LIGHT ? PAL.vio : PAL.glow), ring: n3(PAL.acc) };
  // médaillon : la tête et la crinière restent (même ellipse que le masque CSS de l'image fixe)
  const FADE = [0.51, 0.34, 0.41, 0.35];
  // composition v3 (ordinateur, tablette paysage) : pas de médaillon
  const FADE_NONE = [0.5, 0.5, 1e4, 1e4];

  /* ---------- Rendu ---------- */
  const uA = new Float32Array(6), uT = new Float32Array(6), uR = new Float32Array(6);
  function render() {
    matrices();
    const W = canvas.width, H = canvas.height;
    const Ta = eyesAnchors(st.home);
    const u = cl((st.g[1] - POS_EYES[1]) / (POS_FRONT[1] - POS_EYES[1]), 0, 1);
    const onv = 1 - u;
    const c0 = gLocal(-LX, 0, 0.02), c1 = gLocal(LX, 0, 0.02);
    // sangle : attaches sur les cerclages, tempes au bord du visage, puis dans la crinière
    let hwF = 0, hwR = 0, rad = 0.8;
    for (let s = 0; s < 2; s++) {
      const sg = s === 0 ? -1 : 1;
      const A = gLocal(sg * (LX + RR + RT * 0.4), 0, -0.07);
      const Tt = [sg * Ta[0], Ta[1], Ta[2]];
      const lenF = Math.hypot(Tt[0] - A[0], Tt[1] - A[1], Tt[2] - A[2]);
      const R = [Tt[0] + sg * 0.07, Tt[1] - 0.02, Tt[2] - 0.42];
      uA.set(A, s * 3);
      uT.set(Tt, s * 3);
      uR.set(R, s * 3);
      hwF = 0.066 * cl(Math.sqrt(0.35 / Math.max(lenF, 0.01)), 0.72, 1.05);
      hwR = 0.062;
      rad = Math.max(rad, Math.hypot(A[0] - st.g[0], A[1] - st.g[1], A[2] - st.g[2]) + 0.1, Math.hypot(Tt[0] - st.g[0], Tt[1] - st.g[1], Tt[2] - st.g[2]) + 0.1, Math.hypot(R[0] - st.g[0], R[1] - st.g[1], R[2] - st.g[2]) + 0.08);
    }
    const light = [-0.48, 0.62, 0.62];
    const Fp = F.plate as Fbo, Fg = F.gog as Fbo, B1 = F.b1 as Fbo, B2 = F.b2 as Fbo;

    // 1. plaque
    G.bindFramebuffer(G.FRAMEBUFFER, Fp.f);
    G.viewport(0, 0, W, H);
    G.clearColor(0, 0, 0, 0);
    G.clearDepth(1);
    G.clear(G.COLOR_BUFFER_BIT | G.DEPTH_BUFFER_BIT);
    G.enable(G.DEPTH_TEST);
    G.depthFunc(G.LESS);
    G.useProgram(P.plate.p);
    let U = P.plate.u;
    G.uniformMatrix4fv(U.uMVP, false, MX.MVP as M4);
    G.uniform4f(U.uP, S, AMP, DEYE, 0);
    G.uniform2f(U.uEye, EYE[0], EYE[1]);
    G.uniform4f(U.uGroR, GRO[0], GRO[1], GRO[2], GRO[3]);
    G.uniform4f(U.uFace, FACE[0], FACE[1], FACE[2], FACE[3]);
    G.uniform1f(U.uMood, st.mood);
    G.uniform1f(U.uReveal, st.reveal);
    G.uniform1f(U.uWarm, st.mood);
    G.uniform1f(U.uBlend, Q.get("blend") === "lin" ? 1 : 0);
    G.uniform1f(U.uOn, onv);
    G.uniform1f(U.uLensR, RR * 1.05);
    G.uniform1f(U.uTint, TINT.on);
    G.uniform1f(U.uLight, LIGHT ? 1 : 0);
    G.uniform3f(U.uBg, TINT.bg[0], TINT.bg[1], TINT.bg[2]);
    G.uniform3f(U.uInk, TINT.ink[0], TINT.ink[1], TINT.ink[2]);
    const fd = L.med ? FADE : FADE_NONE;
    G.uniform4f(U.uFade, fd[0], fd[1], fd[2], fd[3]);
    G.uniform3f(U.uL, light[0], light[1], light[2]);
    G.uniform3f(U.uC0, c0[0], c0[1], c0[2]);
    G.uniform3f(U.uC1, c1[0], c1[1], c1[2]);
    G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, T.depth); G.uniform1i(U.uDepth, 0);
    G.activeTexture(G.TEXTURE1); G.bindTexture(G.TEXTURE_2D, T.sat); G.uniform1i(U.uSat, 1);
    G.activeTexture(G.TEXTURE2); G.bindTexture(G.TEXTURE_2D, T.gro); G.uniform1i(U.uGro, 2);
    G.bindVertexArray(vao);
    G.drawElements(G.TRIANGLES, idx.length, G.UNSIGNED_SHORT, 0);
    G.disable(G.DEPTH_TEST);

    // 2. lunettes (limitées au rectangle projeté de leur sphère englobante)
    G.bindFramebuffer(G.FRAMEBUFFER, Fg.f);
    G.clear(G.COLOR_BUFFER_BIT);
    const gv = st.reveal > 0.55 ? smooth((st.reveal - 0.55) / 0.3) : 0;
    if (gv > 0) {
      const cc = xf(MX.MVP as M4, st.g[0], st.g[1], st.g[2]);
      const sx = ((cc[0] / cc[3]) * 0.5 + 0.5) * W, sy = ((cc[1] / cc[3]) * 0.5 + 0.5) * H;
      const focal = H / (2 * Math.tan((17 * Math.PI) / 180));
      const rp = ((rad * focal) / Math.max(0.5, cc[3])) * 1.12 + 4;
      const x0 = Math.max(0, Math.floor(sx - rp)), y0 = Math.max(0, Math.floor(sy - rp));
      const x1 = Math.min(W, Math.ceil(sx + rp)), y1 = Math.min(H, Math.ceil(sy + rp));
      if (x1 > x0 && y1 > y0) {
        G.enable(G.SCISSOR_TEST);
        G.scissor(x0, y0, x1 - x0, y1 - y0);
        G.useProgram(P.gog.p);
        U = P.gog.u;
        G.uniformMatrix4fv(U.uInvVP, false, MX.inv as M4);
        G.uniformMatrix4fv(U.uVP, false, MX.MVP as M4);
        G.uniformMatrix4fv(U.uGinv, false, MX.Ginv as M4);
        G.uniform3f(U.uGsc, (1 + st.sq) * gv, (1 - st.sq) * gv, gv);
        G.uniform3fv(U.uA, uA); G.uniform3fv(U.uT, uT); G.uniform3fv(U.uR, uR);
        G.uniform2f(U.uHW, hwF * gv, hwR * gv);
        G.uniform4f(U.uBound, st.g[0], st.g[1], st.g[2], rad);
        G.uniform2f(U.uRes, W, H);
        G.uniform1f(U.uTime, st.t);
        G.uniform1f(U.uLens, st.lens);
        G.uniform1f(U.uMood, st.mood);
        const sw = (st.t - st.tImpact - 0.1) / 0.55;
        G.uniform1f(U.uSweep, sw > 0 && sw < 1 ? sw : -1);
        G.uniform1f(U.uPix, (S / (L.bs * L.dpr)) * Math.max(0.3, (MX.dist - st.g[2]) / MX.dist));
        G.uniform3f(U.uL, light[0], light[1], light[2]);
        G.uniform3f(U.uAcc, TINT.acc[0], TINT.acc[1], TINT.acc[2]);
        G.uniform3f(U.uGlw, TINT.glw[0], TINT.glw[1], TINT.glw[2]);
        G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, T.env); G.uniform1i(U.uEnv, 0);
        G.activeTexture(G.TEXTURE1); G.bindTexture(G.TEXTURE_2D, Fp.d); G.uniform1i(U.uPD, 1);
        G.bindVertexArray(emptyVao);
        G.drawArrays(G.TRIANGLES, 0, 3);
        G.disable(G.SCISSOR_TEST);
      }
    }

    // 3. lueur des lunettes au quart de la résolution
    G.bindVertexArray(emptyVao);
    G.bindFramebuffer(G.FRAMEBUFFER, B1.f);
    G.viewport(0, 0, B1.w, B1.h);
    G.useProgram(P.bright.p);
    G.uniform2f(P.bright.u.uTx, 1 / W, 1 / H);
    G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, Fg.t); G.uniform1i(P.bright.u.uT, 0);
    G.drawArrays(G.TRIANGLES, 0, 3);
    G.useProgram(P.blur.p);
    G.bindFramebuffer(G.FRAMEBUFFER, B2.f);
    G.bindTexture(G.TEXTURE_2D, B1.t);
    G.uniform1i(P.blur.u.uT, 0);
    G.uniform2f(P.blur.u.uDir, 1.6 / B1.w, 0);
    G.drawArrays(G.TRIANGLES, 0, 3);
    G.bindFramebuffer(G.FRAMEBUFFER, B1.f);
    G.bindTexture(G.TEXTURE_2D, B2.t);
    G.uniform2f(P.blur.u.uDir, 0, 1.6 / B1.h);
    G.drawArrays(G.TRIANGLES, 0, 3);

    // 4. composition finale
    G.bindFramebuffer(G.FRAMEBUFFER, null);
    G.viewport(0, 0, W, H);
    G.clearColor(0, 0, 0, 0);
    G.clear(G.COLOR_BUFFER_BIT);
    G.useProgram(P.comp.p);
    U = P.comp.u;
    G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, Fp.t); G.uniform1i(U.uPlate, 0);
    G.activeTexture(G.TEXTURE1); G.bindTexture(G.TEXTURE_2D, Fg.t); G.uniform1i(U.uGog, 1);
    G.activeTexture(G.TEXTURE2); G.bindTexture(G.TEXTURE_2D, B1.t); G.uniform1i(U.uBloom, 2);
    const ip = screenOf(POS_EYES);
    G.uniform2f(U.uImp, ip[0] / L.cw, 1 - ip[1] / L.ch);
    G.uniform2f(U.uRes, W, H);
    const age = st.t - st.tImpact;
    G.uniform1f(U.uAge, age >= 0 && age < 1.6 ? age : -1);
    const ab = age >= 0 && age < 0.48 ? Math.pow(1 - age / 0.48, 2) : 0;
    G.uniform1f(U.uAb, ab);
    G.uniform1f(U.uRays, age >= 0 && age < 2.2 ? 0.6 * Math.exp(-age / 0.65) : 0);
    G.uniform1f(U.uSpk, age >= 0 && age < 0.6 ? 1 - age / 0.6 : 0);
    G.uniform1f(U.uTime, st.t);
    G.uniform1f(U.uAsp, L.cw / L.ch);
    G.uniform1f(U.uExpo, st.expo);
    G.uniform1f(U.uBloomK, LIGHT ? 0 : 0.9);
    G.uniform1f(U.uVig, LIGHT ? 0 : 1);
    G.uniform1f(U.uLight, LIGHT ? 1 : 0);
    G.uniform3f(U.uRing, TINT.ring[0], TINT.ring[1], TINT.ring[2]);
    G.uniform3f(U.uGlw, TINT.glw[0], TINT.glw[1], TINT.glw[2]);
    G.drawArrays(G.TRIANGLES, 0, 3);
  }

  /* ---------- Poignée DOM, indice, éclair ---------- */
  let hintPos: number[] | null = null;
  // styles écrits seulement quand ils changent : une image du lion qui ne déplace rien ne coûte ni style ni mise en page
  // (oublié à chaque reprise du WebGL : le lion fixe écrit aussi ces styles)
  let styleMemo = new WeakMap<HTMLElement, Record<string, string>>();
  function setStyle(el: HTMLElement, prop: "transform" | "width" | "height" | "opacity", v: string) {
    let m = styleMemo.get(el);
    if (!m) styleMemo.set(el, (m = {}));
    if (m[prop] === v) return;
    m[prop] = v;
    el.style[prop] = v;
  }
  function domSync(dt: number) {
    const c = screenOf(st.g);
    const e = screenOf([st.g[0] + 0.66, st.g[1], st.g[2]]);
    const hw = Math.abs(e[0] - c[0]);
    const padX = COARSE ? 30 : 16, padY = COARSE ? 30 : 18;
    const w = hw * 2 + padX * 2, h = hw * (st.pitch < -0.3 ? 0.9 : 1.05) + padY * 2;
    // poignée invisible (zone de saisie) : au pixel près
    setStyle(grab, "transform", "translate(" + Math.round(c[0] - w / 2) + "px," + Math.round(c[1] - h / 2) + "px)");
    setStyle(grab, "width", Math.round(w) + "px");
    setStyle(grab, "height", Math.round(h) + "px");
    if (hint) {
      const hwid = hintLW();
      let right = false;
      let tx = c[0] - hw - 12 - hwid, ty = c[1] - hw * 0.55 - 52;
      if (tx < 8) {
        right = true;
        tx = c[0] + hw + 6;
        ty = c[1] - hw * 0.5 - 46;
      }
      hint.classList.toggle("hint--r", right);
      if (right) tx = Math.min(tx, L.cw - 136);
      if (!hintPos) hintPos = [tx, ty];
      const kk = 1 - Math.exp(-12 * dt);
      hintPos[0] += (tx - hintPos[0]) * kk;
      hintPos[1] += (ty - hintPos[1]) * kk;
      // au demi-pixel : l'indice suit la respiration du lion sans réécrire son style à chaque image
      setStyle(hint, "transform", "translate(" + Math.round(hintPos[0] * 2) / 2 + "px," + Math.round(hintPos[1] * 2) / 2 + "px)");
      const showHint = !st.drag && ready && ((st.mode === "front" && st.idle > 2.6 && st.impacts === 0) || (st.mode === "front" && st.impacts > 0 && st.idle > 5));
      hint.classList.toggle("is-on", showHint);
      hint.classList.toggle("is-again", st.impacts > 0);
    }
    if (flashEl) setStyle(flashEl, "opacity", st.flash > 0.001 ? st.flash.toFixed(3) : "0");
  }

  /* ---------- Entrées : saisir, tirer, lâcher ; un simple toucher fait claquer ou retire les lunettes ---------- */
  function stagePt(e: PtrLike): [number, number, DOMRect] {
    const r = stage.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top, r];
  }
  glDown = (e) => {
    if (!ready || e.button > 0) return;
    const from = st.mode === "eyes" || st.mode === "retEyes" || st.mode === "fly" ? "eyes" : "front";
    const p = stagePt(e);
    st.drag = { id: e.pointerId, x0: p[0], y0: p[1], g0: st.g.slice(), from, target: st.g.slice(), h: p[2].height };
    st.held = true; st.mode = "drag"; st.idle = 0; st.lastN = 0;
    st.downT = evT(e); st.downX = e.clientX; st.downY = e.clientY; st.moved = 0;
    root.setAttribute("data-drag", "");
    try {
      window.getSelection()?.removeAllRanges();
    } catch {
      /* rien */
    }
    if (from === "eyes") {
      st.moodT = 0; st.moodK = 9; st.lensT = 0;
      emit("lion:grab");
    }
    if (hint) hint.classList.remove("is-on");
  };
  glMove = (e) => {
    const p = stagePt(e);
    st.tmx = cl((p[0] / p[2].width) * 2 - 1, -1.2, 1.2);
    st.tmy = cl((p[1] / Math.min(p[2].height, innerHeight)) * 2 - 1, -1.2, 1.2);
    st.lastPointer = st.t;
    if (!st.drag || e.pointerId !== st.drag.id) return;
    st.moved = Math.max(st.moved, Math.hypot(e.clientX - st.downX, e.clientY - st.downY));
    const dg = st.drag, dx = p[0] - dg.x0, dy = p[1] - dg.y0;
    const l = Math.hypot(dx, dy);
    // traction de Ratel : n = 1,5 (1 - exp(-(l / h · 3,2) / 1,5))
    const n = 1.5 * (1 - Math.exp(-((l / Math.max(320, Math.min(dg.h, 1000))) * 3.2) / 1.5));
    st.lastN = n;
    const upp = S / L.bs;
    let lx = dx * upp, ly = -dy * upp;
    const lim = 1.25;
    lx = (lx * lim) / (lim + Math.abs(lx));
    ly = (ly * lim) / (lim + Math.abs(ly));
    dg.target = [dg.g0[0] + lx, dg.g0[1] + ly, dg.g0[2] + n * 1.35];
    if (l > 2) st.lastDragDir = [dx / l, dy / l];
  };
  glUp = (e, cancelled) => {
    if (!st.drag || e.pointerId !== st.drag.id) return;
    const tap = !cancelled && st.moved < 12 && evT(e) - st.downT < 450;
    release(st.lastN, tap);
  };
  bindInput();
  // inclinaison au doigt (sans permission) : le doigt qui glisse sur la scène oriente la tête
  on(stage, "touchmove", (e: TouchEvent) => {
    if (!glOn || !e.touches || !e.touches[0]) return;
    const r = stage.getBoundingClientRect(), t = e.touches[0];
    st.tmx = cl(((t.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    st.tmy = cl(((t.clientY - r.top) / Math.min(r.height, innerHeight)) * 2 - 1, -1, 1);
    st.lastPointer = st.t;
  }, { passive: true });
  on(window, "deviceorientation", (e: DeviceOrientationEvent) => {
    if (!glOn || !COARSE || e.gamma == null || e.beta == null || st.t - st.lastPointer < 1.5) return;
    st.tmx = cl(e.gamma / 28, -1, 1);
    st.tmy = cl((e.beta - 50) / 30, -1, 1);
  }, { passive: true });
  // le premier défilement pose les lunettes si personne n'y a touché (le défilement n'est jamais bloqué),
  // seulement si le lion est là depuis un moment et que les lunettes sont encore à l'écran : le visiteur voit l'effet
  on(window, "scroll", () => {
    if (autoDone || !ready || !glOn || st.impacts > 0 || st.drag || st.mode !== "front" || now() - readyAt < 900) return;
    if (window.scrollY > 40 && window.scrollY < stage.offsetHeight * 0.7) {
      const gy = screenOf(st.g)[1] + stage.getBoundingClientRect().top;
      if (gy < 70 || gy > innerHeight - 60) return;
      autoDone = true;
      st.mode = "auto"; st.autoT = 0; st.autoDur = 0.8; st.idle = 0;
    }
  }, { passive: true });

  /* ---------- Boucle, pause hors écran et onglet caché ---------- */
  let raf = 0, last = 0, visible = true, running = false, slowFrames = 0, frames = 0, skip = false;
  function loop(nowT: number) {
    raf = requestAnimationFrame(loop);
    let dt = last ? Math.min(FORCE ? 0.2 : 0.1, (nowT - last) / 1000) : 0.016;
    last = nowT;
    dt *= TSCALE;
    const calm = !st.drag && st.mode === "front" && st.idle > 8 && st.t - st.lastPointer > 4 && st.t - st.tImpact > 3;
    if (calm && !FORCE) {
      skip = !skip;
      if (skip) {
        st.t += dt;
        return;
      }
      dt *= 2;
    }
    const n = dt > 0.034 ? Math.min(6, Math.ceil(dt / 0.034)) : 1;
    for (let si = 0; si < n; si++) update(dt / n);
    render();
    domSync(dt);
    if (!FORCE && dt < 0.1) {
      frames++;
      if (dt / TSCALE > 0.024) slowFrames++;
      if (frames >= 48) {
        if (slowFrames > 12 && quality > qLevels[qLevels.length - 1]) {
          quality = qLevels[Math.min(qLevels.length - 1, qLevels.indexOf(quality) + 1)];
          try {
            layout();
          } catch {
            /* rien */
          }
        }
        frames = 0;
        slowFrames = 0;
      }
    }
  }
  function start() {
    if (running || !ready || !glOn || destroyed) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }
  const io = new IntersectionObserver((es) => {
    visible = es[es.length - 1].isIntersecting;
    if (visible && !D.hidden) start();
    else stop();
  }, { rootMargin: "80px" });
  on(D, "visibilitychange", () => {
    if (D.hidden) stop();
    else if (visible) start();
  });
  let rz0 = 0;
  on(window, "resize", () => {
    clearLater(rz0);
    rz0 = later(() => {
      if (!glOn) return;
      try {
        layout();
        hintPos = null;
      } catch {
        toStatic("resize");
      }
    }, 120);
  });

  // passage au lion fixe interactif en gardant l'état (lunettes posées ou non) ; plus jamais de scène vide
  function lensState() {
    return st.mode === "eyes" || st.mode === "retEyes" || st.mode === "fly" || (st.mode === "drag" && !!st.drag && st.drag.from === "eyes");
  }
  function toStatic(reason: string) {
    stop();
    ready = false;
    if (st.drag) {
      st.drag = null;
      st.held = false;
      root.removeAttribute("data-drag");
    }
    staticMode(reason, lensState());
  }
  function toGL() {
    glOn = true;
    ready = true;
    readyAt = now();
    styleMemo = new WeakMap();
    const fromStatic = stage.classList.contains("is-tap");
    stage.classList.remove("lion-attente", "lion-repli");
    stage.classList.add("lion-gl");
    stage.classList.remove("is-tap");
    stage.classList.add("is-gl");
    statEl.classList.remove("is-wait");
    if (flashEl) {
      flashEl.style.transition = "none";
      flashEl.style.opacity = "0";
    }
    if (hint) hint.classList.remove("is-on");
    if (fromStatic) {
      // l'image fixe était déjà là : pas de nouvelle « encre », et on reprend son état
      st.reveal = 1;
      if (Static.on) {
        st.mode = "eyes"; st.g = POS_EYES.slice(); st.v = [0, 0, 0]; st.mood = st.moodT = 1; st.lens = st.lensT = 1; st.pitch = 0;
        st.home = st.homeT = 0; st.impacts = Math.max(1, st.impacts); autoDone = true;
        stage.classList.add("is-on");
      } else if (st.mode !== "front") {
        st.mode = "retFront"; st.moodT = 0; st.lensT = 0;
      }
    }
    io.observe(stage);
    if (visible && !D.hidden) start();
  }
  on(canvas, "webglcontextlost", (e: Event) => {
    e.preventDefault();
    toStatic("contexte-perdu");
  }, false);
  on(canvas, "webglcontextrestored", () => {
    // le navigateur rend le contexte : on recrée tout et le WebGL reprend la main, dans l'état du lion fixe
    // (si la perte est arrivée pendant la mise en route, avant les images, le lion fixe reste)
    if (!IM) return;
    try {
      glSetup();
      layout();
      toGL();
    } catch {
      why = "contexte-non-rendu";
    }
  }, false);

  glCleanup = () => {
    stop();
    io.disconnect();
    // les écouteurs de la toile sont retirés avant de rendre le contexte (sinon la perte relancerait le repli)
    offs.splice(0).forEach((f) => f());
    try {
      G.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      /* rien */
    }
    canvas.remove();
  };

  /* ---------- Mise en route découpée en petites tâches (aucune tâche longue) ---------- */
  const PSC = G.getExtension("KHR_parallel_shader_compile") as { COMPLETION_STATUS_KHR: number } | null;
  let phase = "shader";
  let images: HTMLImageElement[] | null = null, imgErr = false, aborted = false;
  function fail(reason: string, e?: unknown) {
    if (destroyed) return;
    clearLater(safety);
    aborted = true;
    if (e && window.console) console.info("[lion] repli :", (e as Error).message);
    if (reason === "shader") {
      try {
        G.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        /* rien */
      }
      canvas.remove();
    }
    staticMode(reason, Static.on);
  }
  // images : chargées et décodées hors du fil principal pendant la compilation (gravure et visage en couleur,
  // pleine image ; le lion fixe, lui, affiche des variantes allégées en niveaux de gris, même rendu filtré)
  Promise.all([load(IMG_BASE + "lion-profondeur-512.webp"), load(satUrl), load(IMG_BASE + "lion-grognon-visage.webp")])
    .then((im) => Promise.all(im.map((i) => (typeof i.decode === "function" ? i.decode().catch(() => undefined) : undefined))).then(() => im))
    .then((im) => {
      images = im;
    })
    .catch(() => {
      imgErr = true;
    });
  let jobs: Array<[string, ProgJob]> = [];
  // une étape par tâche ; une étape qui renvoie false n'est pas prête : elle est reprise un peu plus tard
  const steps: Array<() => boolean | void> = [
    () => {
      jobs = PROGS.map(([k, vs, fs]) => [k, progStart(vs, fs)] as [string, ProgJob]);
    },
    () => glBuffers(),
    // compilation en parallèle : on attend qu'elle soit finie sans jamais bloquer la page
    () => !PSC || jobs.every(([, j]) => G.getProgramParameter(j.p, PSC.COMPLETION_STATUS_KHR)),
    ...PROGS.map((_, i) => () => {
      const [k, j] = jobs[i];
      P[k] = progEnd(j);
    }),
    () => {
      phase = "images";
      if (imgErr) throw new Error("images");
      if (!images) return false;
      if (G.isContextLost()) {
        phase = "contexte-perdu";
        throw new Error("contexte-perdu");
      }
      IM = images;
      upload(T.depth, images[0], false);
    },
    () => upload(T.sat, (IM as HTMLImageElement[])[1], true),
    () => upload(T.gro, (IM as HTMLImageElement[])[2], true),
    () => {
      phase = "fbo";
      layout();
    },
  ];
  let si = 0;
  const nextStep = () => {
    // contexte perdu en route : le lion fixe a déjà pris la main (webglcontextlost), on s'arrête là
    if (destroyed || aborted || G.isContextLost()) return;
    if (si >= steps.length) {
      // si le délai de sécurité avait déjà basculé sur le lion fixe, le WebGL reprend la main proprement
      clearLater(safety);
      why = "";
      toGL();
      emit("lion:ready");
      return;
    }
    let wait = false;
    try {
      wait = steps[si]() === false;
    } catch (e) {
      fail(phase, e);
      return;
    }
    if (!wait) si++;
    later(nextStep, wait ? 32 : 0);
  };
  later(nextStep, 0);

  /* ---------- Accès pour les tests (lecture seule) ---------- */
  publish({
    get ok() {
      return glOn;
    },
    get why() {
      return why;
    },
    state: () => {
      if (!glOn) return { mode: Static.on ? "eyes" : "front", gl: false, why };
      return { mode: st.mode, mood: +st.mood.toFixed(3), lens: +st.lens.toFixed(3), impacts: st.impacts, g: st.g.map((v) => +v.toFixed(3)), ready, quality, t: +st.t.toFixed(2), gl: true };
    },
    rect: rectApi,
    tap: () => {
      if (!glOn) Static.set(!Static.on);
    },
    eyes: () => {
      if (!MX.MVP) return null;
      const r = stage.getBoundingClientRect();
      const a = screenOf([-LX, 0, 0]), b = screenOf([LX, 0, 0]);
      return [[a[0] + r.left, a[1] + r.top], [b[0] + r.left, b[1] + r.top]];
    },
  });

  return api;
}
