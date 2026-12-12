// Photo and video verdicts: limits, file checks, video metadata scrubbing and the homepage showcase pick.
// Pure functions only, so they run in the API route, on the server page and in tests.

export const MEDIA = {
  bucket: 'review-media',
  maxPhotoBytes: 15 * 1024 * 1024, // raw upload; the server re-encodes to ~300 KB WebP
  maxVideoBytes: 25 * 1024 * 1024,
  maxVideoSeconds: 30,
  photoEdge: 1600, // longest side after re-encoding
  perReview: 4,
  dailyUploads: 20, // per account
  acceptPhoto: 'image/jpeg,image/png,image/webp,image/heic,image/heif',
  acceptVideo: 'video/mp4,video/quicktime',
};

/** Homepage showcase rules. Override with SHOWCASE_MIN_ACCOUNTS / SHOWCASE_MIN_RECIPES / SHOWCASE_MIN_STARS in Vercel. */
export function showcaseRules(env: Record<string, string | undefined> = {}) {
  const n = (v: string | undefined, d: number) => { const x = parseInt(v || '', 10); return Number.isFinite(x) && x > 0 ? x : d; };
  return {
    minAccounts: n(env.SHOWCASE_MIN_ACCOUNTS, 10),
    minRecipes: n(env.SHOWCASE_MIN_RECIPES, 3),
    minStars: Math.min(5, n(env.SHOWCASE_MIN_STARS, 4)),
    max: 12,
  };
}

export type ShowItem = { id: string; user_id: string; recipe: string; kind: 'photo' | 'video'; path: string; poster_path?: string | null; created_at: string; stars: number; body: string; display_name: string | null };

/**
 * Picks what the homepage carousel shows, or null to keep it hidden.
 * Only approved items with enough stars count. The carousel appears once those come from
 * minAccounts different accounts across minRecipes different recipes. Each account gets one
 * slot (their newest), and recipes are interleaved so one bake doesn't fill the strip.
 */
export function pickShowcase(items: ShowItem[], rules = showcaseRules()): ShowItem[] | null {
  const ok = items.filter(x => x.stars >= rules.minStars).sort((a, b) => b.created_at.localeCompare(a.created_at));
  const perUser = new Map<string, ShowItem>();
  for (const x of ok) if (!perUser.has(x.user_id)) perUser.set(x.user_id, x);
  const one = [...perUser.values()];
  if (one.length < rules.minAccounts) return null;
  if (new Set(ok.map(x => x.recipe)).size < rules.minRecipes) return null;
  // Round-robin by recipe, newest first within each recipe.
  const byRecipe = new Map<string, ShowItem[]>();
  for (const x of one) byRecipe.set(x.recipe, [...(byRecipe.get(x.recipe) || []), x]);
  const queues = [...byRecipe.values()], out: ShowItem[] = [];
  while (out.length < rules.max && queues.some(q => q.length)) for (const q of queues) { const x = q.shift(); if (x && out.length < rules.max) out.push(x); }
  return out;
}

/** What the uploaded bytes really are, regardless of the name or type the browser claimed. */
export function sniff(b: Uint8Array): 'jpeg' | 'png' | 'webp' | 'heif' | 'mp4' | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  const s = (o: number, n: number) => String.fromCharCode(...b.subarray(o, o + n));
  if (s(0, 4) === 'RIFF' && s(8, 4) === 'WEBP') return 'webp';
  if (s(4, 4) === 'ftyp') {
    const brand = s(8, 4);
    if (/^(heic|heix|hevc|heim|heis|mif1|msf1|avif)$/.test(brand)) return 'heif';
    return 'mp4'; // isom, mp41, mp42, qt, M4V, 3gp…
  }
  return null;
}

const CONTAINERS = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl', 'edts', 'dinf']);
const STRIP = new Set(['udta', 'meta', 'uuid', 'XMP_']);

/**
 * Blanks the metadata in an MP4/MOV file in place: every udta, meta, uuid and XMP box (anywhere
 * in the file) becomes a 'free' box of the same size filled with zeros. That removes GPS location,
 * device names and dates while leaving every byte offset, and so playback, untouched.
 * Returns the duration in seconds, or throws if the file isn't a well-formed MP4/MOV.
 */
export function scrubMp4(b: Uint8Array): { seconds: number; stripped: number } {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  let seconds = -1, stripped = 0, sawMoov = false;
  const type = (o: number) => String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);
  const walk = (start: number, end: number, depth: number) => {
    if (depth > 12) throw new Error('nested too deep');
    let o = start;
    while (o + 8 <= end) {
      let size = v.getUint32(o), head = 8;
      const t = type(o + 4);
      if (size === 1) {
        if (o + 16 > end) throw new Error('bad box');
        const big = v.getBigUint64(o + 8);
        if (big > BigInt(end - o)) throw new Error('bad box');
        size = Number(big); head = 16;
      } else if (size === 0) size = end - o;
      if (size < head || o + size > end) throw new Error('bad box');
      if (STRIP.has(t)) {
        b.set([0x66, 0x72, 0x65, 0x65], o + 4); // 'free'
        b.fill(0, o + head, o + size);
        stripped++;
      } else if (t === 'mvhd' && depth === 1) {
        const ver = b[o + head];
        const ts = ver === 1 ? v.getUint32(o + head + 20) : v.getUint32(o + head + 12);
        const dur = ver === 1 ? Number(v.getBigUint64(o + head + 24)) : v.getUint32(o + head + 16);
        if (ts > 0) seconds = dur / ts;
      } else if (CONTAINERS.has(t)) {
        if (t === 'moov') sawMoov = true;
        walk(o + head, o + size, depth + 1);
      }
      o += size;
    }
  };
  if (type(4) !== 'ftyp') throw new Error('not an mp4');
  walk(0, b.length, 0);
  if (!sawMoov || seconds < 0) throw new Error('no movie header');
  return { seconds, stripped };
}

/** Raw uploads must live in the uploader's own incoming folder. */
export const incomingOk = (path: string, uid: string) =>
  typeof path === 'string' && path.startsWith(`incoming/${uid}/`) && /^incoming\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp|mp4|mov)$/.test(path);
