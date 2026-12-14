import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name, short_name: SITE.name, description: SITE.tagline, start_url: '/', display: 'browser',
    background_color: '#FFF6DF', theme_color: '#FFD23F',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon1.png', sizes: '192x192', type: 'image/png' },
      { src: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
