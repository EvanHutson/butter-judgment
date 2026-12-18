// Ingredient sections: the ingredient list is grouped by what each item goes into (cake, frosting, ganache...).
// An item's section comes from, in order: the recipe's own map below, the crust/topping parts (engine PART / r.crust),
// then the "for the frosting" style ending on its name. Everything else is the recipe's main part.
// Once an item sits under a heading, the matching ending ("for the frosting", "for rolling") is dropped from its name.
/* eslint-disable */
import { partOf } from './engine.js';
import { HOME } from './data.js';

// Name endings that say where an item goes, and the heading they file under.
const SUFFIX = {
  filling: 'Filling', topping: 'Topping', glaze: 'Glaze', 'garlic butter': 'Garlic butter',
  frosting: 'Frosting', icing: 'Frosting', whipping: 'Whipped cream', 'whipped cream': 'Whipped cream',
  caramel: 'Caramel', crust: 'Crust', soak: 'Soak', swirl: 'Swirl', meringue: 'Meringue', craquelin: 'Craquelin',
  ganache: 'Ganache', mash: 'Mash', berries: 'Berries', lattice: 'To finish', top: 'To finish', tops: 'To finish',
  'boiling water': 'For boiling', bath: 'Baking soda bath', ramekins: 'For the ramekins', pan: 'For the pan',
  rolling: 'Coating', coating: 'Coating', dipping: 'Coating', frying: 'For frying', brushing: 'To finish',
  dusting: 'For dusting', laminating: 'Butter layer', serve: 'To serve',
};
const END = /,\s*(?:for (?:the )?([a-z ]+?)|to (serve))(?=\s*\(|$)/i;

// Per recipe: main = heading for the main part; k = key → heading for items whose name doesn't say.
export const SEC = {
  'yule-log': { main: 'Sponge', k: { wcream: 'Frosting', bchoc: 'Ganache' } },
  'cinnamon-rolls': { main: 'Dough', k: { pcream: 'To pour over' } },
  croissants: { main: 'Dough', k: { wash: 'To finish' } },
  focaccia: { main: 'Dough', k: { flaky: 'To finish' } },
  'monkey-bread': { main: 'Dough', k: { fbrown: 'Coating', fcin: 'Coating' } },
  'pecan-pie': { main: 'Filling' }, 'pumpkin-pie': { main: 'Filling' }, 'sweet-potato-pie': { main: 'Filling' },
  'apple-pie': { main: 'Filling', k: { wash: 'To finish' } },
  'cherry-pie': { main: 'Filling', k: { wash: 'To finish' } },
  'blueberry-pie': { main: 'Filling', k: { wash: 'To finish' } },
  'apple-crisp': { main: 'Filling', k: { oats: 'Topping' } },
  'soft-pretzels': { main: 'Dough', k: { wash: 'To finish', psalt: 'To finish' } },
  quiche: { main: 'Filling' }, cheesecake: { main: 'Filling' }, 'key-lime-pie': { main: 'Filling' },
  'lemon-bars': { main: 'Filling' }, 'magic-bars': { main: 'Layers' },
  'chocolate-cream-pie': { main: 'Filling' },
  'lemon-meringue-pie': { main: 'Filling', k: { mwhite: 'Meringue' } },
  galette: { main: 'Filling', k: { wash: 'To finish' } },
  'chicken-pot-pie': { main: 'Filling', k: { wash: 'To finish' } },
  'cream-puffs': { main: 'Choux pastry', k: { wcream: 'Filling' } },
  'coffee-cake': { main: 'Cake' },
  'pineapple-upside-down-cake': { main: 'Cake', k: { pring: 'Topping' } },
  'tres-leches-cake': { main: 'Cake' },
  'burger-buns': { main: 'Dough', k: { wash: 'To finish' } },
  challah: { main: 'Dough', k: { wash: 'To finish' } },
  brioche: { main: 'Dough', k: { wash: 'To finish' } },
  'cinnamon-swirl-bread': { main: 'Dough', k: { wash: 'To finish' } },
  babka: { main: 'Dough', k: { bksyrup: 'To finish', swbrown: 'Filling', swcin: 'Filling' } },
  'sticky-buns': { main: 'Dough', k: { phalves: 'Caramel' } },
  'thumbprint-cookies': { main: 'Dough' },
  'peanut-butter-blossoms': { main: 'Dough', k: { kisses: 'To finish' } },
  'strawberry-shortcake': { main: 'Shortcakes', k: { strawb: 'Berries' } },
  'baked-donuts': { main: 'Batter' },
  'french-toast-casserole': { main: 'Casserole' },
  'cheese-danish': { main: 'Pastry', k: { lemonzest: 'Filling', sourcream: 'Filling', fyolk: 'Filling', wash: 'To finish' } },
  'scallion-pancakes': { main: 'Dough' },
  'yeast-doughnuts': { main: 'Dough' }, churros: { main: 'Dough' }, beignets: { main: 'Dough' },
  'mac-and-cheese': { main: 'Pasta and sauce' },
  'shepherds-pie': { main: 'Filling', k: { russet: 'Mash' } },
  'dutch-baby': { main: 'Batter' }, popovers: { main: 'Batter', k: { hbutter: 'For the pan' } },
  'lava-cakes': { main: 'Batter' },
};

const CAT_MAIN = { cookies: 'Dough', cakes: 'Batter', pies: 'Filling', 'quick-breads': 'Batter', bread: 'Dough', breakfast: 'Batter' };
const homeOf = id => Object.keys(HOME).find(k => HOME[k].includes(id));
export function mainLabel(id, r) {
  if (SEC[id]?.main) return SEC[id].main;
  const h = homeOf(id);
  return h === 'dinner' ? r.n : CAT_MAIN[h] || 'Main';
}

// The heading an item files under, or '' for the main part.
export function secOf(id, r, it) {
  const m = SEC[id]?.k?.[it.k];
  if (m) return m;
  const p = partOf(r, it.k);
  if (p === 'crust') return 'Crust';
  if (p === 'top') return 'Topping';
  const sl = suffixLabel(it.name);
  if (sl) return sl;
  if (/^Egg wash/.test(it.name || '')) return 'To finish';
  return '';
}

function suffixLabel(name) {
  const e = END.exec(name || '');
  return e ? SUFFIX[(e[1] || e[2]).trim().toLowerCase()] || '' : '';
}

// Drop "for the frosting" from a name once it sits under a heading.
export const shortName = name => (name || '').replace(END, '');

// [{ label, items }] in the order the parts first appear. A single part gets no heading (label '').
export function sectionsFor(id, r, L) {
  const main = mainLabel(id, r), out = [];
  for (const it of L) {
    const s = secOf(id, r, it) || main;
    let g = out.find(o => o.label === s);
    if (!g) out.push(g = { label: s, items: [] });
    g.items.push(it);
  }
  // Keep a recipe's crust first and its main part next, then the rest in order.
  out.sort((a, b) => rank(a.label, main) - rank(b.label, main));
  if (out.length === 1) return [{ label: '', items: out[0].items }];
  return out.map(g => ({ ...g, items: g.items.map(it => ({ ...it, name: g.label !== main || suffixLabel(it.name) === main ? shortName(it.name) : it.name })) }));
}
const LAST = ['To finish', 'For frying', 'To serve'];
const rank = (l, main) => l === 'Crust' ? 0 : l === main ? 1 : LAST.includes(l) ? 3 + LAST.indexOf(l) : 2;
