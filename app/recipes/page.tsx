import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import CatTile from '@/components/CatTile';
import { SLUGS, R, CATS } from '@/lib/recipes';
import { SITE } from '@/lib/site';
import RatingBadge from '@/components/RatingBadge';
import SearchBox from '@/components/SearchBox';

export const metadata: Metadata = pageMeta('Recipes', `The Butter Judgment recipe library: ${SLUGS.length} interactive recipes across cookies, cakes, pies, quick breads, yeast breads and breakfast, each with texture sliders, batch scaling, swaps and the science.`, '/recipes');

export default function Library() {
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: Object.keys(CATS).map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/recipes/category/${k}`, name: CATS[k] })) };
  const az = [...SLUGS].sort((a, b) => R[a].n.localeCompare(R[b].n));
  return (
    <section className="band"><div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>The recipe library</h1>
      <p className="lede2">{SLUGS.length} recipes in {['zero','one','two','three','four','five','six','seven','eight','nine','ten'][Object.keys(CATS).length] || Object.keys(CATS).length} kitchens. Pick a category, then a recipe, then tell it exactly how you like it. Or just type what you want to bake.</p>
      <div className="libsearch"><SearchBox big /></div>
      <div className="tiles catgrid">{Object.keys(CATS).map(k => <CatTile key={k} cat={k} />)}</div>
      <section className="azlist" aria-labelledby="az"><h2 id="az">Every recipe, A to Z</h2>
        <ul>{az.map(id => <li key={id}><a href={`/recipes/${id}`}>{R[id].n}</a><RatingBadge id={id} />{R[id].isNew && <small> new</small>}</li>)}</ul></section>
      <p className="lede2" style={{ marginTop: 28 }}>Recipes marked new are written from standard baker’s ratios, and your verdicts help us fine-tune them. Want something else? <a href="/proof-it#vote">Vote for the next lab</a>. Craving a restaurant favorite? Try our <a href="/copycat">copycat favorites</a>.</p>
    </div></section>
  );
}
export const dynamic = 'force-static';
