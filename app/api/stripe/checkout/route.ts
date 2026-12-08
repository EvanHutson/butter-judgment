import { supabaseServer, supabaseAdmin } from '@/lib/supabase/server';
import { stripe } from '@/lib/stripe';
import { features, SITE } from '@/lib/site';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  if (!features.stripe()) return Response.json({ error: 'Lab Pro isn’t open yet.' }, { status: 503 });
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return Response.json({ error: 'Sign in first.' }, { status: 401 });
  const { plan } = await req.json().catch(() => ({ plan: 'yearly' }));
  const price = plan === 'monthly' ? process.env.STRIPE_PRICE_MONTHLY! : process.env.STRIPE_PRICE_YEARLY!;
  const { data: sub } = await sb.from('subscriptions').select('stripe_customer_id,stripe_subscription_id,status').eq('user_id', user.id).maybeSingle();
  if (sub && ['active', 'trialing'].includes(sub.status)) return Response.json({ error: 'You’re already on Lab Pro.' }, { status: 409 });
  let customer = sub?.stripe_customer_id as string | undefined;
  if (!customer) {
    const c = await stripe().customers.create({ email: user.email, metadata: { user_id: user.id } });
    customer = c.id;
    const { error } = await supabaseAdmin().from('subscriptions').upsert({ user_id: user.id, stripe_customer_id: customer, status: 'incomplete' });
    if (error) console.error('[stripe] could not save customer', error.message);
  }
  const base = process.env.NEXT_PUBLIC_SITE_URL || SITE.url;
  const session = await stripe().checkout.sessions.create({
    mode: 'subscription', customer, line_items: [{ price, quantity: 1 }], client_reference_id: user.id,
    subscription_data: { metadata: { user_id: user.id }, ...(sub?.stripe_subscription_id ? {} : { trial_period_days: 7 }) }, allow_promotion_codes: true,
    success_url: `${base}/account?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${base}/pro`,
  });
  return Response.json({ url: session.url });
}
