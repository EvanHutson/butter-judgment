// "Your kitchen": the bakeware people actually own, and how each choice changes the recipe.
/* eslint-disable */
// Each option: l label, rec (recommended), dT oven change in °F, tf bake-time factor, prep extra minutes,
// n note shown with the method (what we changed and why), pre an extra step [title, text] placed before the preheat,
// steps: per-step variants. Each variant rewrites the parts of the method that this choice touches, so the
// method always reads as one plan for the kitchen picked. A variant is
//   { id?: [recipes], style?: [styles], not?: [styles], title?: RegExp (step title), find: RegExp, to: string | (G, ...match) => string }
//   or with append instead of to/find: text added to the first step whose title matches (find, if given, must also match),
//   or with why: tip added to the step's "Why?" note wherever find matches.
// G (from applyGear, plus pieces and units from calc) lets a variant use counts and the other picks.
const SHEET = ['gingerbread', 'peanut-butter-blossoms', 'chocolate-chip-cookies', 'sugar-cookies', 'oatmeal-cookies', 'snickerdoodles', 'peanut-butter-cookies', 'scones', 'biscuits', 'croissants', 'bagels', 'soft-pretzels', 'crinkle-cookies', 'biscotti', 'granola', 'cream-puffs'];
const PAN = ['brownies', 'blondies', 'banana', 'cornbread', 'focaccia', 'sandwich-bread', 'chocolate-cake', 'cheesecake', 'shortbread', 'muffins', 'cupcakes', 'cinnamon-rolls', 'dinner-rolls', 'biscuits', 'cranberry-orange-bread', 'pumpkin-bread', 'monkey-bread', 'lemon-bars', 'carrot-cake', 'vanilla-cake', 'pound-cake', 'coffee-cake', 'brioche'];
const KNEAD = ['cinnamon-rolls', 'sandwich-bread', 'dinner-rolls', 'bagels', 'pizza-dough', 'croissants', 'soft-pretzels', 'naan', 'brioche'];
const CREAM = ['gingerbread', 'peanut-butter-blossoms', 'sugar-cookies', 'oatmeal-cookies', 'snickerdoodles', 'peanut-butter-cookies', 'shortbread', 'cupcakes', 'cheesecake', 'chocolate-chip-cookies', 'brownies', 'blondies', 'muffins', 'banana', 'chocolate-cake', 'crinkle-cookies', 'biscotti', 'vanilla-cake', 'pound-cake', 'coffee-cake'];
// Styles that are stirred or whisked by hand anyway, or baked in a fixed vessel, so a question would change nothing.
const NOMIX = { 'pizza-dough': ['pan'], naan: ['quick'], 'chocolate-chip-cookies': ['chewy', 'crispy'], 'oatmeal-cookies': ['chewy', 'lacy'], 'sugar-cookies': ['crisp'], snickerdoodles: ['thin'], gingerbread: ['snaps'], brownies: ['fudgy', 'chewy'], blondies: ['fudgy', 'chewy'], muffins: ['bakery', 'hearty'], banana: ['classic', 'moist'], 'chocolate-cake': ['devils', 'fudgy'], cupcakes: ['moist'], 'crinkle-cookies': ['classic', 'fudgy'], biscotti: ['classic', 'chocolate'], 'vanilla-cake': ['moist'], 'coffee-cake': ['oil'] };
const PANSTYLE = { biscuits: ['fluffy'], cornbread: ['sweet', 'classic'], 'dinner-rolls': ['soft'] }; // only these styles use the pan question
const STOVE = ['pancakes', 'waffles'];
// Recipes cooked on the stove (r.heat 'pan' or 'oil'): no oven question; they get the pan and cooktop questions instead.
// FRY = cooked in a pot of oil (no skillet question). Listed here, not read from R, to keep gear.js free of data imports.
export const COOK = ['crepes', 'english-muffins', 'crumpets', 'flour-tortillas', 'corn-tortillas', 'scallion-pancakes', 'welsh-cakes', 'skillet-flatbread', 'churros', 'beignets', 'yeast-doughnuts', 'chili', 'pan-seared-chicken', 'fried-rice', 'risotto', 'tomato-sauce'], FRY = ['churros', 'beignets', 'yeast-doughnuts'], POT = ['chili', 'risotto', 'tomato-sauce'];
const COOK_T = /^(Cook|Fry|Griddle|Cook the first side)$/;
// 100-recipe expansion (lib/data-100.js)
PAN.push('zucchini-bread', 'beer-bread', 'magic-bars', 'red-velvet-cake', 'olive-oil-cake');
CREAM.push('red-velvet-cake'); NOMIX['red-velvet-cake'] = ['classic'];
PAN.push('pineapple-upside-down-cake', 'tres-leches-cake');
CREAM.push('pineapple-upside-down-cake', 'tres-leches-cake'); NOMIX['pineapple-upside-down-cake'] = ['moist']; NOMIX['tres-leches-cake'] = ['sponge'];
const DISH = ['apple-crisp', 'cobbler', 'baked-oatmeal'];
SHEET.push('challah', 'burger-buns', 'garlic-knots'); PAN.push('cinnamon-swirl-bread', 'babka', 'sticky-buns');
SHEET.push('thumbprint-cookies', 'coconut-macaroons', 'snowball-cookies', 'spritz-cookies', 'monster-cookies', 'strawberry-shortcake'); PAN.push('raspberry-crumb-bars', 'madeleines');
CREAM.push('thumbprint-cookies', 'snowball-cookies', 'spritz-cookies', 'monster-cookies');
SHEET.push('cheese-danish', 'breakfast-cookies'); PAN.push('bran-muffins', 'lemon-poppy-seed-muffins', 'double-chocolate-muffins', 'baked-donuts', 'sheet-pan-pancakes');
DISH.push('french-toast-casserole', 'breakfast-strata');
KNEAD.push('challah', 'pita', 'baguettes', 'burger-buns', 'cinnamon-swirl-bread', 'garlic-knots', 'babka', 'sticky-buns');
const in_ = (m, id, style) => !style || !(m[id] || []).includes(style);

