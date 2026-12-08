import type { MetadataRoute } from 'next';
import { SLUGS } from '@/lib/recipes';
import { SITE } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...['', '/recipes', '/fix', '/science', '/swaps', '/court', '/pro', '/about'].map(p => ({ url: SITE.url + p, lastModified: now, priority: p === '' ? 1 : 0.7 })),
    ...SLUGS.map(id => ({ url: `${SITE.url}/recipes/${id}`, lastModified: now, priority: 0.9 })),
  ];
}
