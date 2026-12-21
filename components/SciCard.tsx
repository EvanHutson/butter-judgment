import { episodeHref, type ScienceVideo } from '@/lib/science-videos';

const dur = (s: number) => s < 60 ? `${s} sec` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/* A Science You Can Eat episode card: the cover frame, its number and its question. */
export default function EpisodeCard({ v, n }: { v: ScienceVideo; n: number }) {
  return (
    <a className="sye-card" href={episodeHref(v)}>
      <span className="sye-poster"><img src={v.poster} alt="" loading="lazy" width={360} height={640} /><span className="sye-dur">▶ {dur(v.seconds)}</span></span>
      <span className="sye-n">Episode {n} · {v.name}</span>
      <b>{v.title}</b>
    </a>
  );
}
