'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { JudgeCard, starStr } from './Reviews';
import { R } from '@/lib/bj';

export default function AccountPanel({ email, profile, sub, score, revs, stripe }: any) {
  const [name, setName] = useState(profile?.first_name || ''), [level, setLevel] = useState(profile?.level || 'comfortable'), [msg, setMsg] = useState('');
  const pro = sub && ['active', 'trialing'].includes(sub.status);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = supabaseBrowser(); const { data } = await sb.auth.getUser(); if (!data.user) return;
    const { error } = await sb.from('profiles').update({ first_name: name.trim().slice(0, 30) || null, level }).eq('id', data.user.id);
    try { const p = JSON.parse(localStorage.getItem('bj-prefs') || '{}'); localStorage.setItem('bj-prefs', JSON.stringify({ ...p, level })); window.dispatchEvent(new Event('bj-prefs')); } catch {}
    setMsg(error ? 'Couldn’t save just now.' : 'Saved.');
  };
  const portal = async () => { const r = await fetch('/api/stripe/portal', { method: 'POST' }); const j = await r.json().catch(() => ({})); if (j.url) window.location.href = j.url; else setMsg(j.error || 'Billing is unavailable right now.'); };
  const out = async () => { await supabaseBrowser().auth.signOut(); window.location.href = '/'; };
  const del = async (id: string) => { await supabaseBrowser().from('reviews').delete().eq('id', id); window.location.reload(); };
  return (
    <>
      <JudgeCard score={score} />
      <div className="rgrid" style={{ marginTop: 24 }}>
        <form className="card pform" onSubmit={save}><h3>Profile</h3>
          <p className="fine">Signed in as {email}</p>
          <label>First name (shown on verdicts)<input value={name} maxLength={30} onChange={e => setName(e.target.value)} /></label>
          <label>I bake like a<select value={level} onChange={e => setLevel(e.target.value)}><option value="beginner">Beginner</option><option value="comfortable">Comfortable baker</option><option value="confident">Confident baker</option></select></label>
          <button type="submit">Save</button><p className="fmsg" aria-live="polite">{msg}</p>
          <h3 style={{ marginTop: 20 }}>Lab Pro</h3>
          {pro ? <><p>You’re on Lab Pro ({sub.plan}){sub.current_period_end ? `, renews ${new Date(sub.current_period_end).toLocaleDateString()}` : ''}. Thank you!</p><button type="button" className="btn" onClick={portal}>Manage subscription</button></>
            : <p>{stripe ? <a href="/pro">Upgrade to Lab Pro</a> : <>Lab Pro opens soon. <a href="/pro">Join the waitlist</a>.</>}</p>}
          <p style={{ marginTop: 20 }}><button type="button" className="btn" onClick={out}>Sign out</button></p>
        </form>
        <div className="card"><h3>My verdicts ({revs.length})</h3>
          {revs.length ? <div className="rlist">{revs.map((x: any) => <div className="ritem" key={x.id}><div className="top"><span className="st">{starStr(x.stars)}</span><a className="who" href={`/recipes/${x.recipe}`}>{R[x.recipe]?.n || x.recipe}</a><span className="when">{new Date(x.updated_at).toLocaleDateString()}</span><button className="btn" style={{ marginLeft: 'auto', padding: '2px 10px' }} onClick={() => del(x.id)}>Delete</button></div><div className="cfg">{(x.tags || []).map((t: string) => <span key={t}>{t}</span>)}</div>{x.body && <p>{x.body}</p>}</div>)}</div>
            : <p className="empty">No verdicts yet. Bake something and tell us how it went. <a href="/recipes">Pick a recipe</a>.</p>}
        </div>
      </div>
    </>
  );
}