// Kneading by hand takes about half as long again as a stand mixer's dough hook.
const handTime = (a, b) => { const lo = Math.ceil(a * 1.5), hi = Math.max(lo + 2, Math.ceil((b || a) * 1.5)); return lo + ' to ' + hi + ' minutes'; };
const KNEAD_RE = /\b([Kk])nead (\d+)(?: to (\d+))? minutes/g;
const kneadBy = how => (G, k, a, b, off, str) => {
  const first = str.search(/\b[Kk]nead \d/) === off, cap = k === 'K' ? 'K' : 'k';
  if (how === 'stand') return first ? cap + 'nead with the dough hook on medium-low for ' + a + (b ? ' to ' + b : '') + ' minutes' : k + 'nead ' + a + (b ? ' to ' + b : '') + ' minutes';
  return first ? cap + 'nead by hand on a lightly floured counter for ' + handTime(+a, +b) : k + 'nead ' + handTime(+a, +b);
};
// Creaming: "Beat the butter and sugar for 3 minutes" and friends.
const BEAT_RE = /(^|\. )Beat (?!in\b)([^.]*)\./g;
const TIME_RE = / for (\d+)(?: to (\d+))? minutes?| about (\d+) minutes?/;
const beatBy = how => (G, pre, body) => {
  const cold = /^(?:the )?cold butter/.test(body), add = how === 'hand' ? [1, 2] : cold ? [2, 3] : [1, 2];
  body = body.replace(TIME_RE, (m, a, b, about) => { const n = +(a || about), x = +(b || n); return about ? ' about ' + (n + add[0]) + ' minutes' : ' for ' + (n + add[0]) + ' to ' + (x + add[1]) + ' minutes'; });
  if (how === 'hand') return pre + 'With a hand mixer, beat ' + body + '.';
  if (cold) return pre + 'Cut the cold butter into small pieces, then mash ' + body.replace(/^(?:the )?cold butter /, 'it ') + ', using a sturdy spatula or the back of a fork.';
  return pre + 'With a wooden spoon or sturdy spatula, beat ' + body + '.';
};
const SPEED_RE = /(?:,? on (?:low|medium(?:-low|-high)?)(?: speed)?\b|On low(?: speed)?, (b)eat)/g;
const unspeed = (G, b) => b ? 'Beat' : '';

// Oven heat phrases ("Heat the oven to 350°F (175°C)", "Heat to…", "heats to…", "in the oven at…").
const HEAT_RE = /((?:[Hh]eat(?:s)?(?: the oven)? to|oven at|[Bb]ake at) \d+°F \(\d+°C\))/;
const BAKE_T = /^(Bake|Bake with steam|Hot, then lower|Cream and bake|Scoop and bake|Top and bake)$/;

