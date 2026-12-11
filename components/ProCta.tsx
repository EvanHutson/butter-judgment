'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/track';

const PRICE = 'Free for 7 days, then $5.99 a month or $39 a year. Cancel any time.';

/** The inline Lab Pro card on recipe pages, under the method. */
export function ProCard({ name, recipe }: { name: string; recipe: string }) {
  const seen = useRef(false), el = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen.current) { seen.current = true; track('pro_cta_view', { place: 'recipe_card', recipe }); } }, { threshold: .5 });
    if (el.current) io.observe(el.current); return () => io.disconnect();
  }, [recipe]);
  return (
    <section className="procard" ref={el} aria-labelledby="procard-h">
      <div>
        <span className="probadge">Lab Pro</span>
        <h2 id="procard-h">Got your {name} just right? Keep it that way.</h2>
        <ul>
          <li><b>Save every version</b> you perfect, with your notes, in your recipe box.</li>
          <li><b>Kitchen mode:</b> big steps, built-in timers and a screen that stays on.</li>
          <li><b>One-tap diet versions:</b> gluten-free, dairy-free, egg-free or 25% less sugar, plus stacked swaps.</li>
          <li><b>Printable recipe cards</b> for gifting with your bakes, and no ads.</li>
        </ul>
      </div>
      <div className="procta">
        <a className="btn main big" href={`/pro?from=${recipe}`} onClick={() => track('pro_cta_click', { place: 'recipe_card', recipe })}>Try Lab Pro free</a>
        <p>{PRICE}</p>
      </div>
    </section>
  );
}

/** A small slide-up after someone has really tuned a recipe (three or more changes), once per visit. */
export function ProNudge({ changes, recipe }: { changes: number; recipe: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (changes < 3 || open) return;
    let done = false; try { done = sessionStorage.getItem('bj-pro-nudge') === '1'; } catch { }
    if (done) return;
    const t = setTimeout(() => { setOpen(true); track('pro_cta_view', { place: 'nudge', recipe }); try { sessionStorage.setItem('bj-pro-nudge', '1'); } catch { } }, 1200);
    return () => clearTimeout(t);
  }, [changes, open, recipe]);
  if (!open) return null;
  return (
    <div className="pronudge" role="dialog" aria-label="Lab Pro">
      <button type="button" className="upsell-x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
      <b>Nailed your version? 🧈</b>
      <p>Save it, print it, and bake it hands-free in kitchen mode with Lab Pro.</p>
      <a className="btn main" href={`/pro?from=${recipe}`} onClick={() => track('pro_cta_click', { place: 'nudge', recipe })}>Try it free for 7 days</a>
    </div>
  );
}
