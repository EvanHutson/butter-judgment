import { R } from '@/lib/bj';
import { recipeArt } from '@/lib/art';
import { NEW, blurb } from '@/lib/recipes';
import { readableBg } from '@/lib/contrast';
import RatingBadge from './RatingBadge';
export default function Tile({ id, tags }: { id: string; tags?: string[] }) {
  const r = R[id], single = Object.keys(r.styles).length === 1;
  return (
    <a className="tile" data-tags={tags?.join(' ')} href={`/recipes/${id}`} style={{ ['--c' as any]: r.hero, ['--cd' as any]: readableBg(r.hero) }}>
      <div className="art"><svg viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: recipeArt(id) }} /></div>
      <div className="tx"><h2>{r.n}<RatingBadge id={id} />{NEW.has(id) && <span className="tested">New</span>}</h2><p>{blurb(id)}</p>
        <div className="chips">{single ? (r.sizes ? Object.values(r.sizes).map((v: any) => <span key={v.l}>{v.l}</span>) : <span>{(Object.values(r.styles)[0] as any).t}</span>) : Object.values(r.styles).map((v: any) => <span key={v.t}>{v.t}</span>)}</div>
        <p className="go" style={{ margin: '12px 0 0' }}>Open the lab →</p></div>
    </a>
  );
}
