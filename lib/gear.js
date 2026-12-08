// "Your kitchen": the bakeware people actually own, and how each choice changes the recipe.
/* eslint-disable */
// Each option: l label, rec (recommended), dT oven change in °F, tf bake-time factor, prep extra minutes,
// n note shown with the method (what we changed and why), pre an extra first step [title, text].
const SHEET = ['chocolate-chip-cookies', 'sugar-cookies', 'oatmeal-cookies', 'snickerdoodles', 'peanut-butter-cookies', 'scones', 'biscuits', 'croissants', 'bagels'];
const PAN = ['brownies', 'blondies', 'banana', 'cornbread', 'focaccia', 'sandwich-bread', 'chocolate-cake', 'cheesecake', 'shortbread', 'muffins', 'cupcakes', 'cinnamon-rolls', 'dinner-rolls'];
const KNEAD = ['cinnamon-rolls', 'sandwich-bread', 'dinner-rolls', 'bagels', 'pizza-dough', 'croissants'];
const CREAM = ['sugar-cookies', 'oatmeal-cookies', 'snickerdoodles', 'peanut-butter-cookies', 'shortbread', 'cupcakes', 'cheesecake', 'chocolate-chip-cookies'];
const STOVE = ['pancakes', 'waffles'];

export const GEAR = {
  oven: { l: 'Your oven', applies: id => !STOVE.includes(id), opts: {
    std: { l: 'Regular', rec: 1 },
    fan: { l: 'Convection / fan', dT: -25, tf: .92, n: 'Fan ovens bake hotter and faster, so we lowered the temperature by 25°F and shortened the time. Start checking a couple of minutes early.' } } },
  maxheat: { l: 'Hottest setting', applies: id => id === 'pizza-dough', opts: {
    550: { l: '550°F or more', rec: 1 },
    500: { l: 'Tops out at 500°F', cap: 500, tf: 1.2, n: 'Your oven tops out at 500°F, so the bake runs a few minutes longer. Finish with 1 to 2 minutes under the broiler to get the rim spotted.' } } },
  surface: { l: 'What you bake it on', applies: (id, style) => id === 'pizza-dough' && style !== 'pan', opts: {
    steel: { l: 'Pizza steel', rec: 1 },
    stone: { l: 'Pizza stone', tf: 1.15, sub: [[/Put a steel(?:, stone or upside-down sheet pan| or stone)? on the (?:top-middle|top|lowest) rack(?:, about 6 in \(15 cm\) under the broiler,)?/g, 'Put a stone on the top-middle rack'], [/for 45 minutes/g, 'for a full hour'], [/the steel/g, 'the stone']], n: 'A stone holds less heat than steel, so it gets a full hour to preheat and the bake runs a little longer.' },
    iron: { l: 'Cast-iron skillet', tf: .9, sub: [[/Put a steel[^.]*?for 45 minutes/g, 'Set a rack about 6 in below the broiler and turn the broiler to high. Heat a 12-inch cast-iron skillet on the stove over medium-high for 5 minutes'], [/Slide the base[^.]*\./g, 'Lay the base in the hot skillet and cook on the stove for about 2 minutes, until set and spotted underneath.'], [/Slide onto the steel[^.]*\./g, 'Lay the dough in the hot skillet, top it and cook on the stove for 2 to 3 minutes, until the bottom is spotted. Then broil for 2 to 4 minutes, until the cheese bubbles and the rim is spotted.'], [/to 1[0-9] in\b/g, 'to fit your skillet'], [/and bake [0-9–]+ more minutes until crisp and browned underneath/g, 'cook 1 to 2 more minutes on the stove, then broil for 2 to 3 minutes until the cheese bubbles']], n: 'The skillet crisps the bottom on the stove and the broiler finishes the top. Size each pizza to fit your skillet.' },
    sheet: { l: 'Sheet pan', tf: 1.3, sub: [[/Put a steel(?:, stone or upside-down sheet pan| or stone)? on the (?:top-middle|top|lowest) rack(?:, about 6 in \(15 cm\) under the broiler,)?/g, 'Put a heavy sheet pan, upside down, on the lowest rack'], [/for 45 minutes/g, 'for 30 minutes'], [/onto the steel/g, 'onto the hot pan']], n: 'A sheet pan stores much less heat, so it goes on the lowest rack and bakes longer. The bottom will be crisp but less charred.' } } },
  sheet: { l: 'Baking sheet', applies: id => SHEET.includes(id), opts: {
    light: { l: 'Light aluminium', rec: 1 },
    dark: { l: 'Dark or nonstick', dT: -25, n: 'Dark sheets soak up heat and burn bottoms, so we lowered the oven by 25°F. Line with parchment.' },
    ins: { l: 'Insulated (air-cushion)', tf: 1.12, n: 'Insulated sheets keep bottoms pale, so bake a minute or two longer and judge by the edges, not the bottom.' } } },
  pan: { l: 'Pan', applies: id => PAN.includes(id), opts: {
    metal: { l: 'Light metal', rec: 1 },
    dark: { l: 'Dark or nonstick', dT: -25, n: 'Dark pans absorb more heat and over-brown edges, so we lowered the oven by 25°F.' },
    glass: { l: 'Glass or ceramic', dT: -25, tf: 1.1, n: 'Glass and ceramic heat slowly and then hold the heat, so we lowered the oven by 25°F and added a little time. Check the centre, not the edges.' },
    iron: { l: 'Cast-iron skillet', only: ['cornbread', 'focaccia', 'dinner-rolls', 'cinnamon-rolls'], pre: ['Heat the skillet', 'Put a 10-inch cast-iron skillet in the oven while it preheats, with the fat for the pan in it.'], n: 'A hot skillet fries the bottom and edges for the crispiest crust. Use oven mitts: the handle is as hot as the oven.' } } },
  pieplate: { l: 'Pie plate', applies: id => id === 'pie', opts: {
    glass: { l: 'Glass', rec: 1, n: 'Glass lets you see the bottom: bake until it is golden underneath, not just on top.' },
    metal: { l: 'Metal', tf: .95, n: 'Metal heats fastest and gives the crispest bottom. Start checking a few minutes early.' },
    ceramic: { l: 'Ceramic', tf: 1.1, pre: ['Heat a sheet', 'Put a baking sheet on the lowest rack while the oven heats and bake the pie on it. Ceramic is slow to heat, and the hot sheet helps the bottom crust.'], n: 'Ceramic heats slowly, so the bake runs longer on a preheated sheet.' } } },
  griddle: { l: 'Pan', applies: id => id === 'pancakes', opts: {
    iron: { l: 'Cast iron', rec: 1 },
    nonstick: { l: 'Nonstick', n: 'Nonstick needs only a little butter. Heat it over medium, never on high while empty.' },
    electric: { l: 'Electric griddle', n: 'Set the griddle to 375°F. It holds an even heat, so every batch matches the first.' } } },
  iron: { l: 'Waffle iron', applies: id => id === 'waffles', opts: {
    belgian: { l: 'Belgian (deep)', rec: 1 },
    classic: { l: 'Classic (thin)', tf: .8, n: 'Thin irons hold less batter: use about two-thirds of a ladle per waffle. They cook about a minute faster.' } } },
  mixer: { l: 'Mixer', applies: id => KNEAD.includes(id) || CREAM.includes(id), opts: {
    stand: { l: 'Stand mixer', rec: 1 },
    hand: { l: 'Hand mixer', knead: { prep: 10, n: 'Hand mixers can’t knead this dough. Mix with the beaters until shaggy, then knead by hand on a lightly floured counter for 8 to 10 minutes.' }, cream: { n: 'A hand mixer works well. Beat a minute or two longer than the times given.' } },
    none: { l: 'By hand', knead: { prep: 12, n: 'Knead on a lightly floured counter for 10 to 12 minutes, until smooth and springy. Test it: stretch a small piece thin enough to see light through without tearing.' }, cream: { prep: 5, n: 'Use a sturdy spatula or wooden spoon and butter soft enough to dent easily. Beat for 3 to 4 minutes until paler and fluffy.' } } } },
  scale: { l: 'Kitchen scale', applies: () => true, opts: {
    yes: { l: 'I have one', rec: 1 },
    no: { l: 'No scale', n: 'No scale? Use US cups, spoon the flour into the cup and level it with a knife. Scooping packs in up to 25% more flour.' } } },
};

