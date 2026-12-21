import type { Metadata } from 'next';
import { R, CATS } from '@/lib/bj';
import { CC } from '@/lib/copycat';
import { buildIndex, search } from '@/lib/search';
import { FEATURED } from '@/lib/recipes';
import Tile from '@/components/Tile';
import SearchBox from '@/components/SearchBox';

export const metadata: Metadata = { title: 'Search recipes', robots: { index: false, follow: true }, alternates: { canonical: '/search' } };
const INDEX = buildIndex(R, CATS, CC);

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const sp = await searchParams;
  const q = String(Array.isArray(sp.q) ? sp.q[0] : sp.q || '').slice(0, 80).trim();
  const hits = q ? search(INDEX, q, 40) : [];
  const recipes = hits.filter(h => h.kind === 'r').map(h => h.href.split('/').pop()!);
  const shelves = hits.filter(h => h.kind === 'k'), copy = hits.filter(h => h.kind === 'c');
  return (
    <section className="band"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(32px,5vw,52px)' }}>{q ? <>Results for “{q}”</> : 'Search the recipe lab'}</h1>
      <div className="spage"><SearchBox initial={q} big autoFocus={!q} /></div>
      {q && !hits.length && (
        <div className="snone">
          <p className="lede2">No recipe matches “{q}” yet. Try a shorter word, like <a href="/search?q=cookies">cookies</a> or <a href="/search?q=bread">bread</a>, or <a href="/recipes">browse all {Object.keys(R).length} recipes</a>.</p>
          <p className="lede2">Want us to make it? <a href="/proof-it#vote">Vote for the next lab</a>.</p>
        </div>
      )}
      {q && !!hits.length && <p className="lede2" aria-live="polite">{hits.length === 1 ? 'One match.' : `${hits.length} matches.`}</p>}
      {!!shelves.length && <p className="sshelf">Whole shelf: {shelves.map((h, i) => <span key={h.href}>{i ? ', ' : ''}<a href={h.href}>{h.title}</a></span>)}</p>}
      {!!recipes.length && <div className="tiles">{recipes.map(id => <Tile key={id} id={id} />)}</div>}
      {!!copy.length && <>
        <h2 className="sh2">Copycat favorites</h2>
        <ul className="sccl">{copy.map(h => <li key={h.href}><a href={h.href}><b>{h.title}</b><small>{h.sub}</small></a></li>)}</ul>
      </>}
      {(!q || !hits.length) && <>
        <h2 className="sh2">Popular right now</h2>
        <div className="tiles">{FEATURED.slice(0, 4).map(id => <Tile key={id} id={id} />)}</div>
      </>}
    </div></section>
  );
}
