import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { drawAny } from '@/lib/ccdraw';
import { describeVersion } from './describe';
import Go from './go';

export async function generateMetadata({ params }: { params: Promise<{ slug: string; code: string }> }): Promise<Metadata> {
  const { slug, code } = await params; const v = describeVersion(slug, code); if (!v) return {};
  const desc = `${v.amount ? v.amount + ' · ' : ''}${v.tags.join(' · ')}. Open it, tweak it, bake it. Better bakes start with Butter Judgment.`;
  const img = `/share/${slug}/${code}/card`;
  return { title: v.title, description: desc, robots: { index: false, follow: true }, alternates: { canonical: `/recipes/${slug}` },
    openGraph: { title: v.title + ' · Butter Judgment', description: desc, images: [{ url: img, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: v.title, description: desc, images: [img] } };
}

export default async function Shared({ params }: { params: Promise<{ slug: string; code: string }> }) {
  const { slug, code } = await params; const v = describeVersion(slug, code); if (!v) notFound();
  const href = `/recipes/${slug}?v=${code}`;
  return (
    <section className="band"><div className="wrap seo" style={{ maxWidth: 640, textAlign: 'center' }}>
      <svg viewBox="0 0 400 400" width="260" height="260" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawAny(slug, v.c.st, v.s, v.r) }} />
      <h1 style={{ fontSize: 'clamp(30px,5vw,44px)' }}>{v.title}</h1>
      <p className="lede2">{v.amount}{v.amount && v.tags.length ? ' · ' : ''}{v.tags.join(' · ')}</p>
      <p><a className="cta1" href={href}>Open this version →</a></p>
      <Go href={href} />
    </div></section>
  );
}
