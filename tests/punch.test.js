import { describe, it, expect } from 'vitest';
import { cardFor, stamps, earnedBadges, recipesFor, PUNCH_NEED } from '../lib/punch';
import { SEASONS } from '../lib/seasons';
import { R } from '../lib/data.js';

const at = (s) => new Date(s + 'T12:00:00Z');
describe('seasonal punch cards', () => {
  it('runs the holiday card from Nov 28 into the new year', () => {
    const c = cardFor(at('2026-12-11'));
    expect(c.key).toBe('holiday-2026');
    expect(c.from.toISOString().slice(0, 10)).toBe('2026-11-28');
    expect(c.to.toISOString().slice(0, 10)).toBe('2027-01-02');
    expect(cardFor(at('2027-01-01')).key).toBe('holiday-2026');
    expect(cardFor(at('2027-01-02')).key).toBe('fresh-start-2027');
  });
  it('gives every day of the year exactly one card, with windows that touch', () => {
    let prev = cardFor(at('2026-01-01'));
    for (let d = 1; d < 400; d++) {
      const c = cardFor(new Date(+at('2026-01-01') + d * 864e5));
      if (c.key !== prev.key) expect(+c.from).toBe(+prev.to);
      expect(+c.to).toBeGreaterThan(+c.from);
      prev = c;
    }
  });
  it('only lists recipes that exist', () => {
    for (const s of SEASONS) { const r = recipesFor(s); expect(r.length).toBeGreaterThanOrEqual(PUNCH_NEED); for (const id of r) expect(R[id], id).toBeTruthy(); }
  });
  it('stamps distinct season recipes inside the window only', () => {
    const c = cardFor(at('2026-12-11'));
    const acts = [
      { recipe: 'gingerbread', created_at: '2026-12-01T10:00:00Z' },
      { recipe: 'gingerbread', created_at: '2026-12-02T10:00:00Z' },
      { recipe: 'pecan-pie', created_at: '2026-11-20T10:00:00Z' }, // before the window
      { recipe: 'bagels', created_at: '2026-12-03T10:00:00Z' }, // not on the menu
      { recipe: 'yule-log', created_at: '2026-12-10T10:00:00Z' },
    ];
    expect(stamps(c, acts)).toEqual(['gingerbread', 'yule-log']);
    expect(earnedBadges(acts, at('2026-12-11'))).toEqual([]);
    acts.push({ recipe: 'shortbread', created_at: '2026-12-11T09:00:00Z' });
    expect(earnedBadges(acts, at('2026-12-11')).map(b => b.key)).toEqual(['holiday-2026']);
    // Still earned after the season ends.
    expect(earnedBadges(acts, at('2027-03-01')).map(b => b.key)).toEqual(['holiday-2026']);
  });
});
