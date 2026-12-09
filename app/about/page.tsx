import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
export const metadata: Metadata = pageMeta("About", "Why Butter Judgment exists, how the recipes work and how we test them.", '/about');
export default function About() {
  return (
    <section className="band"><div className="wrap prose">
      <h1>About Butter Judgment</h1>
      <p>Most recipes give you one version and hope it’s the one you wanted. Butter Judgment gives you the controls instead. Slide from chewy to cakey, scale to any batch, swap what you’re missing, and see why each change does what it does.</p>
      <h2>How the recipes work</h2>
      <p>Every recipe has a set of fully written styles, like soft and chewy or thick and crumbly cookies. Those are the anchors. When you drag the sliders between them, the amounts, oven temperature and timing are blended between the nearest styles, and the method follows the closest one. Blends are labelled so you always know when you’re off the map.</p>
      <h2>How we test</h2>
      <p>Recipes are built from standard baker’s ratios and then baked. Recipes marked “New: test bake pending” haven’t finished their test bakes yet. Baker verdicts, with the exact setup each baker used, are how we find out which versions win, and every recipe report gets read before the next round of testing.</p>
      <h2>Reviews are real</h2>
      <p>Every star rating on this site comes from a signed-in baker. We don’t buy, seed or edit reviews, and the ratings shown in search results are the same ones you see on the page.</p>
      <h2>Say hello</h2>
      <p>Recipe question, bake that went sideways, or a partnership idea? Email <a href="mailto:hello@butterjudgment.com">hello@butterjudgment.com</a>. A real person reads every message.</p>
      <p><b>Better bakes start with Butter Judgment.</b></p>
    </div></section>
  );
}
