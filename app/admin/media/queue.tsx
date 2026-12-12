'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useUser } from '@/lib/useUser';
import { signUrls, removeMedia } from '@/lib/upload';
import { R } from '@/lib/bj';

type Row = { id: string; user_id: string; recipe: string; kind: 'photo' | 'video'; path: string; poster_path: string | null; status: string; reports: number; created_at: string; reviews: any };
const TABS = [['pending', 'Waiting'], ['approved', 'Approved'], ['hidden', 'Hidden']] as const;

export default function MediaQueue() {
  const { user, ready } = useUser();
  const [admin, setAdmin] = useState<boolean | null>(null), [tab, setTab] = useState<string>('pending');
  const [rows, setRows] = useState<Row[]>([]), [urls, setUrls] = useState<Record<string, string>>({}), [counts, setCounts] = useState<Record<string, number>>({}), [msg, setMsg] = useState('');

  useEffect(() => { if (user) supabaseBrowser().rpc('is_admin').then(({ data }: any) => setAdmin(!!data)); else if (ready) setAdmin(false); }, [user, ready]);
  const load = useCallback(async () => {
    const sb = supabaseBrowser();
    const { data } = await sb.from('review_media').select('id,user_id,recipe,kind,path,poster_path,status,reports,created_at,reviews(stars,body,display_name)').order('created_at', { ascending: false }).limit(300);
    const all = (data || []) as Row[];
    setCounts(Object.fromEntries(TABS.map(([k]) => [k, all.filter(r => r.status === k).length])));
    const list = all.filter(r => r.status === tab); setRows(list);
    setUrls(await signUrls(list.flatMap(r => r.poster_path ? [r.path, r.poster_path] : [r.path]), 1800));
  }, [tab]);
  useEffect(() => { if (admin) load(); }, [admin, load]);

  const set = async (id: string, status: string) => {
    const r = await fetch('/api/review-media/moderate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, status }) });
    setMsg(r.ok ? (status === 'approved' ? 'Approved.' : 'Hidden.') : 'Couldn’t update.'); load();
  };
  const del = async (id: string) => { try { await removeMedia(id); setMsg('Deleted.'); } catch { setMsg('Couldn’t delete.'); } load(); };

  if (!ready || admin === null) return <p className="empty">Checking…</p>;
  if (!user) return <p><a href="/login?next=/admin/media">Sign in</a> to moderate.</p>;
  if (!admin) return <p>This page is for moderators.</p>;
  return (
    <div style={{ marginTop: 18 }}>
      <div className="lvlseg" role="tablist">{TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)} style={{ padding: '8px 14px', border: 0, background: tab === k ? 'var(--butter)' : 'none', color: tab === k ? '#2a1a10' : 'inherit', font: 'inherit', fontWeight: 700, cursor: 'pointer' }}>{l} ({counts[k] || 0})</button>)}</div>
      <p className="fmsg" aria-live="polite">{msg}</p>
      {!rows.length && <p className="empty">Nothing here.</p>}
      <div className="rlist" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))' }}>{rows.map(r => {
        const rv = Array.isArray(r.reviews) ? r.reviews[0] : r.reviews;
        return (
          <div className="ritem rmedia" key={r.id}>
            {urls[r.path] ? (r.kind === 'video' ? <video src={urls[r.path] + '#t=0.5'} poster={r.poster_path ? urls[r.poster_path] : undefined} controls playsInline preload="metadata" /> : <img src={urls[r.path]} alt="Uploaded bake" />) : <p className="empty">Loading…</p>}
            <b>{R[r.recipe]?.n || r.recipe} · {'★'.repeat(rv?.stars || 0)}</b>
            <small>{rv?.display_name || 'A baker'} · {new Date(r.created_at).toLocaleString()}{r.reports ? ` · ⚠️ ${r.reports} report${r.reports > 1 ? 's' : ''}` : ''}</small>
            {rv?.body && <small>“{rv.body.slice(0, 200)}”</small>}
            <div className="macts">
              {r.status !== 'approved' && <button className="linkish" onClick={() => set(r.id, 'approved')}>✓ Approve</button>}
              {r.status !== 'hidden' && <button className="linkish" onClick={() => set(r.id, 'hidden')}>Hide</button>}
              <button className="linkish" onClick={() => del(r.id)}>Delete</button>
            </div>
          </div>);
      })}</div>
    </div>
  );
}
