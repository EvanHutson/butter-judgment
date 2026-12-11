import { R } from '@/lib/bj';
import { styleArt } from '@/lib/art';
import { readableBg } from '@/lib/contrast';
import { HolidayPick, holidayHref } from '@/lib/holiday';
export default function HolidayTile({ p }: { p: HolidayPick }) {
  const r = R[p.id];
  return (
    <a className="tile" href={holidayHref(p)} style={{ ['--c' as any]: r.hero, ['--cd' as any]: readableBg(r.hero) }}>
      <div className="art"><svg viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: styleArt(p.id, p.style, p.mix) }} /></div>
      <div className="tx"><h2>{p.name}{p.tag && <span className="tested">{p.tag}</span>}</h2><p>{p.why}</p>
        <div className="chips">{p.chips.map(c => <span key={c}>{c}</span>)}</div>
        <p className="go" style={{ margin: '12px 0 0' }}>Open the lab →</p></div>
    </a>
  );
}
