import { R, DRAW } from './bj';
import { CC, ccStyle } from './copycat';
import { drawAny } from './ccdraw';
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
/** A recipe drawing for a particular style and flavour. */
export function styleArt(id: string, style: string, mix?: string) {
  const r = R[id], st = r.styles[style] || Object.values(r.styles)[0];
  const s0 = { style, size: 'regular', mix: mix && r.mix[mix] ? mix : Object.keys(r.mix)[0], ex: {}, sw: {}, count: r.def || 12, pan: r.pans ? (r.panDef || Object.keys(r.pans)[0]) : undefined, pans: 1 };
  return DRAW[id](st, s0, r);
}
/** The drawing for a copycat favorite: its base recipe drawn with its own style, flavor and toppings. */
export function ccArt(key: string) {
  const C = (CC as any)[key], r = R[C.id];
  const s0 = { style: C.base, cc: key, size: C.size || 'regular', mix: C.mix, ex: { ...(C.ex || {}) }, sw: {}, count: r.def || 12, pan: r.pans ? (C.pan || r.panDef || Object.keys(r.pans)[0]) : undefined, pans: 1 };
  return drawAny(C.id, ccStyle(key), s0, r);
}
