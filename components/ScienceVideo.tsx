'use client';
/* A science short beside a timeline. preload=none, so it downloads nothing until it scrolls into view, then plays muted
   with captions on a loop. Tap for sound restarts it from the top with sound and controls. People who
   ask for reduced motion or data saving get the poster and a play button instead of autoplay. */
import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/track';
import { SITE } from '@/lib/site';
import { episodeHref, type ScienceVideo as SV } from '@/lib/science-videos';

const dur = (s: number) => s < 60 ? `${s} sec` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function ScienceVideo({ v, place, schema = false }: { v: SV; place: string; schema?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const [done, setDone] = useState(false);
  const seen = useRef(false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator as any).connection?.saveData;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (calm) return;
        if (!el.paused || done) return;
        el.muted = true;
        el.play().then(() => { if (!seen.current) { seen.current = true; track('science_video_view', { video: v.id, place }); } }).catch(() => { });
      } else if (!el.paused) el.pause();
    }, { threshold: .5 });
    io.observe(el);
    return () => io.disconnect();
  }, [v.id, place, done]);

  const withSound = () => {
    const el = ref.current; if (!el) return;
    setSound(true); setDone(false);
    el.muted = false; el.loop = false; el.currentTime = 0;
    el.play().catch(() => { });
    track('science_video_sound', { video: v.id, place });
  };

  const ld = schema ? {
    '@context': 'https://schema.org', '@type': 'VideoObject', name: v.title, description: v.blurb,
    thumbnailUrl: `${SITE.url}${v.poster}`, contentUrl: `${SITE.url}${v.src}`, uploadDate: v.uploaded,
    duration: `PT${v.seconds}S`, publisher: { '@id': `${SITE.url}/#org` },
  } : null;

  return (
    <figure className="scivid">
      <span className="scitag">Science You Can Eat</span>
      <div className="scibox">
        <video ref={ref} poster={v.poster} muted={!sound} loop={!sound} playsInline preload="none" controls={sound}
          aria-label={`${v.title}, ${dur(v.seconds)}`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onEnded={() => { setDone(true); setPlaying(false); track('science_video_complete', { video: v.id, place }); }}
          onLoadedMetadata={e => { const t = e.currentTarget.textTracks[0]; if (t) t.mode = 'showing'; }}>
          <source src={v.src} type="video/mp4" />
          {v.captions && <track kind="captions" src={v.captions} srcLang="en" label="English" default />}
        </video>
        {!sound && <button type="button" className={playing ? 'scisound' : 'sciplay'} onClick={withSound}>
          {playing ? <><span aria-hidden="true">🔊</span> Tap for sound</> : <><span aria-hidden="true">▶</span> Play with sound</>}
        </button>}
        {sound && done && <button type="button" className="sciplay" onClick={withSound}><span aria-hidden="true">↻</span> Watch again</button>}
      </div>
      <figcaption><b>{v.title}</b><span>{v.blurb} {dur(v.seconds)}.</span><a className="scistep" href={episodeHref(v)}>Walk through it step by step →</a></figcaption>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
    </figure>
  );
}
