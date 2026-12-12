import type { Metadata } from 'next';
import { R } from '@/lib/bj';
import { CC, CC_GROUPS, CC_NOTE } from '@/lib/copycat';
import { ccArt } from '@/lib/art';
import { readableBg } from '@/lib/contrast';
import { SITE } from '@/lib/site';
import { Newsletter } from '@/components/HubBits';

const C_: Record<string, any> = CC as any, G: [string, string, string, string[]][] = CC_GROUPS as any;
const N = Object.keys(C_).length;
export const metadata: Metadata = {
  title: `Copycat favorites: ${N} restaurant and bakery recipes to make at home`,
  description: 'Home versions of the cookies, biscuits, rolls, pretzels, loaves and cheesecake people line up for. Each one is built on a tested recipe lab, so you can scale it, swap ingredients and see why it tastes the way it does.',
  alternates: { canonical: '/copycat' },
  openGraph: { title: 'Copycat favorites · Butter Judgment', description: 'Restaurant and bakery favorites, made at home and explained.' },
};

function Tile({ k }: { k: string }) {
  const C = C_[k], r = R[C.id];
  return (
    <a className="tile" href={`/copycat/${C.slug}`} style={{ ['--c' as any]: r.hero, ['--cd' as any]: readableBg(r.hero) }}>
      <div className="art"><svg viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ccArt(k) }} /></div>
      <div className="tx"><p className="cckick">Inspired by {C.by}</p><h2>{C.name}</h2><p>{C.blurb}</p>
        <p className="go" style={{ margin: '12px 0 0' }}>Get the recipe →</p></div>
    </a>
  );
}

export default function Copycat() {
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Copycat favorites', itemListElement: G.flatMap(g => g[3]).map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/copycat/${C_[k].slug}`, name: C_[k].seo })) };
  return (
    <>
      <section className="band cathero" style={{ ['--c' as any]: '#b5651d' }}><div className="wrap cathead">
        <div>
          <div className="crumbs"><a href="/">Butter Judgment</a> / <span>Copycat favorites</span></div>
          <h1>Copycat favorites, made at home</h1>
          <p className="lede">The cookies, biscuits, rolls and cheesecake people drive across town for. We worked out what makes each one taste the way it does, then built it on one of our recipe labs so you can scale it, swap ingredients and see the science.</p>
          <nav className="holjump" aria-label="Jump to">{G.map(([k, t]) => <a key={k} href={`#${k}`}>{t}</a>)}</nav>
        </div>
        <svg className="catart" viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ccArt('levain-walnut') }} />
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {G.map(([k, t, d, keys]) => (
        <section className="band" id={k} key={k}><div className="wrap">
          <div className="holsec"><div><h2>{t}</h2><p>{d}</p></div></div>
          <div className="tiles libgrid">{keys.map(x => <Tile key={x} k={x} />)}</div>
        </div></section>
      ))}
      <section className="band"><div className="wrap" style={{ maxWidth: 760 }}>
        <p className="fine ccnote">These are new and still waiting on our test bakes. {CC_NOTE}</p>
      </div></section>
      <section className="band news"><div className="wrap newsgrid"><div>
        <h2>Bake Better, every Thursday</h2>
        <p>A new copycat now and then, one swap and one busted myth a week, straight to your inbox.</p></div>
        <Newsletter source="copycat" />
      </div></section>
    </>
  );
}
