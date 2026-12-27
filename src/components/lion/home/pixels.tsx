import type { CSSProperties } from "react";

/**
 * Icônes pixel 7 x 7 de la maquette 8-lion (décoratives, aria-hidden, aucun texte).
 * Chaque motif est une grille de 7 lignes ; « # » = pixel allumé.
 * Dans les icônes animées (.px-lit), chaque pixel s'allume avec un délai (x + y) x 28 ms, comme la maquette.
 */
export const PX = {
  // cartes d'agents
  prospection: ["..###..", ".#...#.", "#..#..#", "#.###.#", "#..#..#", ".#...#.", "..###.."],
  commercial: ["..###.#", ".#...##", "#...###", "#......", "#.....#", ".#...#.", "..###.."],
  chat: [".#####.", "#.....#", "#.#.#.#", "#.....#", ".##.##.", "...#...", "......."],
  vocal: ["...#...", ".#.#.#.", ".#.#.#.", "##.#.##", ".#.#.#.", ".#.#.#.", "...#..."],
  mail: [".......", "#######", "##...##", "#.#.#.#", "#..#..#", "#.....#", "#######"],
  doc: ["####...", "#..##..", "#...##.", "#.###.#", "#.....#", "#.###.#", "#######"],
  person: ["..###..", "..###..", "...#...", ".#####.", "#.###.#", "..#.#..", "..#.#.."],
  agenda: [".#...#.", "#######", "#.....#", "#.#.#.#", "#.....#", "#.#.#.#", "#######"],
  // « Des agents IA conçus pour votre entreprise »
  mesure: ["#######", "#.#.#.#", "#.#.#.#", "#.....#", "#######", ".......", "......."],
  lock: ["..###..", ".#...#.", ".#...#.", "#######", "###.###", "###.###", "#######"],
  bulb: ["..###..", ".#...#.", "#.....#", "#..#..#", ".#.#.#.", "..###..", "..###.."],
  grid: ["##.##.#", "##.##.#", ".......", "##.##.#", "##.##.#", ".......", "##.##.#"],
  // limites, pastille
  cross: ["#.....#", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#.....#"],
  compass: ["...#...", "...#...", ".......", "##...##", ".......", "...#...", "...#..."],
  pencil: ["......#", ".....##", "....###", "...###.", "..###..", ".###...", "##....."],
  plug: [".#...#.", ".#...#.", "#######", "#######", ".#####.", "..###..", "...#..."],
  eye: [".......", "..###..", ".#...#.", "#..#..#", ".#...#.", "..###..", "......."],
  // visuels des étapes
  camera: [".......", "#####..", "#...#.#", "#...###", "#...#.#", "#####..", "......."],
  phone: ["##.....", "###....", ".##....", "..##...", "...##..", "....###", ".....##"],
  building: [".#####.", ".#.#.#.", ".#####.", ".#.#.#.", ".#####.", ".#.#.#.", "###.###"],
  inbox: [".......", "#######", "#.....#", "#.....#", "##...##", "#.###.#", "#######"],
  robot: ["...#...", ".#####.", "#.....#", "#.#.#.#", "#.....#", ".#####.", "#.#.#.#"],
  check: [".......", "......#", ".....#.", "#...#..", ".#.#...", "..#....", "......."],
  cup: [".......", ".###...", "#...#..", "#...###", "#...#.#", ".###..#", "......."],
  // avis clients
  star: ["...#...", "...#...", "#######", ".#####.", "..###..", ".##.##.", ".#...#."],
} as const;

export type PxName = keyof typeof PX;

function cells(name: PxName): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  PX[name].forEach((row, y) => {
    for (let x = 0; x < 7; x++) if (row[x] === "#") out.push([x, y]);
  });
  return out;
}

/** Icône animée (.px), pixels allumés en cascade quand le bloc .px-lit entre à l'écran. */
export function Px({ name, className = "px", i }: { name: PxName; className?: string; i?: number }) {
  return (
    <svg className={className} viewBox="0 0 7 7" aria-hidden="true" focusable="false" data-i={i}>
      {cells(name).map(([x, y]) => (
        <rect key={x + "-" + y} x={x} y={y} width="1" height="1" style={{ "--d": (x + y) * 28 + "ms" } as CSSProperties} />
      ))}
    </svg>
  );
}

/** Icône posée dans un visuel SVG (svg imbriqué, coordonnées du visuel). */
export function Pxs({ name, x, y, size, ivory = false }: { name: PxName; x: number; y: number; size: number; ivory?: boolean }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 7 7" className={ivory ? "pxs pxs--ivory" : "pxs"} shapeRendering="crispEdges">
      {cells(name).map(([cx, cy]) => (
        <rect key={cx + "-" + cy} x={cx} y={cy} width="1" height="1" />
      ))}
    </svg>
  );
}
