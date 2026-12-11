'use client';
import { useRef } from 'react';
import GearCard from './GearCard';
import { Product } from '@/lib/shop';

/** A swipeable row of gear cards with arrow buttons on wider screens. */
export default function ShopShelf({ id, title, d, items, place }: { id: string; title: string; d?: string; items: Product[]; place: string }) {
  const row = useRef<HTMLDivElement>(null);
  const go = (dir: number) => row.current?.scrollBy({ left: dir * Math.max(280, row.current.clientWidth * .8), behavior: 'smooth' });
  return (
    <section className="shelf" id={id} aria-labelledby={`${id}-h`}>
      <div className="shelfhead"><div><h2 id={`${id}-h`}>{title}</h2>{d && <p>{d}</p>}</div>
        <div className="shelfnav"><button type="button" aria-label="Scroll left" onClick={() => go(-1)}>←</button><button type="button" aria-label="Scroll right" onClick={() => go(1)}>→</button></div></div>
      <div className="shelfrow" ref={row}>{items.map(p => <GearCard key={p.id} p={p} place={place} />)}</div>
    </section>
  );
}
