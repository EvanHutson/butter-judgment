// Method steps must be clear to a beginner: say what to line a pan with, explain kitchen terms the first
// time they appear in a style (sling, crimp, peaks, cutting in fat, re-rolling scraps), and avoid "tent".
import { describe, it, expect } from 'vitest';
import { R } from '../lib/data.js';
import { calc, normalize, setUnits } from '../lib/engine.js';
import { buildCtx } from '../lib/ctx.js';
import { gearSteps } from '../lib/gear.js';
import { CC, ccSetup } from '../lib/copycat.js';

setUnits('us');
const methods = [];
const tails = [];
const add = (name, id, state) => {
  const c = calc(id, normalize(id, state), {});
  const steps = gearSteps(c.st.steps(buildCtx(id, c, 'us')), c.gear);
  methods.push([name, steps.map(x => x[1] + (x[2] ? ' ' + x[2] : '')).join('\n')]);
  const last = steps.map(x => x[1]).reduce((a, t, i) => (/\b(Bake|bake|Roast|Fry|Cook)\b/.test(t) ? i : a), steps.length - 1);
  tails.push([name, steps.slice(last).map(x => x[1]).join(' ')]);
};
for (const id of Object.keys(R)) for (const style of Object.keys(R[id].styles)) add(id + '/' + style, id, { style });
for (const k of Object.keys(CC)) add('copycat ' + k, CC[k].id, ccSetup(k));

// [rule, phrase that needs explaining, explanation that must appear in the same method]
const RULES = [
  ['lined sheet says parchment', /(?<!parchment-)(?<!foil-)\blined (baking )?sheets?\b/, null],
  ['"line ..." says with what', /\bline (your|the|a|two)( baking| muffin| cupcake)? (sheets?|tin|pans?)\s*[.,]/, null],
  ['no "tent" jargon', /\btent\b/i, null],
  ['scraps say how to re-roll', /\bscraps once\b|Re-roll scraps/, null],
  ['parchment sling is explained', /parchment sling/, /hanging over two sides/],
  ['crimp is explained', /\bcrimp\b/, /wavy pattern|tuck/],
  ['peaks are explained', /\b(soft|stiff|firm) peaks\b/, /lift the (whisk|beaters)|droop at the tip|stand straight up/],
  ['cutting in fat says how', /\b[Cc]ut in the cold\b/, /pastry blender|fingertips/],
  ['peeling parchment follows rolling between two sheets', /Peel off the top sheet of parchment/, /between two sheets of parchment/],
  ['folds say how', /\bsets? of folds\b|stretch and fold/i, /wet hand|over itself|stretch (one|each) side/],
];

describe('method steps are clear for beginners', () => {
  for (const [rule, find, need] of RULES) it(rule, () => {
    const bad = methods.filter(([, t]) => find.test(t) && (need ? !need.test(t) : true)).map(([n, t]) => n + ': ' + (t.match(find) || [''])[0]);
    expect(bad).toEqual([]);
  });
});

// After the oven, every method says where the bake goes: a wire rack, a plate or board, the table, or the fridge.
it('every method says where the bake goes once it is done', () => {
  const where = /rack|plate|board|towel|[Ss]erve|bowls|tray|on the (sheet|pan|parchment)|chill|fridge|\bRest\b/;
  expect(tails.filter(([, t]) => !where.test(t)).map(([n]) => n)).toEqual([]);
});

// Less common equipment is explained on the page, with a swap or a clear "you need this".
import { EQUIP, equipFor, stepLinks } from '../lib/equip.js';
import { byId } from '../lib/shop.ts';
const stepsOf = (id, state) => { const c = calc(id, normalize(id, state), {}); return gearSteps(c.st.steps(buildCtx(id, c, 'us')), c.gear); };
describe('equipment to check', () => {
  it('every item says what it is and gives a swap or says it is a must', () => {
    for (const e of EQUIP) { expect(e.what, e.k).toBeTruthy(); expect(!!e.swap !== !!e.must, e.k).toBe(true); }
  });
  it('picks up the items each method uses', () => {
    const ks = (id, style) => equipFor(stepsOf(id, { style })).map(e => e.k);
    expect(ks('yule-log', 'classic')).toContain('towel');
    expect(ks('angel-food-cake', 'classic')).toContain('tube');
    expect(ks('spritz-cookies', 'classic')).toContain('press');
    expect(ks('churros', 'bakery')).toEqual(expect.arrayContaining(['fry', 'piping']));
    expect(ks('pizza-dough', 'ny')).toEqual(expect.arrayContaining(['stone', 'peel']));
    expect(ks('soft-pretzels', 'classic')).not.toContain('stone');
    expect(ks('chocolate-chip-cookies', 'chewy')).toEqual([]);
  });
});

describe('amazon links in the steps', () => {
  it('every linked item is a real catalog product', () => {
    for (const e of EQUIP) if (e.p) expect(byId[e.p], e.k).toBeTruthy();
  });
  it('stays sparing: at most two per method, each linked once, must-haves first', () => {
    let linked = 0;
    for (const id of Object.keys(R)) for (const style of Object.keys(R[id].styles)) {
      const steps = stepsOf(id, { style }), ls = stepLinks(steps);
      expect(ls.length, id + '/' + style).toBeLessThanOrEqual(2);
      expect(new Set(ls.map(l => l.e.k)).size).toBe(ls.length);
      for (const l of ls) expect(steps[l.step][1].slice(l.at, l.at + l.len).length).toBeGreaterThan(2);
      if (ls.length) linked++;
    }
    expect(linked).toBeGreaterThan(5);
  });
  it('links the tool where you need it', () => {
    const ks = (id, style) => stepLinks(stepsOf(id, { style })).map(l => l.e.k);
    expect(ks('yule-log', 'classic')).toContain('towel');
    expect(ks('spritz-cookies', 'classic')).toContain('press');
    expect(ks('angel-food-cake', 'classic')).toContain('tube');
    expect(ks('madeleines', 'classic')).toContain('madeleine');
    expect(ks('churros', 'bakery')[0]).toBe('fry');
    expect(ks('chocolate-chip-cookies', 'chewy')).toEqual([]);
  });
});
