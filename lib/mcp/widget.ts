// The in-chat recipe lab card (an MCP App). One self-contained HTML page: brand fonts and the MCP Apps
// client are inlined, so the card loads nothing from other sites. It asks the server for new numbers as
// the baker moves a slider, so the recipe engine stays in one place.
import { readFileSync } from 'node:fs';
import path from 'node:path';

const NM = path.join(process.cwd(), 'node_modules');
const read = (p: string) => readFileSync(path.join(NM, p));

/** The MCP Apps client bundle, with its exports turned into one global the card's script can use. */
function appsClient() {
  const src = read('@modelcontextprotocol/ext-apps/dist/src/app-with-deps.js').toString('utf8');
  const m = src.match(/export\s*\{([^}]*)\}\s*;?\s*$/);
  if (!m) throw new Error('MCP Apps client bundle has an unexpected shape');
  const pairs = m[1].split(',').map(x => x.trim()).filter(Boolean).map(x => { const [a, b] = x.split(/\s+as\s+/); return `${JSON.stringify(b || a)}:${a}`; });
  return src.slice(0, m.index) + `;globalThis.McpApps={${pairs.join(',')}};`;
}
const font = (p: string) => `data:font/woff2;base64,${read(p).toString('base64')}`;

const LOGO = `<svg width="34" height="27" viewBox="0 0 40 32" aria-hidden="true"><g stroke="#2a1a10" stroke-width="2.4" stroke-linejoin="round"><path d="M4 10L10 4H36L30 10Z" fill="#FFE68A"/><path d="M30 10L36 4V22L30 28Z" fill="#E9A800"/><rect x="4" y="10" width="26" height="18" rx="2" fill="#FFD23F"/></g><circle cx="13" cy="19" r="1.9" fill="#2a1a10"/><circle cx="22" cy="19" r="1.9" fill="#2a1a10"/><path d="M19.5 14.5Q22.5 11.5 25.5 13.5" stroke="#2a1a10" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M11 14.8H15.5" stroke="#2a1a10" stroke-width="1.8" stroke-linecap="round"/><path d="M14 24Q18 26 22 23" stroke="#2a1a10" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;

const CSS = `
@font-face{font-family:'Fredoka';font-weight:600;font-display:swap;src:url(__FREDOKA__) format('woff2')}
@font-face{font-family:'Nunito Sans';font-weight:200 1000;font-display:swap;src:url(__NUNITO__) format('woff2')}
:root{color-scheme:light dark;--ink:light-dark(#2a1a10,#f5ebe1);--soft:light-dark(#6d5646,#c9b6a6);--card:light-dark(#fff,#21170f);--line:light-dark(#eadfd4,#3a2a1f);--edge:light-dark(#2a1a10,#f5ebe1);--tint:light-dark(#fdf3dc,#2b2012);--by:#FFD23F;--hero:#3b2317}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html,body{margin:0;background:transparent;color:var(--ink);font:15px/1.5 'Nunito Sans',system-ui,sans-serif}
h1,h2,h3{font-family:'Fredoka',system-ui,sans-serif;font-weight:600;line-height:1.1;margin:0}
button,select{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:3px solid var(--by);outline-offset:2px}
.card{background:var(--card);border:2.5px solid var(--edge);border-radius:18px;box-shadow:5px 5px 0 var(--edge);margin:4px 9px 10px 4px;overflow:hidden}
.top{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:2px solid var(--line)}
.brand{font-family:'Fredoka',system-ui;font-weight:600;font-size:15px;letter-spacing:.01em}
.pill{margin-left:auto;background:var(--by);color:#2a1a10;border:2px solid #2a1a10;border-radius:999px;padding:2px 12px;font:600 13px/1.4 'Fredoka',system-ui;box-shadow:2px 2px 0 #2a1a10;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%}
.hero{display:grid;grid-template-columns:minmax(140px,210px) 1fr;gap:16px;padding:16px 14px;align-items:center}
.stage{aspect-ratio:1;border-radius:16px;background:var(--hero);border:2.5px solid #2a1a10;box-shadow:4px 4px 0 #2a1a10;display:grid;place-items:center;overflow:hidden;position:relative}
.stage::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#ffd23f44,transparent 65%)}
.stage svg{width:92%;height:92%;position:relative}
h1{font-size:22px}.sub{color:var(--soft);margin:4px 0 10px;font-size:14px}
.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.stat{border:2px solid var(--edge);border-radius:12px;padding:6px 9px;background:var(--tint)}
.stat b{display:block;font:600 15px/1.2 'Fredoka',system-ui}.stat span{font-size:12px;color:var(--soft)}
.sec{padding:12px 14px;border-top:2px solid var(--line)}
.sec h2{font-size:16px;margin-bottom:8px}
.sl{margin:4px 0 12px}.sl label{display:flex;justify-content:space-between;font-weight:700;font-size:14px}.sl output{font:600 14px 'Fredoka',system-ui}
input[type=range]{width:100%;accent-color:#E9A800;margin:6px 0 0}
.ends{display:flex;justify-content:space-between;font-size:12px;color:var(--soft)}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{border:2px solid var(--edge);background:var(--card);border-radius:999px;padding:3px 11px;font-size:13px;font-weight:700}
.chip[aria-pressed=true]{background:var(--by);color:#2a1a10;border-color:#2a1a10;box-shadow:2px 2px 0 #2a1a10}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.step{display:inline-flex;align-items:center;border:2px solid var(--edge);border-radius:12px;overflow:hidden}
.step button{border:0;background:var(--tint);width:34px;height:34px;font:600 18px 'Fredoka',system-ui}
.step output{min-width:86px;text-align:center;font-weight:800;padding:0 6px}
select{border:2px solid var(--edge);border-radius:10px;padding:6px 8px;background:var(--card)}
.seg{display:inline-flex;border:2px solid var(--edge);border-radius:10px;overflow:hidden}.seg button{border:0;background:var(--card);padding:5px 12px;font-weight:700}.seg [aria-pressed=true]{background:var(--by);color:#2a1a10}
ul.ing{list-style:none;padding:0;margin:0}ul.ing li{display:grid;grid-template-columns:minmax(92px,34%) 1fr;gap:10px;padding:5px 0;border-bottom:1px dashed var(--line)}
ul.ing b{font-weight:800}ul.ing small{color:var(--soft)}
.swnote{margin:8px 0 0;font-size:13px;background:var(--tint);border-radius:10px;padding:8px 10px}
.mhead{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.mhead h2{margin:0 auto 0 0}.mhead .ask{font-size:13px;font-weight:700;color:var(--soft)}
.uses{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}.uses span{background:var(--tint);border-radius:8px;padding:2px 8px;font-size:13.5px}.uses b{font-weight:800}
ol.steps{padding-left:22px;margin:10px 0 0}ol.steps li{margin:0 0 10px}ol.steps .why{display:block;color:var(--soft);font-size:13.5px;margin-top:2px}
.allergen{font-size:12.5px;color:var(--soft);margin:10px 0 0}
.cta{display:flex;justify-content:center;padding:14px}
.btn{background:var(--by);color:#2a1a10;border:2.5px solid #2a1a10;border-radius:14px;box-shadow:3px 3px 0 #2a1a10;padding:10px 18px;font:600 16px 'Fredoka',system-ui;text-decoration:none}
.btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #2a1a10}
.busy{opacity:.6;transition:opacity .15s}
.empty{padding:28px 16px;text-align:center;color:var(--soft)}
@media (max-width:460px){.hero{grid-template-columns:1fr}.stage{max-width:220px;justify-self:center;width:100%}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`;

const SCRIPT = `
const { App, applyDocumentTheme } = globalThis.McpApps;
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = new App({ name: 'Butter Judgment recipe lab', version: '1.0.0' }, {}, { autoResize: true });
let v = null, inline = false, timer = 0, seq = 0;

function setup(extra) {
  const s = { recipe: v.id, units: v.units, pos: v.pos };
  if (v.batch.kind === 'pan') { s.pan = v.batch.pan; s.pans = v.batch.pans; } else s.count = v.batch.count;
  if (v.swap) s.swap = { group: v.swap.group, option: v.swap.option };
  return Object.assign(s, extra);
}
function ask(extra, now) {
  if (!v) return;
  const args = setup(extra), n = ++seq;
  // Show slider words and counts straight away; the numbers follow from the server.
  if (extra.pos) v.pos = extra.pos;
  clearTimeout(timer);
  timer = setTimeout(async () => {
    $('#root').classList.add('busy');
    try {
      const res = await app.callServerTool({ name: 'lab_update', arguments: args });
      if (n === seq && res && res.structuredContent) render(res.structuredContent);
    } catch (e) { /* keep the last good card */ }
    if (n === seq) $('#root').classList.remove('busy');
  }, now ? 0 : 140);
}
// "Chewy brownies", but "Gingerbread people" rather than "Gingerbread people gingerbread cookies".
function title() {
  const w = (t) => t.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const sw = w(v.style.name), fw = w(v.full);
  return fw.some(x => x.length > 3 && sw.includes(x)) ? v.style.name : v.style.name + ' ' + v.full;
}
function slider(s) {
  const val = Math.round(s.value * 100);
  return '<div class="sl"><label for="sl' + s.axis + '"><span>' + esc(s.label) + '</span><output id="o' + s.axis + '">' + esc(s.word) + '</output></label>' +
    '<input type="range" id="sl' + s.axis + '" data-axis="' + s.axis + '" min="0" max="100" value="' + val + '" aria-valuetext="' + esc(s.word) + '">' +
    '<div class="ends"><span>' + esc(s.ends[0]) + '</span><span>' + esc(s.ends[1]) + '</span></div></div>';
}
let dragging = false, pendingView = null;
document.addEventListener('pointerdown', (e) => { if (e.target.matches && e.target.matches('input[type=range]')) dragging = true; }, true);
document.addEventListener('pointerup', () => { if (!dragging) return; dragging = false; if (pendingView) { const p = pendingView; pendingView = null; render(p); } }, true);
function render(nv) {
  // Never rebuild the card under a finger that is still dragging a slider: that would drop the drag.
  if (dragging) { pendingView = nv; return; }
  const focusId = document.activeElement && document.activeElement.id;
  v = nv;
  document.documentElement.style.setProperty('--hero', v.hero);
  const same = (p) => Math.hypot(p[0] - v.pos[0], p[1] - v.pos[1]) < 0.03;
  const b = v.batch;
  const batch = b.kind === 'pan'
    ? '<select id="pan" aria-label="Pan size">' + b.options.map(o => '<option value="' + esc(o.key) + '"' + (o.key === b.pan ? ' selected' : '') + '>' + esc(o.name) + '</option>').join('') + '</select>' +
      '<span class="step"><button type="button" id="minus" aria-label="One pan fewer">−</button><output>' + b.pans + ' pan' + (b.pans > 1 ? 's' : '') + '</output><button type="button" id="plus" aria-label="One more pan">+</button></span><span class="sub" style="margin:0">' + b.pieces + ' pieces</span>'
    : '<span class="step"><button type="button" id="minus" aria-label="Fewer">−</button><output>' + b.count + ' ' + esc(b.unit) + '</output><button type="button" id="plus" aria-label="More">+</button></span>';
  const swapSel = v.swaps.length ? '<select id="swap" aria-label="Swap an ingredient"><option value="">No swap</option>' + v.swaps.map(g => '<optgroup label="' + esc(g.label) + '">' + g.options.map(o => { const k = g.group + ':' + o.id; return '<option value="' + esc(k) + '"' + (v.swap && v.swap.group === g.group && v.swap.option === o.id ? ' selected' : '') + '>' + esc(o.name) + '</option>'; }).join('') + '</optgroup>').join('') + '</select>' : '<span class="sub" style="margin:0">No swaps for this one.</span>';
  $('#root').innerHTML =
    '<div class="card">' +
    '<div class="top">${LOGO.replace(/'/g, "\\'")}<span class="brand">Butter Judgment</span><span class="pill">' + esc(v.style.name) + '</span></div>' +
    '<div class="hero"><div class="stage" role="img" aria-label="' + esc(v.style.name + ' ' + v.full) + '"><svg viewBox="0 0 400 400">' + v.art + '</svg></div>' +
    '<div><h1>' + esc(title()) + '</h1><p class="sub">' + esc(v.style.description) + '</p>' +
    '<div class="stats"><div class="stat"><b>' + esc(v.stats.temp) + '</b><span>oven</span></div><div class="stat"><b>' + esc(v.stats.bake) + '</b><span>bake</span></div><div class="stat"><b>' + esc(v.stats.chill) + '</b><span>chill</span></div><div class="stat"><b>' + esc(v.stats.total) + '</b><span>start to finish</span></div></div></div></div>' +
    '<div class="sec"><h2>Pick your texture</h2>' + v.sliders.map(slider).join('') +
    '<div class="chips" aria-label="Presets">' + v.presets.map((p, i) => '<button type="button" class="chip" data-preset="' + i + '" aria-pressed="' + same(p.pos) + '">' + esc(p.name) + '</button>').join('') + '</div></div>' +
    '<div class="sec"><h2>How many</h2><div class="row">' + batch + '<span class="seg" style="margin-left:auto"><button type="button" data-units="us" aria-pressed="' + (v.units === 'us') + '">Cups</button><button type="button" data-units="metric" aria-pressed="' + (v.units === 'metric') + '">Grams</button></span></div></div>' +
    '<div class="sec"><h2>Swap one ingredient</h2>' + swapSel + (v.swap ? '<p class="swnote"><b>' + esc(v.swap.name) + ':</b> ' + esc(v.swap.how) + ' ' + esc(v.swap.science) + '</p>' : '') + (v.swapNote ? '<p class="swnote">' + esc(v.swapNote) + '</p>' : '') + '</div>' +
    '<div class="sec"><h2>Ingredients</h2><ul class="ing">' + v.ingredients.map(i => '<li><b>' + esc(i.amount) + '</b><span>' + esc(i.name) + (i.note ? ' <small>' + esc(i.note) + '</small>' : '') + '</span></li>').join('') + '</ul><p class="allergen">' + esc(v.allergens) + '</p></div>' +
    '<div class="sec" id="method"><div class="mhead"><h2>Method, with the why</h2><span class="ask" id="askl">Amounts in each step?</span><span class="seg" role="group" aria-labelledby="askl"><button type="button" id="inl1" data-inline="1" aria-pressed="' + inline + '">Yes</button><button type="button" id="inl0" data-inline="0" aria-pressed="' + !inline + '">No</button></span></div>' +
    '<ol class="steps">' + v.steps.map(s => '<li><b>' + esc(s.title) + '.</b> ' + esc(s.text) + (inline && s.uses && s.uses.length ? '<span class="uses">' + s.uses.map(u => '<span><b>' + esc(u.amount) + '</b> ' + esc(u.name) + '</span>').join('') + '</span>' : '') + (s.why ? '<span class="why">Why: ' + esc(s.why) + '</span>' : '') + '</li>').join('') + '</ol></div>' +
    '<div class="cta"><a class="btn" id="open" href="' + esc(v.url) + '" target="_blank" rel="noopener">Open the full recipe at butterjudgment.com</a></div>' +
    '</div>';
  if (focusId) { const el = document.getElementById(focusId); if (el) el.focus({ preventScroll: true }); }
}

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.matches && t.matches('input[type=range]')) {
    const ax = +t.dataset.axis, p = v.pos.slice(); p[ax] = +t.value / 100;
    ask({ pos: p }, false);
  }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'pan') ask({ pan: t.value }, true);
  if (t.id === 'swap') { const [g, o] = t.value.split(':'); ask({ swap: t.value ? { group: g, option: o } : null }, true); }
});
document.addEventListener('click', (e) => {
  const t = e.target.closest ? e.target.closest('button,a') : null;
  if (!t || !v) return;
  if (t.dataset.preset) ask({ pos: v.presets[+t.dataset.preset].pos }, true);
  else if (t.dataset.units) ask({ units: t.dataset.units }, true);
  else if (t.dataset.inline) { inline = t.dataset.inline === '1'; render(v); }
  else if (t.id === 'minus' || t.id === 'plus') {
    const d = t.id === 'plus' ? 1 : -1, b = v.batch;
    if (b.kind === 'pan') ask({ pans: Math.min(4, Math.max(1, b.pans + d)) }, true);
    else { const step = b.count >= 48 ? 12 : b.count >= 24 ? 6 : b.step || 1; ask({ count: Math.min(b.max, Math.max(b.min, b.count + d * step)) }, true); }
  } else if (t.id === 'open') {
    e.preventDefault();
    app.openLink({ url: v.url }).catch(() => window.open(v.url, '_blank', 'noopener'));
  }
});

app.ontoolinput = () => { if (!v) $('#root').innerHTML = '<div class="card"><p class="empty">Weighing the butter…</p></div>'; };
app.ontoolresult = (r) => { if (r && r.structuredContent && r.structuredContent.id) render(r.structuredContent); else if (!v) $('#root').innerHTML = '<div class="card"><p class="empty">I couldn’t find that recipe. Try asking for it by name.</p></div>'; };
app.onhostcontextchanged = (c) => { if (c && c.theme) applyDocumentTheme(c.theme); };
app.connect().then(() => { const c = app.getHostContext(); if (c && c.theme) applyDocumentTheme(c.theme); }).catch(() => {});
`;

let cached = '';
/** The card's HTML, built once per server instance. */
export function widgetHtml() {
  if (cached) return cached;
  const css = CSS.replace('__FREDOKA__', font('@fontsource/fredoka/files/fredoka-latin-600-normal.woff2')).replace('__NUNITO__', font('@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2'));
  cached = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Butter Judgment recipe lab</title><style>${css}</style></head>` +
    `<body><div id="root"><div class="card"><p class="empty">Weighing the butter…</p></div></div>` +
    `<script type="module">${appsClient().replace(/<\/script/gi, '<\\/script')}\n${SCRIPT}</script></body></html>`;
  return cached;
}
