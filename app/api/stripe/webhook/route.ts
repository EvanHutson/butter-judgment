import { stripe, periodEnd } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabase/server';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature');
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !secret) return new Response('not configured', { status: 400 });
  let event: any;
  try { event = stripe().webhooks.constructEvent(await req.text(), sig, secret); } catch { return new Response('bad signature', { status: 400 }); }
  const db = supabaseAdmin();
  const save = async (sub: any) => {
    let uid = sub.metadata?.user_id as string | undefined;
    if (!uid) { const { data } = await db.from('subscriptions').select('user_id').eq('stripe_customer_id', sub.customer).maybeSingle(); uid = data?.user_id; }
    if (!uid) return;
    const interval = sub.items?.data?.[0]?.price?.recurring?.interval;
    await db.from('subscriptions').upsert({ user_id: uid, stripe_customer_id: sub.customer, stripe_subscription_id: sub.id, status: sub.status, plan: interval === 'month' ? 'monthly' : 'yearly', current_period_end: periodEnd(sub), updated_at: new Date().toISOString() });
  };
  switch (event.type) {
    case 'checkout.session.completed': {
      const s = event.data.object;
      if (s.subscription) await save(await stripe().subscriptions.retrieve(s.subscription));
      break;
    }
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted':
      await save(event.data.object); break;
  }
  return Response.json({ received: true });
}
