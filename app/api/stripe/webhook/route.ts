import { stripe } from '@/lib/stripe';
import { saveSubscription } from '@/lib/subs';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature');
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !secret) return new Response('not configured', { status: 400 });
  let event: any;
  const body = await req.text();
  let isThin = false;
  try { isThin = JSON.parse(body)?.object === 'v2.core.event'; } catch {}
  try { event = isThin ? (stripe() as any).parseEventNotification(body, sig, secret) : stripe().webhooks.constructEvent(body, sig, secret); }
  catch (e: any) { console.error('[stripe] bad webhook signature', e?.message); return new Response('bad signature', { status: 400 }); }
  try {
    // Stripe can send classic "snapshot" events (the object is included) or newer "thin" events
    // (type starts with "v1." and only the object's id is included). Handle both.
    const thin = typeof event.type === 'string' && event.type.startsWith('v1.');
    const type: string = thin ? event.type.slice(3) : event.type;
    const objId: string | undefined = thin ? event.related_object?.id : event.data?.object?.id;
    switch (type) {
      case 'checkout.session.completed': {
        const s = thin ? await stripe().checkout.sessions.retrieve(objId!) : event.data.object;
        if (s.subscription) await saveSubscription(await stripe().subscriptions.retrieve(s.subscription as string), s.client_reference_id || undefined);
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        await saveSubscription(thin ? await stripe().subscriptions.retrieve(objId!) : event.data.object); break;
    }
  } catch (e: any) {
    // A 500 makes Stripe retry the event automatically, so nothing is lost once the problem is fixed.
    console.error('[stripe] webhook failed', event.type, e?.message);
    return new Response('failed', { status: 500 });
  }
  return Response.json({ received: true });
}
