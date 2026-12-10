// Every blend of styles must keep sane baking ratios: flour, liquid, fat, sugar and egg stay within the
// range of the tested styles being blended (with a small margin), and cup amounts match the grams.
import { describe, it, expect, afterEach } from 'vitest';
import { R, ING, AX } from '../lib/data.js';
import { calc, normalize, setUnits, lines, grams, ROLE, eff } from '../lib/engine.js';

afterEach(() => setUnits('us'));
const roles = ing => { const o = { flour: 0, liquid: 0, fat: 0, sugar: 0, egg: 0, total: 0 };
  for (const k in ing) { const g = grams(k, ing[k]); if (ING[k].top) continue; o.total += g; for (const r in ROLE[k] || {}) o[r] += g * ROLE[k][r]; if (k === 'egg' || k === 'yolk') o.egg += g; } return o; };
const ratio = (o, k, base) => base ? o[k] / o.flour : o[k] / o.total;
const grid = []; for (let a = 0; a <= 1.0001; a += .1) for (let b = 0; b <= 1.0001; b += .1) grid.push([+a.toFixed(1), +b.toFixed(1)]);

describe('blends keep sane ratios', () => {
  for (const id of Object.keys(R)) {
    if (Object.keys(R[id].styles).length < 2) continue;
    it(id, () => {
      const S = Object.values(R[id].styles).map(st => roles(st.ing)), bad = [], base = S.every(x => x.flour > x.total * .25);
      for (const pos of grid) { const E = eff(id, { pos, style: Object.keys(R[id].styles)[0] }), o = roles(E.st.ing);
        for (const k of ['liquid', 'fat', 'sugar', 'egg']) { const v = S.map(x => ratio(x, k, base)), lo = Math.min(...v), hi = Math.max(...v), x = ratio(o, k, base);
          if (x < lo * .85 - .01 || x > hi * 1.15 + .01) bad.push(`${pos} ${k} ${x.toFixed(2)} not in ${lo.toFixed(2)}–${hi.toFixed(2)}`); }
        if (base) { const v = S.map(x => x.flour / x.total), x = o.flour / o.total; if (x < Math.min(...v) * .9 || x > Math.max(...v) * 1.1) bad.push(`${pos} flour share ${x.toFixed(2)}`); } }
      expect(bad.slice(0, 5)).toEqual([]);
    });
  }
});

describe('pizza "Our pick" (the bug Evan baked)', () => {
  it('4 × 12 in with no scale is about 60–66% water to flour in cups too', () => {
    setUnits('us', true);
    const c = calc('pizza-dough', normalize('pizza-dough', { style: 'ny', pos: [.12, .25], count: 4, dv: 12 }), { scale: 'no' });
    const L = lines(c), cups = s => { const m = s.match(/^(\d*)([¼⅓⅜½⅝⅔¾⅞⅛]?)\s*cups?/); const F = { '': 0, '¼': .25, '⅓': .333, '⅜': .375, '½': .5, '⅝': .625, '⅔': .667, '¾': .75, '⅞': .875, '⅛': .125 }; return (+m[1] || 0) + F[m[2]]; };
    const fl = L.find(l => /flour/i.test(l.name)), wa = L.find(l => /water/i.test(l.name));
    const h = cups(wa.amt) * 236 / (cups(fl.amt) * 127);
    expect(h).toBeGreaterThan(.57); expect(h).toBeLessThan(.68);
  });
});

describe('cup amounts match the grams', () => {
  it('every cup line converts back to within 7% of its grams (or 1 tbsp), in every recipe and style', () => {
    const F = { '': 0, '⅛': .125, '¼': .25, '⅓': 1 / 3, '⅜': .375, '½': .5, '⅝': .625, '⅔': 2 / 3, '¾': .75, '⅞': .875 }, bad = [];
    for (const id in R) for (const style of Object.keys(R[id].styles)) for (const big of [false, true]) {
      setUnits('us', true); const s0 = R[id].pans ? { style, pans: big ? 3 : 1 } : { style, count: big ? R[id].max : R[id].def };
      const c = calc(id, normalize(id, s0), { scale: 'no' }), L = lines(c);
      for (const l of L) { const m = l.amt.match(/^(\d*)([⅛¼⅓⅜½⅝⅔¾⅞]?) cups?\b/); const d = ING[l.k]; if (!m || !d?.cup) continue;
        const want = c.ing[l.k] !== undefined ? null : null; const got = ((+m[1] || 0) + F[m[2]]) * d.cup;
        const g = Object.keys(c.ing).filter(k => k === l.k).reduce((a, k) => a + c.ing[k] * c.sc, 0); if (!g || l.sw) continue;
        if (Math.abs(got - g) > Math.max(g * .07, d.cup / 16)) bad.push(`${id}/${style}: ${l.amt} ${l.name} = ${got.toFixed(0)} g, recipe ${g.toFixed(0)} g`); }
    }
    expect(bad).toEqual([]);
  });
});
