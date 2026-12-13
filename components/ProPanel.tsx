'use client';
import { useState } from 'react';
import { usePrefs } from '@/lib/prefs';
import { useUser } from '@/lib/useUser';
import { supabaseBrowser } from '@/lib/supabase/client';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WANTS: [string, string][] = [['pantry', 'Pantry mode'], ['ask', 'More Ask the Butter Judge'], ['saved', 'Saved settings and bake log'], ['altitude', 'Altitude and pan adjustments'], ['cards', 'Printable recipe cards'], ['adfree', 'No ads']];

export default function ProPanel({ live }: { live: boolean }) {
  const [prefs] = usePrefs(); const { user } = useUser();
  const [bill, setBill] = useState<'yearly' | 'monthly'>('yearly');
  const [em, setEm] = useState(''), [lvl, setLvl] = useState<string>(''), [bake, setBake] = useState('Cookies'), [wants, setWants] = useState<string[]>([]), [ai, setAi] = useState(false);
  const [msg, setMsg] = useState(''), [done, setDone] = useState(false), [busy, setBusy] = useState(false);

  const checkout = async () => {
    if (!user) { window.location.href = '/login?next=/pro'; return; }
    setBusy(true); setMsg('');
    try {
      const res = await fetch('/api/stripe/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ plan: bill }) });
      const j = await res.json().catch(() => ({}));
      if (j.url) { window.location.href = j.url; return; }
      setMsg(j.error || 'Checkout is unavailable right now.');
    } catch { setMsg('Checkout is unavailable right now. Check your connection and try again.'); }
    setBusy(false);
  };
  const join = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(em.trim())) { setMsg('That email doesn’t look right.'); return; }
    const { error } = await supabaseBrowser().from('waitlist').insert({ email: em.trim().toLowerCase(), user_id: user?.id ?? null, level: lvl || prefs.level, favorite_bake: bake, wants, ai_updates: ai, billing: bill });
    if (error && error.code !== '23505') setMsg('Couldn’t save just now. Try again in a moment.'); else { setDone(true); setMsg('Thanks! You’ll be among the first invited.'); }
  };
  return (
    <div className="progrid">
      <div className="price">
        <div className="bill" role="radiogroup" aria-label="Billing">{(['yearly', 'monthly'] as const).map(b => <button key={b} role="radio" aria-checked={bill === b} onClick={() => setBill(b)}>{b === 'yearly' ? 'Yearly' : 'Monthly'}</button>)}</div>
        <div className="amount">{bill === 'yearly' ? <>$39<small> / year</small></> : <>$5.99<small> / month</small></>}</div>
        <p className="pnote">{bill === 'yearly' ? 'About $3.25 a month · save 46% vs monthly' : 'Billed monthly · switch to yearly any time'}</p>
        <ul><li>Unlimited recipe box and bake log</li><li>Stack every swap, plus one-tap gluten-free, dairy-free, egg-free and less-sugar versions</li><li>Kitchen mode with timers, and printable cards</li><li>50 Ask the Butter Judge questions a day</li><li>No ads</li></ul>
        {live ? <><button className="btn main" style={{ width: '100%', marginTop: 8 }} disabled={busy} onClick={checkout}>{user ? 'Start your 7-day free trial' : 'Sign in to start your free trial'}</button><p className="pnote">Free for 7 days, then {bill === 'yearly' ? '$39 a year' : '$5.99 a month'}. Cancel online any time before then and you won’t be charged.</p></> : <p className="pnote">Opening soon. Join the waitlist for the first invites.</p>}
        {live && <p className="fmsg" aria-live="polite">{msg}</p>}
      </div>
      {!live && <form className="pform" onSubmit={join} noValidate>
        <h2>{done ? 'You’re on the list' : 'Join the waitlist'}</h2>
        <label>Email<input type="email" value={em} onChange={e => setEm(e.target.value)} placeholder="you@example.com" autoComplete="email" /></label>
        <label>I bake like a<select value={lvl || prefs.level} onChange={e => setLvl(e.target.value)}><option value="beginner">Beginner</option><option value="comfortable">Comfortable baker</option><option value="confident">Confident baker</option></select></label>
        <label>Favorite thing to bake<select value={bake} onChange={e => setBake(e.target.value)}>{['Cookies', 'Brownies', 'Muffins', 'Biscuits', 'Pancakes', 'Banana bread', 'Scones', 'Pie', 'Bread', 'Cakes', 'Something else'].map(x => <option key={x}>{x}</option>)}</select></label>
        <fieldset><legend>What would you use most?</legend><div className="checks">{WANTS.map(([k, l]) => <label key={k}><input type="checkbox" checked={wants.includes(k)} onChange={e => setWants(w => e.target.checked ? [...w, k] : w.filter(x => x !== k))} />{l}</label>)}</div></fieldset>
        <label className="one"><input type="checkbox" checked={ai} onChange={e => setAi(e.target.checked)} />Also tell me when Butter Judgment works inside AI assistants like Claude</label>
        <button type="submit">Join the waitlist</button>
        <p className="fmsg" aria-live="polite">{msg}</p>
        <p className="fine">We use your answers to decide what ships first, and email you when Lab Pro opens.</p>
      </form>}
    </div>
  );
}
