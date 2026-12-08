import { stripe } from '@/lib/stripe';
import { saveSubscription } from '@/lib/subs';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature');
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !secret) return new Response('not configured', { status: 400 });
  let event: any;
  try { event = stripe().webhooks.constructEvent(await req.text(), sig, secret); }
  catch (e: any) { console.error('[stripe] bad webhook signature', e?.message); return new Response('bad signature', { status: 400 }); }
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const s = event.data.object;
        if (s.subscription) await saveSubscription(await stripe().subscriptions.retrieve(s.subscription), s.client_reference_id || undefined);
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        await saveSubscription(event.data.object); break;
    }
  } catch (e: any) {
    // A 500 makes Stripe retry the event automatically, so nothing is lost once the problem is fixed.
    console.error('[stripe] webhook failed', event.type, e?.message);
    return new Response('failed', { status: 500 });
  }
  return Response.json({ received: true });
}
