'use client';
import { Product, amazonUrl, TIER_LABEL } from '@/lib/shop';
import { icon } from '@/lib/icons';
import { R } from '@/lib/bj';
import { track } from '@/lib/track';

/** A product card: illustration, our pick, why we like it, and a button out to Amazon. */
export default function GearCard({ p, place, note, why, compact, recipe }: { p: Product; place: string; note?: string; why?: string; compact?: boolean; recipe?: string }) {
  const url = amazonUrl(p);
  const used = (p.recipes || []).filter(id => R[id] && id !== recipe).slice(0, 3);
  return (
    <article className={'gear' + (compact ? ' compact' : '')}>
      <div className="gart"><svg viewBox="0 0 120 120" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon(p.icon) }} />
        {p.tier && !compact && <span className="gtier">{TIER_LABEL[p.tier]}</span>}</div>
      <div className="gbody">
        <h3>{note ? note : p.name}</h3>
        <p className="gpick"><span>Our pick</span>{p.pick}</p>
        <p className="gwhy">{why || p.why}</p>
        {!compact && used.length > 0 && <p className="gused">Used in {used.map((id, i) => <span key={id}>{i ? ', ' : ''}<a href={`/recipes/${id}`}>{R[id].n.toLowerCase()}</a></span>)}</p>}
        {url && <a className="gbtn" href={url} target="_blank" rel="sponsored nofollow noopener"
          onClick={() => track('affiliate_click', { item: p.id, place, recipe })}>See it on Amazon <span aria-hidden="true">→</span></a>}
      </div>
    </article>
  );
}
