// Every wait in a method says how long it takes, so a baker can plan the day: rises, proofs,
// rests, chills, soaks and cooling. Rises also say what "ready" looks like, and dough that
// comes out of the fridge says how long it sits out (or that it goes straight in cold).
import { describe, it, expect } from 'vitest';
import { R } from '../lib/data.js';
import { calc, normalize, setUnits } from '../lib/engine.js';
import { buildCtx } from '../lib/ctx.js';
import { gearSteps } from '../lib/gear.js';
import { CC, ccSetup } from '../lib/copycat.js';

setUnits('us');
const methods = [];
const add = (name, id, state) => {
  const c = calc(id, normalize(id, state), {});
  const steps = gearSteps(c.st.steps(buildCtx(id, c, 'us')), c.gear);
  methods.push([name, steps.map(s => [s[0], s[1]])]);
};
for (const id of Object.keys(R)) for (const style of Object.keys(R[id].styles)) {
  add(id + '/' + style, id, { style });
  for (const mix of Object.keys(R[id].mix || {})) add(id + '/' + style + '/' + mix, id, { style, mix });
}
for (const k of Object.keys(CC)) add('copycat ' + k, CC[k].id, ccSetup(k));

// A wait: the dough, batter or bake sits while time does the work.
const WAIT = /(?<!the |of )\b(rise|rises|proof|proofs|rest|rests|chill|chilled|refrigerate|freeze|cool|cools|soak|sit|sits|stand|warm up)\b(?! (water|room|oven|sheets?|of|up|straight)\b)(?!,? unlined)/i;
// Not a wait: things that happen as the bake cools, oil safety, or a serving choice.
const NOT = /as (it|they) cools?|until (it|they) cools?|oil cool completely|should sit|they all soak|it all soaks|serve at room temperature or chilled|warm or cool|warm or cooled|stand 2 in|keeps? \d+ (days|weeks)|keep it (in the fridge|cold)|chill or serve|serve or chill|once (completely )?cool|\bNo chill/i;
const TIME = /\d+\s*(?:(?:to|–|-|or)\s*\d+\s*)?(?:½\s*)?(?:s\b|sec|min|minutes?|hours?|hrs?|h\b|days?)\b|\b(an|one|a half|half an) hour\b|a (minute|few minutes)\b|overnight|in the morning|straight away|at once|right away/i;
const clauses = t => t.split(/(?<=[.!?;:])\s+|,\s*then\s+|\s+then\s+|\s+and then\s+/);

describe('every wait says how long', () => {
  it('rises, rests, chills, soaks and cooling all give a time', () => {
    const bad = [];
    for (const [name, steps] of methods) for (const [title, text] of steps)
      for (const c of clauses(text)) if (WAIT.test(c) && !NOT.test(c) && !TIME.test(c)) bad.push(name + ' [' + title + ']: ' + c.trim());
    expect([...new Set(bad)]).toEqual([]);
  });

  it('every rise or proof says what ready looks like', () => {
    const CUE = /doubl|puff|domed|rim|jiggl|bubbl|wobbl|float|size|crown|touching|risen|filling the pan|refrigerat|fridge|cool room temperature/i;
    const bad = [];
    for (const [name, steps] of methods) for (const [title, text] of steps)
      for (const c of clauses(text)) if (/\b(rise|proof)\b/i.test(c) && !CUE.test(c)) bad.push(name + ' [' + title + ']: ' + c.trim());
    expect([...new Set(bad)]).toEqual([]);
  });

  it('dough out of the fridge says how long it sits out, or that it is used cold', () => {
    const OUT = /(out of|from) the fridge|room temperature|on the counter|take the dough out|cold dough|it cold|them cold|straight from|In the morning|warm up/i;
    const bad = [];
    const COLD = /refrigerate(?! leftovers)[^.]*(overnight|\d+ ?(h|hours))|refrigerate for \d|Cold rise/i;
    for (const [name, steps] of methods) {
      const i = steps.findIndex(([, t]) => COLD.test(t));
      if (i < 0) continue;
      const first = steps[i][1], at = first.search(COLD);
      const after = first.slice(at) + ' ' + steps.slice(i + 1).map(([, t]) => t).join(' ');
      if (!OUT.test(after)) bad.push(name);
    }
    expect(bad).toEqual([]);
  });

  it('bagels rest out of the fridge and pass the float test before boiling', () => {
    const m = methods.find(([n]) => n === 'bagels/classic')[1].map(([, t]) => t).join(' ');
    expect(m).toMatch(/20 to 30 minutes/);
    expect(m).toMatch(/floats? within (about )?10 seconds/);
  });
});
