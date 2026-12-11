import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { R } from '@/lib/bj';
import { fixFor, fixTitle } from '@/lib/seo';
import { pageMeta } from '@/lib/meta';
import { recipeArt } from '@/lib/art';

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(R).filter(id => fixFor(id).length).map(recipe => ({ recipe })); }
export async function generateMetadata({ params }: { params: Promise<{ recipe: string }> }): Promise<Metadata> {
  const { recipe } = await params; const r = R[recipe]; if (!r) return {};
  return pageMeta(`${r.n} problems and fixes`, `What went wrong with your ${r.full}? ${fixFor(recipe).map(p => p.f.q).join(', ')}: the likely causes and exactly what to change next time.`, `/fix/${recipe}`);
}
export default async function FixHub({ params }: { params: Promise<{ recipe: string }> }) {
  const { recipe } = await params; const r = R[recipe]; if (!r) notFound();
  const list = fixFor(recipe);
  return (
    <section className="band"><div className="wrap seo">
      <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/fix">Bake Fixer</a> / <span>{r.n}</span></div>
      <div className="seohead"><div><h1>{r.n}: what went wrong?</h1><p className="lede2">Pick what happened to your {r.full}. Each one explains the likely cause and the fix, with a one-tap change to the recipe for next time.</p></div>
        <svg viewBox="0 0 400 400" width="180" height="180" aria-hidden="true" dangerouslySetInnerHTML={{ __html: recipeArt(recipe) }} /></div>
      <ul className="seolist">{list.map(p => <li key={p.slug}><a href={`/fix/${recipe}/${p.slug}`}><b>{p.f.q}</b><span>{p.f.cause}</span></a></li>)}</ul>
      <p><a className="cta1" href={`/recipes/${recipe}`}>Open the {r.full} lab →</a></p>
    </div></section>
  );
}
