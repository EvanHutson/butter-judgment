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


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Better bakes start with Butter Judgment`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: 'website', locale: 'en_US', title: SITE.name, description: `Better bakes start with Butter Judgment. ${SITE.description}` },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};
export const viewport: Viewport = { themeColor: '#FFD23F' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Consent />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
