// "Amounts in steps": finds where each ingredient is first used in the method and puts its amount there,
// as "Whip the eggs (4), sugar (½ cup) and salt (¼ tsp)".
// Each ingredient line is placed once. A mention that already carries an amount, uses only part of an item
// ("half the Parmesan") or just dusts with it ("dust the towel with cocoa") is not given the full amount.
/* eslint-disable */
import { secOf, mainLabel } from './sections.js';

const EGG = { egg: 'eggs?', yolk: '(?:egg )?yolks?', fyolk: '(?:egg )?yolks?', eggwhite: '(?:egg )?whites?', mwhite: '(?:egg )?whites?' };
// Words too vague to stand alone for an ingredient ("powder" could be baking powder or cocoa powder).
const VAGUE = new Set(['powder', 'extract', 'soda', 'sauce', 'paste', 'juice', 'zest', 'seeds', 'halves', 'leaves', 'sprigs', 'wedges', 'rings', 'cubes', 'water', 'syrup', 'cheese', 'pepper', 'milk', 'cream', 'sugar', 'oil', 'flour', 'butter', 'salt']);
// Single head words that are clear enough.
const OK1 = new Set(['milk', 'cream', 'sugar', 'oil', 'flour', 'butter', 'salt', 'water', 'cheese', 'pepper', 'syrup']);
// Names whose plain word in the method is not the last word of the name.
const ALIAS = [[/cocoa powder$/, 'cocoa'], [/vanilla extract$/, 'vanilla'], [/vanilla bean paste$/, 'vanilla'], [/almond extract$/, 'almond extract'],
  [/^ground (\w+)$/, '$1'], [/^dried (\w+)$/, '$1'], [/chocolate chips$/, 'chocolate'], [/chocolate( \(.*\))?$/, 'chocolate'], [/espresso powder$/, 'espresso'], [/^(\S+) purée$/, '$1']];

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const plural = w => w.endsWith('s') ? esc(w) : esc(w) + '(?:es|s)?';

