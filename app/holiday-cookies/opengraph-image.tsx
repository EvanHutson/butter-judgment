import { collectionCard, OG_SIZE } from '@/lib/og';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Holiday cookies from Butter Judgment: gingerbread, peanut butter blossoms and sugar cookies';
export default function Image() {
  return collectionCard({ kicker: 'Holiday cookies', title: 'The cookie tray, tuned to you', sub: 'Gingerbread, blossoms, cut-out sugar cookies and more.', ids: ['gingerbread', 'peanut-butter-blossoms', 'sugar-cookies'], cta: 'Bake the tray' });
}
