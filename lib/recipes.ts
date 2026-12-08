import { R, AX, CATS } from './bj';
export { CATS };
export const SLUGS = Object.keys(R);
export const NEW = new Set(SLUGS.filter(id => R[id].isNew));
export const blurb = (id: string) => R[id].lede.split('. ')[0] + '.';
export const byCat = (cat: string) => SLUGS.filter(id => R[id].cat === cat);
export const FEATURED = ['cookies', 'brownies', 'cinnamon-rolls', 'pizza-dough', 'banana', 'pancakes', 'cupcakes', 'blondies'];
export { R, AX };
