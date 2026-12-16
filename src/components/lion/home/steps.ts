/**
 * Visuels animés des étapes 3 (tests qui passent au vert, interrupteur) et 4 (validation puis autonomie).
 * Décoratifs (aria-hidden, sans texte). Construits à l'approche de la section (fx.ts) ; minuteries et boucle
 * arrêtées hors écran et onglet caché (rien ne tourne à vide) ; figés en mouvement réduit.
 */
import { cl, easeOut3 } from "./palette";
import { visLoop } from "./sched";

const NS = "http://www.w3.org/2000/svg";
function el(tag: string, attrs: Record<string, string | number>, parent?: Element): SVGElement {
  const e = document.createElementNS(NS, tag) as SVGElement;
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (parent) parent.appendChild(e);
  return e;
}

export function initViz3(v3: HTMLElement, RM: boolean): () => void {
  const g = v3.querySelector("[data-tests]");
  if (!g) return () => {};
  g.innerHTML = "";
  const cells: SVGElement[] = [];
  let i = 0;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) cells.push(el("rect", { class: "t", x: c * 37, y: r * 37, width: 29, height: 29, rx: 5 }, g));
  if (RM) {
    cells.forEach((c) => c.classList.add("ok"));
    return () => {
      g.innerHTML = "";
    };
  }
  // les deux minuteries n'existent que pendant que le visuel est à l'écran et l'onglet visible
  let a = 0, b = 0, vis = false;
  const tests = () => {
    if (i < cells.length) {
      cells[i].classList.add("ok");
      i++;
    } else if (i < cells.length + 14) i++;
    else {
      cells.forEach((c) => c.classList.remove("ok"));
      i = 0;
    }
  };
  const on = () => {
    if (a || !vis || document.hidden) return;
    a = window.setInterval(tests, 90);
    b = window.setInterval(() => v3.classList.toggle("sw-off"), 3200);
  };
  const off = () => {
    clearInterval(a);
    clearInterval(b);
    a = b = 0;
  };
  const io = new IntersectionObserver((es) => {
    vis = es[es.length - 1].isIntersecting;
    if (vis) on();
    else off();
  });
  io.observe(v3);
  const onHid = () => (document.hidden ? off() : on());
  document.addEventListener("visibilitychange", onHid);
  return () => {
    off();
    io.disconnect();
    document.removeEventListener("visibilitychange", onHid);
    v3.classList.remove("sw-off");
    g.innerHTML = "";
  };
}

export function initViz4(v4: HTMLElement, RM: boolean): () => void {
  const items = v4.querySelector("[data-items]"), log = v4.querySelector("[data-log]");
  const bar = v4.querySelector("[data-auto-bar]"), knob = v4.querySelector("[data-auto-knob]");
  if (!items || !log || !bar || !knob) return () => {};
  items.innerHTML = "";
  log.innerHTML = "";
  const list: Array<{ e: SVGElement; x: number; wait: number; done: boolean }> = [];
  const logRows: SVGElement[] = [];
  let t = 0, spawn = 0;
  function addLog(auto: boolean) {
    if (!log) return;
    const row = el("g", {}, log);
    el("rect", { x: 0, y: 0, width: 8, height: 8, rx: 2, style: auto ? "fill:var(--cyan)" : "fill:var(--ink)", opacity: auto ? 1 : 0.7 }, row);
    el("rect", { x: 18, y: 1, width: 120 + Math.random() * 180, height: 6, rx: 3, style: "fill:rgba(var(--ink-rgb),.18)" }, row);
    logRows.unshift(row);
    logRows.forEach((r, k) => {
      r.setAttribute("transform", "translate(0 " + k * 14 + ")");
      r.setAttribute("opacity", String(k > 2 ? 0 : 1 - k * 0.25));
    });
    if (logRows.length > 4) {
      const old = logRows.pop();
      if (old) log.removeChild(old);
    }
  }
  const reset = () => {
    knob.setAttribute("cx", "124");
    bar.setAttribute("width", "40");
    items.innerHTML = "";
    log.innerHTML = "";
    v4.classList.remove("is-auto");
  };
  if (RM) {
    knob.setAttribute("cx", "292");
    bar.setAttribute("width", "208");
    return () => {
      reset();
    };
  }
  function frame(dt: number) {
    t += dt;
    const cyc = (t % 12) / 12, auto = cyc > 0.5;
    const kx = 84 + 392 * easeOut3(cl((cyc - 0.42) / 0.12, 0, 1)) * (cyc < 0.92 ? 1 : 1 - easeOut3((cyc - 0.92) / 0.08));
    knob?.setAttribute("cx", kx.toFixed(1));
    bar?.setAttribute("width", Math.max(6, kx - 84).toFixed(1));
    v4.classList.toggle("is-auto", auto);
    spawn -= dt;
    if (spawn <= 0 && items) {
      spawn = 0.9;
      const r = el("rect", { width: 14, height: 14, rx: 3, y: 203, style: "fill:var(--ink)", opacity: 0.85 }, items);
      list.push({ e: r, x: 20, wait: 0, done: false });
    }
    for (let i = list.length - 1; i >= 0; i--) {
      const it = list[i];
      if (!auto && !it.done && it.x >= 255 && it.x < 262) {
        it.wait += dt;
        if (it.wait > 0.6) {
          it.done = true;
          it.e.style.fill = "var(--cyan)";
          addLog(false);
        }
      } else {
        it.x += 95 * dt;
        if (auto && !it.done && it.x > 262) {
          it.done = true;
          it.e.style.fill = "var(--glow)";
          addLog(true);
        }
      }
      it.e.setAttribute("x", it.x.toFixed(1));
      if (it.x > 530) {
        items?.removeChild(it.e);
        list.splice(i, 1);
      }
    }
  }
  const loop = visLoop(v4, frame, { margin: "0px" });
  return () => {
    loop.stop();
    reset();
  };
}
