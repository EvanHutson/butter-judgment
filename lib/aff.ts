// Amazon affiliate links for the "Recommended gear" lists. Links appear only when NEXT_PUBLIC_AMAZON_TAG is set.
const Q: Record<string, string> = {
  'A kitchen scale': 'digital kitchen scale grams', 'A light, heavy baking sheet': 'aluminum half sheet pan', 'A heavy, light baking sheet': 'aluminum half sheet pan',
  'An oven thermometer': 'oven thermometer', 'A metal pan': 'aluminum square baking pan', 'A parchment sling': 'parchment paper sheets',
  'An ice-cream scoop': 'ice cream scoop', 'A large ice-cream scoop': 'large cookie scoop', 'A cookie scoop': 'cookie scoop set',
  'Paper liners or grease': 'muffin liners', 'A box grater': 'box grater', 'A sharp metal cutter': 'biscuit cutter set', 'Cast iron or a cake pan': 'cast iron skillet 10 inch',
  'A heavy pan or electric griddle': 'electric griddle', 'A ¼-cup measure or ladle': 'measuring cups stainless', 'A thin, wide spatula': 'thin flexible turner spatula',
  'A metal loaf pan': 'metal loaf pan 9x5', 'A potato masher or fork': 'potato masher', 'A thermometer': 'instant read thermometer', 'An instant-read thermometer': 'instant read thermometer',
  'A pastry blender or grater': 'pastry blender', 'A bench scraper': 'bench scraper', 'A glass or metal pie plate': 'glass pie plate 9 inch', 'Pie weights or dried beans': 'pie weights',
  'A rolling pin and a cold counter': 'french rolling pin', 'A rolling pin and a ruler': 'french rolling pin', 'A muffin tin and liners': 'muffin tin 12 cup', 'A cast-iron skillet': 'cast iron skillet 10 inch',
  'Medium-grind cornmeal': 'medium grind cornmeal', 'A wire rack': 'wire cooling rack', 'A wire rack and low oven': 'wire cooling rack', 'A waffle iron': 'belgian waffle maker',
  'A ladle or measuring cup': 'batter ladle', 'A stand mixer (or strong arms)': 'stand mixer', 'A stand mixer on low': 'stand mixer', 'A pizza steel or stone': 'pizza steel',
  'A pizza peel': 'pizza peel', 'A cool kitchen or a marble slab': 'marble pastry board', 'A pizza wheel': 'pizza cutter wheel', 'A wide pot': 'dutch oven 7 quart',
  'A slotted spoon or spider': 'spider strainer', 'A bowl scraper': 'bowl scraper', 'A serrated knife': 'serrated bread knife', 'A 9×13 in pan': '9x13 metal baking pan',
  'A pastry brush': 'silicone pastry brush', 'Two identical cake pans': 'round cake pans 8 inch set of 2', 'Parchment rounds': 'parchment paper rounds', 'An offset spatula': 'offset spatula',
  'A springform pan': 'springform pan 9 inch', 'A roasting pan': 'roasting pan', 'A metal pan with straight sides': 'square baking pan straight sides', 'A fork or skewer': 'bamboo skewers',
  'A sharp knife': 'chef knife', 'A sharp knife and patience': 'chef knife', 'A hot knife': 'chef knife',
};
export const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG || '';
export function shopLink(item: string): string | null {
  const q = Q[item]; if (!q || !AMAZON_TAG) return null;
  return `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${encodeURIComponent(AMAZON_TAG)}`;
}
export const AFF_NOTE = 'As an Amazon Associate, Butter Judgment earns from qualifying purchases.';
