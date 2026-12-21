import { describe, it, expect } from 'vitest';
import { R, CATS } from '../lib/data.js';
import { CC } from '../lib/copycat.js';
import { buildIndex, search, ALIASES } from '../lib/search.js';

const ix = buildIndex(R, CATS, CC);
const top = q => search(ix, q)[0]?.href;
const titles = q => search(ix, q).map(h => h.title);

describe('recipe search', () => {
  it('indexes every recipe, category and copycat once', () => {
    expect(ix.length).toBe(Object.keys(R).length + Object.keys(CATS).length + Object.keys(CC).length);
    expect(new Set(ix.map(e => e[0])).size).toBe(ix.length);
  });
  it('finds every recipe by its own name, first', () => {
    for (const [id, r] of Object.entries(R)) expect(top(r.n), r.n).toBe(`/recipes/${id}`);
  });
  it('finds every copycat by its name and by the place it copies', () => {
    for (const c of Object.values(CC)) {
      expect(search(ix, c.name).map(h => h.href), c.name).toContain(`/copycat/${c.slug}`);
      expect(search(ix, c.by, 40).map(h => h.href), c.by).toContain(`/copycat/${c.slug}`);
    }
  });
  it('every alias points at a real recipe and wins its search', () => {
    for (const [k, id] of Object.entries(ALIASES)) { expect(R[id], k).toBeTruthy(); expect(top(k), k).toBe(`/recipes/${id}`); }
  });
  it('copes with plurals, partial words and typos', () => {
    expect(top('brownie')).toBe('/recipes/brownies');
    expect(top('browines')).toBe('/recipes/brownies');
    expect(top('snickerdodle')).toBe('/recipes/snickerdoodles');
    expect(top('choclate chip cokies')).toBe('/recipes/chocolate-chip-cookies');
    expect(top('crossiant')).toBe('/recipes/croissants');
    expect(titles('choc')).toContain('Chocolate chip cookies');
    expect(top('Bûche de Noël')).toBe('/recipes/yule-log');
  });
  it('needs every word to match, so a two-word search stays on topic', () => {
    for (const t of titles('chocolate cake').slice(0, 4)) expect(t.toLowerCase()).not.toMatch(/cookie/);
    expect(titles('banana bread')).toContain('Banana bread');
  });
  it('puts the category first for a one-word shelf search', () => {
    expect(top('cookies')).toBe('/recipes/category/cookies');
    expect(top('cake')).toBe('/recipes/category/cakes');
  });
  it('returns nothing for empty, filler-only or unknown searches', () => {
    expect(search(ix, '')).toEqual([]);
    expect(search(ix, 'the best recipe')).toEqual([]);
    expect(search(ix, 'xylophone')).toEqual([]);
  });
});
