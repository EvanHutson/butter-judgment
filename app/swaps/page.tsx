import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { SW, GLABEL } from '@/lib/bj';
export const metadata: Metadata = pageMeta("The swap guide: every baking substitution explained", "Shortening for butter, oil for butter, flax eggs, cake flour, DIY buttermilk and more: ratios, what changes and the science behind each swap.", '/swaps');
export default function Swaps() {
  return (
    <section className="band swg"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>The swap guide</h1>
      <p className="lede2">Every substitution changes something. The trick is knowing what. Open a recipe to apply one and the amounts recalculate for you; swaps that would wreck a texture are hidden on that recipe.</p>
      {Object.entries(SW).map(([g, list]: any) => (
        <div key={g} id={g} style={{ marginTop: 30 }}>
          <h2 style={{ fontSize: 'clamp(24px,3vw,32px)' }}>Instead of {String(GLABEL[g]).toLowerCase()}</h2>
          <div className="swc">{list.map((o: any) => <article key={o.id} id={`${g}-${o.id}`}><h3><a href={`/swaps/${g}/${o.id}`}>{o.l}</a></h3><div className="eff">{o.eff.map((e: string) => <span key={e}>{e}</span>)}</div><p><b>Ratio:</b> {o.ratio}</p><p>{o.sci}</p>{o.how && <p className="how2"><b>Technique:</b> {o.how}</p>}</article>)}</div>
        </div>
      ))}
    </div></section>
  );
}
