import { R, AX, CATS } from './bj';
export { CATS };
export const SLUGS = Object.keys(R);
export const NEW = new Set(SLUGS.filter(id => R[id].isNew));
export const blurb = (id: string) => R[id].lede.split('. ')[0] + '.';
export const byCat = (cat: string) => SLUGS.filter(id => R[id].cat === cat);
export const FEATURED = ['gingerbread','peanut-butter-blossoms','chocolate-chip-cookies','cinnamon-rolls','croissants','pizza-dough','chocolate-cake','sugar-cookies'];
export { R, AX };

export const CATINFO: Record<string, { color: string; blurb: string; picks: string[] }> = {
  cookies: { color: '#6B3519', blurb: 'Chewy, crisp, fudgy or cakey. Cookies, bars and shortbread, every one with a texture dial.', picks: ['chocolate-chip-cookies', 'brownies', 'snickerdoodles'] },
  cakes: { color: '#C2557A', blurb: 'Layer cakes, cupcakes, cheesecake and quick breads, from light and fluffy to dense and fudgy.', picks: ['chocolate-cake', 'cupcakes', 'cheesecake'] },
  breakfast: { color: '#C07A2C', blurb: 'Pancakes, waffles, biscuits and scones, tuned from crisp to fluffy.', picks: ['pancakes', 'waffles', 'biscuits'] },
  bread: { color: '#8E4A24', blurb: 'Croissants, bagels, focaccia, pizza dough, loaves, rolls and pie crust: the yeast and pastry lab.', picks: ['croissants', 'pizza-dough', 'cinnamon-rolls'] },
};
