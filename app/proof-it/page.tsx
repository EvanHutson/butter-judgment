import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import Court from '@/components/Court';
export const metadata: Metadata = pageMeta("Proof It", "Bake it, then prove it: post a verdict, earn crumbs and fill the seasonal punch card and climb from Taste Tester to Butter Legend.", '/proof-it');
export default function ProofItPage() {
  return (
    <section className="band court"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>Proof It</h1>
      <p className="lede2">Post a verdict or log a bake to earn crumbs. Keep a weekly streak, fill the seasonal punch card, and climb from Taste Tester to Butter Legend.</p>
      <Court />
    </div></section>
  );
}
