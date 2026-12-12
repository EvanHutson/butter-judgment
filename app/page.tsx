import Tile from '@/components/Tile';
import { MascotQuip, HubFixer, Newsletter } from '@/components/HubBits';
import AdSlot from '@/components/AdSlot';
import { SLUGS, FEATURED } from '@/lib/recipes';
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
  const picks = season.picks.slice(0, 4), seen = new Set(picks.map(p => p.id));
  const favs = FEATURED.filter(id => !seen.has(id)).slice(0, 8 - picks.length);
  return (
    <>
      <section className="hhero band"><div className="wrap">
        <div className="hgrid">
          <h1><span className="hl">Better bakes</span> <span className="hl">start with</span> <span className="nw">Butter Judgment.</span></h1>
          <MascotQuip />
          <div className="hcopy">
            <p>Chewy or cakey, flaky or fudgy? Slide to how you like it and the recipe rebuilds itself, with every step explained.</p>
            <div className="cta"><a className="cta1" href="/recipes/chocolate-chip-cookies">Start with chocolate chip cookies →</a></div>
            <a className="hbrowse" href="/recipes">or browse all {SLUGS.length} recipes</a>
          </div>
        </div>
      </div></section>
      <section className="band bakeband" id="season" style={{ ['--c' as any]: season.color }}><div className="wrap">
        <h2>What to bake</h2>
        <a className="seasonpill" href={season.href}>{season.emoji} {season.label} · {season.cta.toLowerCase()} →</a>
        <div className="bakerow">
          {picks.map(p => <HolidayTile key={p.name} p={p} />)}
          {favs.map(id => <Tile key={id} id={id} />)}
        </div>
        <p className="moreall"><a className="cta2" href="/recipes">See all {SLUGS.length} recipes →</a></p>
      </div></section>
      <section className="band howband"><div className="wrap">
        <div className="how">
          <div><b>Make the call</b><span>Chewy or crumbly, fudgy or cakey. Slide between tested styles and the recipe rebuilds itself.</span></div>
          <div><b>Scale the batch</b><span>Any count or pan size. Eggs, sticks of butter and teaspoons all recalculate.</span></div>
          <div><b>Hear the verdict</b><span>Out of butter? Bold. Swap in shortening and see exactly what changes, and why.</span></div>
        </div>
      </div></section>
      <Showcase />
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
      <div className="band homeshop"><div className="wrap">
        <ShopShelf id="home-gear" title={giftSeason ? '🎁 Gift ideas for bakers' : 'Gear we love'} d={giftSeason ? 'The tools we would be thrilled to unwrap. Stocking stuffers to the dream mixer.' : shelf.d} items={P.filter(shelf.filter)} place="home" />
        <a className="shoplink" href="/shop">See the full gift guide →</a>
      </div></div>
      <AdSlot name="hub-1" />
      <section className="band court proofteaser" id="proof-it"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Proof It: bake it, then prove it</h2>
        <p className="lede2">Post a verdict or log a bake to earn crumbs, keep a weekly streak and climb from Taste Tester to Butter Legend. Plus: vote on what we test next.</p>
        <a className="ctalight" href="/proof-it">See ranks and this week’s challenge →</a>
      </div></section>
      <section className="band news" id="news"><div className="wrap newsgrid"><div>
        <h2>Bake Better, every Thursday</h2>
        <p>One experiment, one swap and one busted myth a week from the Butter Judgment kitchen.</p></div>
        <Newsletter />
      </div></section>
    </>
  );
}
