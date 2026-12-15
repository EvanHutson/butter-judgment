'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { R } from '@/lib/bj';
import { setupTags, swSig } from '@/lib/bj';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useUser } from '@/lib/useUser';
import { RANKS, BADGES, rankOf, pointsFor, type Score } from '@/lib/game';
import { MEDIA } from '@/lib/media';
import { signUrls } from '@/lib/upload';
import ReviewMedia, { ACCEPT, mediaList, uploadAll, type Media } from './ReviewMedia';
import { snapshot, extraLine, mostLoved } from '@/lib/reviewSettings';
import type { Prefs } from '@/lib/prefs';

type Rev = { id: string; user_id: string; recipe: string; setup_key: string; style: string; used_swap: boolean; used_blend: boolean; stars: number; body: string; tags: string[]; display_name: string | null; created_at: string; baked_on?: string; settings?: any; review_media?: Media | Media[] | null };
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

const todayLocal = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const dayStr = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

export default function Reviews({ id, c, prefs, onTry }: { id: string; c: any; prefs: Prefs; onTry?: (state: any) => void }) {
  const { user, ready } = useUser();
  const [revs, setRevs] = useState<Rev[] | null>(null);
  const [ranks, setRanks] = useState<Record<string, number>>({});
  const [me, setMe] = useState<Score | null>(null);
  const [chal, setChal] = useState<{ recipe: string; needs_swap: boolean } | null>(null);
  const [pick, setPick] = useState(0), [name, setName] = useState(''), [text, setText] = useState(''), [msg, setMsg] = useState('');
  const [baked, setBaked] = useState(todayLocal), [sum, setSum] = useState<{ avg_stars: number; review_count: number; verdict_count: number } | null>(null), [loved, setLoved] = useState<any>(null);
  const [files, setFiles] = useState<File[]>([]), [busy, setBusy] = useState(''), [urls, setUrls] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const sb = supabaseBrowser();
    const today = new Date().toISOString().slice(0, 10);
    const [{ data: rv }, { data: ch }, { data: rt }, { data: tx }] = await Promise.all([
      sb.from('reviews').select('*,review_media(id,kind,path,poster_path,status,created_at)').eq('recipe', id).order('created_at', { ascending: false }).limit(40),
      sb.from('challenges').select('recipe,needs_swap').lte('starts_on', today).gte('ends_on', today).limit(1),
      sb.from('recipe_ratings').select('avg_stars,review_count,verdict_count').eq('recipe', id).maybeSingle(),
      sb.from('texture_ratings').select('texture,tk,avg_stars,accounts').eq('recipe', id),
    ]);
    const list = (rv || []) as Rev[]; setRevs(list); setChal(ch?.[0] || null);
    setSum(rt ? { avg_stars: Number((rt as any).avg_stars), review_count: (rt as any).review_count, verdict_count: (rt as any).verdict_count ?? (rt as any).review_count } : null);
    setLoved(mostLoved((tx || []) as any[]));
    signUrls(list.flatMap(x => mediaList(x.review_media)).flatMap(m => m.poster_path ? [m.path, m.poster_path] : [m.path])).then(setUrls);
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
  const n = sum?.review_count || 0, avg = sum?.avg_stars || 0, nv = sum?.verdict_count || n;
  const snapLine = extraLine(snapshot(id, c, prefs));
  const mine = user ? (revs || []).filter(x => x.user_id === user.id) : [];
  const bakeNo = (x: Rev) => { const m = (revs || []).filter(y => y.user_id === x.user_id).sort((a, b) => a.created_at.localeCompare(b.created_at)); return m.length > 1 ? m.indexOf(x) + 1 : 0; };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pick) { setMsg('Pick your star rating first.'); return; }
    if (!user) { setMsg('Sign in (free, no password) to post your verdict.'); return; }
    const before = me?.crumbs || 0;
    setBusy('form');
    const day = baked && baked <= todayLocal() ? baked : todayLocal();
    const { data: saved, error } = await supabaseBrowser().from('reviews').insert({
      user_id: user.id, recipe: id, setup_key: key, style: c.s.style, used_swap: d.sw, used_blend: d.blend,
      stars: pick, body: d.text.slice(0, 600), tags: tags.slice(0, 8), display_name: name.trim().slice(0, 30) || '',
      settings: snapshot(id, c, prefs), baked_on: day,
    }).select('id').single();
    if (error) {
      setBusy('');
      setMsg(/this recipe/i.test(error.message) ? 'That’s 4 verdicts on this recipe today. Post your next bake tomorrow.'
        : /daily/i.test(error.message) ? 'You’ve posted a lot of verdicts today. Come back tomorrow for more.'
        : /limit/i.test(error.message) ? 'You’ve reached the verdict limit. Delete an old one from your account page to post more.'
        : /bake date/i.test(error.message) ? 'Pick a bake date within the last year.'
        : 'Couldn’t post just now. Try again in a moment.');
      return;
    }
    const { data: sc } = await supabaseBrowser().from('judge_scores').select('*').eq('user_id', user.id).maybeSingle();
    const after = (sc as Score | null)?.crumbs || 0;
    let note = rankOf(after) > rankOf(before) ? `Verdict posted. You ranked up to ${RANKS[rankOf(after)][1]}! ${RANKS[rankOf(after)][3]}.` : after > before ? 'Verdict posted. Crumbs added, thanks for judging!' : 'Verdict posted and added to your bake history.';
    if (files.length && saved?.id) {
      setMsg('Verdict posted. Uploading…');
      note += ' ' + await uploadAll(saved.id, user.id, files, MEDIA.perReview);
    }
    setMsg(note); setBusy('');
    setText(''); setPick(0); setFiles([]); setBaked(todayLocal()); load();
  };

  return (
    <section className="band" id="reviews"><div className="wrap">
      <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Baker verdicts: {R[id].n.toLowerCase()}</h2>
      <p className="lede2">Real reviews from people who baked it, with the exact setup they used, so you can see which version wins. Every verdict earns crumbs toward your next rank in <a href="/proof-it">Proof It</a>.</p>
      {user && <JudgeCard score={me} />}
      <div className="rev">
        <form className="rform" onSubmit={submit} noValidate><h3>{mine.length ? 'I baked it again' : 'I baked this'}</h3>
          {mine.length > 0 && <p className="fine" style={{ margin: '-4px 0 8px' }}>Made it again, or tried new settings? Post a new verdict for each bake. Your earlier {mine.length > 1 ? `${mine.length} verdicts stay` : 'verdict stays'} in your history.</p>}
          <div><b style={{ display: 'block', marginBottom: 6 }} id="pickl">Your verdict</b>
            <div className="pick" role="radiogroup" aria-labelledby="pickl">{[1, 2, 3, 4, 5].map(k => <button key={k} type="button" role="radio" aria-checked={pick === k} aria-label={`${k} star${k > 1 ? 's' : ''}`} className={k <= pick ? 'on' : ''} onClick={() => setPick(k)}>★</button>)}</div></div>
          <label className="sr" htmlFor="rname">First name (optional)</label><input id="rname" maxLength={30} value={name} onChange={e => setName(e.target.value)} placeholder="First name (optional)" autoComplete="given-name" />
          <label className="sr" htmlFor="rtext">How did it go?</label><textarea id="rtext" maxLength={600} value={text} onChange={e => setText(e.target.value)} placeholder="How did it go? Anything you’d change?" />
          <label className="mfile"><span>📷 Add photos or videos <small>(optional, up to {MEDIA.perReview}; videos up to {MEDIA.maxVideoSeconds}s)</small></span>
            <input type="file" accept={ACCEPT} multiple onChange={e => setFiles([...(e.target.files || [])].slice(0, MEDIA.perReview))} />
            {!!files.length && <em>{files.map(f => f.name).join(', ')} <button type="button" className="linkish" onClick={() => setFiles([])}>clear</button></em>}</label>
          <label className="bdate"><span>Baked on</span><input type="date" value={baked} max={todayLocal()} onChange={e => setBaked(e.target.value)} /></label>
          <p className="setup">Your exact settings are saved with it: {tags.join(' · ')}{snapLine ? ' · ' + snapLine : ''}</p>
          <p className="earn">{dupe ? 'You’ve judged this setup before. This bake gets its own verdict and date, but crumbs only come from your first verdict on each setup. Try another texture or swap to earn more.' : `This verdict earns ${pts} crumbs: ${parts.join(', ')}${pts > 10 + (d.text.length >= 40 ? 5 : 0) + (d.sw ? 5 : 0) + (d.blend ? 5 : 0) ? ', doubled for this week’s challenge' : ''}.`}</p>
          {ready && !user ? <a className="btn main" href={`/login?next=/recipes/${id}%23reviews`} style={{ display: 'inline-flex', textDecoration: 'none' }}>Sign in to post (free)</a> : <button className="btn main" type="submit" disabled={busy === 'form'}>{busy === 'form' ? 'Posting…' : 'Post my verdict'}</button>}
          <p className="fmsg" aria-live="polite">{msg}</p>
          <p className="fine" style={{ color: 'var(--soft)' }}>Your stars, words, first name and setup are public. Your email never is. Photos and videos are checked before they appear, location data is removed, and the best may be featured on our homepage (<a href="/terms#photos">terms</a>).</p>
        </form>
        <div>
          <div className="rsum">{revs === null ? <p className="empty">Loading verdicts…</p> : n ? <><span className="big">{avg.toFixed(1)}</span><span><span className="st" style={{ color: '#c98800', fontSize: 22 }}>{starStr(avg)}</span><br />{n} baker{n > 1 ? 's' : ''}{nv > n ? `, ${nv} verdicts` : ''}</span></> : <p className="empty">No verdicts yet. Bake it and be the first.</p>}</div>
          {loved && <p className="loved">💛 <b>Bakers’ favorite so far:</b> {loved.texture}, {Number(loved.avg_stars).toFixed(1)}★ from {loved.accounts} bakers.{onTry && !String(loved.tk).startsWith('cc:') && <> <button type="button" className="linkish" onClick={() => onTry({ style: loved.tk })}>Try it</button></>}</p>}
          {ready && !user && n > 0 && <p className="mhint">Posted one of these? <a href={`/login?next=/recipes/${id}%23reviews`}>Sign in</a> to add photos or videos to it.</p>}
          <div className="rlist" style={{ marginTop: 14 }}>{(revs || []).slice(0, 10).map(x => (
            <div className="ritem" key={x.id}><div className="top"><span className="st">{starStr(x.stars)}</span><span className="who">{x.display_name || 'A baker'}</span>{x.user_id in ranks && <span className="rank">{RANKS[rankOf(ranks[x.user_id])][1]}</span>}<span className="when">{bakeNo(x) ? `Bake ${bakeNo(x)} · ` : ''}{x.baked_on ? dayStr(x.baked_on) : new Date(x.created_at).toLocaleDateString()}</span></div>
              <div className="cfg">{(x.tags || []).map(t => <span key={t}>{t}</span>)}</div>
              {(extraLine(x.settings) || (onTry && x.settings?.state)) && <p className="cfg2">{extraLine(x.settings)}{onTry && x.settings?.state && <> <button type="button" className="linkish" onClick={() => onTry(x.settings.state)}>Use these settings</button></>}</p>}
              {x.body && <p>{x.body}</p>}
              <ReviewMedia caption={`${x.display_name || 'A baker'} · ${starStr(x.stars)}`} reviewId={x.id} mine={!!user && user.id === x.user_id} userId={user?.id} items={mediaList(x.review_media)} urls={urls} onChange={load} />
            </div>))}</div>
        </div>
      </div>
    </div></section>
  );
}

