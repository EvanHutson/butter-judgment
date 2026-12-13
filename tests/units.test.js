// Metric means grams and °C first, on every recipe and copycat; units and the scale pick never disagree.
import { describe, it, expect, afterEach } from 'vitest';
import { R } from '../lib/data.js';
import { calc, normalize, lines, setUnits, metricTemps } from '../lib/engine.js';
import { buildCtx } from '../lib/ctx.js';
import { gearSteps } from '../lib/gear.js';
import { CC, ccSetup } from '../lib/copycat.js';
import { reconcile } from '../lib/prefs.ts';

afterEach(() => setUnits('us'));
const setups = [];
for (const id of Object.keys(R)) for (const style of Object.keys(R[id].styles)) setups.push([id + '/' + style, id, { style }]);
for (const k of Object.keys(CC)) setups.push(['copycat ' + k, CC[k].id, ccSetup(k)]);
// What RecipeLab shows in metric (scale picked or left at the default).
const metric = (id, s0) => {
  setUnits('metric', false);
  const c = calc(id, normalize(id, s0), {});
  const steps = gearSteps(c.st.steps(buildCtx(id, c, 'metric')), c.gear).map(x => x.map((y, i) => i < 3 ? metricTemps(y) : y));
  return { c, L: lines(c), steps };
};
// A °F reading that is not inside brackets after its °C value.
const fFirst = t => /\d°F(?![^()]*\))/.test(t || '');

describe('Metric grams', () => {
  it('every cup measure on every recipe and copycat becomes grams', () => {
    const bad = [];
    for (const [tag, id, s] of setups) for (const l of metric(id, s).L) if (/\b(cups?|tsp|tbsp)\b/.test(l.amt) && !/\d\s?g\b/.test(l.amt)) bad.push(`${tag}: ${l.amt} ${l.name}`);
    expect(bad).toEqual([]);
  });
  it('every method temperature reads °C first, with °F in brackets', () => {
    const bad = [];
    for (const [tag, id, s] of setups) for (const x of metric(id, s).steps) for (const t of x.slice(0, 3)) if (fFirst(t)) bad.push(`${tag}: ${t}`);
    expect(bad).toEqual([]);
  });
  it('converts readings exactly and oven changes as differences', () => {
    expect(metricTemps('Heat the oven to 350°F (175°C).')).toBe('Heat the oven to 175°C (350°F).');
    expect(metricTemps('Bake 425°F → 375°F (220 → 190°C)')).toBe('Bake 220 → 190°C (425°F → 375°F)');
    expect(metricTemps('until 165°F in the center')).toBe('until 74°C (165°F) in the center');
    expect(metricTemps('about 200–205°F inside')).toBe('about 93–96°C (200–205°F) inside');
    expect(metricTemps('lower the oven by 25°F.')).toBe('lower the oven by 15°C (25°F).');
    expect(metricTemps('Turn the oven down by 75°F (about 40°C)')).toBe('Turn the oven down by about 40°C (75°F)');
    expect(metricTemps('warm milk (about 105°F, 40°C)')).toBe('warm milk (about 40°C, 105°F)');
    expect(metricTemps('Most ovens run 15–25°F off.')).toBe('Most ovens run 8–15°C (15–25°F) off.');
  });
});

describe('Units and the kitchen scale agree', () => {
  const base = { units: 'us', level: 'comfortable', sciHidden: false, showWhy: false, gear: {} };
  it('picking Metric clears No scale', () => {
    const p = { ...base, gear: { scale: 'no', oven: 'fan' } };
    const next = reconcile({ ...p, units: 'metric' }, { units: 'metric' });
    expect(next.units).toBe('metric'); expect(next.gear.scale).toBeUndefined(); expect(next.gear.oven).toBe('fan');
  });
  it('picking No scale switches to US cups', () => {
    const p = { ...base, units: 'metric' };
    const next = reconcile({ ...p, gear: { scale: 'no' } }, { gear: { scale: 'no' } });
    expect(next.units).toBe('us'); expect(next.gear.scale).toBe('no');
  });
  it('an old saved mix of Metric + No scale loads as grams', () => {
    expect(reconcile({ ...base, units: 'metric', gear: { scale: 'no' } }).gear.scale).toBeUndefined();
  });
});
