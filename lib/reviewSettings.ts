// Settings snapshots saved with every verdict, and the "which settings win" report built from them.
// Every average counts accounts, not verdicts: a baker's repeat verdicts on the same setting are
// averaged into one vote, so posting the same bake ten times can't tip the result.
import { R, AX, SW, GEAR, AXW, swapFor, groupPresent } from './bj';

export type Snapshot = {
  v: 1;
  texture: string;          // human label: preset name, "Copycat: …" or "Custom blend near …"
  tk: string;               // texture key: style key, "cc:<id>" or "blend:<nearest style>"
  pos?: [number, number];   // slider positions 0–1 when the baker dragged them
  feel?: string;            // slider words, e.g. "Chewy · Thick"
  size?: string; count?: number; pan?: string; pans?: number; mix?: string;
  swaps: string[]; lessSugar?: boolean; extras: string[];
  gear: Record<string, string>; // group label → option label
  units: 'us' | 'metric'; level?: string; noScale?: boolean;
  state: Record<string, any>; // the raw lab state, to load the setup again
};

const r2 = (x: number) => Math.round(x * 100) / 100;

/** Build the snapshot from the lab's calc() result and the baker's preferences. */
export function snapshot(id: string, c: any, prefs: { units: string; level?: string; gear?: Record<string, string> }): Snapshot {
  const r = R[id], s = c.s, st = c.st, A = AX[id];
  const near = c.blend?.near;
  const nearKey = near ? Object.keys(r.styles).find(k => r.styles[k] === near) || near.t : '';
  const texture = st.cc ? 'Copycat: ' + st.t : c.blend ? 'Custom blend near ' + near.t : st.t;
  const tk = st.cc ? 'cc:' + st.cc : c.blend ? 'blend:' + nearKey : s.style;
  const out: Snapshot = { v: 1, texture, tk, swaps: [], extras: [], gear: {}, units: prefs.units === 'metric' ? 'metric' : 'us', state: {} };
  if (Array.isArray(s.pos)) out.pos = [r2(s.pos[0]), r2(s.pos[1])];
  if (A && Object.keys(r.styles).length > 1) {
    const P = s.pos || A.pos?.[s.style];
    if (P) out.feel = AXW(A.a, P[0]) + ' · ' + AXW(A.b, P[1]);
  }
  if (c.size?.l) out.size = c.size.l;
  else if (r.sizes && r.sizes[s.size]?.l) out.size = r.sizes[s.size].l;
  if (r.batch === 'count') out.count = s.count;
  if (r.pans && r.pans[s.pan]) { out.pan = r.pans[s.pan].l; out.pans = s.pans; }
  const mx = r.mix?.[s.mix]; if (mx && Object.keys(r.mix).length > 1) out.mix = mx.l;
  for (const g of Object.keys(SW)) { const o = swapFor(g, c); if (o && groupPresent(g, c)) out.swaps.push(o.l); }
  if (s.ls) out.lessSugar = true;
  for (const e in r.extras || {}) if (s.ex?.[e]) out.extras.push(r.extras[e].l);
  const pick = c.gear?.pick || {};
  for (const k in pick) { const G = GEAR[k]; const o = G?.opts?.[pick[k]]; if (G && o) out.gear[G.l] = o.l; }
  if (prefs.level) out.level = prefs.level;
  if (prefs.gear?.scale === 'no') out.noScale = true;
  const keep = ['cc', 'style', 'pos', 'size', 'dv', 'count', 'pan', 'pans', 'mix', 'ex', 'sw', 'ls'];
  for (const k of keep) { const v = s[k]; if (v === undefined || v === null || v === false) continue; if (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length) continue; out.state[k] = v; }
  return out;
}

/** One-line summary for a verdict card: the parts setupTags() doesn't already show. */
export function extraLine(x: Partial<Snapshot> | null | undefined): string {
  if (!x || !x.v) return '';
  const bits: string[] = [];
  if (x.feel) bits.push(x.feel);
  const g = Object.entries(x.gear || {}).map(([, v]) => v);
  if (g.length) bits.push(g.slice(0, 3).join(', '));
  bits.push(x.units === 'metric' ? 'Metric' : 'US cups');
  return bits.join(' · ');
}

