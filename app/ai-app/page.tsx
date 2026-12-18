import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
export const metadata: Metadata = pageMeta('Butter Judgment in Claude and ChatGPT', 'Use Butter Judgment’s free recipes inside Claude and ChatGPT: a recipe card you can tune, ingredient swaps and the Bake Fixer.', '/ai-app');
export default function AiApp() {
  return (
    <section className="band"><div className="wrap prose">
      <h1>Butter Judgment in Claude and ChatGPT</h1>
      <p>Butter Judgment’s free recipes also work inside Claude and ChatGPT. Ask for a bake and a recipe card opens right in the chat, with the same controls as this site.</p>
      <h2>What it does</h2>
      <ul>
        <li><b>Recipe card:</b> slide the texture (chewy to crispy, fudgy to cakey), scale by count or pan size, switch between cups and grams, and make one ingredient swap. The amounts, oven temperature and bake time update as you go, and each step of the method has its amounts written in, with the reason the step matters.</li>
        <li><b>Ingredient swaps:</b> the swaps that work in a recipe for eggs, butter, flour, sugar and dairy, with the ratio and what changes.</li>
        <li><b>Bake Fixer:</b> why a bake went wrong, like cookies that spread flat or a cake that sank, and what to change next time.</li>
        <li><b>Recipe ideas:</b> a few recipes that fit an idea, like Christmas cookies or a make-ahead breakfast.</li>
      </ul>
      <h2>Try asking</h2>
      <ul>
        <li>“Make the Butter Judgment brownies chewier, for a 9x13 pan”</li>
        <li>“Give me Butter Judgment’s gingerbread cookies for 24, in grams”</li>
        <li>“What can I use instead of eggs in Butter Judgment’s banana bread?”</li>
        <li>“Ask Butter Judgment why my chocolate chip cookies spread flat and thin”</li>
      </ul>
      <h2>Adding it yourself</h2>
      <p>Look for Butter Judgment in the app directory in Claude or ChatGPT. You can also add it as a custom connector with this server address: <code>https://butterjudgment.com/mcp</code></p>
      <h2>Privacy</h2>
      <p>No account or sign-in is needed, and everything is free. The app only reads public recipe data. It gets the recipe and settings you ask about, never your name, email or conversation. Every card links to the full recipe on this site with your settings applied. More in our <a href="/privacy">privacy policy</a>.</p>
      <h2>Help</h2>
      <p>Email <a href="mailto:hello@butterjudgment.com">hello@butterjudgment.com</a>. A real person reads every message.</p>
    </div></section>
  );
}
