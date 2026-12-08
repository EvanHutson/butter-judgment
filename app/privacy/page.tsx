import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacy', alternates: { canonical: '/privacy' } };
export default function Privacy() {
  return (
    <section className="band"><div className="wrap prose">
      <h1>Privacy</h1>
      <p className="notice">Template: have this reviewed before launch, especially once ads are switched on.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Account:</b> your email address (to sign you in), an optional first name and your baking level.</li>
        <li><b>Verdicts:</b> stars, words, first name and recipe setup you post. These are public.</li>
        <li><b>Newsletter and waitlist:</b> the email and answers you give us.</li>
        <li><b>Ask the Butter Judge:</b> your question is sent to our AI provider (Anthropic) to write the answer. We count how many questions you ask per day; we don’t store the questions.</li>
        <li><b>Payments:</b> handled by Stripe. We never see or store your card number.</li>
        <li><b>On your device:</b> your recipe settings and preferences are saved in your browser’s local storage.</li>
      </ul>
      <h2>Analytics</h2>
      <p>We count visits with Vercel Web Analytics, which uses no cookies. We may also use Google Analytics to understand which recipes people use. In the EEA, UK and Switzerland it only sets cookies after you agree.</p>
      <h2>Ads</h2>
      <p>Free pages may show ads from Google AdSense. Google and its partners use cookies to show ads, which can be based on your visits to this and other sites. You can turn off personalised ads at <a href="https://adssettings.google.com">adssettings.google.com</a>. Where the law requires it, we ask for your consent first. Lab Pro members see no ads.</p>
      <h2>Affiliate links</h2>
      <p>Some gear links go to Amazon. As an Amazon Associate, Butter Judgment earns from qualifying purchases, at no extra cost to you.</p>
      <h2>Your choices</h2>
      <p>You can delete your verdicts from your account page and unsubscribe from any email. To delete your account entirely, email us and we’ll remove it.</p>
    </div></section>
  );
}
