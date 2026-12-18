// Less common equipment named in a method: what it is, and a swap, or a plain "you need this" when there is none.
// The recipe page lists every item whose pattern appears in the method as it reads for the chosen style and kitchen,
// so a swap picked under "Your kitchen" (a baking sheet instead of a stone, say) drops the item by itself.
/* eslint-disable */

// p: catalog product (lib/shop.ts) for a sparing Amazon link in the steps; lk: the words to link, if not find.
// n: name, what: one plain sentence, swap: what to use instead, or must: why there is no swap.
export const EQUIP = [
  { k: 'towel', p: 'towels', find: /tea towel/i, n: 'Thin cotton tea towel',
    what: 'A smooth, flat-weave kitchen towel, like a flour-sack towel. Not fluffy terry cloth, which sticks to the cake.',
    swap: 'A large sheet of parchment, dusted with cocoa the same way, works just as well.' },
  { k: 'springform', p: 'springform', find: /springform/i, n: 'Springform pan',
    what: 'A round cake pan whose side unclips, so you can lift it away without turning the cake over.',
    must: 'You need one for this recipe: a soft cake like this can’t be flipped out of a regular pan.' },
  { k: 'roaster', find: /roasting pan/i, n: 'Roasting pan',
    what: 'A large, deep pan that your baking pan fits inside with room all round, for the hot-water bath.',
    swap: 'Any deep pan or dish bigger than your baking pan, such as a 9×13 in (23×33 cm) baking dish.' },
  { k: 'weights', p: 'pieweights', find: /pie weights/i, n: 'Pie weights',
    what: 'Small ceramic or metal beads that hold the crust flat while it bakes empty.',
    swap: 'Dried beans or uncooked rice work the same. Let them cool and keep them for next time; don’t cook them afterwards.' },
  { k: 'press', p: 'cookiepress', find: /cookie press/i, n: 'Cookie press',
    what: 'A tube with a plunger and patterned discs that pushes out shaped cookies.',
    must: 'You need one for this recipe: the dough is too stiff to pipe from a bag.' },
  { k: 'dcutter', find: /doughnut cutter/i, n: 'Doughnut cutter',
    what: 'A round cutter with a smaller cutter in the middle for the hole.',
    swap: 'A 3 in (7.5 cm) round cutter or glass, plus a 1 in (2.5 cm) cutter or bottle cap for the hole.' },
  { k: 'rings', find: /crumpet rings/i, n: 'Crumpet rings',
    what: 'Metal rings about 3½ in (9 cm) wide that hold the batter in shape while it cooks.',
    swap: 'Egg rings or metal round cookie cutters of a similar size, greased well.' },
  { k: 'piping', p: 'piping', find: /piping bag/i, n: 'Piping bag with a large open star tip',
    what: 'A cone-shaped bag with a metal tip. The star tip gives the ridges.',
    swap: 'A heavy zip-top freezer bag with the star tip pushed through a small cut corner. Keep the star tip: smooth churros can burst in hot oil.' },
  { k: 'tpress', p: 'tortillapress', find: /tortilla press/i, n: 'Tortilla press',
    what: 'Two hinged flat plates that squeeze a ball of dough into a thin round.',
    swap: 'Press the dough between two pieces of plastic under a heavy flat-bottomed pan, or roll it out with a rolling pin.' },
  { k: 'fry', p: 'frythermo', find: /deep-fry thermometer/i, n: 'Deep-fry thermometer',
    what: 'A thermometer that clips to the side of the pot and reads up to at least 400°F (200°C).',
    must: 'You need one: too-cool oil makes greasy, raw-centered dough, and too-hot oil burns the outside first.' },
  { k: 'stone', p: 'steel', find: /(?<!stainless )\bsteel\b|\bstone\b/i, n: 'Baking steel or stone',
    what: 'A thick slab that sits on an oven rack and stores heat, so the dough cooks fast from underneath.',
    swap: 'An upside-down heavy baking sheet, heated the same way. Pick it under Your kitchen and the steps change.' },
  { k: 'peel', p: 'peel', find: /pizza peel/i, n: 'Pizza peel',
    what: 'A large, flat paddle for sliding pizza or bread onto a hot steel or stone.',
    swap: 'An upside-down baking sheet, dusted with flour or cornmeal so the dough slides off.' },
  { k: 'dutch', p: 'dutch', find: /Dutch oven/, n: 'Dutch oven',
    what: 'A heavy pot with a tight lid, usually cast iron, about 5 to 7 qt (5 to 7 L).',
    swap: 'Any heavy oven-safe pot with a lid. Check the lid’s knob is oven-safe at 450°F (230°C); some plastic knobs aren’t.' },
  { k: 'floss', find: /\bfloss\b/, n: 'Unflavored dental floss',
    what: 'Slid under the dough, crossed and pulled tight, it cuts soft rolls cleanly without squashing them.',
    swap: 'A sharp serrated knife, with a gentle sawing motion.' },
  { k: 'madeleine', p: 'madeleinepan', lk: /madeleine pan/i, find: /each shell/, n: 'Madeleine pan',
    what: 'A pan with shallow, shell-shaped cups.',
    swap: 'A mini muffin tin bakes the same batter into little round cakes. Check them 1 to 2 minutes early.' },
  { k: 'popover', p: 'popoverpan', find: /popover pan/i, n: 'Popover pan',
    what: 'A pan with deep, narrow cups that push the batter to climb.',
    swap: 'A standard muffin tin. Fill the cups halfway; the popovers come out a little shorter.' },
  { k: 'donut', p: 'donutpan', find: /donut pan/i, n: 'Donut pan',
    what: 'A pan with ring-shaped cups for baked donuts.',
    must: 'You need one for this recipe: there’s no other way to bake the ring shape.' },
  { k: 'tube', p: 'tubepan', lk: /tube pan/i, find: /\bthe tube\b/, n: 'Tube pan',
    what: 'A tall round pan with a hollow tube in the middle, usually with a removable bottom and little feet on the rim.',
    must: 'You need one, uncoated and ungreased: the batter climbs the tube and sides as it bakes. A Bundt pan doesn’t work.' },
  { k: 'ramekin', find: /ramekins/i, n: 'Ramekins',
    what: 'Small round oven-safe dishes, about 6 oz (180 ml) each.',
    swap: 'Oven-safe 6 oz (180 ml) custard cups or small ceramic mugs.' },
  { k: 'waffle', p: 'waffle', find: /waffle iron/i, n: 'Waffle iron',
    what: 'A hinged, heated grid that cooks the batter from both sides.',
    must: 'You need one for this recipe.' },
  { k: 'shears', find: /kitchen shears/i, n: 'Kitchen shears',
    what: 'Heavy-duty kitchen scissors that cut through small bones.',
    swap: 'A large, sharp chef’s knife, cutting carefully along each side of the backbone.' },
  { k: 'slotted', find: /slotted spatula/i, n: 'Slotted spatula',
    what: 'A flat spatula with slots, so water drains away as you lift.',
    swap: 'A slotted spoon or a wire skimmer.' },
  { k: 'heatproof', find: /heatproof bowl/i, n: 'Heatproof bowl',
    what: 'Any glass or metal bowl that sits snugly on top of a saucepan, with its bottom clear of the simmering water.',
    swap: 'If your stand mixer’s bowl is metal, use it, then whip the meringue in the same bowl.' },
  { k: 'hook', find: /dough hook/i, n: 'Stand mixer with a dough hook',
    what: 'The hook-shaped attachment kneads the dough for you.',
    swap: 'No stand mixer? Pick Hand mixer under Your kitchen at the top and the steps switch to kneading by hand.' },
  { k: 'thermo', find: /\d+°F \(\d+°C\) (inside|in the (center|middle|thickest)|in the middle of)|reads (about )?\d+°F|center reads/, n: 'Instant-read thermometer',
    what: 'A probe thermometer you push into the center for a reading in a few seconds.',
    swap: 'No thermometer? Use the look-and-feel signs in the step. For chicken, meat and egg dishes, a thermometer is the only sure safety check, so it’s worth having one.' },
];

// The items a method needs, in the order they first appear.
export function equipFor(steps) {
  const txt = steps.map(x => x[1]).join('\n');
  return EQUIP.map(e => [e, txt.search(e.find)]).filter(([, i]) => i >= 0).sort((a, b) => a[1] - b[1]).map(([e]) => e);
}

// Amazon links inside the steps, used sparingly: at most two items per recipe, must-haves first,
// each linked once, at its first mention. Returns [{ e, step, at, len }].
export function stepLinks(steps, max = 2) {
  const found = [];
  for (const e of EQUIP) {
    if (!e.p) continue;
    const re = e.lk || e.find;
    for (let i = 0; i < steps.length; i++) {
      const m = re.exec(steps[i][1]);
      if (m) { found.push({ e, step: i, at: m.index, len: m[0].length }); break; }
    }
  }
  found.sort((a, b) => (!!b.e.must - !!a.e.must) || (a.step - b.step) || (a.at - b.at));
  const out = [];
  for (const f of found) {
    if (out.length >= max) break;
    if (out.some(o => o.step === f.step && f.at < o.at + o.len && o.at < f.at + f.len)) continue;
    out.push(f);
  }
  return out;
}
