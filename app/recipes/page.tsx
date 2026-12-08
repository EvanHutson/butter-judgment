import type { Metadata } from 'next';
import Tile from '@/components/Tile';
import { SLUGS, R, CATS, byCat } from '@/lib/recipes';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Every recipe', description: `The Butter Judgment recipe library: ${SLUGS.length} interactive recipes, from chocolate chip cookies and cinnamon rolls to pizza dough and cornbread, each with texture sliders, batch scaling, swaps and the science.`, alternates: { canonical: '/recipes' } };

export default function Library() {
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SLUGS.map((id, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/recipes/${id}`, name: R[id].n })) };
  return (
    <section className="band"><div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>The recipe library</h1>
      <p className="lede2">{SLUGS.length} recipes, and every one is a lab: pick a texture, scale the batch, swap what you’re missing. Recipes marked <b>New</b> are written from standard baker’s ratios and are still going through test bakes, so your verdicts help.</p>
      <nav className="catnav" aria-label="Categories">{Object.entries(CATS).map(([k, l]) => <a key={k} href={`#${k}`}>{l} <small>{byCat(k).length}</small></a>)}</nav>
      {Object.entries(CATS).map(([k, l]) => (
        <section key={k} id={k} className="catsec">
          <h2>{l}</h2>
          <div className="tiles libgrid">{byCat(k).map(id => <Tile key={id} id={id} />)}</div>
        </section>
      ))}
      <p className="lede2" style={{ marginTop: 28 }}>Want something else? <a href="/#vote">Vote for the next lab</a>.</p>
    </div></section>
  );
}