// A no-scale way to divide dough into equal pieces.
const byEye = G => { const n = G.pieces || 2, pow2 = (n & (n - 1)) === 0;
  return 'No scale? Roll the dough into an even log and ' + (n === 2 ? 'cut it in half.' : pow2 ? 'cut it in half, then keep halving each piece until you have ' + n + '.' : 'mark it into ' + n + ' equal sections with a knife before you cut.') + ' Line the pieces up and pinch dough from bigger ones onto smaller ones until they match.'; };

export const GEAR = {
  oven: { l: 'Your oven', applies: id => !STOVE.includes(id) && !COOK.includes(id), opts: {
    std: { l: 'Regular', rec: 1 },
    fan: { l: 'Convection / fan', dT: -25, tf: .92, n: 'Fan ovens bake hotter and faster, so we lowered the temperature by 25°F and shortened the time. Start checking a couple of minutes early.',
      steps: [{ find: HEAT_RE, to: '$1 on the fan setting', once: 1 }] } } },
  maxheat: { l: 'Hottest setting', applies: (id, style) => id === 'pizza-dough' && style !== 'pan', opts: {
    550: { l: '550°F or more', rec: 1 },
    500: { l: 'Tops out at 500°F', cap: 500, tf: 1.2, n: 'Your oven tops out at 500°F, so the bake runs a few minutes longer. Finish with 1 to 2 minutes under the broiler to get the rim spotted.',
      steps: [{ style: ['ny', 'thin'], title: /^(Bake|Top and bake)$/, unless: G => G.pick.surface === 'iron', append: ' If the rim is still pale, finish under the broiler for 1 to 2 minutes, watching closely.' }] } } },
  surface: { l: 'What you bake it on', applies: (id, style) => id === 'pizza-dough' && style !== 'pan', opts: {
    steel: { l: 'Pizza steel', rec: 1, steps: [{ find: /Put a steel, stone or upside-down sheet pan on/g, to: 'Put the steel on' }] },
    stone: { l: 'Pizza stone', tf: 1.15, steps: [{ find: /Put a steel(?:, stone or upside-down sheet pan| or stone)? on the (top-middle|top|lowest) rack/g, to: 'Put the stone on the $1 rack' }, { find: /for 45 minutes/g, to: 'for a full hour' }, { find: /the steel/g, to: 'the stone' }], n: 'A stone holds less heat than steel, so it gets a full hour to preheat and the bake runs a little longer. Never put a cold stone into a hot oven, or run it under the tap while hot: it can crack.' },
    iron: { l: 'Cast-iron skillet', tf: .9, steps: [{ find: /Put a steel[^.]*?for 45 minutes/g, to: 'Set a rack about 6 in below the broiler and turn the broiler to high. Heat a 12-inch cast-iron skillet on the stove over medium-high for 5 minutes' }, { find: /Slide the base[^.]*\./g, to: 'Lay the base in the hot skillet and cook on the stove for about 2 minutes, until set and spotted underneath.' }, { find: /Slide onto the steel[^.]*\./g, to: 'Lay the dough in the hot skillet, top it and cook on the stove for 2 to 3 minutes, until the bottom is spotted. Then broil for 2 to 4 minutes, until the cheese bubbles and the rim is spotted.' }, { find: /to 1[0-9] in\b/g, to: 'to fit your skillet' }, { find: /and bake [0-9–]+ more minutes until crisp and browned underneath/g, to: 'cook 1 to 2 more minutes on the stove, then broil for 2 to 3 minutes until the cheese bubbles' }], n: 'The skillet crisps the bottom on the stove and the broiler finishes the top. Size each pizza to fit your skillet, and use oven mitts: the handle gets as hot as the pan.' },
    sheet: { l: 'Sheet pan', tf: 1.3, steps: [{ find: /Put a steel(?:, stone or upside-down sheet pan| or stone)? on the (top-middle|top|lowest) rack/g, to: (G, rack) => 'Put a heavy sheet pan, upside down, on the ' + (rack === 'top' ? 'top' : 'lowest') + ' rack' }, { find: /for 45 minutes/g, to: 'for 30 minutes' }, { find: /onto the steel/g, to: 'onto the hot pan' }], n: 'A sheet pan stores much less heat, so it bakes longer. The bottom will be crisp but less charred.' } } },
  sheet: { l: 'Baking sheet', applies: (id, style) => (SHEET.includes(id) && !(id === 'biscuits' && style === 'fluffy')) || (id === 'dinner-rolls' && (!style || style === 'crusty')), opts: {
    light: { l: 'Light aluminum', rec: 1 },
    dark: { l: 'Dark or nonstick', dT: -25, n: 'Dark sheets soak up heat and burn bottoms, so we lowered the oven by 25°F. Line with parchment.',
      steps: [{ title: BAKE_T, append: ' Peek underneath a couple of minutes early: dark sheets brown bottoms fast.' }] },
    ins: { l: 'Insulated (air-cushion)', tf: 1.12, n: 'Insulated sheets keep bottoms pale, so bake a minute or two longer and judge by the edges, not the bottom.',
      steps: [{ title: BAKE_T, append: ' Judge by the top and edges: an insulated sheet keeps bottoms pale.' }] } } },
  pan: { l: 'Pan', applies: (id, style) => PAN.includes(id) && (!PANSTYLE[id] || !style || PANSTYLE[id].includes(style)), opts: {
    metal: { l: 'Light metal', rec: 1 },
    dark: { l: 'Dark or nonstick', dT: -25, n: 'Dark pans absorb more heat and over-brown edges, so we lowered the oven by 25°F.',
      steps: [{ title: BAKE_T, append: ' Start checking a few minutes early: dark pans brown the edges fast.' }] },
    glass: { l: 'Glass or ceramic', dT: -25, tf: 1.1, n: 'Glass and ceramic heat slowly and then hold the heat, so we lowered the oven by 25°F and added a little time. Check the center, not the edges.',
      steps: [{ title: BAKE_T, append: ' Test the very center: in glass or ceramic the edges set long before the middle.' }] },
    iron: { l: 'Cast-iron skillet', only: ['cornbread', 'focaccia', 'dinner-rolls', 'cinnamon-rolls', 'biscuits'],
      steps: [
        { id: ['cornbread'], find: /Heat the oven to ([^.]*?) and grease the pan\./, to: 'Heat the oven to $1 with a 10-inch cast-iron skillet inside.' },
        { id: ['cornbread'], find: /Pour into the pan/, to: 'Carefully swirl a little butter in the hot skillet (use oven mitts), pour in the batter (it should sizzle)' },
        { id: ['cornbread'], find: /with the pan inside/, to: 'with a 10-inch cast-iron skillet inside' },
        { id: ['cornbread'], find: /Brush the hot pan/, to: 'Brush the hot skillet (use oven mitts)' },
        { id: ['biscuits'], find: /Butter a cake pan or skillet/, to: 'Butter a 10-inch cast-iron skillet' },
        { id: ['biscuits'], find: /in the pan\b/, to: 'in the skillet' },
        { id: ['focaccia'], find: /Pour the pan oil into the pan/, to: 'Pour the pan oil into your cast-iron skillet' },
        { id: ['focaccia'], find: /Oil the pan/, to: 'Oil your cast-iron skillet' },
        { id: ['cinnamon-rolls', 'dinner-rolls'], find: /set (them touching )?in a (?:buttered )?pan/, to: 'set $1in a buttered 12-inch cast-iron skillet' },
        { id: ['cinnamon-rolls', 'dinner-rolls'], find: /, (\d+) per pan/, to: ', $1 per skillet' },
        { id: ['cinnamon-rolls', 'dinner-rolls'], find: /set in a pan (\d+) at a time/, to: 'set in a buttered 12-inch cast-iron skillet, $1 per skillet' },
        { title: BAKE_T, append: ' Cast iron browns the bottom fast, so start checking a few minutes early.', id: ['focaccia', 'cinnamon-rolls', 'dinner-rolls', 'biscuits'] }],
      n: 'Cast iron holds a lot of heat for a deep, crisp bottom crust. Use a skillet about the size of the pan you would have used (12-inch for a 9×13 or 12 rolls, 10-inch for a square pan), and oven mitts: the handle is as hot as the oven.' } } },
  pieplate: { l: 'Pie plate', applies: id => ['pie', 'pecan-pie', 'pumpkin-pie', 'apple-pie', 'quiche'].includes(id), opts: {
    glass: { l: 'Glass', rec: 1, n: 'Glass lets you see the bottom: bake until it is golden underneath, not just on top.' },
    metal: { l: 'Metal', tf: .95, n: 'Metal heats fastest and gives the crispest bottom. Start checking a few minutes early.' },
    ceramic: { l: 'Ceramic', tf: 1.1, pre: ['Heat a sheet', 'Put a baking sheet on the lowest rack while the oven heats and bake the pie on it. Ceramic is slow to heat, and the hot sheet helps the bottom crust.'], n: 'Ceramic heats slowly, so the bake runs longer on a preheated sheet.' } } },
  dish: { l: 'Baking dish', applies: id => DISH.includes(id), opts: {
    glass: { l: 'Glass or ceramic', rec: 1 },
    metal: { l: 'Metal pan', tf: .9, n: 'Metal heats faster than glass, so the fruit bubbles sooner. Start checking about 5 minutes early.',
      steps: [{ title: BAKE_T, append: ' In a metal pan the juices bubble sooner, so start checking early.' }] },
    iron: { l: 'Cast-iron skillet', tf: .92, n: 'A 10- or 12-inch cast-iron skillet holds heat well and browns the fruit at the edges. Use oven mitts: the handle gets as hot as the oven.',
      steps: [{ find: /Butter the baking dish/, to: 'Butter a 10- to 12-inch cast-iron skillet' }, { find: /spread them in the baking dish/, to: 'spread them in the skillet' }] } } },
  griddle: { l: 'Pan', applies: id => id === 'pancakes', opts: {
    iron: { l: 'Cast iron', rec: 1, steps: [{ find: /Heat a griddle or pan to/, to: 'Heat a cast-iron griddle or pan to' }] },
    nonstick: { l: 'Nonstick', n: 'Nonstick needs only a little butter. Heat it over medium, never on high while empty.',
      steps: [{ find: /Heat a (?:griddle or )?pan to [^.]*\./, to: 'Heat a nonstick pan over medium for 2 to 3 minutes. Never heat it empty on high.' }, { find: /while the griddle heats to [^)]*\) \(medium on the stove\)/, to: 'while a nonstick pan heats over medium' }, { find: /([Bb])utter the griddle/g, to: '$1utter the pan' }, { find: /Heat a pan to [^.]*? and brush it/, to: 'Heat a nonstick pan over medium and brush it' }, { find: /, (\d+) at a time/, to: ', as many as fit without touching (usually 2 or 3)' }] },
    electric: { l: 'Electric griddle', n: 'Set the griddle to 375°F. It holds an even heat, so every batch matches the first.',
      steps: [{ find: /Heat a griddle or pan to ([^)]*\)) \(medium\) for 5 minutes/, to: 'Set the electric griddle to $1 and let it heat for 10 minutes' }, { find: / \(medium on the stove\)/, to: '' }, { find: /the griddle heats to/, to: 'the electric griddle heats to' }, { find: /Heat a pan to ([^)]*\)) \(medium\) and brush it/, to: 'Set the electric griddle to $1 and brush it' }, { find: /and tilt the pan so it spreads thin/, to: 'and quickly spread it thin in circles with the back of the ladle' }, { find: /Cook one at a time/, to: 'Cook 2 or 3 at a time, well spaced' }] } } },
  skillet: { l: 'Your pan', applies: id => COOK.includes(id) && !FRY.includes(id) && !POT.includes(id), opts: {
    iron: { l: 'Cast iron or carbon steel', rec: 1 },
    nonstick: { l: 'Nonstick', n: 'Nonstick needs less fat, but keep it at medium or lower: high heat breaks down the coating.',
      steps: [{ title: COOK_T, append: ' On nonstick, stay at medium or lower and use a thin film of fat.' }] },
    stainless: { l: 'Stainless steel', n: 'Stainless sticks unless it is fully hot before the fat goes in, and the fat is hot before the food does.',
      steps: [{ title: COOK_T, append: ' In stainless, heat the pan fully, then the fat, before anything goes in, or it will stick.' }] } } },
  cooktop: { l: 'Your stove', applies: id => COOK.includes(id), opts: {
    gas: { l: 'Gas', rec: 1 },
    electric: { l: 'Electric coil or glass', n: 'Electric burners are slow to change. Turn the heat down a minute before you need it lower, or slide the pan off the burner.',
      steps: [{ title: COOK_T, append: ' Electric burners respond slowly: adjust the heat a minute early.' }] },
    induction: { l: 'Induction', n: 'Induction heats very fast. Start a notch lower than the recipe says and adjust. Cast iron and most stainless work; aluminum and glass don\'t.',
      steps: [{ title: COOK_T, append: ' Induction heats fast: start a notch lower and adjust.' }] } } },
  iron: { l: 'Waffle iron', applies: id => id === 'waffles', opts: {
    belgian: { l: 'Belgian (deep)', rec: 1 },
    classic: { l: 'Classic (thin)', tf: .8, n: 'Thin irons hold less batter: use about two-thirds of a ladle per waffle. They cook about a minute faster.',
      steps: [{ find: /Pour ([^ ]+(?: cups?| g)) of batter into the iron/, to: (G, amt) => 'Pour ' + ({ '⅔ cup': 'a scant ½ cup', '¾ cup': '½ cup', '1 cup': '⅔ cup', '½ cup': '⅓ cup' }[amt] || (/ g$/.test(amt) ? Math.round(parseFloat(amt) * 2 / 3) + ' g' : 'about two-thirds of ' + amt)) + ' of batter (just enough to cover the grid) into the iron' }] } } },
  mixer: { l: 'Mixer', applies: (id, style) => (KNEAD.includes(id) || CREAM.includes(id)) && in_(NOMIX, id, style), opts: {
    stand: { l: 'Stand mixer', rec: 1, steps: [{ id: KNEAD, find: KNEAD_RE, to: kneadBy('stand') }] },
    hand: { l: 'Hand mixer', knead: { prep: 10, n: 'Hand mixers can’t knead this dough. Mix with a spoon until shaggy, then knead by hand on a lightly floured counter. Times are longer by hand; go by the feel.' }, cream: { n: 'A hand mixer works well. Beat a minute or two longer than a stand mixer needs.' },
      steps: [{ id: KNEAD, find: KNEAD_RE, to: kneadBy('hand') }, { id: CREAM, find: /On low(?: speed)?, beat/, to: 'With a hand mixer on low, beat' }, { id: CREAM, find: BEAT_RE, to: beatBy('hand') }] },
    none: { l: 'By hand', knead: { prep: 12, n: 'Knead on a lightly floured counter until smooth and springy. Test it: stretch a small piece thin enough to see light through without tearing.' }, cream: { prep: 5, n: 'Use a sturdy spatula or wooden spoon and butter soft enough to dent easily (unless the recipe wants it cold). Beat until paler and fluffy.' },
      steps: [{ id: KNEAD, find: KNEAD_RE, to: kneadBy('none') }, { id: CREAM, find: SPEED_RE, to: unspeed }, { id: CREAM, find: BEAT_RE, to: beatBy('none') }, { id: ['cheesecake'], find: /beat the cream cheese/, why: 'By hand, the cream cheese must be fully soft (about 2 hours out of the fridge), or it stays lumpy. Press any lumps against the bowl before adding the eggs.' }] } } },
  scale: { l: 'Kitchen scale', applies: () => true, opts: {
    yes: { l: 'I have one', rec: 1 },
    no: { l: 'No scale', n: 'No scale? Amounts switch to US cups and spoons, and pieces are sized by eye. Spoon flour into the cup and level it with a knife: scooping packs in up to 25% more.',
      steps: [
        { find: /Divide into (\d+) equal (balls|pieces)/, why: byEye },
        { find: /[\d¼½¾⅓⅔⅛]-(?:tbsp|cup)\b(?! \()| tablespoons of the flour| tbsp of softened butter/, mark: 1 },
        { find: / \([^)]* per pan\)/, to: G => G.pieces > 1 ? ' (divide it into ' + G.pieces + ' equal pieces by eye, one per pan)' : '' }] } } },
};

