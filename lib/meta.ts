import type { Metadata } from 'next';
import { SITE } from './site';
/* Page metadata with matching share-card text, so links to /fix, /swaps etc. don't all preview as the homepage. */
export function pageMeta(title: string, description: string, path: string, extra: Metadata = {}): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title: `${title} · ${SITE.name}`, description, url: path, siteName: SITE.name, type: 'website', locale: 'en_US' },
    twitter: { card: 'summary_large_image', title: `${title} · ${SITE.name}`, description },
    ...extra,
  };
}
