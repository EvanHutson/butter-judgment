// Seasonal punch cards: bake 3 different recipes from the season's menu while it runs and earn
// that season's badge, which can only be earned in that window. Built on lib/seasons.ts, so every
// season gets a card automatically. Progress comes from the player's own bake logs and verdicts,
// whose dates the database stamps (they can't be backdated).
import { SEASONS, type Season } from './seasons';
import { HOLIDAY, SECTIONS } from './holiday';

export const PUNCH_NEED = 3;
export type Card = { key: string; season: Season; year: number; from: Date; to: Date; recipes: string[]; badge: string };
export type Activity = { recipe: string; created_at: string };

const uniq = (a: string[]) => [...new Set(a)];
/** Recipes that count for a season. The holiday menu covers the whole holiday hub. */
export function recipesFor(s: Season): string[] {
  if (s.k === 'holiday') return uniq([...HOLIDAY, ...SECTIONS.flatMap(x => x.picks)].map(p => p.id));
  return uniq(s.picks.map(p => p.id));
}

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
/** The punch card running on a date (UTC). Windows run from a season's start to the next one's. */
export function cardFor(date = new Date()): Card {
  const y = date.getUTCFullYear();
  // Every season start in the surrounding years, in order; pick the last one that has begun.
  const starts = [y - 1, y].flatMap(yr => SEASONS.map((s, i) => ({ s, i, at: utc(yr, s.from[0], s.from[1]), yr })))
    .sort((a, b) => +a.at - +b.at);
  let cur = starts[0];
  for (const st of starts) if (+st.at <= +date) cur = st;
  const nx = SEASONS[(cur.i + 1) % SEASONS.length];
  let to = utc(cur.yr, nx.from[0], nx.from[1]);
  if (+to <= +cur.at) to = utc(cur.yr + 1, nx.from[0], nx.from[1]);
  return { key: `${cur.s.k}-${cur.yr}`, season: cur.s, year: cur.yr, from: cur.at, to, recipes: recipesFor(cur.s), badge: `${cur.s.label} ${cur.yr}` };
}

/** Distinct season recipes the player baked or judged inside the card's window. */
export function stamps(card: Card, acts: Activity[]): string[] {
  const out: string[] = [];
  for (const a of [...acts].sort((x, y) => x.created_at.localeCompare(y.created_at))) {
    const t = +new Date(a.created_at);
    if (t >= +card.from && t < +card.to && card.recipes.includes(a.recipe) && !out.includes(a.recipe)) out.push(a.recipe);
  }
  return out;
}

/** Every seasonal badge earned, newest first: walk season by season back to the first activity. */
export function earnedBadges(acts: Activity[], now = new Date()): { key: string; emoji: string; badge: string }[] {
  if (!acts.length) return [];
  const first = Math.min(...acts.map(a => +new Date(a.created_at)));
  const got: { key: string; emoji: string; badge: string }[] = [];
  let c = cardFor(now);
  for (let n = 0; n < 200 && +c.to > first; n++) {
    if (stamps(c, acts).length >= PUNCH_NEED) got.push({ key: c.key, emoji: c.season.emoji, badge: c.badge });
    c = cardFor(new Date(+c.from - 1));
  }
  return got;
}
