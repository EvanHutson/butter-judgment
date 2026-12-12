import { features } from '@/lib/site';

export const runtime = 'nodejs';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCE = /^[a-z0-9-]{1,40}$/;
const LEVELS = ['beginner', 'comfortable', 'confident'];

/* Adds a newsletter signup to beehiiv, which sends the welcome email (the Butter Rules cheat sheet).
   The form also saves the address in Supabase (newsletter_subscribers), so nothing is lost if beehiiv
   isn't set up yet or is down: this route then answers { sent: false } and the form says so. */
export async function POST(req: Request) {
  let body: any; try { body = await req.json(); } catch { return Response.json({ error: 'bad request' }, { status: 400 }); }
  const email = String(body?.email || '').trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 200) return Response.json({ error: 'bad email' }, { status: 400 });
  if (!features.beehiiv()) return Response.json({ sent: false });
  const source = SOURCE.test(String(body?.source || '')) ? String(body.source) : 'hub';
  const level = LEVELS.includes(body?.level) ? body.level : undefined;
  try {
    const res = await fetch(`https://api.beehiiv.com/v2/publications/${process.env.BEEHIIV_PUBLICATION_ID}/subscriptions`, {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.BEEHIIV_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ email, send_welcome_email: true, reactivate_existing: false, utm_source: 'butterjudgment.com', utm_medium: 'signup-form', utm_campaign: source, ...(level ? { utm_content: level } : {}) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) { console.error('beehiiv signup failed', res.status); return Response.json({ sent: false }); }
    return Response.json({ sent: true });
  } catch (e) {
    console.error('beehiiv signup error', e);
    return Response.json({ sent: false });
  }
}
