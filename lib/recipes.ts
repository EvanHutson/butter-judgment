import { R, AX } from './bj';
export const SLUGS = Object.keys(R);
export const NEW = new Set(['pancakes', 'banana', 'scones', 'pie']);
export const blurb = (id: string) => R[id].lede.split('. ')[0] + '.';
export { R, AX };
