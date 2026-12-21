import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { OVEN, OVENHUB } from '@/lib/bj';
import { collageArt } from '@/lib/art';
import { SITE } from '@/lib/site';
import { SCIENCE_VIDEOS, SERIES, ovenVideo, episodeHref } from '@/lib/science-videos';
import ScienceVideo from '@/components/ScienceVideo';
import EpisodeCard from '@/components/SciCard';
export const metadata: Metadata = pageMeta(`${SERIES}: baking science videos`, "Short videos on why bakes do what they do: flaky crust, glossy pecan pie, chewy bagels, airy focaccia. Then meet the cast: what flour, fat, sugar, eggs, leaveners and salt actually do.", '/science');
const CAST: [string, string, string][] = [
  ['Flour', 'The builder', 'Flour carries two proteins, glutenin and gliadin, that link up when they meet water and get stirred. The result is gluten, a stretchy net that traps gas. Want chewy? Build more net. Want tender? Stir less, add fat, or use lower-protein flour.'],
  ['Fat', 'The peacekeeper', 'Fat coats flour proteins so they can’t join hands, which keeps things tender. Butter is about 80% fat and 16% water, and that water becomes steam. Shortening and oil are pure fat. Same job, different results.'],
  ['Sugar', 'The water thief', 'Sugar is hygroscopic: it grabs and holds water. That keeps bakes moist, slows gluten, and in the oven sugar melts, spreads and browns. Brown sugar’s molasses holds even more water, which is why it means chewy.'],
  ['Eggs', 'The multitasker', 'Whites are protein and water. They set into structure and can be whipped into foam. Yolks bring fat and lecithin, a natural emulsifier that keeps fat and water friendly. One ingredient, four jobs.'],
  ['Leaveners', 'The bubble makers', 'Baking soda is a base. It needs an acid (buttermilk, brown sugar, natural cocoa) to make CO₂, and it speeds browning. Baking powder is soda with the acid already in the can. Most is double-acting: it fizzes once when wet and again in the heat.'],
  ['Salt', 'The amplifier', 'Salt doesn’t make sweets salty. It switches off bitterness and turns up everything else, and it tightens gluten a little. Leave it out and chocolate tastes flat and butter tastes like nothing.'],
];
export default function Science() {
  const vid = ovenVideo();
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: SERIES, itemListElement: SCIENCE_VIDEOS.map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE.url + episodeHref(v), name: v.title })) };
  return (
    <>
      <section className="band syehero"><div className="wrap syehead">
        <div>
          <span className="eyebrow">A Butter Judgment video series</span>
          <h1>{SERIES}</h1>
          <p className="lede">Why does pie crust flake? Why do bagels get boiled? Each short video answers one baking question. Tap an episode to watch it and walk through what happens, step by step, with the ingredients that do the work.</p>
          <p className="syecount">{SCIENCE_VIDEOS.length} episodes · under a minute each</p>
        </div>
        <svg className="catart" viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: collageArt(['croissants', 'pecan-pie', 'cinnamon-rolls']) }} />
      </div></section>
      <section className="band s101"><div className="wrap">
        <h2>The episodes</h2>
        <div className="sye-grid">{SCIENCE_VIDEOS.map((v, i) => <EpisodeCard key={v.slug} v={v} n={i + 1} />)}</div>

        <h2 style={{ marginTop: 56 }}>Meet the cast</h2>
        <p className="lede2">Every bake on this site uses the same handful of ingredients. Think of them like players on a team: change the lineup or how much each one plays, and you get a totally different result. Learn the characters once and every recipe starts to make sense.</p>
        <div className="cast">{CAST.map(x => <div key={x[0]}><b>{x[0]}</b><i>{x[1]}</i><p>{x[2]}</p></div>)}</div>
        <div className="weigh"><b>120–160 g</b><p>That’s how much “1 cup of flour” can weigh, depending on whether you spoon it in or scoop and pack it. The difference is a third more flour, which can turn a chewy cookie cakey. Every recipe here shows grams too. Use them if you own a scale.</p></div>
        <div className="ovwrap" style={{ marginTop: 44 }}><div className="ovenvid">
          <div className="ovhead"><h2 style={{ fontSize: 'clamp(26px,3.4vw,36px)' }}>What happens inside the oven</h2>
            <p className="lede2">Baking is a relay race run by temperature. These are the hand-offs, from the moment the dough goes in to the moment it browns.</p></div>
          {vid && <aside className="ovside"><ScienceVideo v={vid} place="science_page" schema /></aside>}
          <ol className="oven">{OVEN.map((o: any) => <li key={o.k}><span className="t">{o.t}<small>{o.c}</small></span><div><h3>{o.h}</h3><p>{(OVENHUB as any)[o.k]}</p></div></li>)}</ol>
        </div></div>
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
