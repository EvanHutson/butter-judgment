// The recipe audit, run on every push. It sweeps every recipe through every option a baker can reach and fails
// when a number, a temperature, a doneness cue, a unit conversion or an allergen goes wrong. A new recipe can't
// pass until it is in tests/audit/registry.js, which records the manual cross-check (docs/RECIPE-AUDIT.md).
import { describe, it, expect, afterEach } from 'vitest';
import { R, ING, AX, FIX, SW } from '../lib/data.js';
import { calc, normalize, lines, finalIng, setUnits, grams, F2C, DIETS, dietSw, swapFor, groupPresent, alOf, offered, partOf } from '../lib/engine.js';
import { buildCtx, allergenList, H1 } from '../lib/ctx.js';
import { gearGroups, gearSteps } from '../lib/gear.js';
import { dialFor, drawBatch } from '../lib/size.js';
import { DRAW } from '../lib/draw.js';
import { AUDIT, SOURCES, ALLERGEN_FREE } from './audit/registry.js';
import { KINDS } from './audit/kinds.js';
import { roles, pct, kindOf, GRID, blendIng, setups, run, variants } from './audit/metrics.js';
import { CC, ccFor, ccStyle, ccSetup } from '../lib/copycat.js';
import { CC_AUDIT } from './audit/registry.js';

afterEach(() => setUnits('us'));
const IDS = Object.keys(R);
const steps = (id, c, units = 'us') => gearSteps(c.st.steps(buildCtx(id, c, units)), c.gear);
const text = st => st.map(x => x[1]).join(' \n ');
const gearPicks = (id, style) => [{}, ...gearGroups(id, style).flatMap(g => g.opts.map(o => ({ [g.k]: o.k })))];
const swapsFor = (id, s) => { const c0 = run(id, s); return Object.keys(SW).filter(g => groupPresent(g, c0)).flatMap(g => SW[g].map(o => ({ [g]: o.id }))); };
// Swapped toppings (crumb flour → bread flour) keep their part, so they never count as batter.
const ingOf = c => { const o = {}; for (const it of finalIng(c)) { if (it.src && it.src !== it.k && partOf(c.r, it.src) === 'top') continue; o[it.k] = (o[it.k] || 0) + it.a; } return o; };

