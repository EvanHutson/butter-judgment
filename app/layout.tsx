import type { Metadata, Viewport } from 'next';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import '@fontsource-variable/nunito-sans';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Consent from '@/components/Consent';
import { SITE } from '@/lib/site';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import AdsLoader from '@/components/AdsLoader';
import GA from '@/components/GA';
import { ADSENSE } from '@/lib/ads';
import { SAME_AS } from '@/lib/social';


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Better bakes start with Butter Judgment`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: 'website', locale: 'en_US', title: SITE.name, description: `Better bakes start with Butter Judgment. ${SITE.description}` },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFY || undefined,
    other: {
      ...(process.env.NEXT_PUBLIC_BING_VERIFY ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFY } : {}),
      ...(process.env.NEXT_PUBLIC_PINTEREST_VERIFY ? { 'p:domain_verify': process.env.NEXT_PUBLIC_PINTEREST_VERIFY } : {}),
      ...(ADSENSE ? { 'google-adsense-account': ADSENSE } : {}),
    },
  },
};
export const viewport: Viewport = { themeColor: '#FFD23F' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([{ '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png`, width: 512, height: 512 }, image: `${SITE.url}/opengraph-image`, email: SITE.email, slogan: SITE.tagline, sameAs: SAME_AS }, { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.name, alternateName: ['ButterJudgment', 'butterjudgment.com'], url: SITE.url, publisher: { '@id': `${SITE.url}/#org` } }]) }} />
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Consent />
        <Analytics />
        <SpeedInsights />
        <AdsLoader />
        <GA />
      </body>
    </html>
  );
}
