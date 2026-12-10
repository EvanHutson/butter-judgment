// Size dial and "your batch, to scale": presets unchanged, in-between sizes safe, every recipe drawn.
import { describe, it, expect, afterEach } from 'vitest';
import { R } from '../lib/data.js';
import { calc, normalize, setUnits, lines } from '../lib/engine.js';
import { buildCtx } from '../lib/ctx.js';
import { gearSteps } from '../lib/gear.js';
import { DIAL, dialFor, sizeAt, drawBatch, sizeSet, inTxt } from '../lib/size.js';

afterEach(() => setUnits('us'));
const styles = id => Object.keys(R[id].styles);
const run = (id, s0, gear = {}, units = 'us') => { setUnits(units, gear.scale === 'no'); const c = calc(id, normalize(id, s0), gear); return { c, steps: gearSteps(c.st.steps(buildCtx(id, c, units)), c.gear), L: lines(c) }; };
const dialVals = D => { const out = []; for (let v = D.lo; v <= D.hi + 1e-9; v += D.step) out.push(+v.toFixed(2)); return out; };

describe('size dial', () => {
  it('every dial recipe has a size set and its presets sit on the dial', () => {
    for (const id in DIAL) { expect(R[id].sizes, id).toBeTruthy(); for (const k in DIAL[id].v) expect(R[id].sizes[k], id + '/' + k).toBeTruthy(); }
  });

  it('at each preset, amounts and bake times are exactly what the preset gives', () => {
    for (const id in DIAL) for (const style of styles(id)) for (const size of ['small', 'regular', 'large']) {
      const a = run(id, { style, size }).c, D = dialFor(id, style);
      const b = run(id, { style, size, dv: D ? D.v[size] : undefined }).c;
      const z = sizeSet(id, style)[size];
      expect(a.piece, `${id}/${style}/${size}`).toBe(Math.round(a.st.piece * z.m));
      expect([b.piece, b.b0, b.b1, b.units]).toEqual([a.piece, a.b0, a.b1, a.units]);
    }
  });

  it('bigger sizes never get less dough or a shorter bake, and stay inside the checked range', () => {
    for (const id in DIAL) for (const style of styles(id)) { const D = dialFor(id, style); if (!D) continue;
      let prev = null; const lo = run(id, { style, dv: D.lo }).c, hi = run(id, { style, dv: D.hi }).c;
      for (const v of dialVals(D)) { const { c } = run(id, { style, dv: v });
        expect(c.size.v, `${id}/${style} ${v}`).toBeCloseTo(v, 5);
        if (prev) { expect(c.piece, `${id}/${style} ${v}`).toBeGreaterThanOrEqual(prev.piece); expect(c.b0, `${id}/${style} ${v}`).toBeGreaterThanOrEqual(prev.b0); }
        expect(c.b0).toBeGreaterThanOrEqual(lo.b0); expect(c.b1).toBeLessThanOrEqual(hi.b1); expect(c.b1).toBeGreaterThan(c.b0);
        prev = c; }
    }
  });

  it('out-of-range sizes are clamped and pick the nearest preset', () => {
    const s = normalize('pizza-dough', { style: 'ny', dv: 40 }); expect(s.dv).toBe(16); expect(s.size).toBe('large');
    const t = normalize('pizza-dough', { style: 'ny', dv: 'x', size: 'small' }); expect(t.dv).toBe(10);
  });

  it('pizza: a 13 in pie stretches to 13 in and the ball grows with the area', () => {
    const { c, steps } = run('pizza-dough', { style: 'ny', dv: 13, count: 3 });
    expect(steps.map(x => x[1]).join(' ')).toMatch(/to 13 in \(33 cm\)/);
    expect(c.piece).toBeGreaterThan(285); expect(c.piece).toBeLessThan(300);
    const m = run('pizza-dough', { style: 'neo', dv: 9 }, {}, 'metric').steps.map(x => x[1]).join(' ');
    expect(m).toMatch(/to 23 cm \(9 in\)/);
  });

  it('thick pan pizza sizes by pan, and the method names that pan', () => {
    expect(dialFor('pizza-dough', 'pan')).toBe(null);
    for (const size of ['small', 'regular', 'large']) {
      const { steps } = run('pizza-dough', { style: 'pan', size });
      expect(steps.find(x => x[0] === 'Pan')[1]).toContain(sizeSet('pizza-dough', 'pan')[size].p);
    }
  });

  it('no scale: no grams anywhere at any dial size', () => {
    for (const id in DIAL) for (const style of styles(id)) { const D = dialFor(id, style); if (!D) continue;
      for (const v of dialVals(D)) for (const units of ['us', 'metric']) { const { c, steps, L } = run(id, { style, dv: v }, { scale: 'no' }, units);
        for (const x of steps) expect(x[1], `${id}/${style}/${v}/${units}: ${x[0]}`).not.toMatch(/\d\s?g\b/);
        for (const l of L) expect(l.amt).not.toMatch(/\d\s?g\b/);
        expect(c.size.l, `${id}/${style}/${v}`).not.toMatch(/\d\s?g\b/); }
    }
  });

  it('pancakes: batter per pancake follows the dial', () => {
    expect(run('pancakes', { style: 'fluffy', dv: 3 }).steps.map(x => x[1]).join(' ')).toMatch(/3 tablespoons/);
    expect(run('pancakes', { style: 'fluffy', dv: 4 }).steps.map(x => x[1]).join(' ')).toMatch(/¼ cup/);
  });

  it('lengths read naturally', () => { expect(inTxt(2.5)).toBe('2½ in (6.5 cm)'); expect(inTxt(12)).toBe('12 in (30 cm)'); expect(inTxt(14, true)).toBe('36 cm (14 in)'); });
});

describe('your batch, to scale', () => {
  it('draws every recipe, style, size and pan without broken numbers', () => {
    for (const id in R) for (const style of styles(id)) {
      const setups = R[id].pans ? Object.keys(R[id].pans).flatMap(pan => [1, 3].map(pans => ({ style, pan, pans })))
        : ['small', 'regular', 'large'].flatMap(size => [R[id].min, R[id].def, R[id].max].map(count => ({ style, size, count })));
      for (const s0 of setups) { const { c } = run(id, s0), b = drawBatch(id, c, 'us');
        expect(b, `${id} ${JSON.stringify(s0)}`).toBeTruthy(); expect(b.svg).not.toMatch(/NaN|undefined|Infinity/); expect(b.h).toBeGreaterThan(40); expect(b.cap).toMatch(/\d/); }
    }
  });

  it('a bigger pizza is drawn bigger at the same count', () => {
    const r = v => { const { c } = run('pizza-dough', { style: 'ny', dv: v, count: 2 }); return +drawBatch('pizza-dough', c, 'us').svg.match(/r="([\d.]+)"/)[1]; };
    expect(r(16)).toBeGreaterThan(r(10));
  });

  it('new pan sizes keep the old defaults', () => {
    expect(normalize('chocolate-cake', {}).pan).toBe('r8'); expect(normalize('cheesecake', {}).pan).toBe('s9');
  });
});
