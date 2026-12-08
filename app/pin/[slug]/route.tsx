import { pinCard } from '@/lib/og';
import { R, H1 } from '@/lib/bj';
import { SLUGS } from '@/lib/recipes';
export const dynamic = 'force-static';
export function generateStaticParams() { return SLUGS.map(slug => ({ slug })); }
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!R[slug]) return new Response('Not found', { status: 404 });
  return pinCard(slug, H1[slug] || R[slug].n, R[slug].hero);
}
