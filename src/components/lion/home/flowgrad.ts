/* eslint-disable react-hooks/rules-of-hooks -- gl.useProgram est une méthode WebGL, pas un hook React */
/**
 * Appel final : dégradé fluide en WebGL 2 (lavis clair de la teinte papier), toile créée ici et rendue au démontage.
 * Repli sans WebGL : dégradé CSS (classe is-poster). 30 images par seconde au plus ; boucle arrêtée hors écran et
 * onglet caché (aucun rAF à vide) ; image figée en mouvement réduit.
 */
import { isMob } from "./palette";
import { visLoop } from "./sched";

const VS = "#version 300 es\nvoid main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }";
const FS =
  "#version 300 es\nprecision highp float; uniform float uT, uG; uniform vec2 uR; uniform vec3 uC1, uC2, uC3, uC4; out vec4 o;\n" +
  "vec2 h2(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return -1.0 + 2.0 * fract(sin(p) * 43758.5453); }\n" +
  "float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);\n" +
  " return mix(mix(dot(h2(i), f), dot(h2(i + vec2(1, 0)), f - vec2(1, 0)), u.x), mix(dot(h2(i + vec2(0, 1)), f - vec2(0, 1)), dot(h2(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y); }\n" +
  "void main(){ vec2 uv = gl_FragCoord.xy / uR; vec2 p = (uv - .5) * vec2(uR.x / uR.y, 1.0); float t = uT * .07;\n" +
  " float a = 1.885 + n(p * .5 + t) * 1.2; mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a)); vec2 q = R * p;\n" +
  " float w = n(q * .9 + vec2(t * 1.08, -t)) * 2.1; float s1 = smoothstep(-.74, .74, sin(q.x * 2.2 + w * 1.6 + t * 3.0));\n" +
  " float s2 = smoothstep(-.6, .9, sin(q.y * 5.4 * .35 + w + t * 2.0));\n" +
  " vec3 c1 = uC1, c2 = uC2, c3 = uC3, c4 = uC4;\n" +
  " vec3 A = mix(c2, c1, s1 * .82); vec3 B = mix(c4, c3, s2 * .9); vec3 col = mix(A, B, smoothstep(.2, .8, uv.y + w * .15) * .54 + .2);\n" +
  " col = mix(col, col * col + .5 * sqrt(col), .3 * (1.0 - uG)); col *= mix(.85, 1.0, uG); o = vec4(col, 1.0); }";

// teinte papier : lavis clair (bleu, papier, violet, papier profond)
const GC = [[178, 196, 246], [243, 239, 230], [208, 196, 240], [236, 231, 220]];

export function initFlowGrad(fg: HTMLElement, RM: boolean): () => void {
  // la toile et le contexte ne sont créés qu'à l'approche de la section (rien au chargement de la page)
  let stopIt: (() => void) | null = null;
  const near = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    near.disconnect();
    stopIt = start(fg, RM);
  }, { rootMargin: "600px" });
  near.observe(fg);
  return () => {
    near.disconnect();
    stopIt?.();
  };
}

type PSC = { COMPLETION_STATUS_KHR: number };

function start(fg: HTMLElement, RM: boolean): () => void {
  const force = /[?&]gl=force/.test(location.search);
  // toile posée dans la page seulement quand son programme est prêt (jamais de toile vide à l'écran)
  const c = document.createElement("canvas");
  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = c.getContext("webgl2", { alpha: false, antialias: false, premultipliedAlpha: false, failIfMajorPerformanceCaveat: !force });
  } catch {
    gl = null;
  }
  const poster = () => {
    fg.classList.add("is-poster");
    c.remove();
    return () => fg.classList.remove("is-poster");
  };
  if (!gl) return poster();
  const G = gl;
  const mk = (t: number, s: string) => {
    const x = G.createShader(t) as WebGLShader;
    G.shaderSource(x, s);
    G.compileShader(x);
    return x;
  };
  const p = G.createProgram() as WebGLProgram;
  G.attachShader(p, mk(G.VERTEX_SHADER, VS));
  G.attachShader(p, mk(G.FRAGMENT_SHADER, FS));
  G.linkProgram(p);
  // compilation en parallèle (KHR_parallel_shader_compile) : on attend qu'elle soit finie sans bloquer la page
  const psc = G.getExtension("KHR_parallel_shader_compile") as PSC | null;
  let stopRun: (() => void) | null = null, pollT = 0, stopped = false;
  const lose = () => {
    try {
      G.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      /* rien */
    }
  };
  const poll = () => {
    pollT = 0;
    if (stopped) return;
    if (psc && !G.getProgramParameter(p, psc.COMPLETION_STATUS_KHR)) {
      pollT = window.setTimeout(poll, 32);
      return;
    }
    if (!G.getProgramParameter(p, G.LINK_STATUS)) {
      lose();
      stopRun = poster();
      return;
    }
    stopRun = run(fg, RM, c, G, p);
  };
  poll();
  return () => {
    stopped = true;
    clearTimeout(pollT);
    if (stopRun) stopRun();
    else lose();
  };
}

function run(fg: HTMLElement, RM: boolean, c: HTMLCanvasElement, G: WebGL2RenderingContext, p: WebGLProgram): () => void {
  G.useProgram(p);
  const uT = G.getUniformLocation(p, "uT"), uR = G.getUniformLocation(p, "uR");
  ["uC1", "uC2", "uC3", "uC4"].forEach((n, i) => G.uniform3f(G.getUniformLocation(p, n), GC[i][0] / 255, GC[i][1] / 255, GC[i][2] / 255));
  G.uniform1f(G.getUniformLocation(p, "uG"), 1);
  const vao = G.createVertexArray();
  G.bindVertexArray(vao);
  let last = 0, lost = false;
  const t0 = performance.now();
  function size() {
    const r = fg.getBoundingClientRect();
    const dd = Math.min(window.devicePixelRatio || 1, 1) * (isMob() ? 0.6 : 0.75);
    c.width = Math.max(2, Math.round(r.width * dd));
    c.height = Math.max(2, Math.round(r.height * dd));
    G.viewport(0, 0, c.width, c.height);
  }
  function draw(now: number) {
    if (lost) return;
    G.uniform1f(uT, RM ? 12 : (now - t0) / 1000 + 12);
    G.uniform2f(uR, c.width, c.height);
    G.drawArrays(G.TRIANGLES, 0, 3);
  }
  fg.appendChild(c);
  size();
  draw(performance.now());
  // à chaque entrée dans l'écran : une image tout de suite, puis 30 images par seconde au plus
  const loop = visLoop(fg, (_dt, now) => {
    if (lost) return false;
    if (now - last < 33) return;
    last = now;
    draw(now);
  }, {
    margin: "150px",
    autostart: !RM,
    onVis: (v) => {
      if (v) draw(performance.now());
    },
  });
  const onResize = () => {
    size();
    draw(performance.now());
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
    fg.classList.add("is-poster");
    c.style.display = "none";
  };
  window.addEventListener("resize", onResize);
  c.addEventListener("webglcontextlost", onLost);
  return () => {
    loop.stop();
    window.removeEventListener("resize", onResize);
    c.removeEventListener("webglcontextlost", onLost);
    try {
      G.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      /* rien */
    }
    c.remove();
    fg.classList.remove("is-poster");
  };
}
