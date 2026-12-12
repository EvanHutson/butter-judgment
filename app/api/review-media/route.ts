import { cleanPhoto } from '@/lib/photo';
import { revalidatePath } from 'next/cache';
import { supabaseServer, supabaseAdmin } from '@/lib/supabase/server';
import { MEDIA, sniff, scrubMp4, incomingOk } from '@/lib/media';

export const runtime = 'nodejs';
export const maxDuration = 60;
const bad = (error: string, status = 400) => Response.json({ error }, { status });

/**
 * Finishes a photo or video upload for a verdict.
 * The browser has already put the raw file in incoming/<uid>/. Here we check the caller wrote the
 * review, clean the file (photos re-encoded, which drops EXIF and GPS; videos have metadata blanked),
 * save it under m/<uid>/ and record it as pending moderation.
 */
export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return bad('Sign in first.', 401);
  let body: any; try { body = await req.json(); } catch { return bad('bad request'); }
  const reviewId = String(body.review_id || ''), path = String(body.path || '');
  if (!incomingOk(path, user.id)) return bad('bad upload');

  let admin; try { admin = supabaseAdmin(); } catch { return bad('Uploads aren’t switched on yet.', 503); }
  const store = admin.storage.from(MEDIA.bucket);
  const drop = () => store.remove([path]).catch(() => {});
  try {
    // Only the author of the review can attach to it.
    const { data: rev } = await admin.from('reviews').select('id,user_id,recipe').eq('id', reviewId).maybeSingle();
    if (!rev || rev.user_id !== user.id) return bad('You can only add a photo or video to your own verdict.', 403);

    const { count: have } = await admin.from('review_media').select('id', { count: 'exact', head: true }).eq('review_id', rev.id);
    if ((have || 0) >= MEDIA.perReview) return bad(`A verdict can have up to ${MEDIA.perReview} photos or videos. Remove one to add another.`);
    const since = new Date(Date.now() - 864e5).toISOString();
    const { count } = await admin.from('review_media').select('id', { count: 'exact', head: true }).eq('user_id', user.id).gte('created_at', since);
    if ((count || 0) >= MEDIA.dailyUploads) return bad(`That’s ${MEDIA.dailyUploads} uploads today. Try again tomorrow.`, 429);

    const { data: blob, error: dlErr } = await store.download(path);
    if (dlErr || !blob) return bad('Upload not found. Try again.');
    const raw = new Uint8Array(await blob.arrayBuffer());
    const kind = sniff(raw);

    let out: Buffer | Uint8Array, ext: string, type: string, width: number | null = null, height: number | null = null, seconds: number | null = null;
    if (kind === 'jpeg' || kind === 'png' || kind === 'webp') {
      if (raw.length > MEDIA.maxPhotoBytes) return bad('That photo is too big (15 MB max).');
      let c; try { c = await cleanPhoto(raw); } catch { return bad('That photo couldn’t be read. Try a JPEG or PNG.'); }
      out = c.data; ext = 'webp'; type = 'image/webp'; width = c.width; height = c.height;
    } else if (kind === 'mp4') {
      if (raw.length > MEDIA.maxVideoBytes) return bad('That video is too big (25 MB max).');
      let r; try { r = scrubMp4(raw); } catch { return bad('That video file couldn’t be read. Try an MP4 or MOV.'); }
      if (r.seconds > MEDIA.maxVideoSeconds + 0.5) return bad(`Keep videos to ${MEDIA.maxVideoSeconds} seconds or less.`);
      out = raw; ext = 'mp4'; type = 'video/mp4'; seconds = Math.round(r.seconds * 10) / 10;
    } else if (kind === 'heif') {
      return bad('HEIC photos can’t be read here. Choose “Most compatible” in your camera settings, or pick a JPEG.');
    } else return bad('Pick a JPEG, PNG or WebP photo, or an MP4/MOV video.');

    const dest = `m/${user.id}/${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await store.upload(dest, out, { contentType: type, upsert: false, cacheControl: '31536000' });
    if (upErr) return bad('Couldn’t save it just now. Try again.', 500);

    const { data: row, error: insErr } = await admin.from('review_media').insert({
      review_id: rev.id, user_id: user.id, recipe: rev.recipe, kind: ext === 'mp4' ? 'video' : 'photo', path: dest, width, height, seconds,
    }).select('id,kind,path,status').single();
    if (insErr) { await store.remove([dest]); return bad(/at most/.test(insErr.message) ? `A verdict can have up to ${MEDIA.perReview} photos or videos.` : 'Couldn’t save it just now. Try again.', 500); }
    return Response.json({ ok: true, media: row });
  } finally { await drop(); }
}

/** Removes a photo or video. The author or an admin only. */
export async function DELETE(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return bad('Sign in first.', 401);
  const id = new URL(req.url).searchParams.get('id') || '';
  let admin; try { admin = supabaseAdmin(); } catch { return bad('unavailable', 503); }
  const { data: m } = await admin.from('review_media').select('id,user_id,path,status').eq('id', id).maybeSingle();
  if (!m) return bad('not found', 404);
  const { data: isAdmin } = await sb.rpc('is_admin');
  if (m.user_id !== user.id && !isAdmin) return bad('You can only remove your own.', 403);
  await admin.from('review_media').delete().eq('id', m.id);
  await admin.storage.from(MEDIA.bucket).remove([m.path]);
  if (m.status === 'approved') revalidatePath('/');
  return Response.json({ ok: true });
}
