import { collectionCard, OG_SIZE } from '@/lib/og';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Holiday baking from Butter Judgment: cookies, Christmas morning, pies and a yule log';
export default function Image() {
  return collectionCard({ kicker: 'Holiday baking', title: 'Every holiday bake, planned', sub: 'Cookies, Christmas morning, pies and a yule log.', ids: ['yule-log', 'monkey-bread', 'pecan-pie'], cta: 'Plan my baking' });
}
