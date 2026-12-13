// Shared helpers for the recipe audit: proportions by job, option sweeps and text checks.
import { R, ING } from '../../lib/data.js';
import { calc, normalize, grams, ROLE, eff, partOf } from '../../lib/engine.js';
import { CC, ccFor, ccStyle } from '../../lib/copycat.js';

// Grain = everything that does flour's job, plus oats, cornmeal and rice flour (oatmeal cookies, cornbread, shortbread).
const GRAIN = { oats: 1, cornmeal: 1, rice: 1 };
const FRUIT = ['apples', 'mberries', 'berries', 'fcran', 'cherries', 'peaches'];

/* Grams by job for one ingredient map (preset or blend), main part only, toppings left out. */
export function roles(id, ing, allParts = false) {
  const r = R[id], o = { grain: 0, liquid: 0, fat: 0, sugar: 0, egg: 0, salt: 0, soda: 0, powder: 0, yeast: 0, fruit: 0, corn: 0, total: 0 };
  for (const k in ing) {
    if (ING[k].top) continue;
    const g = grams(k, ing[k]); o.total += g;
    if (FRUIT.includes(k)) o.fruit += g;
    if (k === 'corn') o.corn += g;
    if (!allParts && partOf(r, k) !== 'main') continue;
    if (GRAIN[k]) o.grain += g;
    for (const j in ROLE[k] || {}) o[j === 'flour' ? 'grain' : j] += g * ROLE[k][j];
    if (k === 'egg' || k === 'yolk' || k === 'eggwhite') o.egg += g;
    if (k === 'salt') o.salt += g; if (k === 'soda' || k === 'soda2') o.soda += g; if (k === 'tartar') o.powder += g * 0;  if (k === 'powder') o.powder += g; if (k === 'yeast') o.yeast += g;
  }
  o.water = o.liquid + o.egg * .75; // water that hydrates a dough: liquids plus three-quarters of the egg
  return o;
}
/* Percent of grain (baker's percentage), or of the whole batch for salt. */
export const pct = (o, k) => k === 'saltAll' ? o.salt / o.total * 100 : k === 'thick' ? (o.fruit ? o.corn / o.fruit * 100 : 0) : (o.grain ? o[k] / o.grain * 100 : 0);

export const kindOf = (A, style) => A.styleKind?.[style] || A.kind;

/* 11 × 11 points across the texture sliders. */
export const GRID = []; for (let a = 0; a <= 10; a++) for (let b = 0; b <= 10; b++) GRID.push([a / 10, b / 10]);
export const blendIng = (id, pos) => eff(id, { pos, style: Object.keys(R[id].styles)[0] });

/* Every tested style of a recipe, plus every copycat favorite built on it (lib/copycat.js). Each copycat is swept
   like a style: s0 is the setup that selects it, ing its own amounts, base the style whose rules it follows. */
export const variants = id => [
  ...Object.keys(R[id].styles).map(style => ({ label: style, s0: { style }, ing: R[id].styles[style].ing, base: style })),
  ...ccFor(id).map(k => ({ label: 'copycat ' + k, s0: { style: CC[k].base, cc: k }, ing: ccStyle(k).ing, base: CC[k].base, cc: k })),
];
/* Every setup a baker can reach: style (or copycat) × mix-in × extras on/off, with optional overrides. */
export function setups(id, extra = {}) {
  const r = R[id], out = [], ex = Object.keys(r.extras || {});
  for (const v of variants(id)) for (const mix of Object.keys(r.mix)) for (const on of ex.length ? [false, true] : [false])
    out.push({ ...v.s0, mix, ex: on ? Object.fromEntries(ex.map(k => [k, 1])) : {}, ...extra });
  return out;
}
export const run = (id, s, gear = {}) => calc(id, normalize(id, s), gear);
