import { R, DRAW } from './bj';
/** The default drawing for a recipe, as inner SVG markup for a 400×400 viewBox. */
export function recipeArt(id: string) {
  const r = R[id], k0 = Object.keys(r.styles)[0], st = r.styles[k0];
  const s0 = { style: k0, size: 'regular', mix: Object.keys(r.mix)[0], ex: {}, sw: {}, count: r.def || 12, pan: r.pans ? (r.panDef || Object.keys(r.pans)[0]) : undefined, pans: 1 };
  return DRAW[id](st, s0, r);
}
/** Three recipe drawings layered into one picture for a category card. */
export function collageArt(ids: string[]) {
  const [a, b, c] = ids;
  const place = (id: string | undefined, x: number, y: number, w: number) => id ? `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 400 400">${recipeArt(id)}</svg>` : '';
  return place(b, -18, 40, 250) + place(c, 168, 40, 250) + place(a, 70, 110, 290);
}
