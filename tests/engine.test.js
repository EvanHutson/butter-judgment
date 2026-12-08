import {describe,it,expect} from 'vitest';
import {calc,lines,normalize,setUnits,frac,tspTxt,cupTxt,swapFor,groupPresent,setupTags,swSig} from '../lib/engine.js';
import {R,AX,SW,FIX,ING} from '../lib/data.js';
import {DRAW} from '../lib/draw.js';

const all=Object.keys(R);
const corners=[[0,0],[1,1],[0,1],[1,0],[.5,.5],[.2,.8]];

describe('formatting',()=>{
  it('rounds to kitchen fractions',()=>{expect(frac(1.5,[0,.5,1])).toBe('1½');expect(frac(.24,[0,.25,.5,.75,1])).toBe('¼');expect(frac(2.97,[0,.5,1])).toBe('3')});
  it('turns teaspoons into tablespoons',()=>{expect(tspTxt(3)).toBe('1 tbsp');expect(tspTxt(.5)).toBe('½ tsp');expect(tspTxt(.01)).toBe('a pinch')});
  it('shows small cup amounts as tablespoons',()=>{expect(cupTxt(.125)).toBe('2 tbsp');expect(cupTxt(2)).toBe('2 cups')});
});

describe('every recipe, style and slider position',()=>{
  for(const id of all){
    it(`${id}: has axes, presets, fixer and a drawing`,()=>{
      expect(AX[id]).toBeTruthy();expect(Object.keys(AX[id].pos).sort()).toEqual(Object.keys(R[id].styles).sort());
      expect(FIX[id].length).toBeGreaterThan(0);expect(typeof DRAW[id]).toBe('function');
    });
    for(const style of Object.keys(R[id].styles)) for(const units of ['us','metric']){
      it(`${id}/${style}/${units}: produces clean ingredients and steps`,()=>{
        setUnits(units);const c=calc(id,normalize(id,{style}));const L=lines(c);
        expect(L.length).toBeGreaterThan(2);
        for(const x of L){expect(x.amt).not.toMatch(/NaN|undefined/);expect(ING[x.k]).toBeTruthy()}
        expect(c.pieces).toBeGreaterThan(0);expect(c.b1).toBeGreaterThan(c.b0-1);
        const svg=DRAW[id](c.st,c.s,c.r);expect(svg).not.toMatch(/NaN|undefined/);
      });
    }
    it(`${id}: blends anywhere on the sliders`,()=>{
      for(const pos of corners){const c=calc(id,normalize(id,{pos}));const L=lines(c);
        for(const x of L)expect(x.amt).not.toMatch(/NaN|undefined/);
        expect(DRAW[id](c.st,c.s,c.r)).not.toMatch(/NaN/)}
    });
    it(`${id}: every offered swap recalculates without errors`,()=>{
      const c0=calc(id,normalize(id,{}));
      for(const g of Object.keys(SW).filter(g=>groupPresent(g,c0)))for(const o of SW[g]){
        const s=normalize(id,{sw:{[g]:o.id}});const c=calc(id,s);
        for(const x of lines(c))expect(x.amt).not.toMatch(/NaN|undefined/);
        if(swapFor(g,c)){expect(setupTags(c).length).toBeGreaterThan(0);expect(swSig(c)).toContain(o.id)}
      }
    });
  }
});

describe('scaling',()=>{
  it('doubles flour when the cookie count doubles',()=>{
    const f=n=>{const c=calc('chocolate-chip-cookies',normalize('chocolate-chip-cookies',{count:n}));return c.ing.flour*c.sc};
    expect(f(48)/f(24)).toBeCloseTo(2,5);
  });
  it('scales brownies by pan area',()=>{
    const f=pan=>{const c=calc('brownies',normalize('brownies',{pan}));return c.sc};
    expect(f('p913')/f('p8')).toBeCloseTo(117/64,5);
  });
  it('rejects bad saved state',()=>{const s=normalize('chocolate-chip-cookies',{style:'nope',count:-5,pos:[3,4],size:'huge'});
    expect(s.style).toBe('chewy');expect(s.count).toBe(R['chocolate-chip-cookies'].def);expect(s.pos).toBe(null);expect(s.size).toBe('regular')});
});

import {buildCtx,allergens} from '../lib/ctx.js';
describe('method wording',()=>{
  for(const id of all) for(const style of Object.keys(R[id].styles)) for(const mix of Object.keys(R[id].mix)){
    it(`${id}/${style}/${mix}: steps have no gaps`,()=>{const c=calc(id,normalize(id,{style,mix}));const ctx=buildCtx(id,c,'us');
      const steps=c.st.steps(ctx);expect(steps.length).toBeGreaterThan(2);
      for(const s of steps){expect(s.join(' ')).not.toMatch(/undefined|NaN|null/)}
      expect(allergens(c)).toMatch(/^Contains/)});
  }
});

import { dietSw, dietOn, DIETS } from '../lib/engine.js';
describe('diet converters and less sugar', () => {
  for (const id of Object.keys(R)) {
    it(`${id}: every diet version and less sugar recalculate cleanly`, () => {
      const c0 = calc(id, normalize(id, {}));
      for (const key of Object.keys(DIETS)) {
        const d = dietSw(c0, key); if (!d.possible) continue;
        const c = calc(id, normalize(id, { sw: d.sw }));
        expect(dietOn(c, key)).toBe(true);
        for (const x of lines(c)) expect(x.amt).not.toMatch(/NaN|undefined/);
      }
      const ls = calc(id, normalize(id, { ls: true }));
      for (const x of lines(ls)) expect(x.amt).not.toMatch(/NaN|undefined/);
      if (c0.ing.white) expect(ls.ing.white).toBeCloseTo(c0.ing.white * .75);
    });
  }
  it('gluten-free is not offered for yeast doughs', () => {
    const c = calc('pizza-dough', normalize('pizza-dough', {}));
    expect(dietSw(c, 'gf').possible).toBe(false);
  });
});
