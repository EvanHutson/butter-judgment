import type { Metadata } from 'next';
import ProPanel from '@/components/ProPanel';
import { features } from '@/lib/site';
export const metadata: Metadata = { title: 'Lab Pro', description: 'Lab Pro: pantry mode, more Ask the Butter Judge, saved settings and no ads. The free labs stay free.', alternates: { canonical: '/pro' } };
export const dynamic = 'force-dynamic';
export default function Pro() {
  const live = features.stripe();
  return (
    <>
      <section className="band prohero"><div className="wrap">
        <div className="crumbs"><a href="/" style={{ color: '#fff' }}>Butter Judgment</a> / Lab Pro</div>
        <h1>Lab Pro: a second opinion for every bake.</h1>
        <p className="lede">The free labs stay free. Pro adds the things that make you a better baker faster: bake with what’s in your pantry, ask the Butter Judge anything, and keep your perfect settings.</p>
        <ProPanel live={live} />
      </div></section>
      <section className="band"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Free vs Lab Pro</h2>
        <div className="scroll"><table className="cmpp"><thead><tr><th>Feature</th><th>Free</th><th>Lab Pro</th></tr></thead><tbody>
          <tr><th scope="row">Recipe labs: textures, scaling, units</th><td>✓</td><td>✓</td></tr>
          <tr><th scope="row">Science 101, oven timeline, swap guide</th><td>✓</td><td>✓</td></tr>
          <tr><th scope="row">Bake Fixer</th><td>✓</td><td>✓</td></tr>
          <tr><th scope="row">Ask the Butter Judge</th><td>5 a day</td><td>50 a day</td></tr>
          <tr><th scope="row">Saved settings and bake log</th><td>This device</td><td>Every device</td></tr>
          <tr><th scope="row">Ads</th><td>Light</td><td>None</td></tr></tbody></table></div>
        <div className="faq" style={{ marginTop: 28 }}><h2 style={{ fontSize: 28 }}>Questions</h2>
          <details><summary>Will the free labs stay free?</summary><p>Yes. Every recipe lab, texture, batch calculator and the swap guide stay free. Pro adds depth and convenience on top.</p></details>
          <details><summary>Can I cancel?</summary><p>Yes, online, any time, from your account page. No phone calls.</p></details>
          <details><summary>Why is it called Butter Judgment?</summary><p>Because most baking problems are judgment calls about butter: melted or cold, how much, or whether to swap it. We help you make the call, and tell you why.</p></details>
        </div>
      </div></section>
    </>
  );
}
