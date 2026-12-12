import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import Court from '@/components/Court';
import { Vote } from '@/components/HubBits';
export const metadata: Metadata = pageMeta("Proof It", "Bake it, then prove it: post a verdict, earn crumbs and fill the seasonal punch card and climb from Taste Tester to Butter Legend.", '/proof-it');
export default function ProofItPage() {
  return (
    <>
    <section className="band court"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>Proof It</h1>
      <p className="lede2">Post a verdict or log a bake to earn crumbs. Keep a weekly streak, fill the seasonal punch card, and climb from Taste Tester to Butter Legend.</p>
      <Court />
    </div></section>
    <section className="band" id="vote" style={{ background: 'var(--tint)' }}><div className="wrap">
      <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>You be the judge: what should we test next?</h2>
      <p className="lede2">One vote each, and you can change it. The winner gets the full treatment: textures, swaps and the science.</p>
      <Vote />
    </div></section>
    </>
  );
}
