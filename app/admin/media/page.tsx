import type { Metadata } from 'next';
import MediaQueue from './queue';
export const metadata: Metadata = { title: 'Photo and video checks', robots: { index: false, follow: false } };
export default function AdminMedia() {
  return (
    <section className="band"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Photo and video checks</h1>
      <p className="lede2">Nothing a baker uploads is public until it’s approved here. Approved bakes from 4 and 5 star verdicts feed the homepage carousel once enough different bakers have one. See also <a href="/admin/settings">which settings win</a>.</p>
      <MediaQueue />
    </div></section>
  );
}
