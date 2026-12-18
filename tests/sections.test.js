// Ingredient sections (lib/sections.js) and "Show amounts in the steps" (lib/inline.js), swept over every recipe and style.
import { describe, it, expect } from 'vitest';
import { R } from '../lib/data.js';
import { calc, normalize, lines, setUnits } from '../lib/engine.js';
import { buildCtx } from '../lib/ctx.js';
import { gearSteps } from '../lib/gear.js';
import { sectionsFor } from '../lib/sections.js';
import { inlineAmts } from '../lib/inline.js';

const all = [];
for (const id of Object.keys(R)) for (const style of Object.keys(R[id].styles)) all.push([id, style]);
const build = (id, style, units = 'us') => {
  setUnits(units, false);
  const c = calc(id, normalize(id, { style }), {}), L = lines(c);
  const steps = gearSteps(c.st.steps(buildCtx(id, c, units)), c.gear);
  return { L, steps };
};

describe('ingredient sections', () => {
  it('files every ingredient once, under a heading when there is more than one part', () => {
    for (const [id, style] of all) {
      const { L } = build(id, style), S = sectionsFor(id, R[id], L);
      expect(S.reduce((n, g) => n + g.items.length, 0), id + '/' + style).toBe(L.length);
      for (const g of S) expect(g.items.length).toBeGreaterThan(0);
      if (S.length > 1) for (const g of S) {
        expect(g.label, id + '/' + style).toBeTruthy();
        for (const x of g.items) expect(x.name, id + '/' + style).not.toMatch(/, for the (filling|frosting|glaze|topping|ganache|crust|caramel|meringue)$/);
      }
    }
  });
  it('splits the yule log into sponge, frosting and ganache', () => {
    const { L } = build('yule-log', 'classic'), S = sectionsFor('yule-log', R['yule-log'], L);
    expect(S.map(g => g.label)).toEqual(['Sponge', 'Frosting', 'Ganache']);
    expect(S[2].items.map(x => x.name)).toContain('Heavy cream');
  });
  it('puts a pie crust first and keeps one-part recipes as a plain list', () => {
    const p = build('pecan-pie', 'classic');
    expect(sectionsFor('pecan-pie', R['pecan-pie'], p.L)[0].label).toBe('Crust');
    const c = build('chocolate-chip-cookies', 'chewy');
    expect(sectionsFor('chocolate-chip-cookies', R['chocolate-chip-cookies'], c.L)).toHaveLength(1);
  });
});

describe('amounts in the steps', () => {
  const show = (id, style, units) => {
    const { L, steps } = build(id, style, units), ins = inlineAmts(id, R[id], steps, L);
    return steps.map((s, i) => { let t = s[1]; for (const x of [...ins[i]].sort((a, b) => b.at - a.at)) t = t.slice(0, x.at) + ' (' + x.text + ')' + t.slice(x.at); return t; });
  };
  it('places each ingredient at most once, at a real spot, outside brackets, in both unit systems', () => {
    for (const units of ['us', 'metric']) for (const [id, style] of all) {
      const { L, steps } = build(id, style, units), ins = inlineAmts(id, R[id], steps, L);
      expect(ins.flat().length, id + '/' + style).toBeLessThanOrEqual(L.length);
      ins.forEach((list, i) => {
        const t = steps[i][1];
        for (const x of list) {
          expect(x.text.trim(), id + '/' + style).not.toBe('');
          expect(x.at).toBeGreaterThan(0); expect(x.at).toBeLessThanOrEqual(t.length);
          expect(/[A-Za-zé]$/.test(t.slice(0, x.at)), id + '/' + style + ': ' + t.slice(0, x.at)).toBe(true);
          const before = t.slice(0, x.at);
          expect((before.match(/\(/g) || []).length, id + '/' + style).toBe((before.match(/\)/g) || []).length);
        }
      });
    }
  });
  it('reads naturally', () => {
    const y = show('yule-log', 'classic').join('\n');
    expect(y).toMatch(/Whip the eggs \(4\), sugar \(½ cup\)/);
    expect(y).toMatch(/Sift the cocoa \(⅓ cup\)/);
    expect(y).toMatch(/dust a thin cotton tea towel \(or a large sheet of parchment\) with cocoa\./);
    expect(y).toMatch(/ganache cream \(¾ cup\)/);
    expect(show('chocolate-chip-cookies', 'chewy').join('\n')).toMatch(/both sugars \(¼ cup granulated, 1⅛ cups light brown\)/);
    expect(show('biscuits', 'fluffy').join('\n')).toMatch(/Butter a cake pan/);
    expect(show('lasagna', 'meat').join('\n')).toMatch(/half the Parmesan,/);
    expect(show('pumpkin-pie', 'classic').join('\n')).toMatch(/spices \([^)]*cinnamon/);
  });
});
