import { supabaseServer } from '@/lib/supabase/server';
import { stripe } from '@/lib/stripe';
import { features, SITE } from '@/lib/site';
export const runtime = 'nodejs';
export async function POST() {
  if (!features.stripe()) return Response.json({ error: 'Billing isn’t set up yet.' }, { status: 503 });
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return Response.json({ error: 'Sign in first.' }, { status: 401 });
  const { data: sub } = await sb.from('subscriptions').select('stripe_customer_id').eq('user_id', user.id).maybeSingle();
  if (!sub?.stripe_customer_id) return Response.json({ error: 'No subscription found.' }, { status: 404 });
  const s = await stripe().billingPortal.sessions.create({ customer: sub.stripe_customer_id, return_url: `${process.env.NEXT_PUBLIC_SITE_URL || SITE.url}/account` });
  return Response.json({ url: s.url });
}
