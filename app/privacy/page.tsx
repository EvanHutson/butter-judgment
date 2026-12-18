import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
export const metadata: Metadata = pageMeta("Privacy", "What Butter Judgment collects, why, who processes it, and how to delete it.", '/privacy');
export default function Privacy() {
  return (
    <section className="band"><div className="wrap prose">
      <h1>Privacy</h1>
      <p className="fine">Last updated 17 December 2026. This page explains what Butter Judgment collects when you use butterjudgment.com, why, and the choices you have.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Account:</b> your email address (to sign you in), an optional first name and your baking level.</li>
        <li><b>Verdicts:</b> stars, words, first name and recipe setup you post. These are public.</li>
        <li><b>Photos and videos:</b> if you add one to a verdict, we strip location and camera details from it (photos are re-saved; video metadata is blanked) before storing it. It becomes public only after we check it, and may be shown on our homepage. Removing it, or the verdict, deletes the file.</li>
        <li><b>Newsletter and waitlist:</b> the email and answers you give us.</li>
        <li><b>Ask the Butter Judge:</b> your question is sent to our AI provider (Anthropic) to write the answer. We count how many questions you ask per day; we don’t store the questions.</li>
        <li><b>Payments:</b> handled by Stripe. We never see or store your card number.</li>
        <li><b>On your device:</b> your recipe settings and preferences are saved in your browser’s local storage.</li>
        <li><b>Recipe reports:</b> the problem you describe and the recipe setup you were using.</li>
      </ul>
      <h2>Butter Judgment in ChatGPT and Claude</h2>
      <p>If you use the Butter Judgment app inside ChatGPT or Claude, the chat app sends us only what’s needed to answer: the recipe, style, batch size, units and swap you asked for, or the bake problem you describe for the Bake Fixer. You don’t sign in, and we don’t receive your name, email address or the rest of your conversation. We use the request to work out the recipe and send it back, and we don’t keep it, apart from the short-lived request logs our host (Vercel) keeps to run the site. Links from the app back to butterjudgment.com are tagged with the chat app’s name so we can count those visits. OpenAI and Anthropic handle your conversation under their own privacy policies.</p>
      <h2>Why we use it</h2>
      <p>To sign you in, save your recipes and bake log, show your verdicts and rank, answer your Butter Judge questions, run Lab Pro billing, send the emails you asked for, and fix recipes that go wrong. We don’t sell your personal information.</p>
      <h2>Who helps us run the site</h2>
      <ul>
        <li><b>Vercel</b> hosts the site and counts visits.</li>
        <li><b>Supabase</b> stores accounts, saved recipes, verdicts and sign-in data.</li>
        <li><b>Stripe</b> handles Lab Pro payments.</li>
        <li><b>Anthropic</b> writes Ask the Butter Judge answers.</li>
        <li><b>Google</b> for “Continue with Google” sign-in, and for Analytics and AdSense when they’re switched on.</li>
      </ul>
      <p>Each of them only gets what it needs to do its job. Some of them process data in the United States.</p>
      <h2>Cookies and storage</h2>
      <p>We use a cookie to keep you signed in, and your browser’s storage for your recipe settings and your cookie choice. Analytics and ad cookies are covered below.</p>
      <h2>Analytics</h2>
      <p>We count visits with Vercel Web Analytics, which uses no cookies. We may also use Google Analytics to understand which recipes people use. In the EEA, UK and Switzerland it only sets cookies after you agree.</p>
      <h2>Ads</h2>
      <p>Free pages may show ads from Google AdSense. Google and its partners use cookies to show ads, which can be based on your visits to this and other sites. You can turn off personalised ads at <a href="https://adssettings.google.com">adssettings.google.com</a>. Where the law requires it, we ask for your consent first. Lab Pro members see no ads.</p>
      <h2>Affiliate links</h2>
      <p>Some gear links go to Amazon. As an Amazon Associate, Butter Judgment earns from qualifying purchases, at no extra cost to you.</p>
      <h2>Your choices</h2>
      <p>You can delete your verdicts from your account page and unsubscribe from any email. To delete your account entirely, email <a href="mailto:hello@butterjudgment.com">hello@butterjudgment.com</a> and we’ll remove it.</p>
      <h2>Contact</h2>
      <p>Questions about your data? Email <a href="mailto:hello@butterjudgment.com">hello@butterjudgment.com</a>.</p>
      <p>Depending on where you live (for example the EU, UK or California), you may have the right to see, correct, export or delete the personal information we hold about you, and to object to how we use it. Ask us and we’ll respond within 30 days.</p>
      <h2>How long we keep it</h2>
      <p>We keep your account data while your account is open. When you delete your account we remove your personal information, except billing records we’re required to keep for tax purposes.</p>
      <h2>Children</h2>
      <p>Butter Judgment isn’t meant for children under 13, and we don’t knowingly collect their information.</p>
      <h2>Changes</h2>
      <p>If we change this policy in a way that matters, we’ll update the date at the top and, for big changes, tell signed-in members.</p>
    </div></section>
  );
}
