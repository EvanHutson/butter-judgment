'use client';
import { useEffect, useRef, useState } from 'react';

export type Card = { id: string; kind: 'photo' | 'video'; url: string; poster?: string; stars: number; body: string; who: string; recipe: string; name: string };
const stars = (n: number) => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);

/** Scroll-snap strip that advances every 5 seconds, pausing on hover, focus, touch and for reduced motion. */
export default function ShowTrack({ cards }: { cards: Card[] }) {
  const ref = useRef<HTMLDivElement>(null), [paused, setPaused] = useState(false);
  const step = (dir: number) => {
    const el = ref.current; if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth || 280;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0 }); else el.scrollBy({ left: dir * (w + 16) });
  };
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!document.hidden) step(1); }, 5000);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <div className="showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
      <div className="showtrack" ref={ref} role="list" aria-label="Bakes from our community">
        {cards.map(c => (
          <a className="showcard" key={c.id} role="listitem" href={`/recipes/${c.recipe}#reviews`}>
            <div className="ph">{c.kind === 'video'
              ? <video src={c.url + '#t=0.5'} poster={c.poster} muted loop playsInline autoPlay={!paused} preload="metadata" aria-label={`${c.who}’s video of their ${c.name.toLowerCase()}`} />
              : <img src={c.url} alt={`${c.who}’s ${c.name.toLowerCase()}`} loading="lazy" />}</div>
            <div className="tx"><span className="st" aria-label={`${c.stars} stars`}>{stars(c.stars)}</span>
              <b>{c.name}</b>{c.body && <q>{c.body}</q>}<small>Baked by {c.who}</small></div>
          </a>))}
      </div>
      <div className="shownav"><button type="button" aria-label="Previous bakes" onClick={() => step(-1)}>‹</button><button type="button" aria-label="Next bakes" onClick={() => step(1)}>›</button></div>
    </div>
  );
}
