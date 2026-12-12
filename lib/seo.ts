// Landing pages built from the recipe data: one per bake problem, per substitution and per recipe style.
import { R, FIX, SW, GLABEL, calc, normalize, groupPresent } from './bj';
export const slugify = (t: string) => t.toLowerCase().replace(/&/g, ' and ').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);

export type FixPage = { id: string; slug: string; f: any };
export function fixPages(): FixPage[] {
  const out: FixPage[] = [];
  for (const id of Object.keys(FIX)) { if (!R[id]) continue; const seen = new Set<string>();
    for (const f of FIX[id]) { let s = slugify(f.q); while (seen.has(s)) s += '-2'; seen.add(s); out.push({ id, slug: s, f }); } }
  return out;
}
export const fixFor = (id: string) => fixPages().filter(p => p.id === id);
export const findFix = (id: string, slug: string) => fixPages().find(p => p.id === id && p.slug === slug);
export function applyHref(id: string, a: any) {
  if (!a) return `/recipes/${id}`;
  if (a.style) return `/recipes/${id}?style=${a.style}`;
  if (a.sw) return `/recipes/${id}?sw=${a.sw[0]}:${a.sw[1]}`;
  return `/recipes/${id}`;
}
export const fixTitle = (p: FixPage) => `${p.f.q.replace(/[.?!]$/, '')}? How to fix ${R[p.id].full}`;

export type SwapPage = { g: string; o: any; slug: string };
export function swapPages(): SwapPage[] { const out: SwapPage[] = []; for (const g of Object.keys(SW)) for (const o of SW[g]) out.push({ g, o, slug: o.id }); return out; }
export const findSwap = (g: string, slug: string) => swapPages().find(p => p.g === g && p.slug === slug);
export const swapTitle = (p: SwapPage) => `${p.o.l} instead of ${GLABEL[p.g].toLowerCase()}`;
/** Recipes (and their first fitting style) where this swap can be used. */
export function swapRecipes(g: string, o: any): { id: string; style: string }[] {
  const out: { id: string; style: string }[] = [];
  for (const id of Object.keys(R)) {
    for (const style of Object.keys(R[id].styles)) {
      const c = calc(id, normalize(id, { style }));
      if (groupPresent(g, c) && (!o.ok || o.ok(c.st))) { out.push({ id, style }); break; }
    }
  }
  return out;
}

export type StylePage = { id: string; style: string };
export function stylePages(): StylePage[] { const out: StylePage[] = []; for (const id of Object.keys(R)) { const ks = Object.keys(R[id].styles); if (ks.length < 2) continue; for (const style of ks) out.push({ id, style }); } return out; }
export const styleTitle = (id: string, style: string) => { const t = R[id].styles[style].t; return `${t} ${R[id].full}`.replace(/^./, m => m.toUpperCase()); };

/** Search titles for recipe pages: the words people type ("recipe") up front. The on-page H1 keeps its own voice. */
export const SEO_TITLE: Record<string, string> = {
  'chocolate-chip-cookies': 'Chocolate chip cookie recipe, chewy to crispy',
  gingerbread: 'Gingerbread cookie recipe, soft or cut-out',
  'peanut-butter-blossoms': 'Peanut butter blossoms recipe (kiss cookies)',
  'sugar-cookies': 'Sugar cookie recipe, soft or cut-out',
  'yule-log': 'Yule log recipe (bûche de Noël)',
  'monkey-bread': 'Monkey bread recipe, from scratch or quick',
  'pecan-pie': 'Pecan pie recipe, classic, maple or bourbon',
};
