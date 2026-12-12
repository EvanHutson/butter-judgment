import { describe, it, expect } from 'vitest';
import { pickShowcase, showcaseRules, sniff, scrubMp4, incomingOk } from '../lib/media';

// --- tiny MP4 builder -------------------------------------------------------
const box = (type, ...kids) => {
  const body = kids.reduce((a, k) => a + k.length, 0), out = new Uint8Array(8 + body);
  new DataView(out.buffer).setUint32(0, 8 + body); out.set([...type].map(c => c.charCodeAt(0)), 4);
  let o = 8; for (const k of kids) { out.set(k, o); o += k.length; } return out;
};
const bytes = (...n) => new Uint8Array(n);
const mvhd = (timescale, duration) => { const b = new Uint8Array(100); const v = new DataView(b.buffer); v.setUint32(12, timescale); v.setUint32(16, duration); return box('mvhd', b); };
const text = s => new TextEncoder().encode(s);
const GPS = '+40.7128-074.0060/';
const movie = secs => {
  const ftyp = box('ftyp', text('qt  '), bytes(0, 0, 0, 0));
  const udta = box('udta', box('©xyz', text(GPS)));
  const meta = box('meta', text('com.apple.quicktime.location.ISO6709' + GPS));
  const trak = box('trak', box('tkhd', new Uint8Array(84)), box('udta', text('iPhone 17 Pro')));
  const moov = box('moov', mvhd(600, secs * 600), trak, udta, meta);
  const mdat = box('mdat', new Uint8Array(64).fill(7));
  const all = new Uint8Array(ftyp.length + moov.length + mdat.length);
  all.set(ftyp, 0); all.set(moov, ftyp.length); all.set(mdat, ftyp.length + moov.length); return all;
};
const has = (b, s) => Buffer.from(b).includes(Buffer.from(s));

describe('video metadata scrubbing', () => {
  it('blanks location and device boxes and reads the duration', () => {
    const f = movie(12), before = f.length, mdatAt = Buffer.from(f).indexOf('mdat');
    expect(has(f, GPS)).toBe(true);
    const r = scrubMp4(f);
    expect(r.seconds).toBe(12);
    expect(r.stripped).toBe(3);
    expect(has(f, GPS)).toBe(false);
    expect(has(f, 'iPhone')).toBe(false);
    expect(has(f, 'ISO6709')).toBe(false);
    // Same length and the media data didn't move, so playback offsets still line up.
    expect(f.length).toBe(before);
    expect(Buffer.from(f).indexOf('mdat')).toBe(mdatAt);
    expect(f.subarray(mdatAt + 4, mdatAt + 68).every(x => x === 7)).toBe(true);
  });
  it('reports long videos so the server can refuse them', () => { expect(scrubMp4(movie(95)).seconds).toBe(95); });
  it('rejects files that are not MP4/MOV or are truncated', () => {
    expect(() => scrubMp4(text('not a video at all, honest'))).toThrow();
    const f = movie(5); expect(() => scrubMp4(f.subarray(0, f.length - 30))).toThrow();
    expect(() => scrubMp4(box('ftyp', text('isom')))).toThrow(); // no moov
  });
});

describe('file sniffing ignores the claimed type', () => {
  it('spots each format by its bytes', () => {
    expect(sniff(bytes(0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0))).toBe('jpeg');
    expect(sniff(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0))).toBe('png');
    expect(sniff(text('RIFF\0\0\0\0WEBPVP8 '))).toBe('webp');
    expect(sniff(box('ftyp', text('heic'), bytes(0, 0, 0, 0)))).toBe('heif');
    expect(sniff(movie(3))).toBe('mp4');
    expect(sniff(text('<svg xmlns="http://www.w3.org/2000/svg">'))).toBe(null);
    expect(sniff(text('GIF89a......'))).toBe(null);
  });
});

describe('uploads stay in the uploader’s own folder', () => {
  const me = '5a98e0f7-22a7-45f3-8723-e4f9726ccb8f', them = '11111111-2222-3333-4444-555555555555', f = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
  it('accepts only incoming/<my id>/<uuid>.<ext>', () => {
    expect(incomingOk(`incoming/${me}/${f}.jpg`, me)).toBe(true);
    expect(incomingOk(`incoming/${me}/${f}.mov`, me)).toBe(true);
    expect(incomingOk(`incoming/${them}/${f}.jpg`, me)).toBe(false);
    expect(incomingOk(`m/${me}/${f}.webp`, me)).toBe(false);
    expect(incomingOk(`incoming/${me}/../${them}/${f}.jpg`, me)).toBe(false);
    expect(incomingOk(`incoming/${me}/${f}.svg`, me)).toBe(false);
  });
});

