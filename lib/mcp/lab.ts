// The recipe lab for AI chat apps (ChatGPT and Claude): the same engine as the site, as plain data.
// Free features only: one swap at a time, no diet one-taps. Everything here is public recipe data.
import { R, AX, SW, GLABEL, FIX, CATS, calc, lines, normalize, setUnits, swapFor, groupPresent, tempTxt, metricTemps, fmtMin, AXW, buildCtx, allergens, gearSteps } from '@/lib/bj';
import * as E from '@/lib/engine.js';
import { drawAny } from '@/lib/ccdraw';
import { encodeSetup } from '@/lib/share';
import { fixFor } from '@/lib/seo';
import { SITE } from '@/lib/site';

const offered: (c: any, o: any) => boolean = (E as any).offered;
export type Units = 'us' | 'metric';
export type SwapOption = { id: string; name: string; ratio: string; effects: string[]; science: string };
export type SwapGroup = { group: string; label: string; options: SwapOption[] };
export type LabInput = { recipe: string; style?: string; pos?: number[] | null; count?: number; pan?: string; pans?: number; swap?: { group: string; option: string } | null; units?: Units };

const norm = (t: string) => t.toLowerCase().replace(/&/g, ' and ').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const sing = (w: string) => w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w;
const words = (t: string) => norm(t).split(' ').filter(Boolean).map(sing);
const STOP = new Set(['the', 'a', 'an', 'of', 'for', 'and', 'with', 'my', 'recipe', 'butter', 'judgment', 'make', 'some', 'how', 'to']);

/** Link to a page on the site, tagged so analytics can tell which chat app sent the visit. */
export function siteUrl(path: string, source: string, extra: Record<string, string> = {}) {
  const u = new URL(path, SITE.url);
  for (const [k, v] of Object.entries(extra)) u.searchParams.set(k, v);
  u.searchParams.set('utm_source', source); u.searchParams.set('utm_medium', 'ai_app'); u.searchParams.set('utm_campaign', 'recipe_lab');
  return u.toString();
}

function haystack(id: string) {
  const r = R[id];
  return { name: words(r.n + ' ' + r.full + ' ' + id.replace(/-/g, ' ')), more: words([CATS[r.cat] || '', ...Object.values(r.styles).map((s: any) => s.t + ' ' + (s.d || ''))].join(' ')) };
}

/** Recipes that best match a free-text query, best first. */
export function findRecipes(query: string, limit = 8) {
  const q = words(query).filter(w => !STOP.has(w));
  const scored = Object.keys(R).map(id => {
    const h = haystack(id); let s = 0;
    if (q.length && q.join(' ') === h.name.slice(0, q.length).join(' ')) s += 6;
    for (const w of q) { if (h.name.includes(w)) s += 3; else if (h.name.some(x => x.startsWith(w) || w.startsWith(x) && x.length > 3)) s += 2; else if (h.more.includes(w)) s += 1; }
    return { id, s };
  }).filter(x => x.s > 0 || !q.length).sort((a, b) => b.s - a.s);
  return scored.slice(0, limit).map(({ id }) => summary(id));
}

export function summary(id: string, source = 'chat') {
  const r = R[id];
  return { id, name: r.n, category: CATS[r.cat] || r.cat, about: r.lede, styles: Object.entries(r.styles).map(([k, s]: [string, any]) => ({ key: k, name: s.t, description: s.d })), url: siteUrl(`/recipes/${id}`, source) };
}

/** A recipe id from an id, a name or a loose description. */
export function resolveRecipe(q: string): string | null {
  if (!q) return null;
  if (R[q]) return q;
  const slug = norm(q).replace(/ /g, '-');
  if (R[slug]) return slug;
  const hit = findRecipes(q, 1)[0];
  return hit && words(q).some(w => haystack(hit.id).name.includes(w)) ? hit.id : null;
}

