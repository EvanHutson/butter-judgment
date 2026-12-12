import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RecipeLab from '@/components/RecipeLab';
import { Newsletter } from '@/components/HubBits';
import AdSlot from '@/components/AdSlot';
import { SLUGS, R, blurb } from '@/lib/recipes';
import { H1, buildCtx } from '@/lib/bj';
import { calc, lines, setUnits, normalize } from '@/lib/bj';
import { supabasePublic } from '@/lib/supabase/server';
import { SITE } from '@/lib/site';
import { fixFor, styleTitle, SEO_TITLE } from '@/lib/seo';
import { CC, ccFor } from '@/lib/copycat';

export const revalidate = 3600;
export const dynamicParams = false;
export function generateStaticParams() { return SLUGS.map(slug => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const r = R[slug]; if (!r) return {};
  const title = SEO_TITLE[slug] || (H1 as any)[slug] || r.n;
  return { title, description: `${blurb(slug)} Pick your texture, scale the batch, swap ingredients and see the science.`, alternates: { canonical: `/recipes/${slug}` }, openGraph: { title: `${title} · Butter Judgment`, url: `/recipes/${slug}`, siteName: 'Butter Judgment', type: 'article' } };
}

async function rating(slug: string) {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;
    const { data } = await supabasePublic().from('recipe_ratings').select('avg_stars,review_count').eq('recipe', slug).maybeSingle();
    return data && data.review_count > 0 ? { avg_stars: Number(data.avg_stars), review_count: data.review_count } : null;
  } catch { return null; }
}
const iso = (m: number) => 'PT' + (m >= 60 ? Math.floor(m / 60) + 'H' : '') + (m % 60 ? (m % 60) + 'M' : (m < 60 ? '0M' : ''));

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const r = R[slug]; if (!r) notFound();
  const rt = await rating(slug);
  setUnits('us');
  const k0 = Object.keys(r.styles)[0];
  const c = calc(slug, normalize(slug, { style: k0 }));
  const st = c.st;
  const ld: any = {
    '@context': 'https://schema.org', '@type': 'Recipe', name: `${st.t} ${r.full}`, description: r.lede,
    author: { '@type': 'Organization', name: SITE.name }, url: `${SITE.url}/recipes/${slug}`,
    image: [`${SITE.url}/recipes/${slug}/opengraph-image`, `${SITE.url}/pin/${slug}`],
    prepTime: iso((st.prep || 15) + (st.chill || 0)), keywords: `${r.n.toLowerCase()}, ${Object.values(r.styles).map((x: any) => x.t.toLowerCase()).join(', ')}`,
    recipeYield: `${c.pieces} ${r.unit}`, cookTime: iso(c.b1), totalTime: iso(c.total), recipeCategory: 'Baking', recipeCuisine: 'American',
    recipeIngredient: lines(c).map((x: any) => `${x.amt} ${x.name}${x.note ? ', ' + x.note : ''}`),
    recipeInstructions: [],
  };
  try {  ld.recipeInstructions = st.steps(buildCtx(slug, c, 'us')).map((s: string[]) => ({ '@type': 'HowToStep', name: s[0], text: s[1] })); } catch {}
  if (rt) ld.aggregateRating = { '@type': 'AggregateRating', ratingValue: rt.avg_stars.toFixed(1), ratingCount: rt.review_count, bestRating: 5, worstRating: 1 };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <RecipeLab id={slug} initialRating={rt} />
      <section className="band"><div className="wrap seo">
        {Object.keys(r.styles).length > 1 && <><h2>Every style of {r.full}</h2><div className="seochips">{Object.keys(r.styles).map(k => <a key={k} href={`/recipes/${slug}/style/${k}`}>{styleTitle(slug, k)}</a>)}</div></>}
        {ccFor(slug).length > 0 && <><h2 style={{ marginTop: 24 }}>Copycat favorites</h2><div className="seochips">{ccFor(slug).map((k: string) => <a key={k} href={`/copycat/${(CC as any)[k].slug}`}>{(CC as any)[k].name} <small>(inspired by {(CC as any)[k].by})</small></a>)}<a href="/copycat">All copycat favorites</a></div></>}
        {fixFor(slug).length > 0 && <><h2 style={{ marginTop: 24 }}>{r.n} problems, solved</h2><div className="seochips">{fixFor(slug).map(p => <a key={p.slug} href={`/fix/${slug}/${p.slug}`}>{p.f.q}</a>)}</div></>}
      </div></section>
      <AdSlot name={`recipe-${slug}`} />
      <section className="band news"><div className="wrap newsgrid"><div>
        <h2>Bake Better, every Thursday</h2>
        <p>One experiment, one swap and one busted myth a week. Join and get better {r.full} next time.</p></div>
        <Newsletter source={`recipe-${slug}`} />
      </div></section>
    </>
  );
}
