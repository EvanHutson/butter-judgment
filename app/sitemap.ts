import type { MetadataRoute } from 'next';
import { SLUGS, CATS } from '@/lib/recipes';
import { SITE } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...['', '/recipes', '/holiday-cookies', '/fix', '/science', '/swaps', '/proof-it', '/pro', '/about', '/privacy', '/terms'].map(p => ({ url: SITE.url + p, lastModified: now, priority: p === '' ? 1 : ['/privacy', '/terms'].includes(p) ? 0.3 : 0.7 })),
    ...Object.keys(CATS).map(k => ({ url: `${SITE.url}/recipes/category/${k}`, lastModified: now, priority: 0.8 })),
    ...SLUGS.map(id => ({ url: `${SITE.url}/recipes/${id}`, lastModified: now, priority: 0.9 })),
  ];
}