/** A style key from a key, a style name or a preset label ("chewy", "Glossy chewy"). Presets may carry their own slider spot. */
function resolveStyle(id: string, style?: string): { style?: string; pos?: number[] } {
  if (!style) return {};
  const r = R[id], A = AX[id], t = norm(style);
  if (r.styles[style]) return { style };
  for (const [k, s] of Object.entries(r.styles) as [string, any][]) if (norm(s.t) === t || norm(k) === t) return { style: k };
  for (const p of A.presets) if (norm(p[0]) === t) return p[1] ? { style: p[1] } : { pos: p[2] };
  for (const [k, s] of Object.entries(r.styles) as [string, any][]) if (t.includes(norm(s.t)) || norm(s.t).includes(t)) return { style: k };
  return {};
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Everything the in-chat lab shows for one setup. */
export function labView(input: LabInput, source = 'chat') {
  const id = resolveRecipe(input.recipe);
  if (!id) return null;
  const r = R[id], A = AX[id], units: Units = input.units === 'metric' ? 'metric' : 'us';
  const st0 = resolveStyle(id, input.style);
  const pos = Array.isArray(input.pos) && input.pos.length === 2 ? input.pos.map(v => clamp01(+v || 0)) : st0.pos || null;
  const raw: any = { style: st0.style, pos, count: input.count, pan: input.pan, pans: input.pans, sw: {} };
  let s = normalize(id, raw);
  setUnits(units);
  let c = calc(id, { ...s, ex: { ...s.ex }, sw: { ...s.sw } });
  // One swap at a time, as on a free account, and only one this recipe offers.
  let swapNote = '';
  if (input.swap?.group && input.swap.option) {
    const g = input.swap.group, o = (SW[g] || []).find((x: any) => x.id === input.swap!.option);
    if (o && groupPresent(g, c) && !(r.lock || []).includes(g) && offered(c, o) && (!o.ok || o.ok(c.st))) {
      s = normalize(id, { ...s, sw: { [g]: o.id } }); setUnits(units); c = calc(id, { ...s, ex: { ...s.ex }, sw: { ...s.sw } });
    } else swapNote = 'That swap doesn’t work in this recipe or style, so it was left out.';
  }
  setUnits(units);
  const L: any[] = lines(c), st = c.st, ctx = buildCtx(id, c, units);
  const MT = (t: string) => units === 'metric' ? metricTemps(t) : t;
  const steps: string[][] = gearSteps(st.steps(ctx), c.gear).map((x: string[]) => x.map((y, i) => i < 3 ? MT(y) : y));
  const P: number[] = c.s.pos || A.pos[c.s.style];
  const swaps: SwapGroup[] = Object.keys(SW).filter((g: string) => groupPresent(g, c) && !(r.lock || []).includes(g)).map((g: string): SwapGroup => ({
    group: g, label: String(GLABEL[g]),
    options: SW[g].filter((o: any) => offered(c, o) && (!o.ok || o.ok(c.st))).map((o: any): SwapOption => ({ id: String(o.id), name: String(o.l), ratio: String(o.ratio || ''), effects: (o.eff || []) as string[], science: String(o.sci || '') })),
  })).filter((x: SwapGroup) => x.options.length > 0);
  const active = Object.keys(c.s.sw).map(g => { const o = swapFor(g, c); return o ? { group: g, option: o.id, name: o.l, how: o.how || '', science: o.sci || '' } : null; }).filter(Boolean)[0] || null;
  const share = encodeSetup({ ...c.s });
  const batch = r.batch === 'pan'
    ? { kind: 'pan' as const, pan: c.s.pan, pans: c.s.pans, pieces: c.pieces, options: Object.entries(r.pans).map(([k, p]: [string, any]) => ({ key: k, name: units === 'metric' ? p.s : p.l })) }
    : { kind: 'count' as const, count: c.s.count, min: r.min, max: r.max, step: r.step || 1, unit: r.unit, pieces: c.pieces };
  return {
    id, name: r.n, full: r.full, hero: r.hero || '#3b2317', units,
    style: { key: c.s.style, name: st.cc ? st.t : (c.blend ? `${AXW(A.b, P[1])}, ${AXW(A.a, P[0]).toLowerCase()}` : st.t), description: st.sub || st.d || '' },
    sliders: [{ axis: 0, label: A.a[0], value: P[0], word: AXW(A.a, P[0]), ends: [A.a[1], A.a[3]] }, { axis: 1, label: A.b[0], value: P[1], word: AXW(A.b, P[1]), ends: [A.b[1], A.b[3]] }],
    presets: A.presets.map((x: any) => ({ name: x[0], pos: x[1] ? A.pos[x[1]] : x[2] })),
    pos: P, batch,
    stats: { temp: MT(tempTxt(c.temp)), bake: `${c.b0}–${c.b1} min`, chill: st.chill ? fmtMin(st.chill) : 'None', total: fmtMin(c.total) },
    ingredients: L.map((x: any): { amount: string; name: string; note: string } => ({ amount: String(x.amt), name: String(x.name || ''), note: String(x.note || '') })),
    steps: steps.map((x: string[]): { title: string; text: string; why: string } => ({ title: String(x[0]), text: String(x[1]), why: String(x[2] || '') })),
    swaps, swap: active, swapNote,
    allergens: allergens(c),
    art: drawAny(id, st, c.s, r),
    url: siteUrl(`/recipes/${id}`, source, { v: share }),
  };
}

/** The lab as plain text, for the model to read and quote. */
export function labText(v: NonNullable<ReturnType<typeof labView>>) {
  const b = v.batch.kind === 'pan' ? `${v.batch.pans} × ${v.batch.options.find(o => o.key === v.batch.pan)?.name} pan (${v.batch.pieces} pieces)` : `${v.batch.count} ${v.batch.unit}`;
  return [
    `${v.style.name} ${v.full}, ${b}. Oven ${v.stats.temp}, bake ${v.stats.bake}, chill ${v.stats.chill}, about ${v.stats.total} in all.`,
    v.swap ? `Swap: ${v.swap.name} (${v.swap.how})` : '',
    v.swapNote,
    'Ingredients:', ...v.ingredients.map(i => `- ${i.amount} ${i.name}${i.note ? ', ' + i.note : ''}`),
    'Method:', ...v.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}${s.why ? ' Why: ' + s.why : ''}`),
    v.allergens,
    `Full interactive recipe: ${v.url}`,
  ].filter(Boolean).join('\n');
}

/** Bake Fixer answers for a recipe, best match to the problem first. */
export function fixes(recipe: string, problem: string, source = 'chat') {
  const id = resolveRecipe(recipe);
  if (!id) return null;
  const q = words(problem).filter(w => !STOP.has(w));
  const list = fixFor(id).map(p => {
    const h = words(p.f.q + ' ' + p.f.cause); let s = 0;
    for (const w of q) if (h.includes(w)) s += words(p.f.q).includes(w) ? 3 : 1;
    return { s, problem: p.f.q, cause: p.f.cause, fix: p.f.fix, url: siteUrl(`/fix/${id}/${p.slug}`, source) };
  }).sort((a, b) => b.s - a.s);
  return { id, name: R[id].n, fixes: list.map(({ s, ...x }) => x), url: siteUrl(`/fix/${id}`, source) };
}

/** Ingredient swaps that work in a recipe, optionally for one ingredient. */
export function swapsFor(recipe: string, ingredient: string | undefined, source = 'chat') {
  const v = labView({ recipe }, source);
  if (!v) return null;
  const t = ingredient ? words(ingredient) : [];
  const groups: SwapGroup[] = t.length ? v.swaps.filter((g: SwapGroup) => t.some(w => words(g.label + ' ' + g.group).includes(w))) : v.swaps;
  return { id: v.id, name: v.name, groups: groups.length ? groups : v.swaps, matched: !t.length || groups.length > 0, url: siteUrl(`/recipes/${v.id}`, source) };
}

export const RECIPE_COUNT = Object.keys(R).length;
export { FIX };
