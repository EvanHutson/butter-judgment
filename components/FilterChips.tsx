'use client';
/* Filter chips for a grid of recipe tiles (category pages). Tiles carry data-tags; picking a chip hides the rest.
   Plain DOM toggling keeps the tiles server-rendered. */
import { useEffect, useState } from 'react';
export default function FilterChips({ grid, chips }: { grid: string; chips: [string, string, number][] }) {
  const [on, setOn] = useState('');
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(`#${grid} [data-tags]`).forEach(el => { el.style.display = !on || el.dataset.tags!.split(' ').includes(on) ? '' : 'none'; });
  }, [on, grid]);
  if (chips.filter(c => c[2] > 0).length < 2) return null;
  return (
    <div className="filterchips" role="group" aria-label="Filter recipes">
      <button aria-pressed={!on} onClick={() => setOn('')}>All</button>
      {chips.filter(c => c[2] > 0).map(([k, l, n]) => <button key={k} aria-pressed={on === k} onClick={() => setOn(on === k ? '' : k)}>{l} <small>{n}</small></button>)}
    </div>
  );
}