// The phrases that name an item in a step, most specific first.
export function phrases(it) {
  if (EGG[it.k]) return [EGG[it.k]];
  const head = (it.name || '').split(/,|\(| or /)[0].trim().toLowerCase().replace(/[^\p{L}\-' ]/gu, '').replace(/\s+/g, ' ');
  if (!head) return [];
  const w = head.split(' '), out = [];
  for (let i = 0; i < w.length; i++) {
    const p = w.slice(i).join(' ');
    if (i === w.length - 1 && w.length > 1 && VAGUE.has(p) && !OK1.has(p)) continue;
    out.push(p);
  }
  for (const [re, to] of ALIAS) { const m = head.match(re); if (m) out.push(to.replace('$1', m[1] || '').trim()); }
  return [...new Set(out)].sort((a, b) => b.length - a.length).map(p => p.split(' ').map((x, i, a) => i === a.length - 1 ? plural(x) : esc(x)).join(' '));
}

const PART = /\b(half|halves of|a third|thirds|a quarter|quarter|the rest|rest|remaining|some|a little|a bit|a cup|a pinch|a spoonful|a tablespoon|extra|more|reserved|another|each|both|all but)\b(?: of)?(?: the)?(?: \w+)?\s*$/i;
const DUST = /\b(dust(ed|ing)?|grease[ds]?|flour(ed)? (the|your)|sprinkle (the|your) (counter|surface)|for dusting)\b/i;
const QTY = /(\d|[¼½¾⅓⅔⅛⅜⅝⅞]|\b(cups?|tbsp|tsp|g|oz|lb|grams?)\b)[\s-]*(of\s+)?(the\s+)?([a-z-]+\s+)?$/i;
const amtOnly = (it) => (it.amt || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+(large\s+)?(eggs?|egg yolks?|yolks?|egg whites?|whites?)$/i, '').trim();

const desc = it => { const w = (it.name || '').split(/,|\(/)[0].trim().toLowerCase().split(' ').filter(x => !['ground', 'dried'].includes(x)); return (w.length > 1 ? w.slice(0, -1) : w).join(' '); };

// For each step: [{ at, text }] — insert text at character position `at` of the step's text.
export function inlineAmts(id, r, steps, L) {
  const main = mainLabel(id, r);
  const items = L.map((it, i) => {
    const sec = secOf(id, r, it) || main;
    const sw = [sec.toLowerCase().split(' ')[0].replace(/ing$|s$/, ''), ...((/for (?:the )?([a-z]+)/i.exec(it.name || '') || [])[1] ? [/for (?:the )?([a-z]+)/i.exec(it.name)[1].toLowerCase()] : [])];
    return { it, i, sec, isMain: sec === main, sw, ph: phrases(it).map(p => new RegExp('\\b' + p + '\\b', 'gi')), done: false, amt: amtOnly(it) };
  }).filter(x => x.ph.length && x.amt);
  return steps.map(st => {
    const said = [], txt = st[1] || '', ctx = (st[0] + ' ' + txt).toLowerCase(), taken = [], ins = [];
    // Every mention of every item, longest phrase first, so "brown sugar" wins over "sugar".
    const hits = [];
    for (const x of items) for (const [pi, re] of x.ph.entries()) { re.lastIndex = 0; let m; while ((m = re.exec(txt))) hits.push({ x, at: m.index, end: m.index + m[0].length, len: m[0].length, pi }); }
    { const re = /\bspices\b/gi; let m; while ((m = re.exec(txt))) for (const x of items) if (/^Ground /.test(x.it.name || '') && x.isMain) hits.push({ x, at: m.index, end: m.index + 6, len: 6, spice: 1 }); }
    hits.sort((a, b) => b.len - a.len || a.at - b.at);
    const claimed = [];
    for (const h of hits) if (!claimed.some(c => h.at < c.end && c.at < h.end)) claimed.push(h);
    // Group claimed spans by place; pick which item each place belongs to.
    const spans = [];
    for (const c of claimed) { let s = spans.find(s => s.at === c.at && s.end === c.end); if (!s) spans.push(s = { at: c.at, end: c.end, xs: [] }); }
    for (const s of spans) s.xs = hits.filter(h => h.at === s.at && h.end === s.end).map(h => h.x);
    spans.sort((a, b) => a.at - b.at);
    for (const s of spans) {
      const before = txt.slice(Math.max(0, txt.lastIndexOf('.', s.at - 1) + 1), s.at);
      const open = (before.match(/\(/g) || []).length > (before.match(/\)/g) || []).length;
      const word = txt.slice(s.at, s.end).toLowerCase();
      if (said.includes(word)) continue;
      const cand = s.xs.filter(x => !x.done);
      const after = txt.slice(s.end);
      const verb = /^(butter|oil|flour|grease)$/.test(word) && /^\s+(a|an|the|your|each|every|it|them|lightly|well)\b/i.test(after) && (!before.trim() || /\b(and|then)\s*$|,\s*$/.test(before));
      if (!cand.length || open || verb || DUST.test(before) || /\bexcept( the)?\s*$/i.test(before)) continue;
      const pick = cand.find(x => x.sw.some(w => w && ctx.includes(w)) && !x.isMain) || cand.find(x => x.isMain && x.sw.some(w => w && ctx.includes(w))) || cand.find(x => x.isMain) || cand[0];
      const many = word === 'spices' || /\bboth\s+$/i.test(before) || (/s$/.test(word) && cand.length > 1 && cand.every(x => !/s$/.test((x.it.name || '').split(/,|\(/)[0].trim())));
      if (many) {
        const all = cand.filter(x => x.isMain === pick.isMain);
        if (all.length > 1) { all.forEach(x => x.done = true); ins.push({ at: s.end, text: all.map(x => x.amt + ' ' + desc(x.it)).join(', ') }); continue; }
      }
      pick.done = true; said.push(word);
      if (PART.test(before) || QTY.test(before)) continue;
      const tail = /^ (halves|pieces|wedges|slices|chunks|rings|cubes|leaves|sprigs)\b/.exec(txt.slice(s.end));
      ins.push({ at: s.end + (tail ? tail[0].length : 0), text: pick.amt });
    }
    return ins;
  });
}
