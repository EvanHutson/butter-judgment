'use client';
import { useEffect, useState } from 'react';
import { R } from '@/lib/bj';
import { QUIPS, HINTS } from '@/lib/mascot-lines';
import { Mascot } from './Logo';
import { usePrefs } from '@/lib/prefs';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useUser } from '@/lib/useUser';
import Fixer from './Fixer';

const LEVELS = { beginner: 'Beginner', comfortable: 'Comfortable', confident: 'Confident' } as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Each homepage visit shows the next tap hint (shuffled, no repeats until all are seen)
// and the bubble picks up where the last visit left off. Chosen after mount so the
// server HTML stays stable; the hint fades in once picked.
function nextHint(): number {
  try {
    let st = JSON.parse(localStorage.getItem('bj-hints') || 'null');
    if (!st || !Array.isArray(st.o) || st.o.length !== HINTS.length || st.p >= st.o.length) {
      const o = HINTS.map((_, k) => k);
      for (let k = o.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [o[k], o[j]] = [o[j], o[k]]; }
      if (st?.last != null && o[0] === st.last && o.length > 1) [o[0], o[1]] = [o[1], o[0]];
      st = { o, p: 0 };
    }
    const h = st.o[st.p];
    localStorage.setItem('bj-hints', JSON.stringify({ o: st.o, p: st.p + 1, last: h }));
    return h;
  } catch { return Math.floor(Math.random() * HINTS.length); }
}
const clicky = (t: string) => t.replace(/\bTap\b/g, 'Click').replace(/\btap\b/g, 'click');

export function MascotQuip() {
  const [i, setI] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  useEffect(() => {
    let q = 0;
    try { q = (Number(localStorage.getItem('bj-quip')) || 0) % QUIPS.length; } catch {}
    setI(q);
    try { localStorage.setItem('bj-quip', String((q + 1) % QUIPS.length)); } catch {}
    const mouse = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const h = HINTS[nextHint()];
    setHint(mouse ? clicky(h) : h);
  }, []);
  const tap = () => setI(n => { const m = (n + 1) % QUIPS.length; try { localStorage.setItem('bj-quip', String((m + 1) % QUIPS.length)); } catch {} return m; });
  return (
    <div className="mwrap"><div className="bubble" aria-live="polite">{QUIPS[i]}</div>
      <button className="mascotbtn" aria-label="Tap the butter for another verdict" onClick={tap}><Mascot /></button>
      <div className={'mhint' + (hint ? ' on' : '')} aria-hidden="true" onClick={tap}>{hint || '\u00a0'}</div></div>
  );
}

export function LevelPicker({ label = 'I bake like a' }: { label?: string }) {
  const [prefs, setPrefs] = usePrefs();
  return (
    <div className="lvl"><span id="hlvl">{label}</span>
      <div className="lvlseg" role="radiogroup" aria-labelledby="hlvl">{Object.entries(LEVELS).map(([k, v]) => <button key={k} role="radio" aria-checked={prefs.level === k} onClick={() => setPrefs({ level: k as any })}>{v}</button>)}</div></div>
  );
}

export function HubFixer() {
  const [prefs] = usePrefs();
  const [k, setK] = useState('chocolate-chip-cookies');
  return (
    <>
      <div className="bakepick"><label htmlFor="fixbake"><b>Which bake?</b></label> <select id="fixbake" value={k} onChange={e => setK(e.target.value)}>{Object.entries(R).map(([id, v]: any) => <option key={id} value={id}>{v.n}</option>)}</select></div>
      <Fixer key={k} id={k} level={prefs.level} />
    </>
  );
}

export const VOPTS: [string, string][] = [['apple-pie', 'Apple pie (with filling)'], ['sourdough', 'Sourdough bread'], ['carrot-cake', 'Carrot cake'], ['macarons', 'Macarons'], ['lemon-bars', 'Lemon bars']];
export function Vote() {
  const { user, ready } = useUser();
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [mine, setMine] = useState<string | null>(null), [note, setNote] = useState('');
  const load = async () => {
    const sb = supabaseBrowser();
    const { data, error } = await sb.rpc('vote_counts');
    if (error) { setCounts({}); return; }
    setCounts(Object.fromEntries((data || []).map((r: any) => [r.choice, r.votes])));
  };
  useEffect(() => { load(); }, []);
  useEffect(() => { if (user) supabaseBrowser().from('votes').select('choice').eq('user_id', user.id).maybeSingle().then(({ data }: any) => setMine(data?.choice || null)); }, [user]);
  const total = VOPTS.reduce((a, [k]) => a + ((counts || {})[k] || 0), 0);
  const vote = async (v: string) => {
    if (!user) { setNote('Sign in (free) to vote.'); return; }
    if (v === mine) return;
    const prev = mine; setMine(v);
    const { error } = await supabaseBrowser().from('votes').upsert({ user_id: user.id, choice: v, updated_at: new Date().toISOString() });
    if (error) { setMine(prev); setNote('Couldn’t save your vote. Try again in a moment.'); } else { setNote('Vote counted. You can change it any time.'); load(); }
  };
  const show = total >= 10; /* hide a wall of zeros until there's a real result */
  return (
    <>
      <div className={"vote" + (show ? "" : " pending")}>{VOPTS.map(([k, l]) => { const n = (counts || {})[k] || 0, p = total ? Math.round(n / total * 100) : 0;
        return <div className="vrow" key={k}><button aria-pressed={mine === k} onClick={() => vote(k)}>{l}</button>{show ? <><div className="vbar" aria-hidden="true"><i style={{ width: p + '%' }} /></div><span>{n + (n === 1 ? ' vote' : ' votes')}</span></> : mine === k ? <span className="vwait">Your pick</span> : null}</div>; })}</div>
      {counts && !show && <p className="vnote">Results show once 10 bakers have voted.</p>}
      <p className="vnote" aria-live="polite">{note || (ready && !user ? <><a href="/login?next=/%23vote">Sign in</a> to vote. Anyone can see the results.</> : '')}</p>
    </>
  );
}

export function Newsletter({ source = 'hub' }: { source?: string }) {
  const [prefs] = usePrefs();
  const [em, setEm] = useState(''), [msg, setMsg] = useState('');
  const go = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(em.trim())) { setMsg('That email doesn’t look right.'); return; }
    const { error } = await supabaseBrowser().from('newsletter_subscribers').insert({ email: em.trim().toLowerCase(), level: prefs.level, source });
    if (error && error.code !== '23505') setMsg('Couldn’t sign you up just now. Try again in a moment.');
    else { setMsg('You’re in. Watch for Thursday.'); setEm(''); }
  };
  return (
    <div><form className="form" onSubmit={go} noValidate><label className="sr" htmlFor={'news-' + source}>Email address</label><input type="email" id={'news-' + source} value={em} onChange={e => setEm(e.target.value)} placeholder="you@example.com" autoComplete="email" /><button type="submit">Join free</button></form>
      <p className="fmsg" aria-live="polite">{msg}</p><p className="fine">One email a week. Unsubscribe any time. We never sell your address.</p></div>
  );
}
