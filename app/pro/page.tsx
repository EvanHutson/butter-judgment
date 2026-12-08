import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import ProPanel from '@/components/ProPanel';
import { features } from '@/lib/site';
export const metadata: Metadata = pageMeta("Lab Pro", "Lab Pro: stack every swap, one-tap gluten-free, dairy-free, egg-free and less-sugar versions, kitchen mode, printable cards, 50 Butter Judge questions a day and no ads. Every recipe stays free.", '/pro');
export const dynamic = 'force-dynamic';
export default function Pro() {
  const live = features.stripe();
  return (
    <>
      <section className="band prohero"><div className="wrap">
        <div className="crumbs"><a href="/" style={{ color: '#fff' }}>Butter Judgment</a> / Lab Pro</div>
        <h1>Lab Pro: a second opinion for every bake.</h1>
        <p className="lede">Every recipe stays free. Lab Pro is for when you’re actually baking: save your perfect versions, stack swaps and diet changes, cook hands-free in kitchen mode, and ask the Butter Judge anything. Try it free for 7 days.</p>
        <ProPanel live={live} />
      </div></section>
      <section className="band"><div className="wrap">
        <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)' }}>Free vs Lab Pro</h2>
        <div className="scroll"><table className="cmpp"><thead><tr><th>Feature</th><th>Free</th><th>Lab Pro</th></tr></thead><tbody>
          <tr><th scope="row">Every recipe, every texture, sliders, scaling, units</th><td>✓</td><td>✓</td></tr>
          <tr><th scope="row">Science, oven timeline, swap guide, Bake Fixer</th><td>✓</td><td>✓</td></tr>
          <tr><th scope="row">Ingredient swaps</th><td>One at a time</td><td>Stack as many as you like</td></tr>
          <tr><th scope="row">Gluten-free, dairy-free, egg-free and less-sugar versions</th><td>—</td><td>One tap</td></tr>
          <tr><th scope="row">Recipe box: save your perfected versions</th><td>3 versions</td><td>Unlimited</td></tr>
          <tr><th scope="row">Bake log</th><td>✓</td><td>✓</td></tr>
          <tr><th scope="row">Kitchen mode: big steps, timers, screen stays on</th><td>—</td><td>✓</td></tr>
          <tr><th scope="row">Printable recipe cards</th><td>—</td><td>✓</td></tr>
          <tr><th scope="row">Ask the Butter Judge</th><td>3 a day</td><td>50 a day</td></tr>
          <tr><th scope="row">Butter Court verdicts, ranks and badges</th><td>✓</td><td>✓</td></tr>
          <tr><th scope="row">Ads</th><td>Light</td><td>None</td></tr></tbody></table></div>
        <div className="faq" style={{ marginTop: 28 }}><h2 style={{ fontSize: 28 }}>Questions</h2>
          <details><summary>Will the free labs stay free?</summary><p>Yes. Every recipe, every texture, the batch calculator, one swap at a time and the swap guide stay free. Pro adds depth and convenience on top.</p></details>
          <details><summary>How does the free trial work?</summary><p>Lab Pro is free for 7 days. Cancel online any time before the trial ends and you won’t be charged. The trial is for new members only.</p></details>
          <details><summary>What happens to my saved recipes if I cancel?</summary><p>Nothing gets deleted. You keep everything you saved and can still open it; you just can’t add more than 3 until you rejoin.</p></details>
          <details><summary>Can I cancel?</summary><p>Yes, online, any time, from your account page. No phone calls.</p></details>
          <details><summary>Why is it called Butter Judgment?</summary><p>Because most baking problems are judgment calls about butter: melted or cold, how much, or whether to swap it. We help you make the call, and tell you why.</p></details>
        </div>
      </div></section>
    </>
  );
}
