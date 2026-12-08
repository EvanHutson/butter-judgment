import Link from 'next/link';
import { LogoMark } from './Logo';
export default function Footer() {
  return (
    <footer className="band"><div className="wrap">
      <p className="catch">Better bakes start with Butter Judgment.</p>
      <span className="brand" style={{ color: 'var(--by)' }}><LogoMark />Butter Judgment</span>
      <Link href="/recipes">All recipes</Link><Link href="/fix">Bake Fixer</Link><Link href="/science">Science 101</Link>
      <Link href="/swaps">Swap guide</Link><Link href="/court">Butter Court</Link><Link href="/pro">Lab Pro</Link>
      <Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
      <span>© {new Date().getFullYear()} Butter Judgment</span>
    </div></footer>
  );
}
