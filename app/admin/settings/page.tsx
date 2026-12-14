import type { Metadata } from 'next';
import SettingsReport from './report';
export const metadata: Metadata = { title: 'Which settings win', robots: { index: false, follow: false } };
export default function AdminSettings() {
  return (
    <section className="band"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Which settings win</h1>
      <p className="lede2">Every verdict saves the exact settings the baker used. Here they’re grouped by setting and ranked by stars. Each baker counts once per setting: repeat verdicts are averaged into one vote, so nobody can tip the result by posting again.</p>
      <SettingsReport />
    </div></section>
  );
}
