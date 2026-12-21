import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta } from '@/lib/meta';
import { R } from '@/lib/bj';
import { SITE } from '@/lib/site';
import { SCIENCE_VIDEOS, SERIES, episode, episodeHref } from '@/lib/science-videos';
import SciEpisode from '@/components/SciEpisode';
import EpisodeCard from '@/components/SciCard';

export const dynamicParams = false;
export function generateStaticParams() { return SCIENCE_VIDEOS.map(v => ({ slug: v.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = episode((await params).slug);
  if (!v) return {};
  return pageMeta(`${v.title} · ${SERIES}`, `${v.blurb} Watch the video, then walk through what happens step by step, ingredient by ingredient.`, episodeHref(v));
}

const dur = (s: number) => s < 60 ? `${s} sec` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default async function Episode({ params }: { params: Promise<{ slug: string }> }) {
  const v = episode((await params).slug);
  if (!v) notFound();
  const n = SCIENCE_VIDEOS.indexOf(v) + 1, r = R[v.recipe];
  const more = [...SCIENCE_VIDEOS.slice(n), ...SCIENCE_VIDEOS.slice(0, n - 1)].slice(0, 4);
  const ld = [{
    '@context': 'https://schema.org', '@type': 'VideoObject', name: v.title, description: v.blurb,
    thumbnailUrl: `${SITE.url}${v.poster}`, contentUrl: `${SITE.url}${v.src}`, uploadDate: v.uploaded,
    duration: `PT${v.seconds}S`, publisher: { '@id': `${SITE.url}/#org` },
    hasPart: v.steps.map((s, i) => ({ '@type': 'Clip', name: s.h, startOffset: Math.floor(s.t), endOffset: Math.floor(v.steps[i + 1]?.t ?? v.seconds), url: `${SITE.url}${episodeHref(v)}?t=${Math.floor(s.t)}` })),
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Butter Judgment', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: SERIES, item: `${SITE.url}/science` },
      { '@type': 'ListItem', position: 3, name: v.name, item: `${SITE.url}${episodeHref(v)}` },
    ],
  }];
  return (
    <section className="band syeep"><div className="wrap">
      <div className="crumbs sye-crumbs"><a href="/">Butter Judgment</a> / <a href="/science">{SERIES}</a> / <span>{v.name}</span></div>
      <span className="eyebrow">{SERIES} · Episode {n}</span>
      <h1>{v.title}</h1>
      <p className="lede2">{v.blurb} {dur(v.seconds)}.</p>
      <SciEpisode v={v} cast={r.cast} />
      <div className="sye-bake">
        <div><b>Now put it to work</b><p>See the science on your own counter with our {r.n.toLowerCase()} recipe. Every step tells you why.</p></div>
        <a className="btn main" href={`/recipes/${v.recipe}`}>Bake the {r.n.toLowerCase()} →</a>
      </div>
      <h2 className="sye-moreh">More {SERIES}</h2>
      <div className="sye-grid sye-grid-sm">{more.map(m => <EpisodeCard key={m.slug} v={m} n={SCIENCE_VIDEOS.indexOf(m) + 1} />)}</div>
      <p style={{ marginTop: 22 }}><a className="sye-all" href="/science">See every episode →</a></p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div></section>
  );
}