/* ---------- 1. The register: every recipe has been audited by hand ---------- */
describe('audit register', () => {
  it('every recipe is in tests/audit/registry.js, with a known kind, a review date and sources', () => {
    const missing = IDS.filter(id => !AUDIT[id]);
    expect(missing, 'Add these to tests/audit/registry.js after doing the manual audit in docs/RECIPE-AUDIT.md').toEqual([]);
    for (const id of IDS) {
      const A = AUDIT[id];
      expect(KINDS[A.kind], `${id}: kind`).toBeTruthy();
      for (const k of Object.values(A.styleKind || {})) expect(KINDS[k], `${id}: styleKind`).toBeTruthy();
      for (const st of Object.keys(A.styleKind || {})) expect(R[id].styles[st], `${id}: styleKind names a real style`).toBeTruthy();
      expect(A.reviewed, `${id}: reviewed`).toMatch(/^20\d\d-\d\d-\d\d$/);
      expect(A.sources.length, `${id}: sources`).toBeGreaterThan(0);
      for (const s of A.sources) expect(SOURCES[s] || /^https:\/\//.test(s), `${id}: source ${s}`).toBeTruthy();
      if (R[id].isNew) expect(A.baked, `${id}: shows "test bake pending", so baked must be false`).toBe(false);
    }
  });
  it('the register has no recipes that no longer exist', () => {
    expect(Object.keys(AUDIT).filter(id => !R[id])).toEqual([]);
  });
  it('every recipe has its full set of parts: axes, presets, fixer, drawing, heading, timeline, beginner tip and an easy style', () => {
    for (const id of IDS) {
      const r = R[id];
      expect(Object.keys(AX[id]?.pos || {}).sort(), `${id}: AX`).toEqual(Object.keys(r.styles).sort());
      for (const p of AX[id].presets) if (p[1]) expect(r.styles[p[1]], `${id}: preset ${p[0]}`).toBeTruthy();
      expect(FIX[id]?.length, `${id}: FIX`).toBeGreaterThan(0);
      expect(typeof DRAW[id], `${id}: DRAW`).toBe('function');
      expect(H1[id], `${id}: H1`).toBeTruthy();
      expect(r.timeline?.length, `${id}: timeline`).toBeGreaterThan(2);
      expect(r.begin, `${id}: begin (beginner tip)`).toBeTruthy();
      expect(Object.values(r.styles).some(s => s.easy), `${id}: one style marked easy for beginners`).toBe(true);
      expect(r.hw?.length, `${id}: hw`).toBeGreaterThan(0);
    }
  });
});

/* ---------- 2. Proportions: presets, every blend on the sliders, every swap ---------- */
const checkRange = (id, label, o, rules, bad) => {
  for (const [m, rng] of Object.entries(rules)) {
    if (!Array.isArray(rng)) continue;
    const v = pct(o, m);
    if (v < rng[0] - 1e-9 || v > rng[1] + 1e-9) bad.push(`${id} ${label}: ${m} ${v.toFixed(1)} not in ${rng[0]}–${rng[1]}`);
  }
  if (rules.lift && pct(o, 'powder') + 3 * pct(o, 'soda') < 1.5) bad.push(`${id} ${label}: no chemical leavening`);
};
describe('proportions stay inside the rules for each kind of bake', () => {
  for (const id of IDS) it(id, () => {
    const bad = [], A = AUDIT[id], multi = Object.keys(R[id].styles).length > 1;
    for (const { label: style, s0, ing, base } of variants(id)) {
      const rules = KINDS[kindOf(A, base)], all = !!rules.allParts;
      checkRange(id, style, roles(id, ing, all), rules, bad);
      // every swap, applied to the preset: the swapped recipe must still be a sane recipe of its kind
      for (const sw of swapsFor(id, s0)) {
        const c = run(id, { ...s0, sw }); if (!Object.keys(sw).every(g => swapFor(g, c))) continue;
        const o = roles(id, ingOf(c), all), lo = { ...rules };
        for (const m of ['water', 'fat', 'liquid']) if (lo[m]) lo[m] = [sw.butter ? 0 : lo[m][0] * .5, lo[m][1] * 1.25]; // oil for butter, flax egg…; shortening/coconut oil carry no water
        delete lo.saltAll; // salted butter carries its own salt
        if (sw.butter === 'salted') delete lo.salt;
        if (sw.powder === 'diyp') delete lo.soda; // homemade baking powder is soda + cream of tartar
        if (sw.egg) delete lo.egg; // an egg swap removes the egg on purpose
        checkRange(id, style + ' swap ' + JSON.stringify(sw), o, lo, bad);
      }
    }
    if (multi) for (const pos of GRID) {
      const E = blendIng(id, pos); if (!E.blend) continue;
      const near = Object.keys(R[id].styles).find(k => R[id].styles[k] === E.blend.near), rules = KINDS[kindOf(A, near)];
      checkRange(id, 'blend ' + pos, roles(id, E.st.ing, !!rules.allParts), rules, bad);
    }
    expect(bad.slice(0, 8)).toEqual([]);
  });

  it('a pie or quiche blend never changes the crust: crust ingredients stay within the styles\' own crust amounts', () => {
    const bad = [];
    for (const id of IDS) {
      const crust = R[id].crust; if (!crust || Object.keys(R[id].styles).length < 2) continue;
      const S = Object.values(R[id].styles);
      if (S.every(st => Object.keys(st.ing).every(k => crust.includes(k)))) continue; // a recipe that is all crust (pie dough) blends crusts on purpose
      for (const pos of GRID) {
        const E = blendIng(id, pos);
        for (const k of crust) {
          if (!(k in E.st.ing)) continue;
          const v = S.map(s => s.ing[k] || 0), lo = Math.min(...v), hi = Math.max(...v), x = E.st.ing[k];
          if (x < lo * .98 - .01 || x > hi * 1.02 + .01) bad.push(`${id} ${pos} ${k} ${x.toFixed(1)} not in ${lo}–${hi}`);
        }
      }
    }
    expect(bad.slice(0, 8)).toEqual([]);
  });
});

/* ---------- 3. Temperatures, times and doneness ---------- */
const DONE = /gold|brown|toothpick|skewer|spring|set\b|wobble|jiggle|°F|crisp|bubbl|puff|firm|dry|cooked through|crack|tender|mahogany|clean/i;
const MEAT_T = { cbreast: 165, cthigh: 165, glamb: 160, salmon: 145, ptender: 145, wchicken: 165, thighs: 165, gturkey: 165, chicken: 165, gbeef: 160, gpork: 160, isausage: 160, sausage: 160 };
const INTERNAL = /\d+°F \(\d+°C\) (?:in the (?:middle|center)|inside)|(?:about|reads) \d+°F \(\d+°C\)/;
describe('temperatures, times and doneness cues', () => {
  for (const id of IDS) it(id, () => {
    const bad = [], A = AUDIT[id];
    for (const { label, s0, base: bst } of variants(id)) {
      const style = s0.style, base = run(id, s0);
      const kind = kindOf(A, bst), needInternal = KINDS[kind].internal || (A.internal && kind === 'yeast');
      for (const gear of gearPicks(id, style)) for (const units of ['us', 'metric']) {
        setUnits(units, gear.scale === 'no');
        const c = run(id, s0, gear), st = steps(id, c, units), t = text(st), tag = `${id}/${label}/${units}/${JSON.stringify(gear)}`;
        // oven 250–550°F; stovetop pan surface 250–500°F; frying oil 325–375°F (USDA/Ball deep-fry range), checked with a thermometer
        const heat = R[id].heat, [lo, hi] = heat === 'oil' ? [325, 375] : heat === 'pan' ? [250, 500] : heat === 'pot' ? [180, 215] : [250, 550];
        for (const T of [].concat(c.temp)) if (!(T >= lo && T <= hi) && !['pancakes', 'waffles'].includes(id)) bad.push(`${tag}: ${heat || 'oven'} ${T}°F`);
        if (heat === 'oil' && !/thermometer/i.test(t)) bad.push(`${tag}: frying needs an oil thermometer in the method`);
        if (heat === 'oil' && !/no more than (?:half|a third)/i.test(t)) bad.push(`${tag}: frying must say to fill the pot no more than half full`);
        if (!(c.b0 >= 1 && c.b1 >= c.b0)) bad.push(`${tag}: bake ${c.b0}–${c.b1}`);
        if (c.b1 / base.b1 > 1.4 || c.b1 / base.b1 < .75) bad.push(`${tag}: kitchen choice moved the time from ${base.b1} to ${c.b1} min`);
        // every °F in the method also gives °C, and the two agree
        for (const m of t.matchAll(/(\d+)°F(?! \()(?!, \d+°C)/g)) bad.push(`${tag}: ${m[0]} without °C: …${t.slice(Math.max(0, m.index - 30), m.index + 12)}`);
        for (const m of t.matchAll(/(by )?(\d+)°F \((?:about )?(\d+)°C\)/g)) {
          const f = +m[2], cc = +m[3], want = m[1] ? f * 5 / 9 : (f - 32) * 5 / 9;
          if (Math.abs(want - cc) > 3.5) bad.push(`${tag}: ${m[0]} (should be about ${Math.round(want)}°C)`);
        }
        if (!DONE.test(st.filter(x => /bake|cook|fry|flip|pour|top and bake|butter the pan|hot, then lower/i.test(x[0]) || /bake \d|min, until|minutes?, until/i.test(x[1])).map(x => x[1]).join(' '))) bad.push(`${tag}: no doneness cue in the bake step`);
        if (needInternal && !INTERNAL.test(t)) bad.push(`${tag}: bake step needs an internal temperature in °F and °C`);
        const tz = t.match(/(\d+)°F \(\d+°C\) in the (?:middle|center)/);
        // a deliberately soft custard (Basque) may pull lower only if the step warns to use pasteurized eggs
        if (kind === 'custard' && tz && +tz[1] < 150 && !/pasteuri[sz]ed eggs/.test(st.map(x => x[1] + ' ' + (x[2] || '')).join(' '))) bad.push(`${tag}: custard pulled below 150°F without a pasteurized-egg note`);
        if (/quiche/.test(id) && tz && +tz[1] < 160) bad.push(`${tag}: savory egg custard must reach 160°F (USDA)`);
        // USDA safe minimum internal temperatures for the meat in the final ingredient list (foodsafety.gov):
        // poultry 165°F, ground beef/pork/sausage 160°F. Every internal reading the method gives must be at least that.
        const need = Math.max(0, ...Object.keys(c.ing).map(k => MEAT_T[k] || 0));
        if (need) {
          const reads = [...t.matchAll(/(?:reads|about) (\d+)°F \(\d+°C\)|(\d+)°F \(\d+°C\) in the (?:center|middle)/g)].map(m => +(m[1] || m[2]));
          if (c.ing.ptender && !/rest at least 3 minutes/i.test(t)) bad.push(`${tag}: whole-cut pork needs the USDA 3-minute rest`);
          if (!reads.length) bad.push(`${tag}: meat or poultry needs an internal temperature`);
          else if (Math.min(...reads) < need) bad.push(`${tag}: internal ${Math.min(...reads)}°F is below the USDA ${need}°F for this meat`);
        }
      }
    }
    expect([...new Set(bad)].slice(0, 8)).toEqual([]);
  });
});

/* ---------- 4. Size: counts, the size dial, pans ---------- */
describe('sizes scale correctly', () => {
  for (const id of IDS) it(id, () => {
    const r = R[id], bad = [];
    for (const { s0 } of variants(id)) {
      const style = s0.style;
      if (r.batch === 'count') {
        const counts = [...new Set([r.min, r.def, Math.round((r.min + r.max) / 2), r.max])];
        const per = counts.map(n => { const c = run(id, { ...s0, count: n }); if (c.pieces !== n) bad.push(`${id}/${style}: asked ${n}, got ${c.pieces}`); if (!(c.per > 0) || c.units !== Math.ceil(n / c.per)) bad.push(`${id}/${style}: ${n} pieces → ${c.units} sheets of ${c.per}`);
          let dough = 0; for (const k in c.ing) if (!ING[k].top) dough += grams(k, c.ing[k]) * c.sc; return dough / n; });
        for (const p of per) if (Math.abs(p - per[0]) > per[0] * .001) bad.push(`${id}/${style}: dough per piece changes with the count (${per.map(x => x.toFixed(1))})`);
        const D = dialFor(id, style);
        if (D) {
          let prev = null;
          for (let v = D.lo; v <= D.hi + 1e-9; v += D.step) {
            const c = run(id, { ...s0, dv: v, count: r.def });
            if (prev && (c.piece < prev.piece - .5 || c.b0 < prev.b0)) bad.push(`${id}/${style}: dial ${v} gives a smaller piece or shorter bake than ${(v - D.step).toFixed(2)}`);
            if (/NaN|undefined/.test(drawBatch(id, c, 'us'))) bad.push(`${id}/${style}: batch picture breaks at dial ${v}`);
            if (c.b0 < 1) bad.push(`${id}/${style}: dial ${v} bake ${c.b0}`);
            prev = c;
          }
        }
      } else {
        const b = run(id, s0);
        for (const pan of Object.keys(r.pans)) for (let n = 1; n <= 4; n++) {
          const c = run(id, { ...s0, pan, pans: n }), P = r.pans[pan];
          if (Math.abs(c.sc - P.a * n / (r.baseA || 64)) > 1e-9) bad.push(`${id}/${style}: ${pan}×${n} scale ${c.sc}`);
          if (c.b0 < b.b0 * .4 || c.b0 > b.b0 * 1.6) bad.push(`${id}/${style}: ${pan} bake ${c.b0}–${c.b1} vs ${b.b0}–${b.b1}`);
          if (c.pieces !== P.sq * n) bad.push(`${id}/${style}: ${pan}×${n} pieces ${c.pieces}`);
          if (/NaN|undefined/.test(drawBatch(id, c, 'metric'))) bad.push(`${id}/${style}: batch picture breaks for ${pan}`);
        }
      }
    }
    expect([...new Set(bad)].slice(0, 8)).toEqual([]);
  });
});

/* ---------- 5. Units: cups, spoons and grams agree, in every setup and swap ---------- */
const F = { '': 0, '⅛': .125, '¼': .25, '⅓': 1 / 3, '⅜': .375, '½': .5, '⅝': .625, '⅔': 2 / 3, '¾': .75, '⅞': .875 };
const tspOf = s => { const a = s.replace('¼ + ⅛', '⅜').replace('½ + ⅛', '⅝').replace('¾ + ⅛', '⅞'); const m = a.match(/^(?:(\d+) tbsp)?(?: \+ )?(?:(\d*)([⅛¼⅜½⅝¾⅞]?) tsp)?/); return m && (m[1] || m[2] || m[3]) ? (+m[1] || 0) * 3 + (+m[2] || 0) + F[m[3] || ''] : null; };
describe('units round-trip', () => {
  for (const id of IDS) it(id, () => {
    const bad = [];
    for (const s0 of setups(id)) for (const sw of [{}, ...swapsFor(id, s0)]) for (const big of [false, true]) {
      const s = { ...s0, sw, ...(R[id].pans ? { pans: big ? 3 : 1 } : { count: big ? R[id].max : R[id].def }) };
      setUnits('us', true); const c = run(id, s, { scale: 'no' }), raw = finalIng(c), L = lines(c);
      setUnits('metric'); const M = lines(run(id, s));
      L.forEach((l, i) => {
        const it = raw[i], d = ING[l.k], g = grams(l.k, it.a), tag = `${id}/${s.style}/${s.mix}${Object.keys(sw).length ? ' ' + JSON.stringify(sw) : ''}: ${l.amt} ${l.name}`;
        if (/NaN|undefined/.test(l.amt) || /NaN|undefined/.test(M[i]?.amt)) bad.push(tag + ' (NaN)');
        const cm = l.amt.match(/^(\d*)([⅛¼⅓⅜½⅝⅔¾⅞]?) cups?\b/);
        if (cm && d.cup) { const got = ((+cm[1] || 0) + F[cm[2]]) * d.cup; if (Math.abs(got - g) > Math.max(g * .07, d.cup / 16)) bad.push(`${tag}: ${got.toFixed(0)} g vs ${g.toFixed(0)} g`); }
        if (d.tsp) { const t = tspOf(l.amt), want = it.a; if (t !== null && want >= .25 && Math.abs(t - want) / want > (want < 1 ? .21 : .13)) bad.push(`${tag}: ${t} tsp vs ${want.toFixed(2)}`); }
        if (d.cup && !d.fixed && M[i] && !/\d g\b/.test(M[i].amt) && !d.egg) bad.push(`${tag}: metric shows ${M[i].amt}`);
        if (d.cup && !d.fixed && M[i]) { const mg = parseFloat(M[i].amt); if (g >= 10 && Math.abs(mg - g) > Math.max(3, g * .03)) bad.push(`${tag}: metric ${M[i].amt} vs ${g.toFixed(0)} g`); }
      });
    }
    expect([...new Set(bad)].slice(0, 8)).toEqual([]);
  });
});

/* ---------- 6. Allergens and diet versions ---------- */
describe('allergens', () => {
  it('every ingredient declares its allergens, or is listed as allergen-free in the register', () => {
    const undeclared = Object.keys(ING).filter(k => !alOf(k).length && !ALLERGEN_FREE.includes(k));
    expect(undeclared, 'Tag these with al (lib/data-more.js TAG) or add them to ALLERGEN_FREE after checking').toEqual([]);
    expect(Object.keys(ING).filter(k => alOf(k).length && ALLERGEN_FREE.includes(k)), 'tagged and listed allergen-free').toEqual([]);
    expect(ALLERGEN_FREE.filter(k => !ING[k]), 'ALLERGEN_FREE names unknown ingredients').toEqual([]);
  });
  for (const id of IDS) it(`${id}: the allergen line matches the final ingredients, and diet versions remove the allergen`, () => {
    const bad = [];
    for (const s0 of setups(id)) {
      const c0 = run(id, s0), variants = [{}, ...swapsFor(id, s0)];
      for (const key of Object.keys(DIETS)) { const d = dietSw(c0, key); if (d.possible) variants.push({ __diet: key, ...d.sw }); }
      for (const v of variants) {
        const { __diet, ...sw } = v, c = run(id, { ...s0, sw }), want = new Set();
        for (const it of finalIng(c)) for (const a of alOf(it.k)) want.add(a);
        for (const a of [].concat(R[id].mix[c.s.mix]?.al || [])) want.add(a);
        const got = allergenList(c), tag = `${id}/${s0.style}/${s0.mix} ${JSON.stringify(v)}`;
        if ([...want].sort().join() !== [...got].sort().join()) bad.push(`${tag}: lists ${got} but contains ${[...want]}`);
        if (__diet) { const al = DIETS[__diet].al; const left = finalIng(c).filter(it => alOf(it.k).includes(al)).map(it => it.k); if (left.length) bad.push(`${tag}: ${DIETS[__diet].l} still has ${left}`); }
      }
    }
    expect(bad.slice(0, 8)).toEqual([]);
  });
});

/* ---------- 7. Method text reads cleanly in every setup, kitchen, unit and no-scale mode ---------- */
describe('method text has no gaps', () => {
  for (const id of IDS) it(id, () => {
    const bad = new Set();
    for (const s of setups(id)) for (const gear of gearPicks(id, s.style)) for (const units of ['us', 'metric']) {
      setUnits(units, gear.scale === 'no');
      const c = run(id, s, gear);
      for (const x of steps(id, c, units)) {
        const t = x[1] + ' ' + (x[2] || '');
        const m = t.match(/ {2,}|\s[,.;:](?!\d)|\bundefined\b|\bNaN\b|\bnull\b|\(\s*\)|\.\.(?!\.)|\b(the|a|and|of|to|with|in) \1\b/i);
        if (m) bad.add(`${id}/${s.style}/${s.mix}/${units}/${JSON.stringify(gear)} [${x[0]}] "${m[0]}": ${x[1].slice(0, 120)}`);
      }
    }
    expect([...bad].slice(0, 5)).toEqual([]);
  });
});

/* ---------- 8. Copycat favorites: register, naming and presets ---------- */
describe('copycat favorites', () => {
  const keys = Object.keys(CC);
  it('every copycat is in the register, sits on a real style, and cites at least two recipes it was checked against', () => {
    expect(keys.filter(k => !CC_AUDIT[k]), 'Add these to CC_AUDIT in tests/audit/registry.js after the manual audit').toEqual([]);
    expect(Object.keys(CC_AUDIT).filter(k => !CC[k])).toEqual([]);
    for (const k of keys) {
      const C = CC[k];
      expect(R[C.id]?.styles[C.base], `${k}: base style`).toBeTruthy();
      expect(R[C.id].mix[C.mix], `${k}: mix`).toBeTruthy();
      for (const e of Object.keys(C.ex || {})) expect(R[C.id].extras?.[e], `${k}: extra ${e}`).toBeTruthy();
      expect(C.sources.filter(s => /^https:\/\//.test(s)).length, `${k}: sources`).toBeGreaterThan(1);
      expect(CC_AUDIT[k].reviewed, `${k}: reviewed`).toMatch(/^20\d\d-\d\d-\d\d$/);
      expect(C.why.length, `${k}: why`).toBeGreaterThan(2);
    }
  });
  it('names are our own: the chain appears only in the "Inspired by" line and the search title, never in the dish name', () => {
    const slugs = new Set();
    for (const k of keys) {
      const C = CC[k], chain = C.by.replace(/^The /, '').replace(/'s$/, '');
      expect(C.name.toLowerCase().includes(chain.toLowerCase()), `${k}: dish name "${C.name}" uses the brand`).toBe(false);
      expect(C.slug, `${k}: slug`).toMatch(/^[a-z0-9-]+$/);
      expect(C.slug.includes(chain.toLowerCase().replace(/'/g, '').replace(/[^a-z]+/g, '-')), `${k}: slug uses the brand`).toBe(false);
      expect(slugs.has(C.slug), `${k}: duplicate slug`).toBe(false); slugs.add(C.slug);
      expect(C.seo.startsWith('Copycat ') && C.seo.includes(chain.split(' ')[0]), `${k}: seo title`).toBe(true);
      expect(/cheddar bay|cinnabon roll|clubhouse/i.test(C.name + ' ' + C.blurb), `${k}: product trademark in copy`).toBe(false);
    }
  });
  it('each copycat opens as itself, uses the whole batch by default, and leaves when the sliders move', () => {
    for (const k of keys) {
      const C = CC[k], s = normalize(C.id, ccSetup(k)), c = calc(C.id, s);
      expect(c.st.cc, `${k}: opens as the copycat`).toBe(k);
      expect(c.st.t).toBe(C.name);
      if (R[C.id].batch === 'count' && !C.count) expect(Math.abs(c.sc - 1), `${k}: default count uses about the whole batch (scale ${c.sc.toFixed(2)})`).toBeLessThan(.08);
      const moved = normalize(C.id, { ...ccSetup(k), pos: [.5, .5] });
      expect(moved.cc, `${k}: a slider move leaves the copycat`).toBeUndefined();
    }
  });
});
