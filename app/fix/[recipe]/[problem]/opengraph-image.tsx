import { fixCard, OG_SIZE } from '@/lib/og';
import { R } from '@/lib/bj';
import { fixPages, findFix } from '@/lib/seo';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'A Butter Judgment Bake Fixer answer';
export function generateStaticParams() { return fixPages().map(p => ({ recipe: p.id, problem: p.slug })); }
export default async function Image({ params }: { params: Promise<{ recipe: string; problem: string }> }) {
  const { recipe, problem } = await params; const p = findFix(recipe, problem)!;
  return fixCard(recipe, p.f.q, R[recipe].hero);
}
