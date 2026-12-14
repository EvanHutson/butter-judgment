import { R, AX, CATS, HOME } from './bj';
export { CATS };
export const SLUGS = Object.keys(R);
export const NEW = new Set(SLUGS.filter(id => R[id].isNew));
export const blurb = (id: string) => R[id].lede.split('. ')[0] + '.';
/** A category's recipes: its own first (in shelf order), then ones borrowed from other categories. */
export const byCat = (cat: string) => [...(HOME[cat] || []), ...SLUGS.filter(id => R[id].also?.includes(cat))];
/** Filter tags for the category pages: how it cooks, and whether a style can be made ahead (a rest of 4 hours or more). */
export const METHOD: Record<string, string> = { oven: 'Oven', pan: 'Stovetop', iron: 'Waffle iron', oil: 'Fried' };
export const tagsOf = (id: string) => {
  const r = R[id], t = [r.heat === 'pot' ? 'pan' : r.heat && METHOD[r.heat] ? r.heat : r.perBase === 'griddle batch' ? 'pan' : 'oven'];
  if (Object.values(r.styles).some((s: any) => (s.chill || 0) >= 240)) t.push('ahead');
  return t;
};
export const FEATURED = ['gingerbread','peanut-butter-blossoms','chocolate-chip-cookies','cinnamon-rolls','croissants','pizza-dough','chocolate-cake','sugar-cookies'];
export { R, AX };

export const CATINFO: Record<string, { color: string; blurb: string; picks: string[] }> = {
  cookies: { color: '#6B3519', blurb: 'Chewy, crisp, fudgy or cakey. Cookies, bars and shortbread, every one with a texture dial.', picks: ['chocolate-chip-cookies', 'brownies', 'snickerdoodles'] },
  cakes: { color: '#C2557A', blurb: 'Layer cakes, cupcakes, cheesecake and coffee cake, from light and fluffy to dense and fudgy.', picks: ['chocolate-cake', 'cupcakes', 'cheesecake'] },
  pies: { color: '#A8501E', blurb: 'Flaky crusts, fruit pies, crisps, cobblers, quiche and puffs. Butter, kept cold, doing its best work.', picks: ['apple-pie', 'croissants', 'cream-puffs'] },
  'quick-breads': { color: '#9C6A1E', blurb: 'No yeast, no waiting. Banana bread, muffins, biscuits and scones, from mixing bowl to oven in minutes.', picks: ['banana', 'muffins', 'biscuits'] },
  bread: { color: '#8E4A24', blurb: 'Loaves, rolls, bagels, focaccia and pizza dough: the yeast lab, where time does half the work.', picks: ['sandwich-bread', 'pizza-dough', 'cinnamon-rolls'] },
  dinner: { color: '#9E3B22', blurb: 'Roast chicken, lasagna, mac and cheese and more, with safe internal temperatures in every recipe.', picks: ['roast-chicken', 'lasagna', 'mac-and-cheese'] },
  breakfast: { color: '#C07A2C', blurb: 'Pancakes, waffles and Dutch babies, plus the muffins, scones and rolls that make a brunch.', picks: ['pancakes', 'waffles', 'dutch-baby'] },
};