/* ------------------------------------------------------------------ report */

export type Row = { user_id: string; recipe: string; stars: number; settings: any; style?: string; tags?: string[] };
export type Bucket = { dim: string; value: string; accounts: number; verdicts: number; avg: number };

/** Every setting a verdict was baked with, as [dimension, value] pairs. */
export function dims(row: Row): [string, string][] {
  const x = row.settings || {};
  const R0 = R[row.recipe];
  const out: [string, string][] = [];
  const texture = x.texture || (row.style && R0?.styles?.[row.style]?.t) || row.tags?.[0];
  if (texture) out.push(['Texture', texture]);
  if (x.feel) out.push(['Slider feel', x.feel]);
  if (x.size) out.push(['Size', x.size]);
  if (x.pan) out.push(['Pan', x.pan + (x.pans > 1 ? ' ×' + x.pans : '')]);
  if (x.mix) out.push(['Mix', x.mix]);
  if (x.v) {
    out.push(['Swaps', x.swaps?.length ? x.swaps.join(' + ') : 'No swaps']);
    for (const sw of x.swaps || []) out.push(['Swap used', sw]);
    if (x.lessSugar) out.push(['Less sugar', '25% less sugar']);
    for (const e of x.extras || []) out.push(['Extra', e]);
    for (const [g, v] of Object.entries(x.gear || {})) out.push(['Kitchen: ' + g, String(v)]);
    out.push(['Units', x.units === 'metric' ? 'Metric grams' : 'US cups']);
    if (x.noScale) out.push(['Kitchen: Scale', 'No scale']);
    if (x.level) out.push(['Skill level', x.level[0].toUpperCase() + x.level.slice(1)]);
  }
  return out;
}

/** Group verdicts by setting. A baker's verdicts on one setting average into one vote. */
export function report(rows: Row[], recipe?: string): Bucket[] {
  const per = new Map<string, Map<string, { sum: number; n: number }>>(); // bucket → account → stars
  for (const row of rows) {
    if (recipe && row.recipe !== recipe) continue;
    if (!(row.stars >= 1 && row.stars <= 5)) continue;
    for (const [d, v] of dims(row)) {
      const key = d + '\u0000' + v;
      let m = per.get(key); if (!m) per.set(key, m = new Map());
      const a = m.get(row.user_id) || { sum: 0, n: 0 }; a.sum += row.stars; a.n++; m.set(row.user_id, a);
    }
  }
  const out: Bucket[] = [];
  for (const [key, m] of per) {
    const [dim, value] = key.split('\u0000');
    let tot = 0, verdicts = 0; for (const a of m.values()) { tot += a.sum / a.n; verdicts += a.n; }
    out.push({ dim, value, accounts: m.size, verdicts, avg: Math.round(tot / m.size * 100) / 100 });
  }
  return out.sort((a, b) => a.dim.localeCompare(b.dim) || b.avg - a.avg || b.accounts - a.accounts);
}

/** Recipe-level stars, account-weighted (same rule as the recipe_ratings view). */
export function accountAvg(rows: { user_id: string; stars: number }[]): { avg: number; accounts: number; verdicts: number } {
  const m = new Map<string, { sum: number; n: number }>();
  for (const r of rows) { const a = m.get(r.user_id) || { sum: 0, n: 0 }; a.sum += r.stars; a.n++; m.set(r.user_id, a); }
  let tot = 0; for (const a of m.values()) tot += a.sum / a.n;
  return { avg: m.size ? tot / m.size : 0, accounts: m.size, verdicts: rows.length };
}

/** Public hint rule: a named texture (not a custom blend) with enough different bakers and a high score. */
export const LOVED = { minAccounts: 5, minStars: 4 };
export function mostLoved(list: { texture: string; tk: string | null; avg_stars: number | string; accounts: number }[], rule = LOVED) {
  const ok = list.filter(x => x.tk && !x.tk.startsWith('blend:') && x.accounts >= rule.minAccounts && Number(x.avg_stars) >= rule.minStars);
  ok.sort((a, b) => Number(b.avg_stars) - Number(a.avg_stars) || b.accounts - a.accounts);
  return ok[0] || null;
}
