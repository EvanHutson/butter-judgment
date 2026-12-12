import { collectionCard, OG_SIZE } from '@/lib/og';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Gift ideas for bakers from Butter Judgment';
export default function Image() {
  return collectionCard({ kicker: 'Gift guide', title: 'Gift ideas for bakers', sub: 'Stocking stuffers and the gear our recipes are written for.', ids: ['chocolate-chip-cookies', 'cinnamon-rolls', 'croissants'], cta: 'See the gift guide' });
}
