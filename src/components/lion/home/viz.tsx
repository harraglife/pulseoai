import { Pxs } from "./pixels";

/**
 * Visuels des 4 étapes de « Comment ça marche ? » : cartes d'interface abstraites, sans texte ni donnée.
 * Repris de la maquette 8-lion ; les parties animées sont remplies par home/steps.ts.
 */

export function Viz1() {
  return (
    <div className="viz viz-1" aria-hidden="true" data-viz="1">
      <svg viewBox="0 0 560 360" aria-hidden="true" focusable="false">
        <g className="v-chan">
          <rect className="v-card" x="0.5" y="30.5" width="150" height="62" rx="10" />
          <Pxs name="camera" x={16} y={47} size={28} />
          <rect className="v-bar" x="58" y="52" width="70" height="7" rx="2" />
          <rect className="v-bar" x="58" y="66" width="46" height="7" rx="2" />
          <rect className="v-card" x="0.5" y="149.5" width="150" height="62" rx="10" />
          <Pxs name="phone" x={16} y={166} size={28} />
          <rect className="v-bar" x="58" y="171" width="64" height="7" rx="2" />
          <rect className="v-bar" x="58" y="185" width="52" height="7" rx="2" />
          <rect className="v-card" x="0.5" y="268.5" width="150" height="62" rx="10" />
          <Pxs name="building" x={16} y={285} size={28} />
          <rect className="v-bar" x="58" y="290" width="74" height="7" rx="2" />
          <rect className="v-bar" x="58" y="304" width="40" height="7" rx="2" />
        </g>
        <path className="v-line" d="M151 61 C 200 61, 200 180, 236 180" />
        <path className="v-line" d="M151 180 H 236" />
        <path className="v-line" d="M151 299 C 200 299, 200 180, 236 180" />
        <path className="v-acc v-flow" d="M151 61 C 200 61, 200 180, 236 180" />
        <path className="v-acc v-flow" d="M151 180 H 236" />
        <path className="v-acc v-flow" d="M151 299 C 200 299, 200 180, 236 180" />
        <rect className="v-card" x="236.5" y="50.5" width="322" height="260" rx="12" />
        <rect className="v-fill" x="258" y="74" width="10" height="10" />
        <rect className="v-bar" x="278" y="74" width="120" height="10" rx="2" />
        <path className="v-line" d="M256 102 H 538" />
        <Pxs name="inbox" x={258} y={124} size={24} />
        <rect className="v-bar" x="296" y="128" width="190" height="7" rx="2" />
        <rect className="v-bar" x="296" y="141" width="130" height="7" rx="2" />
        <Pxs name="person" x={258} y={184} size={24} />
        <rect className="v-bar" x="296" y="188" width="160" height="7" rx="2" />
        <rect className="v-bar" x="296" y="201" width="96" height="7" rx="2" />
        <Pxs name="plug" x={258} y={244} size={24} />
        <rect className="v-bar" x="296" y="248" width="176" height="7" rx="2" />
        <rect className="v-bar" x="296" y="261" width="118" height="7" rx="2" />
        {/* clignotement en CSS (home.css) : il ne tourne que visuel révélé et à l'écran */}
        <circle className="v-dot" cx="520" cy="79" r="4" />
      </svg>
    </div>
  );
}

