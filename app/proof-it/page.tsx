import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import Court from '@/components/Court';
export const metadata: Metadata = pageMeta("Proof It", "Bake it, then prove it: post a verdict, earn crumbs and climb the ranks from Taste Tester to Supreme Butter Judge.", '/proof-it');
export default function ProofItPage() {
  return (
    <section className="band court"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>Proof It</h1>
      <p className="lede2">Post a verdict after you bake and earn crumbs. Climb from Taste Tester to Supreme Butter Judge, collect badges, and unlock real perks.</p>
      <Court />
    </div></section>
  );
}
