import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { P, SHELVES, amazonUrl } from '@/lib/shop';
import { AFF_NOTE } from '@/lib/aff';
import ShopShelf from '@/components/ShopShelf';
import { SITE } from '@/lib/site';
import { Newsletter } from '@/components/HubBits';

const shopMeta = pageMeta('Gift ideas for bakers and our favourite baking tools',
  'Holiday gift ideas for bakers, stocking stuffers and the bakeware our recipes are written for: scales, sheet pans, Bundt pans, cutters, thermometers, mixers, knives and oven mitts.', '/shop');
export const metadata: Metadata = { ...shopMeta, openGraph: { ...shopMeta.openGraph, images: [{ url: '/shop/opengraph-image', width: 1200, height: 630, alt: 'Gift ideas for bakers from Butter Judgment' }] }, twitter: { ...shopMeta.twitter, images: ['/shop/opengraph-image'] } };

export default function Shop() {
  const shelves = SHELVES.map(s => ({ ...s, items: P.filter(s.filter) })).filter(s => s.items.length);
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Gift ideas for bakers', itemListElement: P.filter(SHELVES[0].filter).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.pick, url: amazonUrl(p) || SITE.url + '/shop' })) };
  return (
    <>
      <section className="band shophero"><div className="wrap">
        <div className="crumbs"><a href="/">Butter Judgment</a> / Gifts and gear</div>
        <h1>🎁 Gift ideas for bakers, and the gear we love</h1>
        <p className="lede">The tools our recipes are written for, plus the gifts we would be happy to unwrap. Each one has a named pick, a reason, and the recipes it's used in.</p>
        <nav className="holjump" aria-label="Jump to a section">{shelves.map(s => <a key={s.k} href={`#${s.k}`}>{s.title.replace(' in your life', '')}</a>)}</nav>
        <p className="fine affnote2">{AFF_NOTE} Prices change often, so check them on Amazon.</p>
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="band shopbody"><div className="wrap">
        {shelves.map(s => <ShopShelf key={s.k} id={s.k} title={s.title} d={s.d} items={s.items} place={`shop_${s.k}`} />)}
      </div></div>
      <section className="band news"><div className="wrap newsgrid"><div>
        <h2>Bake Better, every Thursday</h2>
        <p>One recipe, one swap and one gear tip a week, straight to your inbox.</p></div>
        <Newsletter source="shop" />
      </div></section>
    </>
  );
}
