import { describe, it, expect } from 'vitest';
import { HINTS, QUIPS } from '../lib/mascot-lines.js';
import * as d from '../lib/data.js';

describe('homepage mascot lines', () => {
  it('has a long, unique catalog of tap hints that fit on one phone line', () => {
    expect(HINTS.length).toBeGreaterThanOrEqual(60);
    expect(new Set(HINTS).size).toBe(HINTS.length);
    for (const h of HINTS) {
      expect(h.length, h).toBeLessThanOrEqual(48);
      expect(/\b[Tt]ap\b/.test(h), `${h} should invite a tap`).toBe(true);
      expect(/favourite|colour|flavour/i.test(h), h).toBe(false);
    }
  });
  it('keeps the bubble verdicts unique and wired through data.js', () => {
    expect(new Set(QUIPS).size).toBe(QUIPS.length);
    expect(d.QUIPS).toBe(QUIPS);
    expect(QUIPS).toContain('Margarine from a tub? Objection.');
  });
});
