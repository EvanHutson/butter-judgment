import { ADSENSE } from '@/lib/ads';
export const dynamic = 'force-static';
export function GET() {
  const pub = ADSENSE.replace(/^ca-/, '');
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : '# Ad networks will be listed here once ads are set up.\n';
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
