import type { Metadata } from 'next';
import CatTile from '@/components/CatTile';
import { CATS } from '@/lib/recipes';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="band"><div className="wrap">
      <div className="prose">
        <h1>Overruled: page not found.</h1>
        <p>That page doesn’t exist, or it moved. Pick a kitchen below, try <a href="/recipes">the recipe library</a>, or head back to <a href="/">the homepage</a>. Something went wrong with a bake instead? <a href="/fix">The Bake Fixer</a> can help.</p>
      </div>
      <div className="tiles catgrid">{Object.keys(CATS).map(k => <CatTile key={k} cat={k} />)}</div>
    </div></section>
  );
}
