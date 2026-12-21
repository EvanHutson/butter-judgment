/* Site search: a small, typo-tolerant matcher over recipes and copycat favorites.
   Plain JS with no imports so the same code runs on the /search page, in the header box (browser) and in tests.
   buildIndex() runs on the server; the browser loads the result from /search-index.json only when someone opens the box. */

export const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// Plurals and -ie/-y spellings fold together: cookies, cookie -> cooky; brownies -> browny; cherries -> cherry.
const sing = w => { if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.slice(0, -1); return w.length > 3 && w.endsWith('ie') ? w.slice(0, -2) + 'y' : w; };
export const words = t => norm(t).split(' ').filter(Boolean).map(sing);
const STOP = new Set(['the', 'a', 'an', 'of', 'for', 'and', 'with', 'my', 'recipe', 'butter', 'judgment', 'make', 'some', 'how', 'to', 'i', 'want', 'easy', 'best', 'homemade', 'classic', 'good']);

/** Other names people type for a recipe on the site. Keys are normalized phrases. */
export const ALIASES = {
  'buche de noel': 'yule-log', 'buche': 'yule-log', 'christmas log': 'yule-log', 'chocolate log': 'yule-log', 'yule log cake': 'yule-log',
  'gingerbread men': 'gingerbread', 'gingerbread man': 'gingerbread', 'gingerbread man cookies': 'gingerbread',
  'cut out cookies': 'sugar-cookies', 'cutout cookies': 'sugar-cookies', 'decorated cookies': 'sugar-cookies', 'christmas sugar cookies': 'sugar-cookies',
  'russian tea cakes': 'snowball-cookies', 'mexican wedding cookies': 'snowball-cookies', 'kiss cookies': 'peanut-butter-blossoms',
  'jam thumbprints': 'thumbprint-cookies', 'press cookies': 'spritz-cookies', 'mac n cheese': 'mac-and-cheese', 'macaroni and cheese': 'mac-and-cheese',
  'pizza': 'pizza-dough', 'pie dough': 'pie', 'pie crust': 'pie', 'cinnamon buns': 'cinnamon-rolls', 'caramel rolls': 'sticky-buns', 'pecan rolls': 'sticky-buns',
  'doughnuts': 'yeast-doughnuts', 'donuts': 'yeast-doughnuts', 'profiteroles': 'cream-puffs', 'choux pastry': 'cream-puffs',
  'molten chocolate cake': 'lava-cakes', 'chocolate lava cake': 'lava-cakes', 'german pancake': 'dutch-baby', 'puffed pancake': 'dutch-baby',
  'cobbler': 'cobbler', 'peach cobbler': 'cobbler', 'banana loaf': 'banana', 'banana bread': 'banana', 'shepherd pie': 'shepherds-pie', 'cottage pie': 'shepherds-pie',
  'choc chip cookies': 'chocolate-chip-cookies', 'cc cookies': 'chocolate-chip-cookies', 'toll house cookies': 'chocolate-chip-cookies',
  'flapjacks': 'pancakes', 'hotcakes': 'pancakes', 'cupcake': 'cupcakes', 'white bread': 'sandwich-bread',
};

/** One searchable entry per recipe, category and copycat. Arrays keep the JSON small: [href, title, sub, kind (r recipe, k category, c copycat), nameWords, altWords, moreWords]. */
export function buildIndex(R, CATS, CC) {
  const alt = {};
  for (const [k, id] of Object.entries(ALIASES)) (alt[id] = alt[id] || []).push(k);
  const out = [];
  for (const [id, r] of Object.entries(R)) {
    const styles = Object.values(r.styles || {}).map(s => s.t).join(' ');
    out.push([`/recipes/${id}`, r.n, CATS[r.cat] || '', 'r',
      [...new Set(words(r.n + ' ' + (r.full || '')))].join(' '),
      [...new Set(words(id.replace(/-/g, ' ') + ' ' + (alt[id] || []).join(' ')))].join(' '),
      [...new Set(words([CATS[r.cat] || '', ...(r.also || []).map(c => CATS[c] || ''), styles, (r.lede || '').split('. ')[0]].join(' ')))].join(' ')]);
  }
  for (const [k, t] of Object.entries(CATS)) {
    out.push([`/recipes/category/${k}`, t, 'Category', 'k', [...new Set(words(t))].join(' '), [...new Set(words(k.replace(/-/g, ' ')))].join(' '), '']);
  }
  for (const c of Object.values(CC || {})) {
    out.push([`/copycat/${c.slug}`, c.name, `Inspired by ${c.by}`, 'c',
      [...new Set(words(c.name))].join(' '),
      [...new Set(words(`${c.by} ${c.seo || ''} copycat`))].join(' '),
      [...new Set(words(c.blurb || ''))].join(' ')]);
  }
  return out;
}

/** Edits needed to turn a into b, giving up past 2. */
function near(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/** How well one typed word matches a list of words: exact 1, start of a word 0.8, a typo 0.6, else 0. */
function hit(w, list, last) {
  let best = 0;
  for (const x of list) {
    if (x === w) return 1;
    if (x.startsWith(w) && (w.length >= 3 || last)) best = Math.max(best, w.length >= 3 ? 0.8 : 0.5);
    else if (w.length >= 4 && x.length >= 4) {
      const d = near(w, x), ok = w.length >= 6 && x.length >= 6 ? 2 : 1;
      if (d <= ok) best = Math.max(best, d === 1 ? 0.6 : 0.4);
    }
  }
  return best;
}

/** Entries that match a typed query, best first. Every word has to match somewhere, so "chocolate cake" doesn't bring up every cookie. */
export function search(index, query, limit = 20) {
  const all = words(query), q = all.filter(w => !STOP.has(w));
  if (!q.length) return [];
  const phrase = norm(query);
  const alias = Object.entries(ALIASES).find(([k]) => k === phrase || sing(k) === phrase)?.[1];
  const res = [];
  for (const e of index) {
    const name = e[4].split(' '), alt = e[5].split(' '), more = e[6].split(' ');
    let s = 0, missed = 0, fuzzy = false, side = false;
    q.forEach((w, i) => {
      const last = i === q.length - 1;
      const n = hit(w, name, last), a = hit(w, alt, last), m = hit(w, more, last);
      const best = Math.max(n * 3, a * 2.5, m * 1);
      if (!best) missed++;
      if (Math.max(n, a, m) < 0.8) fuzzy = true;
      if (!n && !a) side = true;
      s += best;
    });
    if (missed) continue;
    if (norm(e[1]).startsWith(phrase)) s += 3;
    if (norm(e[1]) === phrase) s += 3;
    if (alias && e[0] === `/recipes/${alias}`) { s += 4; fuzzy = side = false; }
    if (e[3] === 'c') s -= 0.5; // the base recipe lab first when both match equally
    if (e[3] === 'k') s += q.length === 1 ? 1 : -1; // "cookies" alone means the whole shelf
    res.push({ href: e[0], title: e[1], sub: e[2], kind: e[3], score: s, fuzzy, side });
  }
  res.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  // Typo guesses only show when nothing was spelled right, and recipes that only mention a word
  // (brown sugar for "brow") only show when no recipe is named for it.
  const sure = res.some(r => !r.fuzzy), named = res.some(r => !r.side && (!sure || !r.fuzzy));
  return res.filter(r => (!sure || !r.fuzzy) && (!named || !r.side)).slice(0, limit).map(({ fuzzy, side, ...r }) => r);
}
