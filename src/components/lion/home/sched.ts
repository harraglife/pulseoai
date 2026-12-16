/**
 * Ordonnancement des effets de l'accueil : rien de lourd pendant le chargement, rien qui tourne à vide.
 * - idle() : petite tâche quand le navigateur est libre (requestIdleCallback, repli setTimeout) ;
 * - whenNear() : initialisation d'un effet seulement quand sa section approche de l'écran ;
 * - visLoop() : boucle rAF qui s'arrête vraiment hors écran ou onglet caché, et repart à leur retour.
 */
export type Stop = () => void;

type IdleWin = Window & {
  requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Lance fn au prochain moment libre (au plus tard après `timeout` ms). Renvoie l'annulation. */
export function idle(fn: () => void, timeout = 1200): Stop {
  const w = window as IdleWin;
  if (typeof w.requestIdleCallback === "function") {
    const id = w.requestIdleCallback(fn, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(fn, 50);
  return () => clearTimeout(id);
}

/**
 * Initialise un effet quand `el` approche de l'écran (marge `margin`), dans une tâche libre.
 * Renvoie l'arrêt (observateur, tâche en attente et effet déjà lancé).
 */
export function whenNear(el: Element, init: () => Stop, margin = "100% 0px"): Stop {
  let stop: Stop | null = null, cancel: Stop | null = null, dead = false;
  const run = () => {
    cancel = null;
    if (dead) return;
    try {
      stop = init();
    } catch (e) {
      if (window.console) console.info("[accueil]", (e as Error).message);
    }
  };
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    cancel = idle(run, 500);
  }, { rootMargin: margin });
  io.observe(el);
  return () => {
    dead = true;
    io.disconnect();
    cancel?.();
    stop?.();
  };
}

export type Loop = {
  /** relance la boucle (si l'élément est à l'écran et l'onglet visible) */
  wake: () => void;
  /** arrêt définitif */
  stop: Stop;
  /** élément à l'écran (marge comprise) */
  readonly vis: boolean;
};

/**
 * Boucle rAF liée à un élément : tourne seulement s'il est à l'écran (marge `margin`) et l'onglet visible ;
 * hors de là, aucun rAF n'est demandé. frame(dt, now) peut renvoyer false pour s'endormir (rien à animer) ;
 * wake() la relance. onVis(v) est appelé à chaque entrée ou sortie de l'écran.
 */
export function visLoop(
  el: Element,
  frame: (dt: number, now: number) => boolean | void,
  opts: { margin?: string; onVis?: (v: boolean) => void; autostart?: boolean } = {},
): Loop {
  let vis = false, raf = 0, last = 0, dead = false;
  const auto = opts.autostart !== false;
  const run = (now: number) => {
    raf = 0;
    if (dead || !vis || document.hidden) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    if (frame(dt, now) === false) {
      last = 0;
      return;
    }
    if (!raf) raf = requestAnimationFrame(run);
  };
  const wake = () => {
    if (raf || dead || !vis || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(run);
  };
  const sleep = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  };
  const io = new IntersectionObserver((es) => {
    const v = es[es.length - 1].isIntersecting;
    if (v === vis) return;
    vis = v;
    opts.onVis?.(v);
    if (v && auto) wake();
    else if (!v) sleep();
  }, { rootMargin: opts.margin ?? "40px" });
  io.observe(el);
  const onHid = () => {
    if (document.hidden) sleep();
    else if (auto) wake();
  };
  document.addEventListener("visibilitychange", onHid);
  return {
    wake,
    stop() {
      dead = true;
      sleep();
      io.disconnect();
      document.removeEventListener("visibilitychange", onHid);
    },
    get vis() {
      return vis;
    },
  };
}
