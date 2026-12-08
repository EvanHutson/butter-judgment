import { recipeCard, OG_SIZE } from '@/lib/og';
import { R, H1 } from '@/lib/bj';
import { SLUGS } from '@/lib/recipes';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'A Butter Judgment recipe';
export function generateStaticParams() { return SLUGS.map(slug => ({ slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return recipeCard(slug, H1[slug] || R[slug].n, R[slug].hero);
}
