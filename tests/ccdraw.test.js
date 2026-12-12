import { describe, it, expect } from 'vitest';
import { R } from '../lib/data.js';
import { CC, ccStyle, ccSetup } from '../lib/copycat.js';
import { CCDRAW, drawAny } from '../lib/ccdraw.js';
import { normalize, calc } from '../lib/engine.js';

describe('copycat drawings', () => {
  it('only draws copycats that exist', () => { for (const k of Object.keys(CCDRAW)) expect(CC[k], k).toBeTruthy(); });
  it('every copycat draws cleanly in the lab and on its page', () => {
    for (const k of Object.keys(CC)) {
      const C = CC[k], r = R[C.id], c = calc(C.id, normalize(C.id, ccSetup(k)));
      for (const svg of [drawAny(C.id, c.st, c.s, r), drawAny(C.id, ccStyle(k), c.s, r)]) {
        expect(svg.length, k).toBeGreaterThan(200);
        expect(svg, k).not.toMatch(/NaN|undefined/);
      }
    }
  });
});