/* The groups that matter for a recipe, with the options that apply to it. */
export function gearGroups(id, style) {
  return Object.entries(GEAR).filter(([, g]) => g.applies(id, style)).map(([k, g]) => ({ k, l: g.l, opts: Object.entries(g.opts).filter(([, o]) => !o.only || o.only.includes(id)).map(([ok, o]) => ({ k: ok, l: o.l, rec: !!o.rec })) }));
}
const recOf = g => Object.keys(g.opts).find(k => g.opts[k].rec);

/* What the picked gear changes: oven change, time factor, prep minutes, notes and first steps. */
export function applyGear(id, pick, style) {
  const out = { dT: 0, cap: 0, tf: 1, prep: 0, notes: [], pre: [], sub: [], changed: false };
  for (const { k } of gearGroups(id, style)) {
    const g = GEAR[k]; let ok = pick?.[k]; if (!g.opts[ok] || (g.opts[ok].only && !g.opts[ok].only.includes(id))) ok = recOf(g);
    let o = g.opts[ok]; if (!o) continue;
    if (k === 'mixer') o = KNEAD.includes(id) ? (o.knead || o) : (o.cream || o);
    if (k === 'oven' && ok === 'fan' && id === 'pizza-dough') o = { tf: .92, n: 'Use the fan setting at full heat: it browns the top faster. Start checking a minute or two early.' };
    out.dT += o.dT || 0; out.tf *= o.tf || 1; out.prep += o.prep || 0;
    if (o.cap) out.cap = o.cap;
    if (o.n) out.notes.push([g.l, o.n]);
    if (o.pre) out.pre.push(o.pre);
    if (o.sub) out.sub.push(...o.sub);
    if (!g.opts[ok].rec) out.changed = true;
  }
  if (out.dT < -25) out.dT = -25; // dark pan + fan oven: one 25°F drop, then rely on the earlier check.
  return out;
}
export function gearTemp(t, G) {
  const f = x => { let v = x + G.dT; if (G.cap && v > G.cap) v = G.cap; return v; };
  return Array.isArray(t) ? t.map(f) : f(t);
}

/* The method with the gear applied: wording swapped, extra steps placed just before the preheat (or first). */
export function gearSteps(steps, G) {
  let out = steps.map(x => G.sub.length ? x.map((t, i) => i === 1 && typeof t === 'string' ? G.sub.reduce((a, [re, r]) => a.replace(re, r), t) : t) : x);
  if (G.pre.length) {
    let at = out.findIndex(x => /preheat|heat the oven|oven to \d/i.test(x[1] || ''));
    if (at < 0) at = 0;
    out = [...out.slice(0, at), ...G.pre.map(p => [p[0], p[1], '']), ...out.slice(at)];
  }
  return out;
}
