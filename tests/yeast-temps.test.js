// One water/milk temperature for yeast doughs everywhere (Evan found 100°F in a note and 105°F in the step).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const files = ['lib/data.js', 'lib/data-more.js', 'lib/data-100.js', 'lib/data-stove.js', 'lib/data-dinner.js', 'lib/data-cook.js', 'lib/copycat.js'].map(f => [f, readFileSync(f, 'utf8')]);
describe('yeast liquid temperature', () => {
  it('warm water or milk for yeast is always about 105°F (40°C)', () => {
    const bad = [];
    for (const [f, s] of files) for (const m of s.matchAll(/warm(?:ed)?,? (?:the )?(?:water|milk|milk and water|water and milk)?[^.;"'`]{0,40}?about (\d+)°F[ ,(]+(\d+)°C/gi)) if (m[1] !== '105' || m[2] !== '40') bad.push(`${f}: ${m[0]}`);
    expect(bad).toEqual([]);
  });
  it('no doubled brackets like "(about 105°F (40°C))"', () => {
    const bad = files.flatMap(([f, s]) => [...s.matchAll(/\([^()]*°F \(\d+°C\)\)/g)].map(m => `${f}: ${m[0]}`));
    expect(bad).toEqual([]);
  });
});
