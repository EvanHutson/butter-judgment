export const SITE = {
  name: 'Butter Judgment',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://butterjudgment.com',
  email: 'hello@butterjudgment.com',
  tagline: 'Better bakes start with Butter Judgment.',
  description: 'Interactive baking recipes you can tune: pick your texture with sliders, scale the batch, swap ingredients and learn the science behind every step.',
};
export const features = {
  stripe: () => !!(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_PRICE_MONTHLY && process.env.STRIPE_PRICE_YEARLY),
  ask: () => !!process.env.ANTHROPIC_API_KEY,
  ads: () => process.env.NEXT_PUBLIC_ADS_ENABLED === '1',
  beehiiv: () => !!(process.env.BEEHIIV_API_KEY && process.env.BEEHIIV_PUBLICATION_ID),
};