describe('homepage showcase', () => {
  const R = ['brownies', 'pizza-dough', 'banana-bread', 'muffins'];
  const item = (u, recipe, stars = 5, day = 1) => ({ id: `${u}-${recipe}-${day}`, user_id: 'u' + u, recipe, kind: 'photo', path: 'p', created_at: `2026-12-${String(day).padStart(2, '0')}T00:00:00Z`, stars, body: '', display_name: null });
  const rules = showcaseRules({});
  it('defaults to 10 accounts, 3 recipes, 4 stars and up', () => {
    expect(rules).toMatchObject({ minAccounts: 10, minRecipes: 3, minStars: 4 });
    expect(showcaseRules({ SHOWCASE_MIN_ACCOUNTS: '6', SHOWCASE_MIN_STARS: '9' })).toMatchObject({ minAccounts: 6, minStars: 5 });
    expect(showcaseRules({ SHOWCASE_MIN_ACCOUNTS: 'lots' }).minAccounts).toBe(10);
  });
  it('stays hidden until 10 different accounts have one', () => {
    const nine = Array.from({ length: 9 }, (_, i) => item(i, R[i % 3]));
    expect(pickShowcase(nine, rules)).toBe(null);
    // Extra photos from the same people don't count.
    expect(pickShowcase([...nine, ...nine.map(x => ({ ...x, id: x.id + 'b', recipe: 'muffins' }))], rules)).toBe(null);
    expect(pickShowcase([...nine, item(9, 'brownies')], rules)).toHaveLength(10);
  });
  it('ignores verdicts under 4 stars', () => {
    const list = Array.from({ length: 10 }, (_, i) => item(i, R[i % 3], i === 0 ? 3 : 5));
    expect(pickShowcase(list, rules)).toBe(null);
    list[0].stars = 4; expect(pickShowcase(list, rules)).toHaveLength(10);
  });
  it('needs at least 3 different recipes', () => {
    const two = Array.from({ length: 12 }, (_, i) => item(i, R[i % 2]));
    expect(pickShowcase(two, rules)).toBe(null);
  });
  it('shows one per account, their newest, and mixes recipes', () => {
    const list = [...Array.from({ length: 10 }, (_, i) => item(i, i < 7 ? 'brownies' : R[i % 4], 5, 2)), item(0, 'muffins', 5, 9), item(0, 'muffins', 5, 1)];
    const out = pickShowcase(list, rules);
    expect(new Set(out.map(x => x.user_id)).size).toBe(out.length);
    expect(out.find(x => x.user_id === 'u0').created_at).toContain('12-09');
    expect(out[0].recipe).not.toBe(out[1].recipe);
  });
  it('caps the strip at 12', () => {
    expect(pickShowcase(Array.from({ length: 30 }, (_, i) => item(i, R[i % 4])), rules)).toHaveLength(12);
  });
});

import sharp from 'sharp';
import { cleanPhoto } from '../lib/photo';
describe('photo cleaning', () => {
  it('drops EXIF and GPS, keeps rotation, and shrinks big photos', async () => {
    // A 3000x2000 JPEG tagged "rotate 90°" with a GPS position and camera model.
    const src = await sharp({ create: { width: 3000, height: 2000, channels: 3, background: '#FFD23F' } })
      .withExif({ IFD0: { Make: 'Apple', Model: 'iPhone 17 Pro' }, IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '40/1 42/1 46/1', GPSLongitudeRef: 'W', GPSLongitude: '74/1 0/1 21/1' } })
      .withMetadata({ orientation: 6 }).jpeg().toBuffer();
    const m0 = await sharp(src).metadata();
    expect(m0.exif).toBeTruthy();
    expect(Buffer.from(m0.exif).includes('iPhone')).toBe(true);
    expect(m0.orientation).toBe(6);
    const out = await cleanPhoto(src);
    const m = await sharp(out.data).metadata();
    expect(m.format).toBe('webp');
    expect(m.exif).toBeUndefined();
    expect(m.xmp).toBeUndefined();
    expect(out.data.includes('iPhone')).toBe(false);
    // Orientation 6 means portrait: it's now 1067x1600, upright.
    expect([out.width, out.height]).toEqual([1067, 1600]);
  });
  it('refuses things that are not images', async () => {
    await expect(cleanPhoto(new TextEncoder().encode('<svg onload=alert(1)>'))).rejects.toThrow();
  });
});
