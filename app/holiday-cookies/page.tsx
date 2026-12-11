import type { Metadata } from 'next';
import { HOLIDAY, holidayHref } from '@/lib/holiday';
import { R } from '@/lib/bj';
import { styleArt, collageArt } from '@/lib/art';
import { readableBg } from '@/lib/contrast';
import { SITE } from '@/lib/site';
import { Newsletter } from '@/components/HubBits';

export const metadata: Metadata = {
  title: 'Holiday cookies: gingerbread, blossoms, sugar cookies and more',
  description: 'The holiday cookie tray, tuned to you: gingerbread people, peanut butter blossoms, cut-out sugar cookies, snickerdoodles and shortbread. Scale any batch, see what keeps and what ships.',
  alternates: { canonical: '/holiday-cookies' },
  openGraph: { title: 'Holiday cookies · Butter Judgment', description: 'Gingerbread, blossoms, sugar cookies and more. Every recipe adjusts to your texture, batch and bakeware.' },
};

const PLAN: [string, string][] = [
  ['2 to 3 weeks ahead', 'Make and freeze dough for gingerbread, sugar cookies and shortbread. Wrapped well, it keeps for 3 months.'],
  ['1 week ahead', 'Bake the long keepers: shortbread, gingersnaps and cut-outs. Store them airtight at room temperature.'],
  ['2 to 3 days ahead', 'Decorate cut-outs so the icing has time to set hard before stacking.'],
  ['The day before', 'Bake the soft ones last: blossoms, frosted sugar cookies and anything chewy.'],
];

export default function Holiday() {
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Holiday cookies', itemListElement: HOLIDAY.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE.url + holidayHref(p), name: p.name })) };
  return (
    <>
      <section className="band cathero" style={{ ['--c' as any]: '#7a2e22' }}><div className="wrap cathead">
        <div>
          <div className="crumbs"><a href="/">Butter Judgment</a> / <a href="/recipes">Recipes</a> / <span>Holiday cookies</span></div>
          <h1>Holiday cookies, tuned to you</h1>
          <p className="lede">Ten cookie-tray classics, from gingerbread people to peanut butter blossoms. Each one scales to any batch, adjusts to your oven and pans, and tells you how long it keeps and whether it survives the post.</p>
          <p className="catcount">{HOLIDAY.length} cookies · plan ahead below</p>
        </div>
        <svg className="catart" viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: collageArt(['gingerbread', 'peanut-butter-blossoms', 'sugar-cookies']) }} />
      </div></section>
      <section className="band"><div className="wrap">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <div className="tiles libgrid">
          {HOLIDAY.map(p => {
            const r = R[p.id];
            return (
              <a key={p.name} className="tile" href={holidayHref(p)} style={{ ['--c' as any]: r.hero, ['--cd' as any]: readableBg(r.hero) }}>
                <div className="art"><svg viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: styleArt(p.id, p.style, p.mix) }} /></div>
                <div className="tx"><h2>{p.name}{p.tag && <span className="tested">{p.tag}</span>}</h2><p>{p.why}</p>
                  <div className="chips"><span>Keeps {p.keeps}</span>{p.ship && <span>Ships well</span>}</div>
                  <p className="go" style={{ margin: '12px 0 0' }}>Open the lab →</p></div>
              </a>
            );
          })}
        </div>
      </div></section>
      <section className="band"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Plan your cookie tray</h2>
        <p className="lede2">Bake in the right order and everything tastes fresh on the day.</p>
        <ol className="holplan">{PLAN.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        <div className="holtips">
          <div><h3>Shipping cookies</h3><p>Send sturdy, dry cookies: shortbread, gingersnaps, cut-outs and chewy gingerbread. Skip anything frosted or with a soft chocolate top. Stack them back to back in pairs, wrap each stack, and fill every gap in the tin so nothing moves.</p></div>
          <div><h3>Cookie swap maths</h3><p>For a swap, bake one dozen per guest plus a dozen to share. Every recipe here scales to the exact count: type the number and the eggs, butter and bake times all recalculate.</p></div>
          <div><h3>Freezing</h3><p>Freeze dough, not decorated cookies. Scoop or roll it first, freeze on a tray, then bag it. Bake straight from frozen and add 1 to 2 minutes.</p></div>
        </div>
      </div></section>
      <section className="band news"><div className="wrap newsgrid"><div>
        <h2>Bake Better, every Thursday</h2>
        <p>Holiday timing tips, one swap and one busted myth a week, straight to your inbox.</p></div>
        <Newsletter source="holiday" />
      </div></section>
    </>
  );
}
