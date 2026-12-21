'use client';
/* One Science You Can Eat episode: the video beside a step-by-step walk through what happens.
   The step that matches the video's time lights up, and so do the cast members (the recipe's ingredients)
   doing the work in that step. Tapping a step jumps the video there and plays it with sound.
   The video plays muted with captions once it is in view, like the other science videos; people who ask for
   reduced motion or data saving get the poster and a play button instead. */
import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/track';
import type { ScienceVideo as SV } from '@/lib/science-videos';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function SciEpisode({ v, cast }: { v: SV; cast: [string, string, string][] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const seen = useRef(false);

  const active = (() => { let i = 0; v.steps.forEach((s, k) => { if (now >= s.t) i = k; }); return i; })();
  const onCourt = new Set(v.steps[active]?.cast || []);

  // A link to a key moment (?t=12) starts the video there.
  useEffect(() => {
    const t = Number(new URLSearchParams(location.search).get('t'));
    const el = ref.current;
    if (el && t > 0 && t < v.seconds) { el.currentTime = t; setNow(t); }
  }, [v.seconds]);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator as any).connection?.saveData;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (calm || !el.paused || el.ended || sound) return;
        el.muted = true;
        el.play().then(() => { if (!seen.current) { seen.current = true; track('science_video_view', { video: v.id, place: 'episode_page' }); } }).catch(() => { });
      } else if (!el.paused && el.muted) el.pause(); // a muted preview stops off screen; one they chose to hear keeps playing
    }, { threshold: .5 });
    io.observe(el);
    return () => io.disconnect();
  }, [v.id, sound]);

  const playFrom = (t: number, why: string) => {
    const el = ref.current; if (!el) return;
    if (!sound) { setSound(true); track('science_video_sound', { video: v.id, place: 'episode_page' }); }
    el.muted = false; el.loop = false; el.controls = true; el.currentTime = t;
    el.play().catch(() => { });
    // On a phone the video sits above the steps: bring it back into view so the jump can be seen.
    const box = el.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    track('science_step', { video: v.id, how: why, at: Math.round(t) });
  };

  return (
    <>
    <div className="sye-ep">
      <div className="sye-player">
        <div className="scibox">
          <video ref={ref} poster={v.poster} muted={!sound} loop={!sound} playsInline preload="metadata"
            aria-label={v.title} onTimeUpdate={e => setNow(e.currentTarget.currentTime)}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onEnded={() => { setPlaying(false); track('science_video_complete', { video: v.id, place: 'episode_page' }); }}
            onLoadedMetadata={e => { const t = e.currentTarget.textTracks[0]; if (t) t.mode = 'showing'; }}>
            <source src={v.src} type="video/mp4" />
            {v.captions && <track kind="captions" src={v.captions} srcLang="en" label="English" default />}
          </video>
          {!sound && <button type="button" className={playing ? 'scisound' : 'sciplay'} onClick={() => playFrom(0, 'start')}>
            {playing ? <><span aria-hidden="true">🔊</span> Tap for sound</> : <><span aria-hidden="true">▶</span> Play with sound</>}
          </button>}
        </div>
      </div>
      <div className="sye-steps">
        <h2>What happens, step by step</h2>
        <p className="sye-hint">Tap a step to jump the video there.</p>
        <ol>{v.steps.map((s, i) => (
          <li key={s.t} className={i === active ? 'on' : i < active ? 'past' : undefined}>
            <button type="button" onClick={() => playFrom(s.t, 'step')} aria-current={i === active ? 'step' : undefined}>
              <span className="n" aria-hidden="true">{i + 1}</span>
              <span className="tx"><b>{s.h}</b><span>{s.p}</span>
                {s.cast?.length ? <span className="who">{s.cast.map(c => <i key={c}>{c}</i>)}</span> : null}</span>
              <span className="at">{clock(s.t)}</span>
            </button>
          </li>
        ))}</ol>
      </div>
    </div>
      <div className="sye-cast">
        <h2>Meet the cast</h2>
        <p className="lede2">The ingredients doing the work in this bake. Whoever is on stage in the step you’re watching lights up.</p>
        <div className="cast">{cast.map(x => <div key={x[0]} className={onCourt.has(x[0]) ? 'on' : undefined}>
          {onCourt.has(x[0]) && <span className="live">In this step</span>}<b>{x[0]}</b><i>{x[1]}</i><p>{x[2]}</p></div>)}</div>
      </div>
    </>
  );
}
