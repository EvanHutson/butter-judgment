'use client';
/* The interactive recipe page: Crumb Control sliders, presets, batch, swaps, live drawing, method and science. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { R, AX, SW, GLABEL, PANTRY, OVEN, CATS } from '@/lib/bj';
import { calc, lines, normalize, setUnits, swapFor, groupPresent, tempTxt, tempShort, metricTemps, fmtMin, AXW, swapCount, DIETS, dietSw, dietOn } from '@/lib/bj';
import { gearGroups, gearSteps, dialFor, sizeSet, nearestKey, drawBatch } from '@/lib/bj';
import { buildCtx, activeSwaps, allergens, pantryFor, H1 } from '@/lib/bj';
import { usePrefs, loadRecipeState, saveRecipeState } from '@/lib/prefs';
import { supabaseBrowser } from '@/lib/supabase/client';
import Fixer from './Fixer';
import ScienceVideo from './ScienceVideo';
import { videoForRecipe } from '@/lib/science-videos';
import ProUpsell from './ProUpsell';
import KitchenMode from './KitchenMode';
import { usePro } from '@/lib/usePro';
import { AFF_NOTE, AMAZON_TAG } from '@/lib/aff';
import { gearFor, byId, amazonUrl } from '@/lib/shop';
import { equipFor, stepLinks } from '@/lib/equip';
import { sectionsFor } from '@/lib/sections';
import { inlineAmts } from '@/lib/inline';
import GearCard from './GearCard';
import { track } from '@/lib/track';
import { ProCard, ProNudge } from './ProCta';
import ShareBar from './ShareBar';
import { decodeSetup } from '@/lib/share';
import Reviews from './Reviews';
import RatingBadge from './RatingBadge';
import { useRating } from '@/lib/useRatings';
import { readableBg } from '@/lib/contrast';
import { CC, ccSetup } from '@/lib/copycat';
import { drawAny, CCCAP } from '@/lib/ccdraw';

type S = any;
const LEVELS = { beginner: 'Beginner', comfortable: 'Comfortable', confident: 'Confident' } as const;

function Seg({ label, opts, value, onPick }: { label: string; opts: [string, React.ReactNode][]; value: string; onPick: (k: string) => void }) {
  return <div className="seg" role="radiogroup" aria-label={label}>{opts.map(([k, l]) => <button key={k} role="radio" aria-checked={value === k} onClick={() => onPick(k)}>{l}</button>)}</div>;
}

function presetLabels(pre: any[], i: number, same: (p: number[]) => boolean, width: number, onPick: (p: number[]) => void) {
  const items = pre.map(x => ({ x, v: x.p[i] })).sort((a, b) => a.v - b.v), rows: number[] = [];
  const ppx = Math.max(1, width / 100);
  const out = items.map(it => {
    const w = (it.x.l.length * 6.6 + 22) / ppx, side = it.v < .08 ? 'l' : it.v > .92 ? 'r' : '', on = same(it.x.p), c = it.v * 100;
    const x0 = side === 'l' ? c - 1 : side === 'r' ? c - w : c - w / 2, x1 = x0 + w;
    let r = 0; while (rows[r] !== undefined && x0 < rows[r] + 1.5) r++; rows[r] = x1;
    return <button type="button" key={it.x.l} className={`${side} ${on ? 'on' : ''}`} style={{ left: `${c}%`, top: r * 30 }} aria-label={`Jump to preset ${it.x.l}`} aria-current={on || undefined} onClick={() => onPick(it.x.p)}>{it.x.l}</button>;
  });
  return { out, rows: Math.max(1, rows.length) };
}

export default function RecipeLab({ id, initialRating }: { id: string; initialRating?: { avg_stars: number; review_count: number } | null }) {
  const rating = useRating(id, initialRating || null);
  const r = R[id];
  const [prefs, setPrefs] = usePrefs();
  const [s, setS] = useState<S>(() => normalize(id, {}));
  const [pop, setPop] = useState(false);
  const [toast, setToast] = useState('');
  const [rep, setRep] = useState(''); const [repMsg, setRepMsg] = useState('');
  const [plw, setPlw] = useState(360);
  const { user, pro } = usePro();
  const [gate, setGate] = useState<string>(''), [loaded, setLoaded] = useState('');
  const [saveOpen, setSaveOpen] = useState(false), [saveName, setSaveName] = useState(''), [saveNotes, setSaveNotes] = useState(''), [saveMsg, setSaveMsg] = useState<React.ReactNode>(''), [kitchen, setKitchen] = useState(false);
  const plRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let st: any = loadRecipeState(id) || {};
    const q = new URLSearchParams(window.location.search);
    const saved = q.get('saved');
    if (saved && /^[0-9a-f-]{36}$/.test(saved)) supabaseBrowser().from('saved_recipes').select('name,setup').eq('id', saved).maybeSingle().then(({ data }: any) => { if (data?.setup) { setS(normalize(id, data.setup)); if (data.setup.units) setPrefs({ units: data.setup.units }); setLoaded(data.name); } });
    if (q.get('style')) st = { ...st, style: q.get('style'), pos: null, cc: undefined };
    const cq = q.get('cc'); if (cq && (CC as any)[cq]?.id === id) st = { ...st, ...ccSetup(cq), pos: null };
    if (q.get('mix')) st = { ...st, mix: q.get('mix') };
    const v = q.get('v'); if (v) { const d = decodeSetup(v); if (d) st = { ...d }; }
    const sw = q.get('sw'); if (sw && sw.includes(':')) { const [g, v] = sw.split(':'); st = { ...st, sw: { ...(st.sw || {}), [g]: v } }; }
    setS(normalize(id, st));
  }, [id]);
  useEffect(() => { saveRecipeState(id, s); }, [id, s]);
  useEffect(() => {
    const el = plRef.current; if (!el) return;
    const ro = new ResizeObserver(() => setPlw(el.clientWidth || 360)); ro.observe(el); return () => ro.disconnect();
  }, []);

  const noScale = prefs.gear?.scale === 'no';
  setUnits(prefs.units, noScale);
  const c = useMemo(() => { setUnits(prefs.units, noScale); return calc(id, { ...s, ex: { ...s.ex }, sw: { ...s.sw } }, prefs.gear); }, [id, s, prefs.units, prefs.gear, noScale]);
  const st = c.st;
  const L = useMemo(() => { setUnits(prefs.units, noScale); return lines(c); }, [c, prefs.units, noScale]);
  const ctx = buildCtx(id, c, prefs.units);
  const act = activeSwaps(c);
  /* The swaps panel opens itself when a swap, diet or Pro note is showing, but never snaps shut on its own (clearing your last swap used to close it). */
  const [swOpen, setSwOpen] = useState(false), swWant = act.length > 0 || !!s.ls || !!gate;
  useEffect(() => { if (swWant) setSwOpen(true); }, [swWant]);
  const MT = (t: any) => prefs.units === 'metric' ? metricTemps(t) : t;
  const steps: string[][] = gearSteps(st.steps(ctx), c.gear).map((x: string[]) => x.map((y: string, i: number) => i < 3 ? MT(y) : y));
  const equip: any[] = equipFor(steps), musts = equip.filter((e: any) => e.must);
  const slinks = stepLinks(steps).map((l: any) => ({ ...l, url: amazonUrl(byId[l.e.p]) })).filter((l: any) => l.url);
  const ins: { at: number; text: string }[][] = prefs.inSteps ? inlineAmts(id, r, steps, L) : steps.map(() => []);
  const stepText = (t: string, i: number) => {
    const ls = slinks.filter((l: any) => l.step === i);
    const ev = [...ls.map((l: any) => ({ at: l.at, end: l.at + l.len, l })), ...(ins[i] || []).filter(n => !ls.some((l: any) => n.at > l.at && n.at < l.at + l.len)).map(n => ({ at: n.at, end: n.at, n }))].sort((a: any, b: any) => a.at - b.at || (a.n ? 1 : -1));
    if (!ev.length) return t;
    const out: any[] = []; let pos = 0;
    ev.forEach((e: any, j: number) => {
      out.push(t.slice(pos, e.at));
      if (e.l) out.push(<a key={'l' + j} className="steplink" href={e.l.url} target="_blank" rel="sponsored nofollow noopener" onClick={ev2 => { ev2.stopPropagation(); track('affiliate_click', { item: e.l.e.p, place: 'recipe_step', recipe: id }); }}>{t.slice(e.at, e.end)}</a>);
      else out.push(<span key={'n' + j} className="inamt"> ({e.n.text})</span>);
      pos = e.end;
    });
    out.push(t.slice(pos));
    return out;
  };
  const gearG = gearGroups(id, c.s.style), pickGear = (g: string, k: string) => setPrefs({ gear: { ...(prefs.gear || {}), [g]: k } });
  const gearVal = (g: any) => (prefs.gear || {})[g.k] && g.opts.some((o: any) => o.k === prefs.gear[g.k]) ? prefs.gear[g.k] : (g.opts.find((o: any) => o.rec) || g.opts[0]).k;

  const [tweaks, setTweaks] = useState(0);
  const change = (patch: Partial<S>, anim = false) => {
    setTweaks(n => n + 1);
    // Picking a style or moving a slider leaves a copycat favorite; size, count and swaps keep it.
    setS((prev: S) => normalize(id, { ...prev, ...patch, ...('style' in patch || 'pos' in patch ? { cc: undefined } : {}) }));
    if (anim) { setPop(true); setTimeout(() => setPop(false), 160); }
  };  /* "Use these settings" on a verdict: load that baker's setup into the lab. Free accounts keep one swap. */
  const trySetup = (st: any) => {
    let n = normalize(id, st || {});
    const ks = Object.keys(n.sw || {});
    if (!pro && ks.length > 1) { n = normalize(id, { ...n, sw: { [ks[0]]: n.sw[ks[0]] } }); setGate('swaps'); }
    setTweaks(x => x + 1); setS(n);
    document.getElementById('rtop')?.scrollIntoView({ behavior: 'smooth' });
  };
  /* Free accounts use one swap at a time; Lab Pro stacks as many as they like. */
  const trySw = (g: string, val: string) => {
    const others = Object.keys(SW).filter(k => k !== g && groupPresent(k, c) && swapFor(k, c)).length;
    if (val && others >= 1 && !pro) { setGate('swaps'); return; }
    setGate(''); change({ sw: { ...s.sw, [g]: val } });
  };
  const toggleDiet = (key: string) => {
    if (!pro) { setGate('diet'); return; }
    if (key === 'ls') { change({ ls: !s.ls }); return; }
    const d = dietSw(c, key); if (!d.possible) return;
    const on = dietOn(c, key), sw = { ...s.sw };
    for (const [g, v] of Object.entries(d.sw)) { if (on) delete sw[g]; else sw[g] = v; }
    change({ sw });
  };
  const doSave = async () => {
    if (!user) { setSaveMsg(<><a href={`/login?next=/recipes/${id}`}>Sign in</a> (free) to save versions to your recipe box.</>); return; }
    const name = (saveName || `${st.t} ${r.n.toLowerCase()}`).slice(0, 60);
    const { error } = await supabaseBrowser().from('saved_recipes').insert({ user_id: user.id, recipe: id, name, setup: { ...s, units: prefs.units }, notes: saveNotes.slice(0, 1000) || null });
    if (error) setSaveMsg(/free_limit/.test(error.message) ? <>Your recipe box is full: free accounts keep 3 versions. <a href="/pro">Lab Pro saves unlimited</a>, or delete one in <a href="/account">My bakes</a>.</> : 'Couldn’t save just now. Try again in a moment.');
    else { setSaveMsg(<>Saved to your <a href="/account#box">recipe box</a>.</>); setSaveOpen(false); setSaveName(''); setSaveNotes(''); }
  };


  /* ----- Crumb Control ----- */
  const single = Object.keys(r.styles).length === 1;
  const A = AX[id], P: number[] = s.pos || A.pos[c.s.style];
  const same = (q: number[]) => !st.cc && Math.hypot(q[0] - P[0], q[1] - P[1]) < .03;
  let pre = A.presets.map((x: any) => ({ l: x[0], k: x[1], p: x[1] ? A.pos[x[1]] : x[2], d: x[1] ? r.styles[x[1]].d : x[3], easy: x[1] && r.styles[x[1]].easy }));
  if (prefs.level === 'beginner') pre = [...pre].sort((a: any, b: any) => (b.easy ? 1 : 0) - (a.easy ? 1 : 0));
  const hit = pre.find((x: any) => same(x.p));
  const goPos = (p: number[]) => change({ pos: p }, true);

  const slider = (n: 'A' | 'B', i: 0 | 1, ax: string[]) => {
    const pl = presetLabels(pre, i, same, plw, goPos), v = Math.round(P[i] * 100);
    return (
      <div className={'sl' + (hit ? ' onp' : '')}>
        <label htmlFor={'sl' + n}><span>{ax[0]}</span><output htmlFor={'sl' + n}>{AXW(ax, P[i])}</output></label>
        <div className="track">
          <input type="range" id={'sl' + n} min={0} max={100} step={1} value={v} style={{ ['--v' as any]: v + '%' }}
            onChange={e => { const nv = +e.target.value / 100; change({ pos: i === 0 ? [nv, P[1]] : [P[0], nv] }); }} />
          <div className="ticks" aria-hidden="true">{pre.map((x: any) => <i key={x.l} className={same(x.p) ? 'on' : ''} style={{ left: x.p[i] * 100 + '%' }} />)}</div>
        </div>
        <div className="plabels" ref={i === 0 ? plRef : undefined} style={{ height: pl.rows * 30 }}>{pl.out}</div>
        <div className="ends"><span>{ax[1]}</span><span>{ax[3]}</span></div>
      </div>
    );
  };

  /* ----- derived text ----- */
  const bake = c.b0 + '–' + c.b1 + ' min', unitWord = r.batch === 'pan' ? 'pan' : r.perBase;
  const heatL = r.heat === 'pot' ? 'simmer' : r.heat || (r.perBase === 'griddle batch' ? 'griddle' : 'oven'), chillL = r.chillL || (id === 'pancakes' || id === 'muffins' || id === 'waffles' ? 'rest' : 'chill');
  const stats: [string, string][] = [[tempShort(c.temp), heatL], [bake, r.slots === 1 && r.batch === 'count' ? (r.heat === 'iron' ? 'each' : r.unit === 'pizzas' ? 'per pizza' : 'per batch') : (r.heat === 'pan' || r.heat === 'oil' || r.heat === 'pot') ? 'cook' : 'bake'], [st.chill ? fmtMin(st.chill) : 'None', chillL], [fmtMin(c.total), 'start to finish'], [String(c.units), unitWord + (c.units > 1 ? (/(ch|sh)$/.test(unitWord) ? 'es' : 's') : '')]];
  const svg = drawAny(id, st, c.s, r);
  const dial: any = r.sizes ? dialFor(id, c.s.style) : null;
  const dialPct = (v: number) => dial ? Math.round((v - dial.lo) / (dial.hi - dial.lo) * 1000) / 10 : 0;
  const dialEnd = (v: number) => dial.u === 'in' ? (prefs.units === 'metric' ? Math.round(v * 2.54) + ' cm' : v + ' in') : dial.u === 'tbsp' ? v + ' tbsp' : v === dial.lo ? 'Smaller' : 'Bigger';
  const batch = useMemo(() => drawBatch(id, c, prefs.units), [id, c, prefs.units]);
  const g = (k: string) => c.ing[k] || 0, fl = g('flour');
  const fat = g('butter') * .81 + g('shortening') + g('oil') + g('coconut'), sug = g('white') + g('brown'), egg = g('egg') * 50 + g('yolk') * 18;

  const copy = async () => {
    const t = st.t + ' ' + r.full + ' (' + c.pieces + ')\n' + L.map((x: any) => '- ' + x.amt + ' ' + x.name + (x.note ? ', ' + x.note : '')).join('\n');
    try { await navigator.clipboard.writeText(t); setToast('Ingredient list copied.'); } catch { setToast('Copying was blocked. Select the list and copy it by hand.'); }
  };
  const sendReport = async () => {
    if (!rep.trim()) { setRepMsg('Tell us what happened first.'); return; }
    const sb = supabaseBrowser(); const { data } = await sb.auth.getUser();
    const { error } = await sb.from('recipe_reports').insert({ recipe: id, user_id: data.user?.id ?? null, setup: { style: c.s.style, pos: s.pos, sw: s.sw, size: s.size, units: prefs.units }, body: rep.trim().slice(0, 1000) });
    if (error) setRepMsg('Couldn’t send just now. Try again in a moment.'); else { setRep(''); setRepMsg('Thanks. Every report gets read before the next update.'); }
  };

  return (
    <div style={{ ['--hero' as any]: readableBg(r.hero) }}>
      <section className="rhero band" id="rtop"><div className="wrap">
        <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/recipes">Recipes</a>{r.cat && CATS[r.cat] ? <> / <a href={`/recipes/category/${r.cat}`}>{CATS[r.cat]}</a></> : null} / <span>{r.n}</span></div>
        <h1>{id in H1 ? (H1 as any)[id] : r.n}<RatingBadge id={id} />{r.isNew && <span className="tested">New</span>}</h1>
        <p className="lede">{r.lede}</p>
        <a className="stars" href="#reviews">{rating && rating.review_count ? <><b>{'★★★★★'.slice(0, Math.round(rating.avg_stars)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(rating.avg_stars))}</b> {Number(rating.avg_stars).toFixed(1)} from {rating.review_count} baker verdict{rating.review_count > 1 ? 's' : ''} →</> : 'No verdicts yet. Be the first →'}</a>
        <a className="rjump" href="#recipe">Jump to recipe ↓</a>
        <div className="lab">
          <div className="panel">
            <div className="q"><h3 id="lvlLab">Your level</h3><div className="lvlseg" role="radiogroup" aria-labelledby="lvlLab">{Object.entries(LEVELS).map(([k, v]) => <button key={k} role="radio" aria-checked={prefs.level === k} onClick={() => setPrefs({ level: k as any })}>{v}</button>)}</div></div>
            {single ? <div className="q onestyle"><h3>One right way</h3><p className="onenote"><b>{st.t}.</b> {MT(st.d)}. {r.n} have one classic method, so instead of a texture dial you choose the size and how many. Every amount, time and step below rescales to match.</p></div> : (
              <div className="q"><h3>{r.cat === 'dinner' ? 'Dinner Control: how do you like it?' : 'Crumb Control: how do you like them?'}</h3>
              <div className="presets" aria-label="Presets">{pre.map((x: any) => <button key={x.l} aria-pressed={same(x.p)} onClick={() => goPos(x.p)}>{x.l}{x.easy && <i className="badge">{prefs.level === 'beginner' ? 'Start here' : 'Easy'}</i>}<small>{x.d}</small></button>)}</div>
              {slider('A', 0, A.a)}{slider('B', 1, A.b)}
              <p className="blendnote" aria-live="polite">
                {hit && <><b>You’re on a preset:</b><span className="hit">{hit.l}</span><br /></>}
                <b>Your bake:</b> {AXW(A.a, P[0]).toLowerCase()} and {AXW(A.b, P[1]).toLowerCase()}. Dots and labels on the sliders mark the presets.<br />
                {st.cc ? <>Copycat favorite: <b>{st.t}</b>, inspired by {st.by}. Drag the sliders to blend your own, or <a href={`/copycat/${(CC as any)[st.cc].slug}`}>read what makes it taste like theirs</a>.</> : c.blend ? `Custom blend: amounts, oven and timing are interpolated between our written styles. The method follows the closest one, ${c.blend.near.t.toLowerCase()}.` : `Style: ${st.t}. Drag the sliders to blend your own.`}
              </p>
            </div>
            )}
            {r.sizes && <div className="q"><h3>{dial ? <label htmlFor="sizeDial">How big?</label> : 'How big?'}</h3><Seg label="Size" value={c.size?.key || c.s.size} onPick={k => change({ size: k, ...(dial ? { dv: dial.v[k] } : {}) }, true)} opts={Object.entries(sizeSet(id, c.s.style)).map(([k, v]: any) => [k, <>{v.l}<small>{v.s ? v.s : noScale ? 'sized by eye' : Math.round(st.piece * v.m) + ' g each'}</small></>])} />
              {dial && <div className="sl dial">
                <label htmlFor="sizeDial"><span>Exact size</span><output htmlFor="sizeDial">{c.size.l}</output></label>
                <div className="track">
                  <input type="range" id="sizeDial" min={dial.lo} max={dial.hi} step={dial.step} value={c.size.v} style={{ ['--v' as any]: dialPct(c.size.v) + '%' }} aria-valuetext={c.size.l}
                    onChange={e => { const v = +e.target.value; change({ dv: v, size: nearestKey(dial, v) }); }} />
                  <div className="ticks" aria-hidden="true">{Object.entries(dial.v).map(([k, v]: any) => <i key={k} className={c.size.v === v ? 'on' : ''} style={{ left: dialPct(v) + '%' }} />)}</div>
                </div>
                <div className="ends"><span>{dialEnd(dial.lo)}</span><span>{dialEnd(dial.hi)}</span></div>
              </div>}
              {dial?.warn && c.size.v >= dial.warn[0] && <p className="fine dialwarn">{dial.warn[1]}</p>}
              {r.batch === 'count' && !noScale && c.piece > 0 && <p className="fine dough">{c.pieces} × {c.piece} g = <b>{c.pieces * c.piece >= 1000 ? (c.pieces * c.piece / 1000).toFixed(2).replace(/0$/, '') + ' kg' : c.pieces * c.piece + ' g'}</b> of {r.pieceKind === 'batter' || id === 'pancakes' || id === 'muffins' || id === 'cupcakes' ? 'batter' : 'dough'}{c.b0 ? `, baked ${c.b0}–${c.b1} min ${r.slots === 1 ? 'each' : 'per batch'}` : ''}</p>}
            </div>}
            {r.batch === 'count' ? (
              <div className="q"><h3><label htmlFor="count">How many {r.unit}?</label></h3>
                <div className="count">
                  <button className="step" aria-label="Fewer" onClick={() => change({ count: c.s.count - (c.s.count > 24 ? 6 : c.s.count > 12 ? 2 : 1) })}>−</button>
                  <input id="count" type="number" inputMode="numeric" min={r.min} max={r.max} value={c.s.count} onChange={e => { const n = Math.round(+e.target.value); if (isFinite(n)) change({ count: Math.min(r.max, Math.max(r.min, n)) }); }} />
                  <button className="step" aria-label="More" onClick={() => change({ count: c.s.count + (c.s.count >= 24 ? 6 : c.s.count >= 12 ? 2 : 1) })}>+</button>
                  <span className="cunit">{r.unit}</span>
                  <div className="quick">{r.quick.map((n: number) => <button key={n} aria-pressed={c.s.count === n} onClick={() => change({ count: n })}>{n}</button>)}</div>
                </div></div>
            ) : (
              <div className="q"><h3>Pan</h3><Seg label="Pan" value={c.s.pan} onPick={k => change({ pan: k }, true)} opts={Object.entries(r.pans).map(([k, v]: any) => [k, <>{v.l}<small>{v.s}</small></>])} />
                <div className="count" style={{ marginTop: 8 }}><button className="step" aria-label="Fewer pans" onClick={() => change({ pans: Math.max(1, c.s.pans - 1) })}>−</button><b style={{ minWidth: '5ch', textAlign: 'center' }}>{c.s.pans} {c.s.pans > 1 ? 'pans' : 'pan'}</b><button className="step" aria-label="More pans" onClick={() => change({ pans: Math.min(4, c.s.pans + 1) })}>+</button></div></div>
            )}
            {batch && <figure className="batch"><figcaption><b>Your batch, to scale</b><span>{batch.cap}{batch.more > 0 ? ` (picture shows ${r.batch === 'count' && r.slots === 1 ? c.pieces - batch.more : c.units - batch.more} of ${r.batch === 'count' && r.slots === 1 ? c.pieces : c.units})` : ''}</span></figcaption>
              <svg viewBox={`0 0 400 ${batch.h}`} role="img" aria-label={`To-scale picture: ${batch.cap}`} dangerouslySetInnerHTML={{ __html: batch.svg }} /></figure>}
            <details className="fold kitq"><summary><span>Your kitchen<span className="fsum">{musts.length > 0 && <b className="mustsum">You’ll need: {musts.map((e: any) => e.n.toLowerCase()).join(', ')}. </b>}{gearG.map((g: any) => (g.opts.find((o: any) => o.k === gearVal(g)) || g.opts[0]).l).join(' · ')}</span></span><span className="fchg">Change</span></summary>
              <p className="fine" style={{ marginTop: 0 }}>Pick what you actually have. The temperature, timing and method adjust to match.</p>
              {gearG.map((g: any) => <div key={g.k} className="kitrow"><span className="kitl">{g.l}</span><Seg label={g.l} value={gearVal(g)} onPick={k => pickGear(g.k, k)} opts={g.opts.map((o: any) => [o.k, <>{o.l}{o.rec && <small>Recommended</small>}</>])} /></div>)}
              {equip.length > 0 && <div className="swapnote needs"><b>Equipment to check</b><ul>{equip.map((e: any) => <li key={e.k}><b>{e.n}:</b> {MT(e.what)} {e.must ? <strong className="must">{MT(e.must)}</strong> : <span><i>Don’t have one?</i> {MT(e.swap)}</span>}</li>)}</ul></div>}
              {c.gear.changed && <p className="kitsum">Adjusted for your kitchen: <b>{tempShort(c.temp)}</b>, {bake}. <a href="#recipe">See the changes in the method ↓</a></p>}
            </details>
            <details className="fold" open={swOpen} onToggle={e => setSwOpen(e.currentTarget.open)}><summary><span>Swaps and diet versions<span className="fsum">{act.length ? act.map(([gk, o]: any) => `${GLABEL[gk]} → ${o.l}`).join(' · ') : 'Out of something? Swap it here.'}{s.ls ? ' · 25% less sugar' : ''}</span></span><span className="fchg">{act.length ? 'Edit' : 'Open'}</span></summary>
              {pantryFor(c).filter((gk: string) => !(r.lock || []).includes(gk)).length > 0 && <div className="pantry"><b>Pantry mode:</b>{pantryFor(c).filter((gk: string) => !(r.lock || []).includes(gk)).map((gk: string) => <button key={gk} aria-pressed={!!swapFor(gk, c)} onClick={() => trySw(gk, swapFor(gk, c) ? '' : PANTRY[gk][1](st))}>{PANTRY[gk][0]}</button>)}</div>}
              <div className="swl">{Object.keys(SW).filter(gk => groupPresent(gk, c) && !(r.lock || []).includes(gk)).map(gk => {
                const opts = SW[gk].filter((o: any) => (!o.ok || o.ok(st)) && !(r.nosw || []).includes(o.id)), so = swapFor(gk, c);
                return <div key={gk} className={so ? 'on' : ''}><label htmlFor={'sw-' + gk}>{GLABEL[gk]}</label>
                  <select id={'sw-' + gk} value={so?.id || ''} onChange={e => trySw(gk, e.target.value)}><option value="">As written</option>{opts.map((o: any) => <option key={o.id} value={o.id}>{o.l}</option>)}</select>
                  {so && <div className="effs">{so.eff.map((e: string) => <span key={e}>{e}</span>)}</div>}</div>;
              })}</div>
              {gate === 'swaps' && <ProUpsell title="Stack as many swaps as you like" onClose={() => setGate('')}>Free accounts use one swap at a time. Lab Pro combines them, so you can go dairy-free and egg-free and use brown butter in one recipe.</ProUpsell>}
              <div className="diets"><b>Make it:</b>{Object.entries(DIETS).map(([k, d]: [string, any]) => { const ds = dietSw(c, k), on = dietOn(c, k); return <button key={k} type="button" aria-pressed={on} disabled={!ds.possible} title={ds.possible ? '' : `No ${d.l.toLowerCase()} version for this recipe yet`} onClick={() => toggleDiet(k)}>{d.l}{!pro && <i className="lock" aria-label="Lab Pro">Pro</i>}</button>; })}
                <button type="button" aria-pressed={!!s.ls} onClick={() => toggleDiet('ls')}>25% less sugar{!pro && <i className="lock" aria-label="Lab Pro">Pro</i>}</button></div>
              {gate === 'diet' && <ProUpsell title="One-tap diet versions" onClose={() => setGate('')}>Lab Pro rebuilds any recipe gluten-free, dairy-free, egg-free or with 25% less sugar, with every swap applied and explained.</ProUpsell>}
              {pro && Object.keys(DIETS).filter(k => dietOn(c, k) && dietSw(c, k).missing.length).map(k => <p key={k} className="dietnote">{DIETS[k].l}: no swap yet for {dietSw(c, k).missing.map((g: string) => GLABEL[g].toLowerCase()).join(', ')}. Check the allergen note below.</p>)}
              {s.ls && <p className="dietnote">Sugar cut by 25%. Expect a little less spread and browning, and a slightly drier, less tender crumb.</p>}
            </details>
            <div className="q"><h3>{r.mixL}</h3><Seg label={r.mixL} value={c.s.mix} onPick={k => change({ mix: k }, true)} opts={Object.entries(r.mix).map(([k, v]: any) => [k, v.l])} /></div>
            {Object.keys(r.extras || {}).length > 0 && <div className="q"><h3>Extras</h3>
              <div className="seg">{Object.entries(r.extras).map(([k, v]: any) => <button key={k} aria-pressed={!!s.ex[k]} onClick={() => change({ ex: { ...s.ex, [k]: !s.ex[k] } }, true)}>{v.l}</button>)}</div>
            </div>}
          </div>

          <div className="stage">
            <div className="vt"><h2>{st.t}</h2><p>{st.sub}</p></div>
            <div className="fig"><svg id="art" className={pop ? 'pop' : ''} viewBox="0 0 400 400" role="img" aria-label={`Illustration of ${st.t.toLowerCase()} ${r.full}`} dangerouslySetInnerHTML={{ __html: svg }} /></div>
            <p className="cap">{(st.cc && (CCCAP as any)[st.cc]) || r.cap}</p>
            <div className="stats">{stats.map(([b, t]) => <div key={t}><b>{b}</b><span>{t}</span></div>)}</div>
            {prefs.sciHidden ? <button className="sciopen" onClick={() => setPrefs({ sciHidden: false })}>Show the science here</button> : (
              <div className="verdict"><h3>The science, in brief<button onClick={() => setPrefs({ sciHidden: true })}>Hide</button></h3>
                <ul>{st.why.slice(0, 2).map((w: string[]) => <li key={w[0]}><b>{w[0]}:</b> {w[1]}</li>)}{act.map(([gk, o]: any) => <li key={gk}><b>{GLABEL[gk]} → {o.l}:</b> {o.eff.join(', ').toLowerCase()}.</li>)}</ul>
                <a className="more" href="#rsci">Full science and the {r.heat === 'pan' || r.heat === 'oil' || r.heat === 'pot' ? 'cooking' : 'oven'} timeline ↓</a></div>
            )}
          </div>
        </div>
      </div></section>

      <section className="band recipe" id="recipe"><div className="wrap">
        <h2>{st.t} {r.full}</h2>
        <div className="meta">
          <span>Makes <b>{c.pieces} {r.unit}</b>{r.batch === 'pan' ? ` (${r.pans[c.s.pan].l}${c.s.pans > 1 ? ' ×' + c.s.pans : ''})` : c.size && (!c.size.dial || c.size.dial.u === 'in') ? `, ${c.size.l}` : ''}</span>
          {c.piece && !noScale ? <span><b>{c.piece} g</b> each</span> : null}
          <span>{heatL[0].toUpperCase() + heatL.slice(1)} <b>{tempTxt(c.temp)}</b></span><span>Total <b>{fmtMin(c.total)}</b></span>
          {prefs.level === 'confident' && fl > 0 && <span>Baker’s % <b className="ratio">flour 100 · fat {Math.round(fat / fl * 100)} · sugar {Math.round(sug / fl * 100)} · egg {Math.round(egg / fl * 100)}</b></span>}
        </div>
        <ShareBar id={id} title={`${st.t} ${r.full}`} setup={s} />
        <div className="rgrid">
          <div className="card"><h3>Ingredients <span className="acts"><button className="btn main" onClick={copy}>Copy list</button></span></h3>
            <div className="unitsw"><Seg label="Units" value={prefs.units} onPick={k => setPrefs({ units: k as any })} opts={[['us', 'US cups'], ['metric', 'Metric grams']]} /></div>
            
            <div className="protools">
              <button className="btn" onClick={() => { setSaveOpen(o => !o); setSaveMsg(''); }}>★ Save this version</button>
              <button className="btn" onClick={() => pro ? setKitchen(true) : setGate('kitchen')}>Kitchen mode{!pro && <i className="lock">Pro</i>}</button>
              <button className="btn" onClick={() => pro ? window.print() : setGate('print')}>Print card{!pro && <i className="lock">Pro</i>}</button>
            </div>
            {loaded && <p className="dietnote">Loaded your saved version: <b>{loaded}</b></p>}
            {saveOpen && <div className="savebox">
              <label>Name<input value={saveName} maxLength={60} placeholder={`${st.t} ${r.n.toLowerCase()}`} onChange={e => setSaveName(e.target.value)} /></label>
              <label>Notes (optional)<textarea value={saveNotes} maxLength={1000} placeholder="What worked, what to change next time" onChange={e => setSaveNotes(e.target.value)} /></label>
              <button className="btn main" onClick={doSave}>Save to my recipe box</button>
              <p className="fine">Saves your texture, size, batch, swaps and extras. {pro ? 'Lab Pro saves unlimited versions.' : 'Free accounts keep 3; Lab Pro saves unlimited.'}</p>
            </div>}
            {saveMsg && <p className="fmsg" aria-live="polite">{saveMsg}</p>}
            {gate === 'kitchen' && <ProUpsell title="Kitchen mode" onClose={() => setGate('')}>Big text, one step at a time, built-in timers, and your screen stays on while your hands are covered in flour.</ProUpsell>}
            {gate === 'print' && <ProUpsell title="Printable recipe cards" onClose={() => setGate('')}>A clean, one-page card with your exact version: amounts, method and notes, no ads or extras.</ProUpsell>}
            {sectionsFor(id, r, L).map((g: any) => <div key={g.label || 'all'} className="ingsec">{g.label && <h4 className="ingh">{g.label}</h4>}<ul className="ings">{g.items.map((x: any, i: number) => <li key={x.k + i}><label><input className="ck" type="checkbox" /><span className="itx"><span className="amt">{x.amt}</span> {x.name}{x.sw && <span className="tag">swap</span>}{x.note && <span className="inote">{x.note}</span>}</span></label></li>)}</ul></div>)}
            <p className="toast" aria-live="polite">{toast}</p>
            <p className="allergen">{allergens(c)}</p>
            <details className="report"><summary>Report a problem with this recipe</summary>
              <label className="sr" htmlFor="repText">What happened?</label>
              <textarea id="repText" value={rep} onChange={e => setRep(e.target.value)} maxLength={1000} placeholder="What happened? Which texture and swaps did you use?" />
              <button className="btn main" style={{ marginTop: 6 }} onClick={sendReport}>Send report</button><p className="fmsg" aria-live="polite">{repMsg}</p></details>
          </div>
          <div className="card"><h3>Method</h3>
            {prefs.level === 'beginner' && <div className="before"><b>Before you start</b><ul><li>Read the whole recipe once, top to bottom.</li><li>Weigh the flour if you have a scale. If not, spoon it into the cup and level it off.</li><li>{r.begin}</li><li>Tick off each step as you go. The “Why?” notes explain what you’re seeing.</li></ul></div>}
            {c.gear.notes.length > 0 && <div className="swapnote kitnote"><b>Adjusted for your kitchen</b><ul>{c.gear.notes.map((n: string[]) => <li key={n[0]}><b>{n[0]}:</b> {MT(n[1])}</li>)}</ul></div>}
            {act.filter(([, o]: any) => o.how).map(([gk, o]: any) => <div key={gk} className="swapnote"><b>Swap note: {o.l}</b><p>{o.how}</p></div>)}
            <label className="instep"><input type="checkbox" checked={!!prefs.inSteps} onChange={e => setPrefs({ inSteps: e.target.checked })} /> Show amounts in the steps</label>
            {prefs.level === 'confident' && <button className="btn" style={{ marginBottom: 10 }} onClick={() => setPrefs({ showWhy: !prefs.showWhy })}>{prefs.showWhy ? 'Hide' : 'Show'} the why notes</button>}
            <ol className={'steps' + (prefs.level === 'confident' && !prefs.showWhy ? ' hidewhy' : '')}>{steps.map((x, si) => <li key={x[0]}><label><input className="ck" type="checkbox" aria-label={'Done: ' + x[0]} /><span className="n" aria-hidden="true" /><span className="itx"><b>{x[0]}</b>{x[3] && <span className="kitadj" title={'Changed for your kitchen: ' + x[3]}>Fits your kitchen</span>}{stepText(x[1], si)}{x[2] && <span className="why1"><b style={{ display: 'inline' }}>Why?</b> {x[2]}</span>}</span></label></li>)}</ol>
            {slinks.length > 0 && <p className="fine affnote">Underlined tool names link to Amazon. As an Amazon Associate, we earn from qualifying purchases, at no extra cost to you.</p>}
          </div>
        </div>
      </div></section>

      {!pro && <div className="band procardband"><div className="wrap"><ProCard name={r.n.toLowerCase()} recipe={id} /></div></div>}
      {!pro && <ProNudge changes={tweaks} recipe={id} />}

      {kitchen && <KitchenMode title={`${st.t} ${r.full}`} steps={steps} ingredients={L} onClose={() => setKitchen(false)} />}

      {act.length > 0 && <section className="band station" id="station"><div className="wrap">
        <h2>The swap science</h2>
        <p className="lede2">Pick swaps in the panel at the top. Each one shows up here with what changes and why. <a href="/swaps">See every swap</a>.</p>
        <div className="swc">{act.length ? act.map(([gk, o]: any) => <article key={gk}><h3>{GLABEL[gk]} → {o.l}</h3><div className="eff">{o.eff.map((e: string) => <span key={e}>{e}</span>)}</div><p><b>Ratio:</b> {o.ratio}</p><p>{o.sci}</p>{o.how && <p className="how2"><b>Technique:</b> {o.how}</p>}</article>) : <p className="empty">No swaps yet. Pick one in the panel at the top and its science shows up here. Options that would wreck this texture (oil where the butter has to be cold, say) are left out on purpose.</p>}</div>
      </div></section>}

      <section className="band" id="rfix"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Bake Fixer: {r.n.toLowerCase()} edition</h2>
        <p className="lede2">Something went sideways last time? Pick what happened.</p>
        <Fixer id={id} onApply={(a: any) => { if (a.style) change({ style: a.style, pos: null }, true); if (a.sw) change({ sw: { ...s.sw, [a.sw[0]]: a.sw[1] } }, true); document.getElementById('rtop')?.scrollIntoView({ behavior: 'smooth' }); }} level={prefs.level} styleName={st.t} />
      </div></section>

      <section className="band sci" id="rsci"><div className="wrap">
        <h2>Why {st.t.toLowerCase().replace(' & ', ' and ')} works</h2>
        <div className="whyg">{st.why.map((w: string[]) => <div key={w[0]}><b>{w[0]}</b><p>{w[1]}</p></div>)}</div>
        <h2 style={{ marginTop: 44 }}>Meet this recipe’s cast</h2>
        <div className="cast">{r.cast.map((x: string[]) => <div key={x[0]}><b>{x[0]}</b><i>{x[1]}</i><p>{x[2]}</p></div>)}</div>
        <div className="two">
          <div className="ovwrap"><div className="ovenvid"><div className="ovhead"><h2>Inside the {r.heat === 'iron' ? 'waffle iron' : r.heat === 'oil' || r.heat === 'pot' ? 'pot' : (r.heat === 'pan' || r.perBase === 'griddle batch') ? 'pan' : 'oven'}</h2><p className="lede2">{r.timeline ? <>Minute by minute for your {st.t.toLowerCase()} {r.full} at {tempShort(c.temp)}, {c.b0}–{c.b1} minutes for the size you picked.</> : <>What’s happening to your {r.n.toLowerCase()} as the temperature climbs.</>}</p></div>
            {(() => { const v = videoForRecipe(id, r.heat, r.perBase); return v ? <aside className="ovside"><ScienceVideo v={v} place="recipe_timeline" /></aside> : null; })()}
            {r.timeline ? <ol className="oven tl">{r.timeline.map(([at, f, h, p]: [number, number | null, string, string], j: number) => {
              const mid = (c.b0 + c.b1) / 2, lab = at === 0 ? 'Minute 0' : at < 1 ? `Minute ${Math.max(1, Math.round(at * mid))}` : at === 1 ? `${c.b0}–${c.b1} min` : 'After';
              const inside = f ? (prefs.units === 'metric' ? `${Math.round((f - 32) * 5 / 9)}°C` : `${f}°F`) + (f >= 212 ? ' at the surface' : ' inside') : '';
              return <li key={j}><span className="t">{lab}{inside && <small>{inside}</small>}</span><div><h3>{MT(h)}</h3><p>{MT(p)}</p></div></li>; })}</ol>
              : <ol className="oven">{OVEN.map((o: any) => <li key={o.k}><span className="t">{o.t}<small>{o.c}</small></span><div><h3>{o.h}</h3><p>{MT(r.oven[o.k])}</p></div></li>)}</ol>}</div></div>
          <div><h2>Recommended gear</h2><p className="lede2">What we use for this one. Don’t have it? Set <a href="#rtop">Your kitchen</a> at the top and the recipe adjusts.</p><div className="hw gearlist">{r.hw.map((x: string[]) => { const g = gearFor(x[0]); return g ? <GearCard key={x[0]} p={g} place="recipe_gear" note={x[0]} why={x[1]} compact recipe={id} /> : <div key={x[0]} className="hwplain"><b>{x[0]}</b><p>{x[1]}</p></div>; })}</div>
            <a className="shoplink" href="/shop">🎁 See all our favorite gear and gift ideas →</a>{AMAZON_TAG && <p className="fine affnote2">{AFF_NOTE}</p>}
            <h2 style={{ marginTop: 32 }}>The verdict</h2><div className="myth"><q>{r.myth[0]}</q><span className="v">{MT(r.myth[1])}</span><p>{MT(r.myth[2])}</p></div></div>
        </div>
      </div></section>

      <Reviews id={id} c={c} prefs={prefs} onTry={trySetup} />

      {!single && <section className="band cmp" id="compare"><div className="wrap">
        <h2>The {Object.keys(r.styles).length} styles side by side</h2>
        <p className="lede2">Same pantry, different handling. Your current style is highlighted. Tap a row to switch.</p>
        <div className="scroll"><table className="stack"><thead><tr><th>Style</th>{r.cmpRows.map((x: string) => <th key={x}>{x}</th>)}</tr></thead>
          <tbody>{Object.entries(r.styles).map(([k, v]: any) => <tr key={k} className={k === c.s.style ? 'hl' : ''} style={{ cursor: 'pointer' }} onClick={() => { change({ style: k, pos: null }, true); document.getElementById('rtop')?.scrollIntoView({ behavior: 'smooth' }); }}><th scope="row">{v.t}</th>{v.cmp.map((x: string, i: number) => <td key={i} data-l={r.cmpRows[i]}>{MT(x)}</td>)}</tr>)}</tbody></table></div>
      </div></section>}
    </div>
  );
}
