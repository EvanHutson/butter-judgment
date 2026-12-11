import { R, calc, normalize, setupTags } from '@/lib/bj';
import { decodeSetup } from '@/lib/share';
/** What a shared version is: its title, a one-line summary and the setup it opens. */
export function describeVersion(slug: string, code: string) {
  const r = R[slug]; if (!r) return null;
  const raw = decodeSetup(code); if (!raw) return null;
  const s = normalize(slug, raw), c = calc(slug, s);
  const look = c.blend ? `custom ${c.blend.near.t.toLowerCase()}` : c.st.t.toLowerCase();
  const amount = r.batch === 'count' ? `${s.count} ${r.unit}` : c.pieces ? `${c.pieces} ${r.unit || 'pieces'}` : '';
  const tags: string[] = setupTags(c).slice(1, 5);
  return { r, s, c, title: `My ${look} ${r.full}`, amount, tags };
}