export function Viz2() {
  return (
    <div className="viz viz-2" aria-hidden="true" data-viz="2">
      <svg viewBox="0 0 560 360" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="bp" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" style={{ fill: "rgba(var(--ink-rgb),.13)" }} />
          </pattern>
        </defs>
        <rect x="0" y="0" width="560" height="360" fill="url(#bp)" />
        <rect className="v-card" x="20.5" y="140.5" width="88" height="80" rx="10" />
        <Pxs name="doc" x={36} y={156} size={26} />
        <Pxs name="lock" x={72} y={186} size={18} />
        <path className="v-line" d="M109 180 H 196" strokeDasharray="3 5" />
        <rect x="196" y="140" width="80" height="80" rx="16" style={{ fill: "var(--base-2)", stroke: "rgba(var(--acc-rgb),.6)" }} />
        <Pxs name="robot" x={216} y={160} size={40} />
        <path className="v-line" d="M276 180 C 320 180, 320 74, 360 74" />
        <path className="v-line" d="M276 180 H 360" />
        <path className="v-line" d="M276 180 C 320 180, 320 286, 360 286" />
        <path className="v-acc v-flow" d="M276 180 C 320 180, 320 74, 360 74" />
        <path className="v-acc v-flow" d="M276 180 H 360" />
        <path className="v-acc v-flow" d="M276 180 C 320 180, 320 286, 360 286" />
        <rect className="v-card" x="360.5" y="50.5" width="54" height="48" rx="10" />
        <Pxs name="check" x={374} y={61} size={26} />
        <rect className="v-card" x="360.5" y="156.5" width="54" height="48" rx="10" />
        <Pxs name="person" x={374} y={167} size={26} />
        <rect className="v-card" x="360.5" y="262.5" width="54" height="48" rx="10" />
        <Pxs name="plug" x={374} y={273} size={26} />
        <path className="v-line" d="M415 286 H 440" />
        <rect className="v-card" x="440.5" y="262.5" width="118" height="48" rx="10" />
        <Pxs name="mail" x={452} y={276} size={20} />
        <Pxs name="agenda" x={479} y={276} size={20} />
        <Pxs name="grid" x={506} y={276} size={20} />
        <Pxs name="doc" x={533} y={276} size={20} />
        <rect className="v-bar" x="430" y="68" width="96" height="7" rx="2" />
        <rect className="v-bar" x="430" y="82" width="60" height="7" rx="2" />
        <rect className="v-bar" x="430" y="174" width="110" height="7" rx="2" />
        <rect className="v-bar" x="430" y="188" width="70" height="7" rx="2" />
      </svg>
    </div>
  );
}

export function Viz3() {
  return (
    <div className="viz viz-3 viz-tests" aria-hidden="true" data-viz="3">
      <svg viewBox="0 0 560 360" aria-hidden="true" focusable="false">
        <rect x="20" y="22" width="64" height="64" rx="14" style={{ fill: "var(--pine)" }} />
        <Pxs name="robot" x={36} y={38} size={32} ivory />
        <path className="v-line" d="M84 54 H 150" />
        <path className="v-acc v-flow" d="M84 54 H 150" />
        <rect className="v-card" x="150.5" y="30.5" width="388" height="48" rx="10" />
        <Pxs name="mail" x={168} y={42} size={24} />
        <Pxs name="grid" x={232} y={42} size={24} />
        <Pxs name="agenda" x={296} y={42} size={24} />
        <Pxs name="doc" x={360} y={42} size={24} />
        <Pxs name="inbox" x={424} y={42} size={24} />
        <Pxs name="phone" x={488} y={42} size={24} />
        <g data-tests transform="translate(20 116)" />
        <path className="v-line" d="M20 282 H 540" />
        <Pxs name="cup" x={20} y={302} size={30} />
        <rect className="v-bar" x="66" y="306" width="150" height="7" rx="2" />
        <rect className="v-bar" x="66" y="320" width="96" height="7" rx="2" />
        <rect className="sw-bg v-fill" x="482" y="302" width="56" height="32" rx="16" />
        <rect className="sw-k" x="510" y="306" width="24" height="24" rx="12" style={{ fill: "var(--sheet-2)" }} />
      </svg>
    </div>
  );
}

export function Viz4() {
  return (
    <div className="viz viz-4" aria-hidden="true" data-viz="4">
      <svg viewBox="0 0 560 360" aria-hidden="true" focusable="false">
        <rect className="v-card" x="20.5" y="24.5" width="518" height="56" rx="12" />
        <Pxs name="person" x={40} y={40} size={24} />
        <Pxs name="robot" x={494} y={40} size={24} />
        <rect className="v-bar" x="84" y="49" width="392" height="6" rx="3" />
        <rect className="v-fill" data-auto-bar x="84" y="49" width="40" height="6" rx="3" />
        <circle data-auto-knob cx="124" cy="52" r="9" style={{ fill: "var(--ink)" }} />
        <path className="v-line" d="M20 210 H 540" />
        <g className="gate">
          <rect x="262" y="150" width="36" height="36" rx="10" style={{ fill: "var(--base-2)", stroke: "rgba(var(--acc-rgb),.7)" }} />
          <Pxs name="person" x={270} y={158} size={20} ivory />
          <path d="M280 186 V 200" style={{ stroke: "rgba(var(--acc-rgb),.7)" }} />
        </g>
        <g data-items />
        <rect className="v-card" x="20.5" y="262.5" width="518" height="70" rx="12" />
        <g data-log transform="translate(40 282)" />
      </svg>
    </div>
  );
}
