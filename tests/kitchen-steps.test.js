// Every "Your kitchen" choice must reach the method steps it affects, in every recipe and style.
import { describe, it, expect, afterEach } from 'vitest';
import { R } from '../lib/data.js';
import { calc, normalize, lines, setUnits } from '../lib/engine.js';
import { buildCtx } from '../lib/ctx.js';
import { gearGroups, gearSteps } from '../lib/gear.js';

const run = (id, style, gear, units = 'us') => {
  setUnits(units, gear.scale === 'no');
  const c = calc(id, normalize(id, { style }), gear);
  return { c, steps: gearSteps(c.st.steps(buildCtx(id, c, units)), c.gear), L: lines(c) };
};
const txt = steps => steps.map(x => x[1]).join(' \n ');
const all = [];
for (const id of Object.keys(R)) for (const style of Object.keys(R[id].styles)) all.push([id, style]);
const has = (id, style, k) => gearGroups(id, style).some(g => g.k === k);
afterEach(() => setUnits('us'));

describe('Your kitchen rewrites the method', () => {
  it('recommended gear flags no step as changed', () => {
    for (const [id, style] of all) expect(run(id, style, {}).steps.filter(x => x[3]).map(x => id + '/' + style + ': ' + x[0])).toEqual([]);
  });

  it('no scale: no gram amounts anywhere in the method or the ingredient list, in either unit setting', () => {
    for (const [id, style] of all) for (const units of ['us', 'metric']) {
      const { steps, L } = run(id, style, { scale: 'no' }, units);
      for (const x of steps) { expect(x[1], `${id}/${style}/${units}: ${x[0]}`).not.toMatch(/\d\s?g\b/); expect(x[2] || '', `${id}/${style} why`).not.toMatch(/\d\s?g\b/); }
      for (const l of L) expect(l.amt, `${id}/${style}/${units}: ${l.name}`).not.toMatch(/\d\s?g\b/);
    }
  });

  it('no scale: dough is divided by eye, with a tip', () => {
    const { steps } = run('pizza-dough', 'ny', { scale: 'no' });
    const s = steps.find(x => /Divide/.test(x[1]));
    expect(s[1]).toMatch(/Divide into 2 equal balls/); expect(s[2]).toMatch(/No scale\?/); expect(s[3]).toBe('Kitchen scale');
  });

  it('with a scale, sizes stay in grams', () => {
    expect(txt(run('pizza-dough', 'ny', {}).steps)).toMatch(/\d+ g balls/);
  });

  it('by hand: no machine speeds or attachments, and kneading is by hand', () => {
    for (const [id, style] of all) if (has(id, style, 'mixer')) {
      const t = txt(run(id, style, { mixer: 'none' }).steps);
      expect(t, `${id}/${style}`).not.toMatch(/\bon (low|medium)|speed|dough hook|paddle|beaters/);
      if (/[Kk]nead \d|[Kk]nead by/.test(t)) expect(t, `${id}/${style}`).toMatch(/[Kk]nead by hand/);
    }
  });

  it('hand mixer: kneading moves to the counter; creaming says hand mixer', () => {
    for (const [id, style] of all) if (has(id, style, 'mixer')) {
      const { steps } = run(id, style, { mixer: 'hand' }), t = txt(steps);
      expect(t).not.toMatch(/dough hook/);
      expect(steps.some(x => x[3]), `${id}/${style} has no step changed for a hand mixer`).toBe(true);
    }
  });

  it('stand mixer: kneading uses the dough hook', () => {
    for (const id of ['pizza-dough', 'bagels', 'sandwich-bread', 'cinnamon-rolls', 'dinner-rolls', 'croissants'])
      for (const style of Object.keys(R[id].styles)) if (has(id, style, 'mixer')) expect(txt(run(id, style, {}).steps), `${id}/${style}`).toMatch(/dough hook/);
  });

  it('by hand takes longer than the machine', () => {
    const m = t => +t.match(/[Kk]nead[^0-9]*(\d+)/)[1];
    expect(m(txt(run('bagels', 'classic', { mixer: 'none' }).steps))).toBeGreaterThan(m(txt(run('bagels', 'classic', {}).steps)));
  });

  it('every non-default mixer, surface, griddle and waffle-iron choice changes at least one step', () => {
    for (const [id, style] of all) for (const g of gearGroups(id, style)) {
      if (!['mixer', 'surface', 'griddle', 'iron', 'oven'].includes(g.k)) continue;
      for (const o of g.opts) if (!o.rec) expect(run(id, style, { [g.k]: o.k }).steps.some(x => x[3]), `${id}/${style} ${g.k}=${o.k}`).toBe(true);
    }
  });

  it('pizza surface: the steel never appears unless it was picked', () => {
    for (const style of ['ny', 'neo', 'thin']) for (const o of ['stone', 'iron', 'sheet']) expect(txt(run('pizza-dough', style, { surface: o }).steps)).not.toMatch(/steel/);
  });

  it('fan oven: the preheat says fan, and the temperatures drop everywhere', () => {
    for (const [id, style] of all) if (has(id, style, 'oven')) expect(txt(run(id, style, { oven: 'fan' }).steps), `${id}/${style}`).toMatch(/fan setting/);
    expect(txt(run('muffins', 'bakery', { oven: 'fan' }).steps)).toMatch(/Bake 5 minutes at 400°F \(205°C\), then lower to 350°F/);
  });

  it('electric griddle: nothing tells you to tilt it; nonstick never mentions a griddle', () => {
    for (const style of Object.keys(R.pancakes.styles)) {
      expect(txt(run('pancakes', style, { griddle: 'electric' }).steps)).not.toMatch(/tilt/);
      expect(txt(run('pancakes', style, { griddle: 'nonstick' }).steps)).not.toMatch(/griddle/);
    }
  });

  it('cast iron for yeasted doughs is never preheated empty under rising dough', () => {
    for (const id of ['cinnamon-rolls', 'dinner-rolls', 'focaccia']) for (const style of Object.keys(R[id].styles)) {
      const { steps, c } = run(id, style, { pan: 'iron' });
      expect(c.gear.pre).toEqual([]);
      if (has(id, style, 'pan')) expect(txt(steps), `${id}/${style}`).toMatch(/cast-iron skillet/);
    }
  });

  it('crusty dinner rolls ask about the baking sheet, not a pan', () => {
    expect(has('dinner-rolls', 'crusty', 'pan')).toBe(false); expect(has('dinner-rolls', 'crusty', 'sheet')).toBe(true);
  });
});
