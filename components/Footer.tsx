import Link from 'next/link';
import { LogoMark } from './Logo';
import { AMAZON_TAG, AFF_NOTE } from '@/lib/aff';
import SocialIcons from './SocialIcons';
export default function Footer() {
  return (
    <footer className="band"><div className="wrap">
      <p className="catch">Better bakes start with Butter Judgment.</p>
      <span className="brand" style={{ color: 'var(--by)' }}><LogoMark />Butter Judgment</span>
      <SocialIcons />
      <Link href="/recipes">All recipes</Link><Link href="/holiday-baking">Holiday baking</Link><Link href="/copycat">Copycat favorites</Link><Link href="/shop">Gifts and gear</Link><Link href="/fix">Bake Fixer</Link><Link href="/science">Science You Can Eat</Link>
      <Link href="/swaps">Swap guide</Link><Link href="/proof-it">Proof It</Link><Link href="/pro">Lab Pro</Link>
      <Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="mailto:hello@butterjudgment.com">Contact</a>
      <span>© {new Date().getFullYear()} Butter Judgment</span>
      {AMAZON_TAG && <p className="affnote">{AFF_NOTE}</p>}
    </div></footer>
  );
}
