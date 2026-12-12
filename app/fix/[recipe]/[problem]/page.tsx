import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { R } from '@/lib/bj';
import { fixPages, findFix, fixFor, fixTitle, applyHref } from '@/lib/seo';
import { pageMeta } from '@/lib/meta';
import { recipeArt } from '@/lib/art';
import { SITE } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return fixPages().map(p => ({ recipe: p.id, problem: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ recipe: string; problem: string }> }): Promise<Metadata> {
  const { recipe, problem } = await params; const p = findFix(recipe, problem); if (!p) return {};
  const m = pageMeta(fixTitle(p), `${p.f.cause} The fix: ${p.f.fix}`.slice(0, 300), `/fix/${recipe}/${problem}`);
  const img = `/fix/${recipe}/${problem}/opengraph-image`;
  return { ...m, openGraph: { ...m.openGraph, images: [{ url: img, width: 1200, height: 630, alt: fixTitle(p) }] }, twitter: { ...m.twitter, images: [img] } };
}
export default async function FixPageView({ params }: { params: Promise<{ recipe: string; problem: string }> }) {
  const { recipe, problem } = await params; const p = findFix(recipe, problem); if (!p) notFound();
  const r = R[recipe], others = fixFor(recipe).filter(o => o.slug !== problem);
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: fixTitle(p), about: r.n, author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png` } }, mainEntityOfPage: `${SITE.url}/fix/${recipe}/${problem}`, image: `${SITE.url}/recipes/${recipe}/opengraph-image` };
  return (
    <section className="band"><div className="wrap seo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/fix">Bake Fixer</a> / <a href={`/fix/${recipe}`}>{r.n}</a> / <span>{p.f.q}</span></div>
      <div className="seohead"><div><h1>{p.f.q}? How to fix your {r.full}</h1></div>
        <svg viewBox="0 0 400 400" width="160" height="160" aria-hidden="true" dangerouslySetInnerHTML={{ __html: recipeArt(recipe) }} /></div>
      <div className="seocards">
        <div><h2>Why it happens</h2><p>{p.f.cause}</p></div>
        <div><h2>The fix</h2><p>{p.f.fix}</p></div>
      </div>
      <div className="seocta">
        {p.f.apply ? <><p><b>Change the recipe for next time:</b> {p.f.apply.l}. The lab rewrites the amounts, timing and method to match.</p><a className="cta1" href={applyHref(recipe, p.f.apply)}>{p.f.apply.l} →</a></>
          : <><p>Open the {r.full} lab to adjust texture, batch size and bakeware, with the science behind every step.</p><a className="cta1" href={`/recipes/${recipe}`}>Open the {r.full} lab →</a></>}
      </div>
      {others.length > 0 && <><h2 style={{ marginTop: 34 }}>Other {r.full} problems</h2>
        <ul className="seolist">{others.map(o => <li key={o.slug}><a href={`/fix/${recipe}/${o.slug}`}><b>{o.f.q}</b><span>{o.f.cause}</span></a></li>)}</ul></>}
      <p className="fine" style={{ marginTop: 24 }}>Something else? <a href="/fix">Ask the Butter Judge</a> in your own words.</p>
    </div></section>
  );
}
