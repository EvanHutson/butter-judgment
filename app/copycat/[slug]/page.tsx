import type { Metadata } from 'next';
import { sectionsFor } from '@/lib/sections';
import { notFound } from 'next/navigation';
import { R, buildCtx, calc, lines, setUnits, normalize, tempTxt, allergens, fmtMin } from '@/lib/bj';
import { CC, CC_BY_SLUG, CC_GROUPS, CC_NOTE, ccSetup } from '@/lib/copycat';
import { ccArt } from '@/lib/art';
import { pageMeta } from '@/lib/meta';
import { SITE } from '@/lib/site';

const C_: Record<string, any> = CC as any, SLUG: Record<string, string> = CC_BY_SLUG as any;
export const dynamicParams = false;
export function generateStaticParams() { return Object.values(C_).map((C: any) => ({ slug: C.slug })); }
const iso = (m: number) => 'PT' + (m >= 60 ? Math.floor(m / 60) + 'H' : '') + (m % 60 ? (m % 60) + 'M' : (m < 60 ? '0M' : ''));
const first = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const key = SLUG[slug]; if (!key) return {}; const C = C_[key];
  return pageMeta(`${C.seo} recipe`, `${C.blurb} Our home version, inspired by ${C.by}. Scale it, swap ingredients and see why it works.`, `/copycat/${slug}`,
    { openGraph: { title: `${C.seo} · Butter Judgment`, images: [{ url: `/recipes/${C.id}/opengraph-image`, width: 1200, height: 630 }] } });
}

export default async function CopycatPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const key = SLUG[slug]; if (!key) notFound();
  const C = C_[key], r = R[C.id];
  setUnits('us');
  const c = calc(C.id, normalize(C.id, ccSetup(key))), st = c.st, ing = lines(c);
  let steps: string[][] = []; try { steps = st.steps(buildCtx(C.id, c, 'us')); } catch {}
  const lab = `/recipes/${C.id}?cc=${key}`;
  const ld: any = { '@context': 'https://schema.org', '@type': 'Recipe', name: C.seo, description: `${C.blurb} Inspired by ${C.by}.`, author: { '@type': 'Organization', name: SITE.name },
    url: `${SITE.url}/copycat/${slug}`, image: [`${SITE.url}/recipes/${C.id}/opengraph-image`],
    prepTime: iso((st.prep || 15) + (st.chill || 0)), cookTime: iso(c.b1), totalTime: iso(c.total), recipeYield: `${c.pieces} ${r.unit || 'servings'}`,
    recipeCategory: 'Baking', recipeCuisine: 'American', keywords: `${C.seo.toLowerCase()}, copycat ${r.full}, ${C.name.toLowerCase()}`,
    recipeIngredient: ing.map((x: any) => `${x.amt} ${x.name}${x.note ? ', ' + x.note : ''}`.trim()),
    recipeInstructions: steps.map(s => ({ '@type': 'HowToStep', name: s[0], text: s[1] })) };
  const grp = (CC_GROUPS as any[]).find(g => g[3].includes(key));
  const more = Object.keys(C_).filter(k => k !== key).sort((a, b) => (grp[3].includes(b) ? 1 : 0) - (grp[3].includes(a) ? 1 : 0)).slice(0, 8);
  return (
    <section className="band"><div className="wrap seo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/copycat">Copycat favorites</a> / <span>{C.name}</span></div>
      <div className="seohead"><div>
        <p className="cckick">Copycat recipe · Inspired by {C.by}</p>
        <h1>{C.name}</h1><p className="lede2">{C.blurb}</p>
        <p className="seometa"><span>{c.pieces} {r.unit}</span><span>{tempTxt(c.temp)}</span><span>Bake {c.b0}–{c.b1} min</span><span>{fmtMin(Math.round(c.total))} total</span><span className="ccnew">New</span></p>
        <a className="cta1" href={lab}>Open it in the lab →</a></div>
        <svg viewBox="0 0 400 400" width="220" height="220" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ccArt(key) }} /></div>
      <h2 style={{ marginTop: 26 }}>What makes it taste like theirs</h2>
      <ul className="seowhy">{st.why.map((w: string[]) => <li key={w[0]}><b>{w[0]}.</b> {w[1]}</li>)}</ul>
      <div className="seorecipe">
        <div><h2>Ingredients</h2><p className="fine">For {c.pieces} {r.unit}. Change the batch, units, bakeware or swaps <a href={lab}>in the lab</a>.</p>
          {sectionsFor(C.id, R[C.id], ing).map((g: any) => <div key={g.label || 'all'}>{g.label && <h3 className="ingh">{g.label}</h3>}<ul>{g.items.map((x: any, i: number) => <li key={i}><b>{x.amt}</b> {x.name}{x.note ? <em>, {x.note}</em> : null}</li>)}</ul></div>)}
          <p className="fine">{allergens(c)}</p></div>
        <div><h2>Method</h2><ol>{steps.map(s => <li key={s[0]}><b>{s[0]}.</b> {s[1]}{s[2] ? <span className="fine"> {s[2]}</span> : null}</li>)}</ol></div>
      </div>
      <h2 style={{ marginTop: 30 }}>More copycat favorites</h2>
      <div className="seochips">{more.map(k => <a key={k} href={`/copycat/${C_[k].slug}`}>{C_[k].name}</a>)}<a href={`/recipes/${C.id}`}>All the {first(r.n)} styles</a></div>
      <p className="fine ccnote">{CC_NOTE}</p>
    </div></section>
  );
}
