import { versionCard } from '@/lib/og';
import { describeVersion } from '../describe';
export async function GET(_: Request, { params }: { params: Promise<{ slug: string; code: string }> }) {
  const { slug, code } = await params; const v = describeVersion(slug, code);
  if (!v) return new Response('Not found', { status: 404 });
  const res = await versionCard(slug, v);
  res.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  return res;
}
