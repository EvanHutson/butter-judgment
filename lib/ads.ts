// Ad and growth settings, all switched on by environment variables in Vercel so nothing loads until it's set.
export const ADSENSE = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || ''; // ca-pub-1234567890123456
export const ADS_ON = process.env.NEXT_PUBLIC_ADS_ENABLED === '1' && !!ADSENSE;
export const AD_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT || ''; // optional: a display ad unit id for the in-page slots
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''; // G-XXXXXXX
