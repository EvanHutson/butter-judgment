import Stripe from 'stripe';
let s: Stripe | null = null;
export function stripe() { if (!s) s = new Stripe(process.env.STRIPE_SECRET_KEY!); return s; }
export const periodEnd = (sub: any): string | null => {
  const t = sub?.current_period_end ?? sub?.items?.data?.[0]?.current_period_end;
  return t ? new Date(t * 1000).toISOString() : null;
};
