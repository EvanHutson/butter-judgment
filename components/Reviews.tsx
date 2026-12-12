'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { R } from '@/lib/bj';
import { setupTags, swSig } from '@/lib/bj';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useUser } from '@/lib/useUser';
import { RANKS, BADGES, rankOf, pointsFor, type Score } from '@/lib/game';
import { MEDIA } from '@/lib/media';
import { attachMedia, removeMedia, signUrls } from '@/lib/upload';

type Media = { id: string; kind: 'photo' | 'video'; path: string; status: 'pending' | 'approved' | 'hidden' };

type Rev = { id: string; user_id: string; recipe: string; setup_key: string; style: string; used_swap: boolean; used_blend: boolean; stars: number; body: string; tags: string[]; display_name: string | null; created_at: string; review_media?: Media | Media[] | null };
const mediaOf = (x: Rev): Media | null => Array.isArray(x.review_media) ? x.review_media[0] || null : x.review_media || null;
const ACCEPT = MEDIA.acceptPhoto + ',' + MEDIA.acceptVideo;
export const starStr = (n: number) => '★★★★★'.slice(0, Math.round(n)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(n));

export function JudgeCard({ score }: { score: Score | null }) {
  const p = score?.crumbs || 0, i = rankOf(p), r = RANKS[i], nx = RANKS[i + 1];
  const pct = nx ? Math.round((p - r[0]) / (nx[0] - r[0]) * 100) : 100;
  return (
    <div className="jc"><div className="rk" aria-hidden="true">{r[2]}</div>
      <div><b className="t">{r[1]}</b><div className="bar" aria-hidden="true"><i style={{ width: pct + '%' }} /></div><small>{p} crumbs{nx ? ` · ${nx[0] - p} to ${nx[1]}` : ' · top rank reached'}</small></div>
      {!!score?.current_streak && score.current_streak > 1 && <div className="streak">🔥 {score.current_streak}-week streak. Bake or judge this week to keep it going.</div>}
      <div className="badges">{BADGES.map(b => { const got = !!score && b[2](score); return <span key={b[0]} className={got ? '' : 'lock'}>{got ? '✓ ' : '🔒 '}{b[1]}</span>; })}</div>
    </div>
  );
}

