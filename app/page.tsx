import Tile from '@/components/Tile';
import { MascotQuip, LevelPicker, HubFixer, Vote, Newsletter } from '@/components/HubBits';
import Court from '@/components/Court';
import AdSlot from '@/components/AdSlot';
import { SLUGS, FEATURED } from '@/lib/recipes';
import { SW } from '@/lib/bj';
import HolidayTile from '@/components/HolidayTile';
import { seasonFor } from '@/lib/seasons';
import ShopShelf from '@/components/ShopShelf';
import { P, SHELVES } from '@/lib/shop';
import Showcase from '@/components/Showcase';

// The seasonal feature is picked by date, so rebuild the page hourly to roll it over on time.
export const revalidate = 3600;

export default function Home() {
  const season = seasonFor();
  const giftSeason = new Date().getMonth() >= 10, shelf = SHELVES.find(x => x.k === (giftSeason ? 'gifts' : 'bakeware'))!;
  const swaps = Object.values(SW).reduce((a: number, l: any) => a + l.length, 0);
  return (
    <>
      <section className="hhero band"><div className="wrap">
        <div className="hgrid"><div>
          <span className="eyebrow">Free baking labs · every step explained</span>
          <h1>Better bakes start with Butter Judgment.</h1>
          <p>Tell us how you like it: chewy or cakey, flaky or fudgy. We scale the recipe, swap what you’re missing and explain every step, so your next batch beats your last.</p>
          <div className="cta"><a className="cta1" href="/recipes/chocolate-chip-cookies">Start with chocolate chip cookies →</a><a className="cta2" href="/recipes">Browse every recipe</a></div>
          <div className="jump"><span>Or jump to</span><a href="/recipes/cinnamon-rolls">Cinnamon rolls</a><a href="/recipes/pizza-dough">Pizza dough</a><a href="/recipes/brownies">Brownies</a><a href="/fix">Fix a bad bake</a></div>
          <a className="holbanner" href="#season" style={{ background: season.color }}><b>{season.emoji} {season.label}</b><span>{season.d}</span><em>See what to bake ↓</em></a>
          <LevelPicker />
          <div className="trust"><span>{SLUGS.length} recipe labs</span><span>{swaps} swaps explained</span><span>3 skill levels</span><span>Free to use</span></div>
        </div><MascotQuip /></div>
        <div className="tiles">{FEATURED.map(id => <Tile key={id} id={id} />)}</div>
        <p className="moreall"><a className="cta2" href="/recipes">See all {SLUGS.length} recipes →</a></p>
        <div className="how">
          <div><b>Make the call</b><span>Chewy or crumbly, fudgy or cakey. Slide between tested styles and the recipe rebuilds itself.</span></div>
          <div><b>Scale the batch</b><span>Any count or pan size. Eggs, sticks of butter and teaspoons all recalculate.</span></div>
          <div><b>Hear the verdict</b><span>Out of butter? Bold. Swap in shortening and see exactly what changes, and why.</span></div>
        </div>
      </div></section>
      <section className="band seasonband" id="season" style={{ ['--c' as any]: season.color }}><div className="wrap">
        <div className="holsec"><div><span className="eyebrow">In season now</span><h2>{season.emoji} {season.title}</h2><p>{season.d}</p></div><a className="cta1" href={season.href}>{season.cta} →</a></div>
        <div className="tiles libgrid">{season.picks.slice(0, 4).map(p => <HolidayTile key={p.name} p={p} />)}</div>
      </div></section>
      <Showcase />
      <div className="band homeshop"><div className="wrap">
        <ShopShelf id="home-gear" title={giftSeason ? '🎁 Gift ideas for bakers' : 'Gear we love'} d={giftSeason ? 'The tools we would be thrilled to unwrap. Stocking stuffers to the dream mixer.' : shelf.d} items={P.filter(shelf.filter)} place="home" />
        <a className="shoplink" href="/shop">See the full gift guide →</a>
      </div></div>
      <AdSlot name="hub-1" />
      <section className="band" id="fixer"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Bake Fixer: what went wrong?</h2>
        <p className="lede2">Pick your bake and what happened. You get the likely cause, the fix, and a one-tap change to the recipe for next time.</p>
        <HubFixer />
      </div></section>
      <section className="band ai"><div className="wrap aigrid"><div>
        <h2>Ask the Butter Judge</h2>
        <p>Sunken middle? Greasy bottom? Describe what happened in your own words and the Butter Judge gives you the likely cause, the fix and what to change next time. Free accounts get a few questions a day; Lab Pro gets plenty.</p>
        <a className="ctalight" href="/fix">Ask a question</a></div>
        <div className="chat" role="img" aria-label="Example: a baker asks why their banana bread sank and gets a three-line answer">
          <div className="msg me">My banana bread sank in the middle. I’m a beginner.</div>
          <div className="msg bot"><b>Butter Judge</b><ul><li>Likely cause: underbaked centre, or too much leavening</li><li>The fix: bake until a skewer comes out with a few moist crumbs, not wet batter</li><li>Next time: level your baking soda and use a light metal pan</li></ul></div>
          <div className="mock">Example answer</div></div>
      </div></section>
      <section className="band court" id="proof-it"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Proof It: bake it, then prove it</h2>
        <p className="lede2">Post a verdict or log a bake to earn crumbs. Keep a weekly streak, fill the seasonal punch card, and climb from Taste Tester to Butter Legend.</p>
        <Court />
      </div></section>
      <section className="band" id="vote" style={{ background: 'var(--tint)' }}><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>You be the judge: what should we test next?</h2>
        <p className="lede2">One vote each, and you can change it. The winner gets the full treatment: textures, swaps and the science.</p>
        <Vote />
      </div></section>
      <section className="band news" id="news"><div className="wrap newsgrid"><div>
        <h2>Bake Better, every Thursday</h2>
        <p>One experiment, one swap and one busted myth a week from the Butter Judgment kitchen.</p></div>
        <Newsletter />
      </div></section>
    </>
  );
}