/* The groups that matter for a recipe, with the options that apply to it. */
export function gearGroups(id, style) {
  return Object.entries(GEAR).filter(([, g]) => g.applies(id, style)).map(([k, g]) => ({ k, l: g.l, opts: Object.entries(g.opts).filter(([, o]) => !o.only || o.only.includes(id)).map(([ok, o]) => ({ k: ok, l: o.l, rec: !!o.rec })) }));
}
const recOf = g => Object.keys(g.opts).find(k => g.opts[k].rec);

/* What the picked gear changes: oven change, time factor, prep minutes, notes, extra steps and step variants. */
export function applyGear(id, pick, style) {
  const out = { dT: 0, cap: 0, tf: 1, prep: 0, notes: [], pre: [], sub: [], rules: [], pick: {}, changed: false };
  for (const { k } of gearGroups(id, style)) {
    const g = GEAR[k]; let ok = pick?.[k]; if (!g.opts[ok] || (g.opts[ok].only && !g.opts[ok].only.includes(id))) ok = recOf(g);
    const base = g.opts[ok]; let o = base; if (!o) continue;
    out.pick[k] = ok;
    if (k === 'mixer') o = KNEAD.includes(id) ? (o.knead || o) : (o.cream || o);
    if (k === 'oven' && ok === 'fan' && id === 'pizza-dough') o = { tf: .92, n: 'Use the fan setting at full heat: it browns the top faster. Start checking a minute or two early.' };
    out.dT += o.dT || 0; out.tf *= o.tf || 1; out.prep += o.prep || 0;
    if (o.cap) out.cap = o.cap;
    if (o.n) out.notes.push([g.l, o.n]);
    if (o.pre) out.pre.push(o.pre);
    if (o.sub) out.sub.push(...o.sub);
    for (const r of base.steps || []) if ((!r.id || r.id.includes(id)) && (!r.style || r.style.includes(style)) && (!r.not || !r.not.includes(style))) out.rules.push({ ...r, g: g.l });
    if (!base.rec) out.changed = true;
  }
  if (out.dT < -25) out.dT = -25; // dark pan + fan oven: one 25°F drop, then rely on the earlier check.
  return out;
}
export function gearTemp(t, G) {
  const f = x => { let v = x + G.dT; if (G.cap && v > G.cap) v = G.cap; return v; };
  return Array.isArray(t) ? t.map(f) : f(t);
}

