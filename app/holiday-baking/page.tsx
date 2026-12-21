import type { Metadata } from 'next';
import { HOLIDAY, SECTIONS, holidayHref } from '@/lib/holiday';
import { collageArt } from '@/lib/art';
import HolidayTile from '@/components/HolidayTile';
import { SITE } from '@/lib/site';
import { Newsletter } from '@/components/HubBits';
import PunchCard from '@/components/PunchCard';
import ShopShelf from '@/components/ShopShelf';
import { P } from '@/lib/shop';

export const metadata: Metadata = {
  title: 'Holiday baking: cookies, Christmas morning, dinner rolls, desserts and gifts',
  description: 'Everything you bake for the holidays, tuned to you: cookie trays, monkey bread, dinner rolls, pecan and pumpkin pie, a yule log and edible gifts. Scale to your guest list, plan ahead, see what keeps.',
  alternates: { canonical: '/holiday-baking' },
  openGraph: { title: 'Holiday baking · Butter Judgment', description: 'Cookies, Christmas morning, the holiday table, desserts and edible gifts. Every recipe adjusts to your texture, batch and bakeware.' },
};

const PLAN: [string, string][] = [
  ['2 to 3 weeks ahead', 'Freeze cookie dough, pie crust discs and unbaked scones. Bake the long keepers: shortbread and gingersnaps.'],
  ['The weekend before', 'Bake and decorate cut-out cookies. Bake cranberry orange mini loaves for gifts and freeze them wrapped.'],
  ['2 days ahead', 'Bake the cheesecake and the yule log: both are better after a day or two in the fridge.'],
  ['The day before', 'Bake the pecan and pumpkin pies, dinner rolls and cornbread. Shape and coat the yeasted monkey bread in its pan, wrap it tightly and refrigerate it overnight, 8 to 16 hours, in place of the second rise. Cinnamon rolls work the same way: shape them in their pan, wrap tightly and refrigerate overnight, 8 to 16 hours.'],
  ['The big day', 'Set the monkey bread out first thing, still covered, and let it finish rising until puffy and nearly at the rim, 1 to 2 hours. Heat the oven for the last 20 minutes and bake. Chilled cinnamon rolls get the same morning rise. Warm the dinner rolls in a low oven just before dinner.'],
];

export default function HolidayBaking() {
  const all = [...HOLIDAY.slice(0, 4), ...SECTIONS.flatMap(s => s.picks)];
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Holiday baking', itemListElement: all.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE.url + holidayHref(p), name: p.name })) };
  return (
    <>
      <section className="band cathero" style={{ ['--c' as any]: '#7a2e22' }}><div className="wrap cathead">
        <div>
          <div className="crumbs"><a href="/">Butter Judgment</a> / <span>Holiday baking</span></div>
          <h1>Holiday baking, planned and tuned to you</h1>
          <p className="lede">The cookie tray, Christmas morning, the big dinner, the showstopper dessert and the gifts. Every recipe scales to your guest list and adjusts to your oven and pans.</p>
          <nav className="holjump" aria-label="Jump to">{[['cookies', 'Cookies'], ...SECTIONS.map(s => [s.k, s.t])].map(([k, t]) => <a key={k} href={`#${k}`}>{t}</a>)}<a href="#plan">The plan</a></nav>
        </div>
        <svg className="catart" viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: collageArt(['yule-log', 'gingerbread', 'pecan-pie']) }} />
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="band" id="cookies"><div className="wrap">
        <div className="holsec"><div><h2>Holiday cookies</h2><p>Ten cookie-tray classics, with what keeps and what ships.</p></div><a className="cta2" href="/holiday-cookies">All 10 cookies and the cookie plan →</a></div>
        <div className="tiles libgrid">{HOLIDAY.slice(0, 4).map(p => <HolidayTile key={p.name} p={p} />)}</div>
      </div></section>
      {SECTIONS.map(s => (
        <section className="band" id={s.k} key={s.k}><div className="wrap">
          <div className="holsec"><div><h2>{s.t}</h2><p>{s.d}</p></div></div>
          <div className="tiles libgrid">{s.picks.map(p => <HolidayTile key={p.name} p={p} />)}</div>
        </div></section>
      ))}
      <section className="band" id="plan"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Your holiday baking plan</h2>
        <p className="lede2">Bake in this order and everything is fresh when it counts.</p>
        <ol className="holplan five">{PLAN.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
      </div></section>
      <section className="band" id="punch"><div className="wrap" style={{ maxWidth: 640 }}>
        <PunchCard only="holiday" here="/holiday-baking#punch" />
      </div></section>
      <div className="band homeshop"><div className="wrap">
        <ShopShelf id="holiday-gear" title="🎁 Gear for holiday baking, and gifts for bakers" d="Cutters, pie plates, Bundt pans, tins and the gifts we would love to unwrap." items={P.filter(p => p.cats.includes('holiday') || p.tier === 'gift' || p.tier === 'splurge')} place="holiday_hub" />
        <a className="shoplink" href="/shop">See the full gift guide →</a>
      </div></div>
      <section className="band news"><div className="wrap newsgrid"><div>
        <h2>Bake Better, every Thursday</h2>
        <p>Holiday timing tips, one swap and one busted myth a week, straight to your inbox.</p></div>
        <Newsletter source="holiday-baking" />
      </div></section>
    </>
  );
}
