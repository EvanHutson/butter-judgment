import { stripe, periodEnd } from './stripe';
import { supabaseAdmin } from './supabase/server';

/** Write a Stripe subscription to the database. Throws if the database rejects it. */
export async function saveSubscription(sub: any, uidHint?: string) {
  const db = supabaseAdmin();
  let uid = uidHint || (sub.metadata?.user_id as string | undefined);
  if (!uid) {
    const { data } = await db.from('subscriptions').select('user_id').eq('stripe_customer_id', sub.customer).maybeSingle();
    uid = data?.user_id;
  }
  if (!uid) { console.error('[stripe] no user for subscription', sub.id); return; }
  const interval = sub.items?.data?.[0]?.price?.recurring?.interval;
  const { error } = await db.from('subscriptions').upsert({
    user_id: uid, stripe_customer_id: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
    stripe_subscription_id: sub.id, status: sub.status, plan: interval === 'month' ? 'monthly' : 'yearly',
    current_period_end: periodEnd(sub), updated_at: new Date().toISOString(),
  });
  if (error) { console.error('[stripe] could not save subscription', sub.id, error.message); throw new Error(error.message); }
}

/** Look the user up in Stripe and save their newest subscription. Used after checkout and by "Refresh status". */
export async function syncFromStripe(uid: string, sessionId?: string) {
  const s = stripe();
  if (sessionId) {
    const sess = await s.checkout.sessions.retrieve(sessionId);
    if (sess.client_reference_id !== uid || !sess.subscription) return false;
    await saveSubscription(await s.subscriptions.retrieve(sess.subscription as string), uid);
    return true;
  }
  const found = await s.customers.search({ query: `metadata['user_id']:'${uid.replace(/[^a-f0-9-]/gi, '')}'`, limit: 5 });
  for (const c of found.data) {
    const subs = await s.subscriptions.list({ customer: c.id, status: 'all', limit: 1 });
    if (subs.data[0]) { await saveSubscription(subs.data[0], uid); return true; }
  }
  return false;
}