const call = (to, G, args) => typeof to === 'function' ? to(G, ...args) : to;
/* The method with the gear applied: each step's wording swapped for the kitchen picked, tips added, extra steps placed
   just before the preheat (or first). A changed step carries a 4th field: the names of the choices that changed it. */
export function gearSteps(steps, G) {
  let out = steps.map(x => [...x]);
  const touch = (x, g) => { x[3] = x[3] ? (x[3].includes(g) ? x[3] : x[3] + ', ' + g) : g; };
  for (const [re, r] of G.sub || []) out.forEach(x => { if (typeof x[1] === 'string') x[1] = x[1].replace(re, r); });
  const done = new Set();
  for (const r of G.rules || []) {
    if (r.unless && r.unless(G)) continue;
    for (const x of out) {
      if (typeof x[1] !== 'string' || (r.title && !r.title.test(x[0]))) continue;
      if (r.append) {
        if (done.has(r) || (r.find && !r.find.test(x[1]))) continue;
        x[1] = x[1] + r.append; touch(x, r.g); done.add(r); continue;
      }
      if (!r.find.test(x[1])) { r.find.lastIndex = 0; continue; }
      r.find.lastIndex = 0;
      if (r.mark) { touch(x, r.g); continue; }
      if (r.why) { const tip = call(r.why, G, []); x[2] = x[2] ? x[2] + ' ' + tip : tip; touch(x, r.g); continue; }
      if (r.once && done.has(r)) continue;
      const before = x[1];
      x[1] = x[1].replace(r.find, typeof r.to === 'function' ? (...m) => { const str = m[m.length - 1], off = m[m.length - 2]; return r.to(G, ...m.slice(1, -2), off, str); } : r.to);
      if (x[1] !== before) { done.add(r); if (!G.pick || !isRec(r.g, G)) touch(x, r.g); }
    }
  }
  if (G.pre?.length) {
    let at = out.findIndex(x => /preheat|heat the oven|oven to \d/i.test(x[1] || ''));
    if (at < 0) at = 0;
    out = [...out.slice(0, at), ...G.pre.map(p => [p[0], p[1], '', '']), ...out.slice(at)];
  }
  return out;
}
// The recommended choice's own wording (e.g. "with the dough hook") isn't flagged as an adjustment.
function isRec(label, G) { const k = Object.keys(GEAR).find(k => GEAR[k].l === label && G.pick[k] !== undefined); return k ? !!GEAR[k].opts[G.pick[k]]?.rec : false; }
