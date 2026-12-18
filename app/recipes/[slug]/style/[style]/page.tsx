import type { Metadata } from 'next';
import { sectionsFor } from '@/lib/sections';
import { notFound } from 'next/navigation';
import { R, buildCtx, calc, lines, setUnits, normalize, tempTxt, fmtMin } from '@/lib/bj';
import { stylePages, styleTitle } from '@/lib/seo';
import { styleArt } from '@/lib/art';
import { pageMeta } from '@/lib/meta';
import { SITE } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return stylePages().map(p => ({ slug: p.id, style: p.style })); }
const iso = (m: number) => 'PT' + (m >= 60 ? Math.floor(m / 60) + 'H' : '') + (m % 60 ? (m % 60) + 'M' : (m < 60 ? '0M' : ''));

export async function generateMetadata({ params }: { params: Promise<{ slug: string; style: string }> }): Promise<Metadata> {
  const { slug, style } = await params; const r = R[slug]; const st = r?.styles[style]; if (!st) return {};
  return pageMeta(`${styleTitle(slug, style)} recipe`, `${st.sub}. ${st.why.map((w: string[]) => w[0]).join(', ')}. Scale it, swap ingredients and see the science.`, `/recipes/${slug}/style/${style}`,
    { openGraph: { title: `${styleTitle(slug, style)} · Butter Judgment`, images: [{ url: `/recipes/${slug}/opengraph-image`, width: 1200, height: 630 }] } });
}

export default async function StylePage({ params }: { params: Promise<{ slug: string; style: string }> }) {
  const { slug, style } = await params; const r = R[slug]; const st0 = r?.styles[style]; if (!st0) notFound();
  setUnits('us');
  const c = calc(slug, normalize(slug, { style })), st = c.st, ing = lines(c);
  let steps: string[][] = []; try { steps = st.steps(buildCtx(slug, c, 'us')); } catch {}
  const title = styleTitle(slug, style), lab = `/recipes/${slug}?style=${style}`;
  const ld: any = { '@context': 'https://schema.org', '@type': 'Recipe', name: title, description: `${st.sub}. ${r.lede}`, author: { '@type': 'Organization', name: SITE.name },
    url: `${SITE.url}/recipes/${slug}/style/${style}`, image: [`${SITE.url}/recipes/${slug}/opengraph-image`, `${SITE.url}/pin/${slug}`],
    prepTime: iso((st.prep || 15) + (st.chill || 0)), cookTime: iso(c.b1), totalTime: iso(c.total), recipeYield: `${c.pieces} ${r.unit || 'servings'}`,
    recipeCategory: 'Baking', recipeCuisine: 'American', keywords: `${title.toLowerCase()}, ${r.full}`,
    recipeIngredient: ing.map((x: any) => `${x.amt} ${x.name}${x.note ? ', ' + x.note : ''}`.trim()),
    recipeInstructions: steps.map(s => ({ '@type': 'HowToStep', name: s[0], text: s[1] })) };
  const others = Object.keys(r.styles).filter(k => k !== style);
  return (
    <section className="band"><div className="wrap seo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/recipes">Recipes</a> / <a href={`/recipes/${slug}`}>{r.n}</a> / <span>{st.t}</span></div>
      <div className="seohead"><div><h1>{title}</h1><p className="lede2">{st.sub}. {st.d}.</p>
        <p className="seometa"><span>{c.pieces} {r.unit}</span><span>{tempTxt(c.temp)}</span><span>Bake {c.b0}–{c.b1} min</span><span>{fmtMin(Math.round(c.total))} total</span></p>
        <a className="cta1" href={lab}>Tune this recipe in the lab →</a></div>
        <svg viewBox="0 0 400 400" width="220" height="220" aria-hidden="true" dangerouslySetInnerHTML={{ __html: styleArt(slug, style) }} /></div>
      <h2 style={{ marginTop: 26 }}>What makes them {st.t.toLowerCase()}</h2>
      <ul className="seowhy">{st.why.map((w: string[]) => <li key={w[0]}><b>{w[0]}.</b> {w[1]}</li>)}</ul>
      <div className="seorecipe">
        <div><h2>Ingredients</h2><p className="fine">For {c.pieces} {r.unit}. Change the batch, units or bakeware <a href={lab}>in the lab</a>.</p>
          {sectionsFor(slug, R[slug], ing).map((g: any) => <div key={g.label || 'all'}>{g.label && <h3 className="ingh">{g.label}</h3>}<ul>{g.items.map((x: any, i: number) => <li key={i}><b>{x.amt}</b> {x.name}{x.note ? <em>, {x.note}</em> : null}</li>)}</ul></div>)}</div>
        <div><h2>Method</h2><ol>{steps.map(s => <li key={s[0]}><b>{s[0]}.</b> {s[1]}{s[2] ? <span className="fine"> {s[2]}</span> : null}</li>)}</ol></div>
      </div>
      <h2 style={{ marginTop: 30 }}>Other ways to make {r.full}</h2>
      <div className="seochips">{others.map(k => <a key={k} href={`/recipes/${slug}/style/${k}`}>{styleTitle(slug, k)}</a>)}<a href={`/recipes/${slug}`}>Blend your own in the lab</a></div>
    </div></section>
  );
}
