/**
 * Définitions SVG partagées de l'accueil (maquette 8-lion, teinte papier) :
 * lunettes d'aviateur du lion fixe et de l'appel final, recoloration des gravures (#lt-papier,
 * lue par le jeton --lion-filter). Décoratif, invisible, aucun texte.
 */
export function LionDefs() {
  return (
    <svg
      className="lion-defs"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="gBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2cf" />
          <stop offset=".22" stopColor="#e8c27c" />
          <stop offset=".5" stopColor="#8a5f27" />
          <stop offset=".72" stopColor="#d9ad62" />
          <stop offset="1" stopColor="#4d3414" />
        </linearGradient>
        <linearGradient id="gBrass2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#5a3d18" />
          <stop offset=".5" stopColor="#e2b96d" />
          <stop offset="1" stopColor="#fff0c8" />
        </linearGradient>
        <radialGradient id="gGlass" cx=".38" cy=".3" r=".8">
          <stop offset="0" stopColor="#22343a" />
          <stop offset=".45" stopColor="#0a1214" />
          <stop offset="1" stopColor="#010303" />
        </radialGradient>
        <radialGradient id="gShadow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <g id="gLens">
          <circle r="58" fill="#120d09" transform="translate(3 5)" />
          <circle r="44" fill="url(#gGlass)" />
          <path d="M-30 -18 A36 36 0 0 1 14 -36" fill="none" stroke="#e9f6ff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
          <path d="M-34 6 A35 35 0 0 0 -8 34" fill="none" stroke="#46f0fd" strokeOpacity=".35" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="6" y="-30" width="14" height="22" rx="4" fill="#fff" fillOpacity=".18" transform="rotate(28)" />
          <ellipse cx="2" cy="14" rx="22" ry="6" fill="none" stroke="#eee6d3" strokeOpacity=".14" strokeWidth="2" />
          <circle r="47" fill="none" stroke="url(#gBrass)" strokeWidth="18" />
          <circle r="55" fill="none" stroke="#2b1c0b" strokeOpacity=".6" strokeWidth="1.5" />
          <circle r="39" fill="none" stroke="#2b1c0b" strokeOpacity=".7" strokeWidth="1.5" />
          <path d="M-40 -24 A47 47 0 0 1 22 -42" fill="none" stroke="#fff8e4" strokeOpacity=".8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="33.2" cy="-33.2" r="4" fill="url(#gBrass2)" />
          <circle cx="-33.2" cy="-33.2" r="4" fill="url(#gBrass2)" />
          <circle cx="33.2" cy="33.2" r="4" fill="url(#gBrass2)" />
          <circle cx="-33.2" cy="33.2" r="4" fill="url(#gBrass2)" />
        </g>
        {/* recoloration de la gravure par la luminance (fond papier vers encre) */}
        <filter id="lt-papier" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.3700 0.7265 0.1411 0 -0.0891 0.3700 0.7265 0.1411 0 -0.0891 0.3700 0.7265 0.1411 0 -0.0891 0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="linear" slope="-0.8706" intercept="0.9569" />
            <feFuncG type="linear" slope="-0.8431" intercept="0.9412" />
            <feFuncB type="linear" slope="-0.7608" intercept="0.9098" />
          </feComponentTransfer>
        </filter>
        <g id="gGoggles">
          <ellipse cx="645" cy="352" rx="150" ry="62" fill="url(#gShadow)" />
          <path d="M524 333 C 512 330 502 323 492 312" fill="none" stroke="#1c120b" strokeWidth="15" strokeLinecap="round" />
          <path d="M524 333 C 512 330 502 323 492 312" fill="none" stroke="#35b5fe" strokeWidth="1.6" strokeDasharray="4 4" opacity=".9" />
          <path d="M762 333 C 774 330 784 323 794 312" fill="none" stroke="#1c120b" strokeWidth="15" strokeLinecap="round" />
          <path d="M762 333 C 774 330 784 323 794 312" fill="none" stroke="#35b5fe" strokeWidth="1.6" strokeDasharray="4 4" opacity=".9" />
          <rect x="610" y="322" width="64" height="15" rx="7" fill="url(#gBrass)" />
          <use href="#gLens" transform="translate(574 339)" />
          <use href="#gLens" transform="translate(711 339)" />
        </g>
      </defs>
    </svg>
  );
}
