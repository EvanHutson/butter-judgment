import { describe, it, expect } from 'vitest';
import { R } from '../lib/data.js';
import { calc, normalize, lines, setUnits } from '../lib/engine.js';
import { buildCtx } from '../lib/ctx.js';
import { gearGroups, applyGear, gearSteps } from '../lib/gear.js';

describe('Your kitchen gear', () => {
  for (const id of Object.keys(R)) {
    const k0 = Object.keys(R[id].styles);
    it(`${id}: recommended gear changes nothing`, () => {
      for (const style of k0) {
        const s = normalize(id, { style }), a = calc(id, s), b = calc(id, s, {});
        expect(b.temp).toEqual(a.st.temp); expect(b.b0).toBe(a.b0); expect(b.gear.changed).toBe(false); expect(b.gear.notes.filter(n => n[0] !== 'Pie plate')).toEqual([]);
      }
    });
    for (const g of gearGroups(id)) for (const o of g.opts) {
      it(`${id}: ${g.k}=${o.k}`, () => {
        for (const style of k0) {
          if (!gearGroups(id, style).some(x => x.k === g.k)) continue;
          const s = normalize(id, { style }), c = calc(id, s, { [g.k]: o.k });
          const temps = Array.isArray(c.temp) ? c.temp : [c.temp];
          for (const t of temps) { expect(t).toBeGreaterThanOrEqual(R[id].heat === 'pot' ? 180 : 275); expect(t).toBeLessThanOrEqual(550); }
          expect(c.b1).toBeGreaterThan(c.b0); expect(c.total).toBeGreaterThan(0);
          if (!o.rec) expect(c.gear.notes.length).toBeGreaterThan(0);
          const steps = gearSteps(c.st.steps(buildCtx(id, c, 'us')), c.gear);
          if (id === 'pizza-dough' && g.k === 'surface' && o.k !== 'steel') expect(steps.map(x => x[1]).join(' ')).not.toMatch(/steel/);
          expect(steps.length).toBeGreaterThan(2);
          if (g.k === 'maxheat' && o.k === '500') temps.forEach(t => expect(t).toBeLessThanOrEqual(500));
        }
      });
    }
  }
  it('extra steps go just before the preheat', () => {
    for (const id of ['pie']) {
      const g = { pan: 'iron', pieplate: 'ceramic' }, c = calc(id, normalize(id, {}), g), st = gearSteps(c.st.steps(buildCtx(id, c, 'us')), c.gear);
      const i = st.findIndex(x => x[2] === '' && c.gear.pre.some(p => p[0] === x[0]));
      expect(i).toBeGreaterThanOrEqual(0);
    }
  });
  it('fan oven plus dark pan drops 25°F, not 50°F', () => {
    const G = applyGear('brownies', { oven: 'fan', pan: 'dark' });
    expect(G.dT).toBe(-25); expect(G.tf).toBeLessThan(1);
  });
  it('cast iron is only offered where it makes sense', () => {
    expect(gearGroups('cornbread').find(g => g.k === 'pan').opts.map(o => o.k)).toContain('iron');
    expect(gearGroups('cheesecake').find(g => g.k === 'pan').opts.map(o => o.k)).not.toContain('iron');
  });
  it('waffles and pancakes skip the oven question', () => {
    expect(gearGroups('waffles').map(g => g.k)).not.toContain('oven');
    expect(gearGroups('pancakes').map(g => g.k)).toContain('griddle');
  });
});
