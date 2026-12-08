import { R } from '@/lib/bj';
import { DRAW } from '@/lib/bj';
import { NEW, blurb } from '@/lib/recipes';
export default function Tile({ id }: { id: string }) {
  const r = R[id], k0 = Object.keys(r.styles)[0], st = r.styles[k0];
  const s0 = { style: k0, size: 'regular', mix: Object.keys(r.mix)[0], ex: {}, sw: {}, count: r.def || 12, pan: r.pans ? Object.keys(r.pans)[0] : undefined, pans: 1 };
  return (
    <a className="tile" href={`/recipes/${id}`} style={{ ['--c' as any]: r.hero }}>
      <div className="art"><svg viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: DRAW[id](st, s0, r) }} /></div>
      <div className="tx"><h2>{r.n}{NEW.has(id) && <span className="tested">New</span>}</h2><p>{blurb(id)}</p>
        <div className="chips">{Object.values(r.styles).map((v: any) => <span key={v.t}>{v.t}</span>)}</div>
        <p className="go" style={{ margin: '12px 0 0' }}>Open the lab →</p></div>
    </a>
  );
}
