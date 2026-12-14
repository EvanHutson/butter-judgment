import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Tile from '@/components/Tile';
import { CATS, CATINFO, byCat, R, tagsOf, METHOD } from '@/lib/recipes';
import FilterChips from '@/components/FilterChips';
import { collageArt } from '@/lib/art';
import { SITE } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(CATS).map(cat => ({ cat })); }
export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params; if (!CATS[cat]) return {};
  return { title: CATS[cat], description: `${CATINFO[cat].blurb} ${byCat(cat).length} interactive recipes from Butter Judgment.`, alternates: { canonical: `/recipes/category/${cat}` } };
}

export default async function Category({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params; if (!CATS[cat]) notFound();
  const ids = byCat(cat), info = CATINFO[cat];
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: CATS[cat], itemListElement: ids.map((id, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/recipes/${id}`, name: R[id].n })) };
  return (
    <>
      <section className="band cathero" style={{ ['--c' as any]: info.color }}><div className="wrap cathead">
        <div>
          <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/recipes">Recipes</a> / <span>{CATS[cat]}</span></div>
          <h1>{CATS[cat]}</h1>
          <p className="lede">{info.blurb}</p>
          <p className="catcount">{ids.length} recipes</p>
        </div>
        <svg className="catart" viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: collageArt(info.picks) }} />
      </div></section>
      <section className="band"><div className="wrap">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <FilterChips grid="catgrid" chips={[...Object.entries(METHOD).map(([k, l]) => [k, l, ids.filter(id => tagsOf(id).includes(k)).length] as [string, string, number]), ['ahead', 'Make-ahead', ids.filter(id => tagsOf(id).includes('ahead')).length]]} />
        <div className="tiles libgrid" id="catgrid">{ids.map(id => <Tile key={id} id={id} tags={tagsOf(id)} />)}</div>
        <nav className="catnav" aria-label="Other categories" style={{ marginTop: 32 }}><b style={{ alignSelf: 'center', marginRight: 6 }}>More kitchens:</b>{Object.entries(CATS).filter(([k]) => k !== cat).map(([k, l]) => <a key={k} href={`/recipes/category/${k}`}>{l} <small>{byCat(k).length}</small></a>)}</nav>
      </div></section>
    </>
  );
}
