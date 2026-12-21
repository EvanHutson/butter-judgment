'use client';
/* Recipe search: type a name, get live suggestions, Enter opens the full results page.
   The index (recipes, categories, copycats) is fetched once, the first time the box is focused. */
import { useEffect, useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { search } from '@/lib/search';

type Hit = { href: string; title: string; sub: string; kind: string };
let cache: Promise<any[]> | null = null;
const load = () => (cache ||= fetch('/search-index.json').then(r => r.json()).catch(() => { cache = null; return []; }));

export default function SearchBox({ initial = '', autoFocus = false, big = false, onDone }: { initial?: string; autoFocus?: boolean; big?: boolean; onDone?: () => void }) {
  const [q, setQ] = useState(initial), [ix, setIx] = useState<any[] | null>(null), [act, setAct] = useState(-1), [show, setShow] = useState(false);
  const router = useRouter(), id = useId(), box = useRef<HTMLFormElement>(null);
  const hits: Hit[] = ix && q.trim() ? search(ix, q, 6) : [];
  useEffect(() => { setAct(-1); }, [q]);
  useEffect(() => {
    const click = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setShow(false); };
    document.addEventListener('click', click); return () => document.removeEventListener('click', click);
  }, []);
  const ready = () => { if (!ix) load().then(setIx); setShow(true); };
  useEffect(() => { if (autoFocus) ready(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (href: string) => { setShow(false); onDone?.(); router.push(href); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (act >= 0 && hits[act]) return go(hits[act].href);
    if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`);
  };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setShow(true); setAct(a => Math.min(a + 1, hits.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAct(a => Math.max(a - 1, -1)); }
    else if (e.key === 'Escape') { if (show && q) setShow(false); else onDone?.(); }
  };
  const open = show && !!q.trim() && !!ix;
  return (
    <form role="search" className={'sbox' + (big ? ' big' : '')} onSubmit={submit} ref={box} action="/search">
      <label htmlFor={id} className="sr">Search recipes</label>
      <span className="sicon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.6" /><path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg></span>
      <input id={id} name="q" type="search" value={q} autoFocus={autoFocus} autoComplete="off" enterKeyHint="search" placeholder="Search recipes, like brownies or pie"
        role="combobox" aria-expanded={open} aria-controls={id + 'l'} aria-autocomplete="list" aria-activedescendant={act >= 0 ? `${id}o${act}` : undefined}
        onFocus={ready} onChange={e => { setQ(e.target.value); setShow(true); }} onKeyDown={key} />
      <button type="submit" className="sgo">Search</button>
      {open && (
        <ul className="slist" id={id + 'l'} role="listbox">
          {hits.map((h, i) => (
            <li key={h.href} id={`${id}o${i}`} role="option" aria-selected={i === act} className={i === act ? 'on' : ''}
              onMouseDown={e => e.preventDefault()} onClick={() => go(h.href)}>
              <b>{h.title}</b><small>{h.sub}</small>
            </li>
          ))}
          {!hits.length && <li className="none" role="option" aria-selected="false">No recipe by that name yet. Press Enter to see close matches.</li>}
          {!!hits.length && <li className="all" role="option" aria-selected="false" onMouseDown={e => e.preventDefault()} onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)}>See all results for “{q.trim()}” →</li>}
        </ul>
      )}
    </form>
  );
}
