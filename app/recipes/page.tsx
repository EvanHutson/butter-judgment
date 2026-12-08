import type { Metadata } from 'next';
import Tile from '@/components/Tile';
import { SLUGS, R } from '@/lib/recipes';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Every recipe', description: 'The Butter Judgment recipe library: cookies, brownies, muffins, biscuits, pancakes, banana bread, scones and pie crust, each with texture sliders, batch scaling, swaps and the science.', alternates: { canonical: '/recipes' } };

export default function Library() {
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SLUGS.map((id, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/recipes/${id}`, name: R[id].n })) };
  return (
    <section className="band"><div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>The recipe library</h1>
      <p className="lede2">Every recipe is a lab: pick a texture, scale the batch, swap what you’re missing. Recipes marked <b>New</b> are written from standard ratios and are still going through test bakes, so your verdicts help.</p>
      <div className="tiles libgrid">{SLUGS.map(id => <Tile key={id} id={id} />)}</div>
      <p className="lede2" style={{ marginTop: 28 }}>Want something else? <a href="/#vote">Vote for the next lab</a>.</p>
    </div></section>
  );
}
