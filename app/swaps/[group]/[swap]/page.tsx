import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { R, SW, GLABEL } from '@/lib/bj';
import { swapPages, findSwap, swapTitle, swapRecipes } from '@/lib/seo';
import { pageMeta } from '@/lib/meta';
import { SITE } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return swapPages().map(p => ({ group: p.g, swap: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ group: string; swap: string }> }): Promise<Metadata> {
  const { group, swap } = await params; const p = findSwap(group, swap); if (!p) return {};
  return pageMeta(`${swapTitle(p)}: ratio, results and why`, `${p.o.ratio}. ${p.o.eff.join(', ')}. ${p.o.sci}`.slice(0, 300), `/swaps/${group}/${swap}`);
}
export default async function SwapPageView({ params }: { params: Promise<{ group: string; swap: string }> }) {
  const { group, swap } = await params; const p = findSwap(group, swap); if (!p) notFound();
  const o = p.o, label = GLABEL[group].toLowerCase(), uses = swapRecipes(group, o), others = SW[group].filter((x: any) => x.id !== o.id);
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: swapTitle(p), author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png` } }, mainEntityOfPage: `${SITE.url}/swaps/${group}/${swap}` };
  return (
    <section className="band"><div className="wrap seo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/swaps">Swap guide</a> / <a href={`/swaps#${group}`}>Instead of {label}</a> / <span>{o.l}</span></div>
      <h1>{swapTitle(p)}</h1>
      <div className="eff" style={{ margin: '10px 0 18px' }}>{o.eff.map((e: string) => <span key={e}>{e}</span>)}</div>
      <div className="seocards">
        <div><h2>The ratio</h2><p>{o.ratio}</p></div>
        <div><h2>How to use it</h2><p>{o.how}</p></div>
      </div>
      <h2 style={{ marginTop: 26 }}>What changes, and why</h2>
      <p className="seop">{o.sci}</p>
      {uses.length > 0 && <><h2 style={{ marginTop: 30 }}>Try it in a recipe</h2>
        <p className="fine">Open any of these with the swap already applied. Every amount, time and step recalculates.</p>
        <div className="seochips">{uses.map(u => <a key={u.id} href={`/recipes/${u.id}?style=${u.style}&sw=${group}:${o.id}`}>{R[u.id].n}</a>)}</div></>}
      {others.length > 0 && <><h2 style={{ marginTop: 30 }}>Other ways to replace {label}</h2>
        <ul className="seolist">{others.map((x: any) => <li key={x.id}><a href={`/swaps/${group}/${x.id}`}><b>{x.l}</b><span>{x.ratio}</span></a></li>)}</ul></>}
    </div></section>
  );
}
