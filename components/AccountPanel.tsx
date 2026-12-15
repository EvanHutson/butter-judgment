'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { removeMedia, signUrls } from '@/lib/upload';
import ReviewMedia, { type Media } from './ReviewMedia';
import { JudgeCard, starStr } from './Reviews';
import { R } from '@/lib/bj';
import RecipeBox from './RecipeBox';

export default function AccountPanel({ email, profile, sub, score, revs, box, logs, stripe, justPaid, syncNote }: any) {
  const [name, setName] = useState(profile?.first_name || ''), [level, setLevel] = useState(profile?.level || 'comfortable'), [msg, setMsg] = useState(''), [bmsg, setBmsg] = useState('');
  const pro = sub && ['active', 'trialing'].includes(sub.status);
  const [uid, setUid] = useState<string | null>(null), [media, setMedia] = useState<Media[]>([]), [urls, setUrls] = useState<Record<string, string>>({});
  const loadMedia = useCallback(async () => {
    const sb = supabaseBrowser(); const { data: u } = await sb.auth.getUser(); if (!u.user) return; setUid(u.user.id);
    const { data } = await sb.from('review_media').select('id,review_id,kind,path,poster_path,status,created_at').eq('user_id', u.user.id).order('created_at');
    const list = (data || []) as Media[]; setMedia(list); setUrls(await signUrls(list.flatMap(m => m.poster_path ? [m.path, m.poster_path] : [m.path])));
  }, []);
  useEffect(() => { loadMedia(); }, [loadMedia]);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = supabaseBrowser(); const { data } = await sb.auth.getUser(); if (!data.user) return;
    const { error } = await sb.from('profiles').update({ first_name: name.trim().slice(0, 30) || null, level }).eq('id', data.user.id);
    try { const p = JSON.parse(localStorage.getItem('bj-prefs') || '{}'); localStorage.setItem('bj-prefs', JSON.stringify({ ...p, level })); window.dispatchEvent(new Event('bj-prefs')); } catch {}
    setMsg(error ? 'Couldn’t save just now.' : 'Saved.');
  };
  const portal = async () => { const r = await fetch('/api/stripe/portal', { method: 'POST' }); const j = await r.json().catch(() => ({})); if (j.url) window.location.href = j.url; else setBmsg(j.error || 'Billing is unavailable right now.'); };
  const out = async () => { await supabaseBrowser().auth.signOut(); window.location.href = '/'; };
  const del = async (id: string) => {
    // Remove any photo or video first so its file is deleted from storage, not just orphaned.
    for (const m of media.filter(x => x.review_id === id)) await removeMedia(m.id).catch(() => {});
    await supabaseBrowser().from('reviews').delete().eq('id', id); window.location.reload();
  };
  return (
    <>
      <div className="ahead">
        <div><h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>My bakes</h1><p className="lede2" style={{ margin: '6px 0 0' }}>Hi{name ? ' ' + name : ''}! Your verdicts, rank and settings live here.</p></div>
        <JudgeCard score={score} />
      </div>
      {justPaid && pro && <p className="notice" style={{ marginTop: 20 }}>Welcome to Lab Pro! Thanks for supporting Butter Judgment.</p>}
      {justPaid && !pro && <p className="notice" style={{ marginTop: 20 }}>Payment received. Your Lab Pro status is still syncing; refresh this page in a moment.</p>}
      {syncNote && <p className="notice" style={{ marginTop: 20 }}>{syncNote}</p>}
      <div className="agrid">
        <form className="pform" onSubmit={save}>
          <h3>Profile</h3>
          <p className="fine" style={{ margin: 0 }}>Signed in as {email}</p>
          <label>First name (shown on verdicts)<input value={name} maxLength={30} onChange={e => setName(e.target.value)} /></label>
          <label>I bake like a<select value={level} onChange={e => setLevel(e.target.value)}><option value="beginner">Beginner</option><option value="comfortable">Comfortable baker</option><option value="confident">Confident baker</option></select></label>
          <button type="submit">Save</button>
          <p className="fmsg" aria-live="polite" style={{ margin: 0 }}>{msg}</p>
          <div className="prostat">
            <h3>Lab Pro</h3>
            {pro ? <><p style={{ margin: 0 }}>You’re on <b>Lab Pro ({sub.plan})</b>{sub.current_period_end ? `, renews ${new Date(sub.current_period_end).toLocaleDateString()}` : ''}.</p><button type="button" className="btn main" onClick={portal}>Manage subscription</button></>
              : stripe ? <><p style={{ margin: 0 }}>Unlimited recipe box, stacked swaps, diet versions, kitchen mode and no ads. Free for 7 days.</p><a className="btn main" href="/pro" style={{ textDecoration: 'none' }}>Upgrade to Lab Pro</a><a href="/account?sync=1" className="fine">Already paid? Refresh status</a></>
              : <p style={{ margin: 0 }}>Lab Pro opens soon. <a href="/pro">Join the waitlist</a>.</p>}
            <p className="fmsg" aria-live="polite" style={{ margin: 0 }}>{bmsg}</p>
          </div>
          <div className="prostat"><button type="button" className="btn" onClick={out}>Sign out</button></div>
        </form>
        <div style={{ display: 'grid', gap: 24, minWidth: 0 }}>
        <RecipeBox box={box} logs={logs} pro={!!pro} />
        <div className="card"><h3 style={{ fontSize: 22, marginBottom: 14 }}>My verdicts ({revs.length})</h3>
          {revs.length ? <div className="rlist">{revs.map((x: any) => <div className="ritem" key={x.id}><div className="top"><span className="st">{starStr(x.stars)}</span><a className="who" href={`/recipes/${x.recipe}`}>{R[x.recipe]?.n || x.recipe}</a><span className="when">{x.baked_on ? 'Baked ' + new Date(x.baked_on + 'T12:00:00').toLocaleDateString() : new Date(x.updated_at).toLocaleDateString()}</span><button className="btn" style={{ marginLeft: 'auto', padding: '2px 12px', minHeight: 34 }} onClick={() => del(x.id)}>Delete</button></div><div className="cfg">{(x.tags || []).map((t: string) => <span key={t}>{t}</span>)}</div>{x.body && <p>{x.body}</p>}
            {uid && <ReviewMedia reviewId={x.id} mine userId={uid} items={media.filter(m => m.review_id === x.id)} urls={urls} onChange={loadMedia} />}</div>)}</div>
            : <p className="empty">No verdicts yet. Bake something and tell us how it went. <a href="/recipes">Pick a recipe</a>.</p>}
          <p className="fine" style={{ marginTop: 16 }}>Log a bake, try a new style or use a swap to earn more crumbs. <a href="/proof-it">How ranks work</a>.</p>
        </div>
        </div>
      </div>
    </>
  );
}
