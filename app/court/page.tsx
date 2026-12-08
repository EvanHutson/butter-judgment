import type { Metadata } from 'next';
import Court from '@/components/Court';
export const metadata: Metadata = { title: 'The Butter Court', description: 'Bake, post a verdict, earn crumbs and climb the ranks from Taste Tester to Supreme Butter Court.', alternates: { canonical: '/court' } };
export default function CourtPage() {
  return (
    <section className="band court"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(34px,5vw,56px)' }}>The Butter Court</h1>
      <p className="lede2">Post a verdict after you bake and earn crumbs. Climb from Taste Tester to Supreme Butter Court, collect badges, and unlock real perks.</p>
      <Court />
    </div></section>
  );
}
