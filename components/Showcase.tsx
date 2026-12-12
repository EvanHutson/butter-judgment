import { supabasePublic } from '@/lib/supabase/server';
import { MEDIA, pickShowcase, showcaseRules, type ShowItem } from '@/lib/media';
import { R } from '@/lib/bj';
import ShowTrack from './ShowTrack';

/** Server-side: the homepage carousel of approved photo/video verdicts. Renders nothing until the threshold is met. */
export async function getShowcase() {
  try {
    const sb = supabasePublic();
    const { data } = await sb.from('review_media')
      .select('id,user_id,recipe,kind,path,poster_path,created_at,reviews(stars,body,display_name)')
      .eq('status', 'approved').order('created_at', { ascending: false }).limit(400);
    const items: ShowItem[] = (data || []).map((m: any) => {
      const r = Array.isArray(m.reviews) ? m.reviews[0] : m.reviews;
      return { id: m.id, user_id: m.user_id, recipe: m.recipe, kind: m.kind, path: m.path, poster_path: m.poster_path, created_at: m.created_at, stars: r?.stars || 0, body: r?.body || '', display_name: r?.display_name || null };
    }).filter(x => R[x.recipe]);
    const pick = pickShowcase(items, showcaseRules(process.env));
    if (!pick) return null;
    // Week-long links: the page is rebuilt hourly, and on every approve or hide.
    const { data: signed } = await sb.storage.from(MEDIA.bucket).createSignedUrls(pick.flatMap(x => x.poster_path ? [x.path, x.poster_path] : [x.path]), 7 * 86400);
    const url = Object.fromEntries((signed || []).filter((s: any) => s.signedUrl).map((s: any) => [s.path, s.signedUrl]));
    return pick.filter(x => url[x.path]).map(x => ({
      id: x.id, kind: x.kind, url: url[x.path] as string, poster: x.poster_path ? url[x.poster_path] as string : undefined, stars: x.stars, body: x.body.slice(0, 160),
      who: (x.display_name || 'A baker').slice(0, 30), recipe: x.recipe, name: R[x.recipe].n as string,
    }));
  } catch { return null; }
}

export default async function Showcase() {
  const cards = await getShowcase();
  if (!cards?.length) return null;
  return (
    <section className="band showband" id="baked"><div className="wrap">
      <span className="eyebrow">Baked by you</span>
      <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Fresh from your ovens</h2>
      <p className="lede2">Real bakes from real bakers, each a 4 or 5 star verdict. Bake one, post your photo, and yours could be next.</p>
      <ShowTrack cards={cards} />
    </div></section>
  );
}
