'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogoMark } from './Logo';
import { useUser } from '@/lib/useUser';

const gifty = () => { const m = new Date().getMonth(); return m >= 10 ? 'Gifts' : 'Gear'; };
const LINKS: [string, string][] = [['/recipes', 'Recipes'], ['/holiday-baking', 'Holiday'], ['/shop', gifty()], ['/fix', 'Fix a bake'], ['/science', 'Science'], ['/swaps', 'Swaps'], ['/proof-it', 'Proof It']];

export default function Nav() {
  const path = usePathname();
  const { user } = useUser();
  return (
    <header className="nav"><div className="wrap">
      <Link className="brand" href="/"><LogoMark />Butter Judgment</Link>
      <nav aria-label="Main">
        {LINKS.map(([h, l]) => <Link key={h} href={h} className={path === h || (h === '/recipes' && path.startsWith('/recipes')) ? 'on' : ''} aria-current={path === h ? 'page' : undefined}>{l}</Link>)}
        <Link className={'pro' + (path === '/pro' ? ' on' : '')} href="/pro">Lab Pro</Link>
      </nav>
      <Link className="navacct" href={user ? '/account' : '/login'}>{user ? 'My bakes' : 'Sign in'}</Link>
    </div></header>
  );
}
