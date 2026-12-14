import { describe, it, expect } from 'vitest';
import { R, AX } from '../lib/data.js';
import { calc, normalize, setUnits, setupTags } from '../lib/engine.js';
import { snapshot, dims, report, accountAvg, mostLoved, extraLine } from '../lib/reviewSettings';
import { CC } from '../lib/copycat.js';

const lab = (id, s0 = {}, gear = {}) => { setUnits('us'); return calc(id, normalize(id, s0), gear); };

describe('settings snapshot saved with each verdict', () => {
  it('works for every recipe and style, small enough for the database', () => {
    for (const id of Object.keys(R)) for (const style of Object.keys(R[id].styles)) {
      const c = lab(id, { style });
      const x = snapshot(id, c, { units: 'metric', level: 'beginner', gear: {} });
      expect(x.v).toBe(1);
      expect(x.texture, id + ' ' + style).toBe(R[id].styles[style].t);
      expect(x.tk).toBe(style);
      expect(x.units).toBe('metric');
      expect(JSON.stringify(x).length, id).toBeLessThan(3000);
      expect(normalize(id, x.state).style).toBe(style);
    }
  });
  it('records a dragged slider as a custom blend with its positions and words', () => {
    const id = Object.keys(R).find(k => Object.keys(R[k].styles).length > 2 && AX[k]);
    const c = lab(id, { pos: [0.37, 0.61] });
    const x = snapshot(id, c, { units: 'us' });
    if (c.blend) { expect(x.texture).toMatch(/^Custom blend near /); expect(x.tk).toMatch(/^blend:/); }
    expect(x.pos).toEqual([0.37, 0.61]);
    expect(x.feel).toContain(' · ');
    expect(x.state.pos).toEqual([0.37, 0.61]);
  });
  it('records swaps, gear and copycat presets', () => {
    const id = Object.keys(R).find(k => R[k].styles && Object.keys(R[k].styles).length > 1 && R[k].batch === 'count');
    const c = lab(id, {}, { oven: 'convection' });
    const x = snapshot(id, c, { units: 'us', gear: { oven: 'convection' } });
    expect(Object.keys(x.gear).length).toBeGreaterThan(0);
    expect(extraLine(x)).toContain('US cups');
    const cc = Object.keys(CC)[0], cid = CC[cc].id;
    const y = snapshot(cid, lab(cid, { cc }), { units: 'us' });
    expect(y.texture).toMatch(/^Copycat: /); expect(y.tk).toBe('cc:' + cc);
  });
  it('setup tags still describe the same bake', () => {
    const id = Object.keys(R)[0], c = lab(id);
    expect(setupTags(c)[0]).toBe(snapshot(id, c, { units: 'us' }).texture);
  });
});

describe('which settings win (account-weighted)', () => {
  const S = (texture, tk, extra = {}) => ({ v: 1, texture, tk, swaps: [], extras: [], gear: {}, units: 'us', state: {}, ...extra });
  const rows = [
    // one baker spamming 5 one-star verdicts on Cakey counts once
    ...Array.from({ length: 5 }, () => ({ user_id: 'spam', recipe: 'r', stars: 1, settings: S('Cakey', 'cakey') })),
    { user_id: 'a', recipe: 'r', stars: 5, settings: S('Cakey', 'cakey') },
    { user_id: 'a', recipe: 'r', stars: 3, settings: S('Cakey', 'cakey') }, // a's two bakes average to 4
    { user_id: 'b', recipe: 'r', stars: 5, settings: S('Chewy', 'chewy', { swaps: ['Brown butter'], gear: { Oven: 'Convection' } }) },
    { user_id: 'c', recipe: 'other', stars: 1, settings: S('Chewy', 'chewy') },
    { user_id: 'd', recipe: 'r', stars: 4, settings: {}, style: 'x', tags: ['Old verdict'] }, // pre-snapshot verdict
  ];
  it('averages each account first', () => {
    const b = report(rows, 'r');
    const cakey = b.find(x => x.dim === 'Texture' && x.value === 'Cakey');
    expect(cakey.accounts).toBe(2); expect(cakey.verdicts).toBe(7); expect(cakey.avg).toBe(2.5);
    const chewy = b.find(x => x.dim === 'Texture' && x.value === 'Chewy');
    expect(chewy.accounts).toBe(1); expect(chewy.avg).toBe(5);
    expect(b.find(x => x.dim === 'Swap used').value).toBe('Brown butter');
    expect(b.find(x => x.dim === 'Kitchen: Oven').value).toBe('Convection');
    expect(b.find(x => x.value === 'Old verdict').accounts).toBe(1);
  });
  it('recipe stars count accounts, not verdicts', () => {
    const r = accountAvg(rows.filter(x => x.recipe === 'r'));
    expect(r.accounts).toBe(4); expect(r.verdicts).toBe(9);
    expect(r.avg).toBeCloseTo((1 + 4 + 5 + 4) / 4);
  });
  it('public hint needs 5 bakers, 4+ stars and a named texture', () => {
    const v = [
      { texture: 'Custom blend near Chewy', tk: 'blend:chewy', avg_stars: 5, accounts: 9 },
      { texture: 'Chewy', tk: 'chewy', avg_stars: '4.60', accounts: 5 },
      { texture: 'Cakey', tk: 'cakey', avg_stars: 4.9, accounts: 4 },
      { texture: 'Thin', tk: 'thin', avg_stars: 3.9, accounts: 20 },
    ];
    expect(mostLoved(v).texture).toBe('Chewy');
    expect(mostLoved(v.slice(2))).toBeNull();
  });
});
