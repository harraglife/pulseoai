/**
 * Bloc .flow (constat + méthode) : rail qui se remplit, pastille qui suit l'étape, barre d'étapes collante,
 * filets du rail vers le numéro de l'étape, signe infini qui se dessine.
 * Tout le décor est aria-hidden ; les libellés de la barre d'étapes viennent de CSS content: attr(data-label),
 * recopiés des h3 existants (aucun texte HTML ajouté).
 * Initialisé à l'approche du bloc (fx.ts) ; loin du bloc, le défilement ne déclenche plus aucune mesure.
 */
import { cl, easeOut3, isMob } from "./palette";

type StepGeo = { top: number; bot: number; ny: number; nx: number; tgt: HTMLElement };

export function initFlow(flow: HTMLElement, root: HTMLElement, RM: boolean): () => void {
  const rail = flow.querySelector<HTMLElement>("[data-rail]");
  const fill = rail?.querySelector<HTMLElement>(".rail__fill");
  const past = root.querySelector<HTMLElement>("[data-pastille]");
  const sbar = root.querySelector<HTMLElement>("[data-stepbar]");
  const loopEl = flow.querySelector<HTMLElement>("[data-loop]");
  const pain = flow.querySelector<HTMLElement>(".pain");
  if (!rail || !fill || !loopEl || !pain) return () => {};
  const loopSvg = loopEl.querySelector("svg");
  const loopPath = loopEl.querySelector("path");
  const spans = sbar ? Array.from(sbar.querySelectorAll<HTMLElement>("span")) : [];
  const ind = sbar ? sbar.querySelector<HTMLElement>("i") : null;
  const steps = Array.from(flow.querySelectorAll<HTMLElement>("[data-step]"));
  const html = document.documentElement;
  const geo: { top: number; bot: number; steps: StepGeo[] } = { top: 0, bot: 0, steps: [] };
  let active = -1, lastState = -2, lastQ = -1, dead = false;
  const timers = new Set<number>();
  const offs: Array<() => void> = [];

  steps.forEach((s, i) => {
    const h3 = s.querySelector("h3");
    if (spans[i] && h3) spans[i].setAttribute("data-label", (h3.textContent || "").replace(/\s+/g, " ").trim());
    if (spans[i]) {
      const go = () => {
        const y = s.getBoundingClientRect().top + window.scrollY - (isMob() ? 98 : 112);
        if (window.__lenis) window.__lenis.scrollTo(y);
        else window.scrollTo({ top: y, behavior: RM ? "auto" : "smooth" });
      };
      spans[i].addEventListener("click", go);
      offs.push(() => spans[i].removeEventListener("click", go));
    }
  });

  function bounds() {
    const sy = window.scrollY;
    const top = pain!.getBoundingClientRect().top + sy + (isMob() ? 64 : 120);
    const lsv = (loopSvg || loopEl!).getBoundingClientRect();
    const bot = lsv.top + sy + lsv.height / 2;
    return { top, bot };
  }
  function measure() {
    const fy = flow.getBoundingClientRect().top + window.scrollY;
    const { top, bot } = bounds();
    geo.top = top;
    geo.bot = bot;
    rail!.style.top = top - fy + "px";
    rail!.style.height = Math.max(0, bot - top) + "px";
    live(true);
  }
  function lemni(q: number) {
    const r = isMob() ? 62 : 78, n = 120;
    let dd = "";
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.PI / 2;
      const den = 1 + Math.pow(Math.sin(a), 2);
      const lx = (r * Math.cos(a)) / den, ly = (0.9 * r * Math.sin(a) * Math.cos(a)) / den;
      const sx = 0, sy = -60 + 120 * (i / n);
      const x = sx + (lx - sx) * q, y = sy + (ly - sy) * q;
      dd += (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
    }
    return dd;
  }
  function live(force?: boolean) {
    const sy = window.scrollY;
    const fr = flow.getBoundingClientRect();
    const { top, bot } = bounds();
    if (force || Math.abs(top - geo.top) > 0.5 || Math.abs(bot - geo.bot) > 0.5) {
      rail!.style.top = top - (fr.top + sy) + "px";
      rail!.style.height = Math.max(0, bot - top) + "px";
    }
    geo.top = top;
    geo.bot = bot;
    const rx = rail!.getBoundingClientRect().left;
    geo.steps = steps.map((s, i) => {
      const r = s.getBoundingClientRect();
      // cible du filet : le numéro de l'étape
      const tgt = s.querySelector<HTMLElement>(".step__n") as HTMLElement;
      const t = tgt.getBoundingClientRect();
      const ny = Math.round(t.top + t.height / 2 - r.top), nx = Math.round(t.left);
      const g = geo.steps[i];
      if (force || !g || g.ny !== ny || g.nx !== nx) {
        const lk = s.querySelector<HTMLElement>(".step__link");
        if (lk) {
          lk.style.top = ny + "px";
          lk.style.width = Math.max(0, nx - rx - 6) + "px";
        }
      }
      return { top: r.top + sy, bot: r.bottom + sy, ny, nx, tgt };
    });
  }
  function update() {
    live();
    const vh = innerHeight, sy = window.scrollY, read = sy + vh * 0.5;
    const p = cl((read - geo.top) / Math.max(1, geo.bot - geo.top), 0, 1);
    fill!.style.transform = "scaleY(" + p.toFixed(4) + ")";
    const S = geo.steps;
    let a = -1, f = 0;
    for (let i = 0; i < S.length; i++)
      if (read >= S[i].top && read < S[i].bot) {
        a = i;
        f = i + (read - S[i].top) / (S[i].bot - S[i].top);
      }
    const inPain = read >= geo.top - 40 && (S.length ? read < S[0].top : false);
    const state = a >= 0 ? a + 1 : inPain ? 0 : -1;
    if (past) {
      const showP = state >= 0 && read < geo.bot - 60;
      past.classList.toggle("is-on", showP);
      if (state !== lastState && state >= 0) {
        past.setAttribute("data-s", String(state));
        past.setAttribute("data-n", state > 0 ? "0" + state : "");
        past.classList.remove("is-flip");
        void past.offsetWidth;
        past.classList.add("is-flip");
      }
    }
    if (a !== active) {
      steps.forEach((s, i) => s.querySelector(".step__link")?.classList.toggle("is-on", i === a));
      if (a >= 0) {
        const num = S[a].tgt;
        const id = window.setTimeout(() => {
          timers.delete(id);
          num.classList.remove("is-flash");
          void num.offsetWidth;
          num.classList.add("is-flash");
        }, 560);
        timers.add(id);
      }
      active = a;
    }
    lastState = state;
    if (sbar) {
      const on = S.length > 0 && read > S[0].top + 40 && sy + 120 < S[S.length - 1].bot - 140;
      sbar.classList.toggle("is-on", on);
      // la copie claire de la navigation s'efface tant que la barre d'étapes est là (comme la maquette)
      html.toggleAttribute("data-stepbar", on);
      spans.forEach((s, i) => s.classList.toggle("is-on", i === a));
      if (ind && a >= 0) ind.style.transform = "translateX(" + (cl(f - 0.5, 0, 3) * 100).toFixed(2) + "%)";
    }
    if (loopPath) {
      const lr = loopEl!.getBoundingClientRect();
      const q = RM ? 1 : easeOut3(cl((vh * 0.86 - lr.top) / (vh * 0.42), 0, 1));
      if (Math.abs(q - lastQ) > 0.002) {
        loopPath.setAttribute("d", lemni(q));
        lastQ = q;
      }
    }
  }

  let ticking = false, rafT = 0, near = true;
  const onScroll = () => {
    if (ticking || !near) return;
    ticking = true;
    rafT = requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  };
  let rzT = 0;
  const remeasure = () => {
    measure();
    update();
  };
  const onResize = () => {
    clearTimeout(rzT);
    rzT = window.setTimeout(remeasure, 160);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("load", remeasure);
  document.fonts?.ready.then(() => {
    if (!dead) remeasure();
  });
  measure();
  update();
  // mesures tardives (images, polices, formulaire)
  const late = window.setTimeout(remeasure, 1200);
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => onResize()) : null;
  ro?.observe(flow);
  // loin du bloc : plus de mesures au défilement (une dernière mise à jour éteint pastille et barre d'étapes)
  const nio = new IntersectionObserver((es) => {
    const v = es[es.length - 1].isIntersecting;
    if (v === near) return;
    near = v;
    if (!ticking) {
      ticking = true;
      rafT = requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    }
  }, { rootMargin: "50% 0px" });
  nio.observe(flow);

  return () => {
    dead = true;
    cancelAnimationFrame(rafT);
    clearTimeout(rzT);
    clearTimeout(late);
    timers.forEach((id) => clearTimeout(id));
    ro?.disconnect();
    nio.disconnect();
    offs.forEach((f) => f());
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", remeasure);
    html.removeAttribute("data-stepbar");
    sbar?.classList.remove("is-on");
    past?.classList.remove("is-on", "is-flip");
  };
}
