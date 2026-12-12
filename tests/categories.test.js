import { describe, it, expect } from 'vitest';
import { R, CATS, HOME, ALSO } from '../lib/data.js';

describe('recipe categories', () => {
  it('gives every recipe exactly one home', () => {
    const homes = Object.values(HOME).flat();
    expect(new Set(homes).size).toBe(homes.length);
    expect([...homes].sort()).toEqual(Object.keys(R).sort());
  });
  it('only uses known categories, and every category has recipes', () => {
    expect(Object.keys(HOME).sort()).toEqual(Object.keys(CATS).sort());
    for (const c of Object.keys(CATS)) expect(HOME[c].length).toBeGreaterThan(0);
    for (const [c, ids] of Object.entries(ALSO)) { expect(CATS[c]).toBeTruthy(); for (const id of ids) { expect(R[id]).toBeTruthy(); expect(R[id].cat).not.toBe(c); } }
  });
  it('sets r.cat from the home map', () => {
    for (const [c, ids] of Object.entries(HOME)) for (const id of ids) expect(R[id].cat).toBe(c);
  });
  it('keeps the old category slugs working', () => {
    for (const c of ['cookies', 'cakes', 'breakfast', 'bread']) expect(CATS[c]).toBeTruthy();
  });
});
