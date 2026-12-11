import { describe, it, expect } from 'vitest';
import { SEASONS, seasonFor } from '../lib/seasons';
import { HOLIDAY, SECTIONS } from '../lib/holiday';
import { R } from '../lib/data.js';

const valid = p => R[p.id] && R[p.id].styles[p.style] && (!p.mix || R[p.id].mix[p.mix]);
describe('seasonal features', () => {
  it('every pick points at a real recipe, style and flavour', () => {
    for (const s of SEASONS) for (const p of s.picks) expect(valid(p), `${s.k}: ${p.id}/${p.style}/${p.mix}`).toBeTruthy();
    for (const p of [...HOLIDAY, ...SECTIONS.flatMap(x => x.picks)]) expect(valid(p), p.name).toBeTruthy();
  });
  it('each season has at least 4 picks and windows are in date order', () => {
    let prev = 0;
    for (const s of SEASONS) { expect(s.picks.length).toBeGreaterThanOrEqual(4); const v = s.from[0] * 100 + s.from[1]; expect(v).toBeGreaterThan(prev); prev = v; }
  });
  it('picks the right feature for the date, wrapping round the new year', () => {
    const at = (m, d) => seasonFor(new Date(2026, m - 1, d)).k;
    expect(at(12, 11)).toBe('holiday'); expect(at(1, 1)).toBe('holiday'); expect(at(1, 2)).toBe('fresh-start');
    expect(at(2, 10)).toBe('valentines'); expect(at(7, 4)).toBe('summer'); expect(at(10, 31)).toBe('fall'); expect(at(11, 20)).toBe('thanksgiving');
  });
});
