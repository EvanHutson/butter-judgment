import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SEASONS, seasonPage } from '@/lib/seasons';
import { holidayHref } from '@/lib/holiday';
import { collageArt } from '@/lib/art';
import HolidayTile from '@/components/HolidayTile';
import { SITE } from '@/lib/site';
import { Newsletter } from '@/components/HubBits';
import PunchCard from '@/components/PunchCard';

export const dynamicParams = false;
export function generateStaticParams() {
  return SEASONS.filter(s => s.href.startsWith('/seasonal/')).map(s => ({ season: s.k }));
}
export async function generateMetadata({ params }: { params: Promise<{ season: string }> }): Promise<Metadata> {
  const s = seasonPage((await params).season);
  if (!s) return {};
  const names = s.picks.slice(0, 4).map(p => p.name.toLowerCase()).join(', ');
  return {
    title: `${s.title}: recipes tuned to you`,
    description: `${s.d} ${names[0].toUpperCase() + names.slice(1)} and more, each one adjustable to your texture, batch size and bakeware.`,
    alternates: { canonical: s.href },
    openGraph: { title: `${s.title} · Butter Judgment`, description: s.d },
  };
}

export default async function SeasonPage({ params }: { params: Promise<{ season: string }> }) {
  const s = seasonPage((await params).season);
  if (!s) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: s.title, itemListElement: s.picks.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE.url + holidayHref(p), name: p.name })) };
  const others = SEASONS.filter(x => x.k !== s.k);
  return (
    <>
      <section className="band cathero" style={{ ['--c' as any]: s.color }}><div className="wrap cathead">
        <div>
          <div className="crumbs"><a href="/">Butter Judgment</a> / <span>{s.label}</span></div>
          <h1>{s.emoji} {s.title}</h1>
          <p className="lede">{s.d} Every recipe scales to your crowd and adjusts to your oven and pans.</p>
        </div>
        <svg className="catart" viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: collageArt(s.picks.slice(0, 3).map(p => p.id)) }} />
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="band"><div className="wrap">
        <div className="tiles libgrid">{s.picks.map(p => <HolidayTile key={p.name} p={p} />)}</div>
      </div></section>
      <section className="band" style={{ background: 'var(--tint)' }}><div className="wrap">
        <h2 style={{ fontSize: 'clamp(26px,3.4vw,36px)' }}>Baking through the year</h2>
        <nav className="seasonnav" aria-label="Other seasons">{others.map(x => <a key={x.k} href={x.href}>{x.emoji} {x.label}</a>)}</nav>
      </div></section>
      <section className="band" id="punch"><div className="wrap" style={{ maxWidth: 640 }}>
        <PunchCard only={s.k} here={`${s.href}#punch`} />
      </div></section>
      <section className="band news"><div className="wrap newsgrid"><div>
        <h2>Get the Butter Rules, free</h2>
        <p>A free one-page cheat sheet on what cold, soft, melted and browned butter do to your bake. Then seasonal bakes, one swap and one busted myth every Thursday.</p></div>
        <Newsletter source={`season-${s.k}`} />
      </div></section>
    </>
  );
}
