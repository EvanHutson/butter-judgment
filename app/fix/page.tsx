import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { HubFixer } from '@/components/HubBits';
export const metadata: Metadata = pageMeta("Bake Fixer: what went wrong?", "Flat cookies, dry brownies, sunken banana bread? Find the likely cause, the fix and what to change next time, or ask the Butter Judge.", '/fix');
export default function Fix() {
  return (
    <section className="band"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>Bake Fixer: what went wrong?</h1>
      <p className="lede2">Pick your bake and what happened. You get the likely cause, the fix, and a one-tap change to the recipe for next time. Not on the list? Ask the Butter Judge in your own words.</p>
      <HubFixer />
    </div></section>
  );
}