export default function Reviews({ id, c }: { id: string; c: any }) {
  const { user, ready } = useUser();
  const [revs, setRevs] = useState<Rev[] | null>(null);
  const [ranks, setRanks] = useState<Record<string, number>>({});
  const [me, setMe] = useState<Score | null>(null);
  const [chal, setChal] = useState<{ recipe: string; needs_swap: boolean } | null>(null);
  const [pick, setPick] = useState(0), [name, setName] = useState(''), [text, setText] = useState(''), [msg, setMsg] = useState('');
  const [file, setFile] = useState<File | null>(null), [busy, setBusy] = useState(''), [urls, setUrls] = useState<Record<string, string>>({}), [rmsg, setRmsg] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const sb = supabaseBrowser();
    const today = new Date().toISOString().slice(0, 10);
    const [{ data: rv }, { data: ch }] = await Promise.all([
      sb.from('reviews').select('*,review_media(id,kind,path,status)').eq('recipe', id).order('updated_at', { ascending: false }).limit(30),
      sb.from('challenges').select('recipe,needs_swap').lte('starts_on', today).gte('ends_on', today).limit(1),
    ]);
    const list = (rv || []) as Rev[]; setRevs(list); setChal(ch?.[0] || null);
    signUrls(list.map(mediaOf).filter((m): m is Media => !!m).map(m => m.path)).then(setUrls);
    const ids = [...new Set(list.map(x => x.user_id))];
    if (ids.length) { const { data: sc } = await sb.from('judge_scores').select('user_id,crumbs').in('user_id', ids); setRanks(Object.fromEntries((sc || []).map((s: any) => [s.user_id, s.crumbs]))); }
  }, [id]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!user) { setMe(null); return; }
    supabaseBrowser().from('judge_scores').select('*').eq('user_id', user.id).maybeSingle().then(({ data }: any) => setMe(data || null));
    supabaseBrowser().from('profiles').select('first_name').eq('id', user.id).maybeSingle().then(({ data }: any) => { if (data?.first_name) setName(n => n || data.first_name); });
  }, [user, revs]);

  const sig = swSig(c), key = id + '|' + c.s.style + '|' + sig, tags = setupTags(c);
  const d = { recipe: id, text: text.trim(), sw: !!sig, blend: !!c.blend };
  const dupe = !!user && (revs || []).some(x => x.user_id === user.id && x.setup_key === key);
  const pts = pointsFor(d, chal);
  const parts = ['10 for the verdict', d.text.length >= 40 ? '5 for a detailed note' : '+5 if you write 40+ characters'];
  if (d.sw) parts.push('5 for a swap'); if (d.blend) parts.push('5 for a custom blend');
  const n = revs?.length || 0, avg = n ? revs!.reduce((a, x) => a + x.stars, 0) / n : 0;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pick) { setMsg('Pick your star rating first.'); return; }
    if (!user) { setMsg('Sign in (free, no password) to post your verdict.'); return; }
    const before = me?.crumbs || 0;
    setBusy('form');
    const { data: saved, error } = await supabaseBrowser().from('reviews').upsert({
      user_id: user.id, recipe: id, setup_key: key, style: c.s.style, used_swap: d.sw, used_blend: d.blend,
      stars: pick, body: d.text.slice(0, 600), tags: tags.slice(0, 8), display_name: name.trim().slice(0, 30) || null, updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,recipe,setup_key' }).select('id').single();
    if (error) { setBusy(''); setMsg(/limit/i.test(error.message) ? 'You’ve hit the verdict limit. Update an existing one instead.' : 'Couldn’t post just now. Try again in a moment.'); return; }
    const { data: sc } = await supabaseBrowser().from('judge_scores').select('*').eq('user_id', user.id).maybeSingle();
    const after = (sc as Score | null)?.crumbs || 0;
    let note = rankOf(after) > rankOf(before) ? `Verdict posted. You ranked up to ${RANKS[rankOf(after)][1]}! ${RANKS[rankOf(after)][3]}.` : 'Verdict posted. Crumbs added, thanks for judging!';
    if (file && saved?.id) {
      setMsg('Verdict posted. Uploading your ' + (file.type.startsWith('video') ? 'video' : 'photo') + '…');
      try { await attachMedia(saved.id, user.id, file); note += ' Your ' + (file.type.startsWith('video') ? 'video' : 'photo') + ' will show once we’ve had a quick look.'; }
      catch (err: any) { note += ' The upload didn’t work: ' + err.message + ' You can add it from your verdict below.'; }
    }
    setMsg(note); setBusy('');
    setText(''); setPick(0); setFile(null); load();
  };

  const say = (id: string, t: string) => setRmsg(m => ({ ...m, [id]: t }));
  const addTo = async (x: Rev, f: File) => {
    if (!user || user.id !== x.user_id) return; // the server and database refuse anyone else too
    setBusy(x.id); say(x.id, 'Uploading…');
    try { await attachMedia(x.id, user.id, f); say(x.id, 'Uploaded. It will show once we’ve had a quick look.'); await load(); }
    catch (err: any) { say(x.id, err.message); }
    setBusy('');
  };
  const dropFrom = async (x: Rev) => {
    const m = mediaOf(x); if (!m) return;
    setBusy(x.id);
    try { await removeMedia(m.id); say(x.id, 'Removed.'); await load(); } catch (err: any) { say(x.id, err.message); }
    setBusy('');
  };
  const report = async (x: Rev) => {
    const m = mediaOf(x); if (!m || !user) return;
    const { error } = await supabaseBrowser().from('media_reports').insert({ media_id: m.id, user_id: user.id });
    say(x.id, error && !/duplicate/i.test(error.message) ? 'Couldn’t report just now.' : 'Thanks. We’ll take a look.');
  };

  return (
    <section className="band" id="reviews"><div className="wrap">
      <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Baker verdicts: {R[id].n.toLowerCase()}</h2>
      <p className="lede2">Real reviews from people who baked it, with the exact setup they used, so you can see which version wins. Every verdict earns crumbs toward your next rank in <a href="/proof-it">Proof It</a>.</p>
      {user && <JudgeCard score={me} />}
      <div className="rev">
        <form className="rform" onSubmit={submit} noValidate><h3>I baked this</h3>
          <div><b style={{ display: 'block', marginBottom: 6 }} id="pickl">Your verdict</b>
            <div className="pick" role="radiogroup" aria-labelledby="pickl">{[1, 2, 3, 4, 5].map(k => <button key={k} type="button" role="radio" aria-checked={pick === k} aria-label={`${k} star${k > 1 ? 's' : ''}`} className={k <= pick ? 'on' : ''} onClick={() => setPick(k)}>★</button>)}</div></div>
          <label className="sr" htmlFor="rname">First name (optional)</label><input id="rname" maxLength={30} value={name} onChange={e => setName(e.target.value)} placeholder="First name (optional)" autoComplete="given-name" />
          <label className="sr" htmlFor="rtext">How did it go?</label><textarea id="rtext" maxLength={600} value={text} onChange={e => setText(e.target.value)} placeholder="How did it go? Anything you’d change?" />
          <label className="mfile"><span>📷 Add a photo or video <small>(optional, up to {MEDIA.maxVideoSeconds}s)</small></span>
            <input type="file" accept={ACCEPT} onChange={e => setFile(e.target.files?.[0] || null)} />
            {file && <em>{file.name} <button type="button" className="linkish" onClick={() => setFile(null)}>remove</button></em>}</label>
          <p className="setup">Your setup is attached: {tags.join(' · ')}</p>
          <p className="earn">{dupe ? 'You already judged this exact setup. Posting again updates it, with no new crumbs. Try another texture or swap to earn more.' : `This verdict earns ${pts} crumbs: ${parts.join(', ')}${pts > 10 + (d.text.length >= 40 ? 5 : 0) + (d.sw ? 5 : 0) + (d.blend ? 5 : 0) ? ', doubled for this week’s challenge' : ''}.`}</p>
          {ready && !user ? <a className="btn main" href={`/login?next=/recipes/${id}%23reviews`} style={{ display: 'inline-flex', textDecoration: 'none' }}>Sign in to post (free)</a> : <button className="btn main" type="submit" disabled={busy === 'form'}>{busy === 'form' ? 'Posting…' : 'Post my verdict'}</button>}
          <p className="fmsg" aria-live="polite">{msg}</p>
          <p className="fine" style={{ color: 'var(--soft)' }}>Your stars, words, first name and setup are public. Your email never is. Photos and videos are checked before they appear, location data is removed, and the best may be featured on our homepage (<a href="/terms#photos">terms</a>).</p>
        </form>
        <div>
          <div className="rsum">{revs === null ? <p className="empty">Loading verdicts…</p> : n ? <><span className="big">{avg.toFixed(1)}</span><span><span className="st" style={{ color: '#c98800', fontSize: 22 }}>{starStr(avg)}</span><br />{n} verdict{n > 1 ? 's' : ''}</span></> : <p className="empty">No verdicts yet. Bake it and be the first.</p>}</div>
          <div className="rlist" style={{ marginTop: 14 }}>{(revs || []).slice(0, 10).map(x => (
            <div className="ritem" key={x.id}><div className="top"><span className="st">{starStr(x.stars)}</span><span className="who">{x.display_name || 'A baker'}</span>{x.user_id in ranks && <span className="rank">{RANKS[rankOf(ranks[x.user_id])][1]}</span>}<span className="when">{new Date(x.created_at).toLocaleDateString()}</span></div>
              <div className="cfg">{(x.tags || []).map(t => <span key={t}>{t}</span>)}</div>{x.body && <p>{x.body}</p>}
              <MediaBit m={mediaOf(x)} url={mediaOf(x) ? urls[mediaOf(x)!.path] : undefined} mine={!!user && user.id === x.user_id} signedIn={!!user}
                busy={busy === x.id} note={rmsg[x.id]} onPick={f => addTo(x, f)} onRemove={() => dropFrom(x)} onReport={() => report(x)} />
            </div>))}</div>
        </div>
      </div>
    </div></section>
  );
}

