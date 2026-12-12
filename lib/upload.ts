'use client';
import { supabaseBrowser } from './supabase/client';
import { MEDIA } from './media';

type Prepared = { blob: Blob; ext: string; type: string; poster?: Blob | null };

/** Grabs a frame about a second in (or 10% in for short clips) as a JPEG preview. Null if the browser can't. */
function videoPoster(file: File): Promise<Blob | null> {
  return new Promise(res => {
    const v = document.createElement('video'), url = URL.createObjectURL(file); let done = false;
    const end = (b: Blob | null) => { if (done) return; done = true; URL.revokeObjectURL(url); v.removeAttribute('src'); v.load(); res(b); };
    v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.onloadedmetadata = () => { v.currentTime = Math.min(1, (v.duration || 1) * 0.1); };
    v.onseeked = () => {
      try {
        const k = Math.min(1, 1600 / Math.max(v.videoWidth, v.videoHeight));
        const c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
        if (!c.width || !c.height) return end(null);
        c.getContext('2d')!.drawImage(v, 0, 0, c.width, c.height);
        c.toBlob(b => end(b), 'image/jpeg', 0.85);
      } catch { end(null); }
    };
    v.onerror = () => end(null); setTimeout(() => end(null), 10000);
    v.src = url;
  });
}

function videoSeconds(file: File): Promise<number> {
  return new Promise(res => {
    const v = document.createElement('video'), url = URL.createObjectURL(file);
    const done = (n: number) => { URL.revokeObjectURL(url); res(n); };
    v.preload = 'metadata'; v.onloadedmetadata = () => done(v.duration); v.onerror = () => done(NaN); v.src = url;
    setTimeout(() => done(NaN), 8000);
  });
}

/** Shrinks photos in the browser (which also drops their EXIF) and checks videos before they upload. */
export async function prepare(file: File): Promise<Prepared> {
  if (file.type.startsWith('video/') || /\.(mp4|mov)$/i.test(file.name)) {
    if (file.size > MEDIA.maxVideoBytes) throw new Error('That video is over 25 MB. Trim it or record a shorter clip.');
    const s = await videoSeconds(file);
    if (s > MEDIA.maxVideoSeconds + 0.5) throw new Error(`Keep videos to ${MEDIA.maxVideoSeconds} seconds or less.`);
    const mov = /quicktime/.test(file.type) || /\.mov$/i.test(file.name);
    return { blob: file, ext: mov ? 'mov' : 'mp4', type: mov ? 'video/quicktime' : 'video/mp4', poster: await videoPoster(file) };
  }
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' } as ImageBitmapOptions);
    const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height); bmp.close?.();
    const blob = await new Promise<Blob | null>(r => c.toBlob(r, 'image/jpeg', 0.88));
    if (blob) return { blob, ext: 'jpg', type: 'image/jpeg' };
  } catch { /* fall through: the server still re-encodes */ }
  if (file.size > MEDIA.maxPhotoBytes) throw new Error('That photo is over 15 MB.');
  const t = file.type === 'image/png' ? ['png', 'image/png'] : file.type === 'image/webp' ? ['webp', 'image/webp'] : file.type === 'image/jpeg' ? ['jpg', 'image/jpeg'] : null;
  if (!t) throw new Error('This browser can’t read that photo. Try a JPEG or PNG.');
  return { blob: file, ext: t[0], type: t[1] };
}

/** Uploads a photo or video and attaches it to the signed-in baker's own verdict. */
export async function attachMedia(reviewId: string, userId: string, file: File) {
  const p = await prepare(file);
  const path = `incoming/${userId}/${crypto.randomUUID()}.${p.ext}`;
  const { error } = await supabaseBrowser().storage.from(MEDIA.bucket).upload(path, p.blob, { contentType: p.type, upsert: false });
  if (error) throw new Error(/size|large/i.test(error.message) ? 'That file is too big.' : 'Upload failed. Check your connection and try again.');
  let poster_path: string | null = null;
  if (p.poster) {
    const pp = `incoming/${userId}/${crypto.randomUUID()}.jpg`;
    if (!(await supabaseBrowser().storage.from(MEDIA.bucket).upload(pp, p.poster, { contentType: 'image/jpeg', upsert: false })).error) poster_path = pp;
  }
  const r = await fetch('/api/review-media', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ review_id: reviewId, path, poster_path }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Upload failed. Try again.');
  return j.media as { id: string; kind: 'photo' | 'video'; path: string; status: string };
}

export async function removeMedia(id: string) {
  const r = await fetch('/api/review-media?id=' + encodeURIComponent(id), { method: 'DELETE' });
  if (!r.ok) throw new Error('Couldn’t remove it just now.');
}

export async function signUrls(paths: string[], seconds = 3600): Promise<Record<string, string>> {
  if (!paths.length) return {};
  const { data } = await supabaseBrowser().storage.from(MEDIA.bucket).createSignedUrls(paths, seconds);
  return Object.fromEntries((data || []).filter((d: any) => d.signedUrl).map((d: any) => [d.path, d.signedUrl]));
}
