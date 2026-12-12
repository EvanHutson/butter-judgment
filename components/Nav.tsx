'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogoMark } from './Logo';
import { useUser } from '@/lib/useUser';

const gifty = () => { const m = new Date().getMonth(); return m >= 10 ? 'Gift guide' : 'Gear we love'; };
// Kept short on purpose: three everyday links, the rest under More (and in the footer).
const MAIN: [string, string][] = [['/recipes', 'Recipes'], ['/fix', 'Fix a bake'], ['/proof-it', 'Proof It']];
const MORE: [string, string][] = [['/holiday-baking', 'Holiday baking'], ['/copycat', 'Copycat favorites'], ['/shop', gifty()], ['/science', 'Science 101'], ['/swaps', 'Swap guide']];

export default function Nav() {
  const path = usePathname();
  const { user } = useUser();
  const [open, setOpen] = useState(false), [more, setMore] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setOpen(false); setMore(false); }, [path]);
  useEffect(() => {
    if (!open && !more) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMore(false); } };
    const click = (e: MouseEvent) => { if (more && moreRef.current && !moreRef.current.contains(e.target as Node)) setMore(false); };
    document.addEventListener('keydown', key); document.addEventListener('click', click);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('click', click); };
  }, [open, more]);
  const on = (h: string) => path === h || (h === '/recipes' && path.startsWith('/recipes'));
  const link = ([h, l]: [string, string]) => <Link key={h} href={h} className={on(h) ? 'on' : ''} aria-current={path === h ? 'page' : undefined}>{l}</Link>;
  const moreOn = MORE.some(([h]) => on(h));
  return (
    <header className="nav"><div className="wrap">
      <Link className="brand" href="/"><LogoMark />Butter Judgment</Link>
      <nav aria-label="Main" id="mainnav" className={open ? 'open' : ''}>
        {MAIN.map(link)}
        <div className={'more' + (more ? ' show' : '')} ref={moreRef}>
          <button type="button" className={'morebtn' + (moreOn ? ' on' : '')} aria-expanded={more} aria-controls="morelist" onClick={() => setMore(m => !m)}>More <span aria-hidden="true">▾</span></button>
          <div className="morelist" id="morelist">{MORE.map(link)}</div>
        </div>
        <Link className={'pro' + (path === '/pro' ? ' on' : '')} href="/pro">Lab Pro</Link>
        <Link className="acctin" href={user ? '/account' : '/login'}>{user ? 'My bakes' : 'Sign in'}</Link>
      </nav>
      <Link className="navacct" href={user ? '/account' : '/login'}>{user ? 'My bakes' : 'Sign in'}</Link>
      <button type="button" className="menubtn" aria-expanded={open} aria-controls="mainnav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>{open ? '✕' : '☰'}</button>
    </div></header>
  );
}
