import type { MetadataRoute } from 'next';
import { SLUGS, CATS } from '@/lib/recipes';
import { SITE } from '@/lib/site';
import { R } from '@/lib/bj';
import { SEASONS } from '@/lib/seasons';
import { CC } from '@/lib/copycat';
import { SCIENCE_VIDEOS } from '@/lib/science-videos';
import { fixPages, fixFor, swapPages, stylePages } from '@/lib/seo';
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...['', '/recipes', '/holiday-baking', '/holiday-cookies', '/copycat', '/fix', '/science', '/swaps', '/proof-it', '/pro', '/about', '/privacy', '/terms'].map(p => ({ url: SITE.url + p, lastModified: now, priority: p === '' ? 1 : ['/privacy', '/terms'].includes(p) ? 0.3 : 0.7 })),
    { url: SITE.url + '/shop', lastModified: now, priority: 0.7 },
    ...SEASONS.filter(x => x.href.startsWith('/seasonal/')).map(x => ({ url: SITE.url + x.href, lastModified: now, priority: 0.7 })),
    ...Object.keys(CATS).map(k => ({ url: `${SITE.url}/recipes/category/${k}`, lastModified: now, priority: 0.8 })),
    ...SLUGS.map(id => ({ url: `${SITE.url}/recipes/${id}`, lastModified: now, priority: 0.9 })),
    ...stylePages().map(p => ({ url: `${SITE.url}/recipes/${p.id}/style/${p.style}`, lastModified: now, priority: 0.7 })),
    ...Object.values(CC as Record<string, any>).map(C => ({ url: `${SITE.url}/copycat/${C.slug}`, lastModified: now, priority: 0.8 })),
    ...Object.keys(R).filter(id => fixFor(id).length).map(id => ({ url: `${SITE.url}/fix/${id}`, lastModified: now, priority: 0.6 })),
    ...fixPages().map(p => ({ url: `${SITE.url}/fix/${p.id}/${p.slug}`, lastModified: now, priority: 0.6 })),
    ...SCIENCE_VIDEOS.map(v => ({ url: `${SITE.url}/science/${v.slug}`, lastModified: now, priority: 0.7 })),
    ...swapPages().map(p => ({ url: `${SITE.url}/swaps/${p.g}/${p.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
