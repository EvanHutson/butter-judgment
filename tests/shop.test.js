import { describe, it, expect } from 'vitest';
import { P, gearFor, SHELVES } from '../lib/shop';
import { ICONS } from '../lib/icons';
import { R } from '../lib/data.js';

describe('gear catalog', () => {
  it('every product has an icon, a pick, a search and real recipes', () => {
    for (const p of P) {
      expect(ICONS[p.icon], p.id).toBeTruthy();
      expect(p.pick && p.q && p.why, p.id).toBeTruthy();
      for (const r of p.recipes || []) expect(R[r], `${p.id} → ${r}`).toBeTruthy();
    }
    expect(new Set(P.map(p => p.id)).size).toBe(P.length);
  });
  it('most recommended gear on recipes links to a product', () => {
    let n = 0, hit = 0;
    for (const id in R) for (const [t] of R[id].hw) { n++; if (gearFor(t)) hit++; }
    expect(hit / n).toBeGreaterThan(.8);
  });
  it('every shelf has at least four products', () => {
    for (const s of SHELVES) expect(P.filter(s.filter).length, s.k).toBeGreaterThanOrEqual(4);
  });
});
