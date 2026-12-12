'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { MEDIA } from '@/lib/media';
import { attachMedia, removeMedia } from '@/lib/upload';
import Lightbox, { type Slide } from './Lightbox';

let adminCheck: Promise<boolean> | null = null;
const amAdmin = () => (adminCheck ||= Promise.resolve(supabaseBrowser().rpc('is_admin')).then(({ data }: any) => !!data).catch(() => false));

export type Media = { id: string; review_id?: string; kind: 'photo' | 'video'; path: string; poster_path?: string | null; status: 'pending' | 'approved' | 'hidden'; created_at?: string };
export const ACCEPT = MEDIA.acceptPhoto + ',' + MEDIA.acceptVideo;
export const mediaList = (v: Media | Media[] | null | undefined): Media[] =>
  (Array.isArray(v) ? v : v ? [v] : []).slice().sort((a, b) => (a.created_at || '').localeCompare(b.created_at || ''));
const isVideo = (f: File) => f.type.startsWith('video') || /\.(mp4|mov)$/i.test(f.name);

/** Uploads several files to one verdict, one at a time. Returns a short summary line. */
export async function uploadAll(reviewId: string, userId: string, files: File[], room: number) {
  const take = files.slice(0, Math.max(0, room)); let ok = 0; const errs: string[] = [];
  for (const f of take) { try { await attachMedia(reviewId, userId, f); ok++; } catch (e: any) { errs.push(`${f.name}: ${e.message}`); } }
  const skipped = files.length - take.length;
  let note = ok ? `${ok} ${ok > 1 ? 'files' : 'file'} uploaded. ${ok > 1 ? 'They' : 'It'} will show once we’ve had a quick look.` : '';
  if (errs.length) note += (note ? ' ' : '') + errs.join(' ');
  if (skipped) note += ` ${skipped} not added: the limit is ${MEDIA.perReview} per verdict.`;
  return note.trim();
}

/** The photos and videos on one verdict. The author can add, and remove; others can report. */
export default function ReviewMedia({ reviewId, mine, userId, items, urls, onChange, caption }: {
  reviewId: string; mine: boolean; userId?: string | null; items: Media[]; urls: Record<string, string>; onChange: () => void; caption?: string;
}) {
  const [busy, setBusy] = useState(false), [note, setNote] = useState(''), [open, setOpen] = useState(-1), [admin, setAdmin] = useState(false);
  useEffect(() => { if (userId) amAdmin().then(setAdmin); }, [userId]);
  const visible = items.filter(m => urls[m.path] && (m.status === 'approved' || mine));
  const room = MEDIA.perReview - items.length;
  const add = async (files: File[]) => {
    if (!mine || !userId || !files.length) return; // the server and database refuse anyone else too
    setBusy(true); setNote(`Uploading ${files.length > 1 ? files.length + ' files' : isVideo(files[0]) ? 'your video' : 'your photo'}…`);
    setNote(await uploadAll(reviewId, userId, files, room)); setBusy(false); onChange();
  };
  const remove = async (m: Media) => { setBusy(true); try { await removeMedia(m.id); setNote('Removed.'); } catch (e: any) { setNote(e.message); } setBusy(false); onChange(); };
  const report = async (m: Media) => {
    if (!userId) return;
    const { error } = await supabaseBrowser().from('media_reports').insert({ media_id: m.id, user_id: userId });
    setNote(error && !/duplicate/i.test(error.message) ? 'Couldn’t report just now.' : 'Thanks. We’ll take a look.');
  };
  const moderate = async (m: Media, status: 'approved' | 'hidden') => {
    setBusy(true);
    const r = await fetch('/api/review-media/moderate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: m.id, status }) });
    setNote(r.ok ? (status === 'approved' ? 'Approved. It’s public now.' : 'Hidden.') : 'Couldn’t update.'); setBusy(false); onChange();
  };
  const slides: Slide[] = visible.map(m => ({ key: m.id, kind: m.kind, url: urls[m.path], poster: m.poster_path ? urls[m.poster_path] : undefined, alt: 'The baker’s photo of their bake', caption }));
  if (!visible.length && !mine) return null;
  return (
    <div className="rmedia">
      {!!visible.length && <div className="mgrid">{visible.map((m, k) => (
        <figure key={m.id}>
          <button type="button" className="mthumb" aria-label={`Open ${m.kind} ${k + 1} of ${visible.length}`} onClick={() => setOpen(k)}>
            {m.kind === 'video'
              ? (m.poster_path && urls[m.poster_path] ? <img src={urls[m.poster_path]} alt="" loading="lazy" /> : <video src={urls[m.path] + '#t=0.5'} muted playsInline preload="metadata" tabIndex={-1} />)
              : <img src={urls[m.path]} alt="The baker’s photo of their bake" loading="lazy" />}
            {m.kind === 'video' && <i className="play" aria-hidden="true">▶</i>}
          </button>
          {mine && m.status === 'pending' && <figcaption>🔒 Only you can see this until it’s approved</figcaption>}
          {mine && m.status === 'hidden' && <figcaption>Not approved, so only you can see it</figcaption>}
          {admin && m.status !== 'approved' && <button type="button" className="linkish" disabled={busy} onClick={() => moderate(m, 'approved')}>✓ Approve</button>}
          {admin && m.status === 'approved' && <button type="button" className="linkish" disabled={busy} onClick={() => moderate(m, 'hidden')}>Hide</button>}
          {mine && <button type="button" className="linkish" disabled={busy} onClick={() => remove(m)}>Remove</button>}
          {!mine && userId && m.status === 'approved' && <button type="button" className="linkish rep" onClick={() => report(m)}>Report</button>}
        </figure>))}</div>}
      {mine && room > 0 && <label className="addmedia">{busy ? 'Working…' : `📷 Add photos or videos (${items.length}/${MEDIA.perReview})`}
        <input type="file" accept={ACCEPT} multiple hidden disabled={busy} onChange={e => { const f = [...(e.target.files || [])]; e.target.value = ''; add(f); }} /></label>}
      {note && <small className="mstat" aria-live="polite">{note}</small>}
      {open >= 0 && <Lightbox slides={slides} start={open} onClose={() => setOpen(-1)} />}
    </div>
  );
}
