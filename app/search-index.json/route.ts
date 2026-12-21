import { R, CATS } from '@/lib/bj';
import { CC } from '@/lib/copycat';
import { buildIndex } from '@/lib/search';
// The header search box loads this only when someone opens it, so pages don't carry the recipe list.
export const dynamic = 'force-static';
export function GET() {
  return Response.json(buildIndex(R, CATS, CC), { headers: { 'cache-control': 'public, max-age=3600, stale-while-revalidate=86400' } });
}
