import { CATS, CATINFO, byCat, R } from '@/lib/recipes';
import { collageArt } from '@/lib/art';
import { readableBg } from '@/lib/contrast';
export default function CatTile({ cat }: { cat: string }) {
  const info = CATINFO[cat], ids = byCat(cat);
  return (
    <a className="tile cattile" href={`/recipes/category/${cat}`} style={{ ['--c' as any]: info.color, ['--cd' as any]: readableBg(info.color) }}>
      <div className="art"><svg viewBox="0 0 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: collageArt(info.picks) }} /></div>
      <div className="tx"><h2>{CATS[cat]}</h2><p>{info.blurb}</p>
        <div className="chips">{ids.slice(0, 6).map(id => <span key={id}>{R[id].n}</span>)}{ids.length > 6 && <span>+{ids.length - 6} more</span>}</div>
        <p className="go" style={{ margin: '12px 0 0' }}>See all {ids.length} recipes →</p></div>
    </a>
  );
}