function MediaBit({ m, url, mine, signedIn, busy, note, onPick, onRemove, onReport }: {
  m: Media | null; url?: string; mine: boolean; signedIn: boolean; busy: boolean; note?: string;
  onPick: (f: File) => void; onRemove: () => void; onReport: () => void;
}) {
  const show = m && url && (m.status === 'approved' || mine);
  return (
    <div className="rmedia">
      {show && (m!.kind === 'video'
        ? <video src={url} controls playsInline preload="metadata" />
        : <a href={url} target="_blank" rel="noopener"><img src={url} alt="The baker’s photo of their bake" loading="lazy" /></a>)}
      {mine && m?.status === 'pending' && <small className="mstat">Waiting for a quick check before it’s public.</small>}
      {mine && m?.status === 'hidden' && <small className="mstat">Hidden after a check. Remove it or upload a different one.</small>}
      {mine && <div className="macts">
        <label className="linkish">{busy ? 'Working…' : m ? 'Replace photo or video' : '📷 Add photo or video'}
          <input type="file" accept={ACCEPT} hidden disabled={busy} onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) onPick(f); }} /></label>
        {m && <button type="button" className="linkish" disabled={busy} onClick={onRemove}>Remove</button>}
      </div>}
      {!mine && signedIn && m?.status === 'approved' && <button type="button" className="linkish rep" onClick={onReport}>Report this photo</button>}
      {note && <small className="mstat" aria-live="polite">{note}</small>}
    </div>
  );
}
