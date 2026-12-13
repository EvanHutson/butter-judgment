'use client';
/* Full-screen, one-step-at-a-time cooking view with timers and the screen kept awake. */
import { useEffect, useRef, useState } from 'react';

type Step = string[];
const parseMins = (t: string): number | null => {
  const h = t.match(/(\d+(?:\.\d+)?)\s*(?:–\s*\d+\s*)?(?:h\b|hours?)/i); if (h) return Math.round(parseFloat(h[1]) * 60);
  const m = t.match(/(\d+)\s*(?:–\s*(\d+)\s*)?(?:min\b|minutes?)/i); return m ? +m[1] : null;
};
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function KitchenMode({ title, steps, ingredients, onClose }: { title: string; steps: Step[]; ingredients: { amt: string; name: string }[]; onClose: () => void }) {
  const [i, setI] = useState(-1); // -1 = ingredients overview
  const [left, setLeft] = useState<number | null>(null), [run, setRun] = useState(false), [awake, setAwake] = useState(false);
  const lock = useRef<any>(null), box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const req = async () => { try { lock.current = await (navigator as any).wakeLock?.request('screen'); setAwake(!!lock.current); } catch { setAwake(false); } };
    req(); const vis = () => { if (document.visibilityState === 'visible') req(); };
    document.addEventListener('visibilitychange', vis); document.body.style.overflow = 'hidden'; box.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') setI(v => Math.min(steps.length - 1, v + 1)); if (e.key === 'ArrowLeft') setI(v => Math.max(-1, v - 1)); };
    window.addEventListener('keydown', key);
    return () => { document.removeEventListener('visibilitychange', vis); window.removeEventListener('keydown', key); document.body.style.overflow = ''; try { lock.current?.release(); } catch { } };
  }, [onClose, steps.length]);
  // A new step always starts with no timer running, whether you tapped Next/Back or used the arrow keys.
  useEffect(() => { setLeft(null); setRun(false); }, [i]);
  useEffect(() => {
    if (!run || left === null) return;
    if (left <= 0) { setRun(false); try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); o.start(); g.gain.setValueAtTime(.3, a.currentTime); o.stop(a.currentTime + 1.2); } catch { } return; }
    const t = setTimeout(() => setLeft(l => (l ?? 1) - 1), 1000); return () => clearTimeout(t);
  }, [run, left]);

  const st = i >= 0 ? steps[i] : null, mins = st ? parseMins(st[1]) : null;
  return (
    <div className="kitchen" role="dialog" aria-modal="true" aria-label={`Kitchen mode: ${title}`} ref={box} tabIndex={-1}>
      <div className="k-top"><b>{title}</b><span className="k-awake">{awake ? 'Screen stays on' : 'Keep your screen on in settings'}</span><button className="btn" onClick={onClose}>Close</button></div>
      <div className="k-prog" aria-hidden="true"><i style={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>
      <div className="k-body" aria-live="polite">
        {st ? <>
          <p className="k-n">Step {i + 1} of {steps.length}</p>
          <h2>{st[0]}</h2>
          <p className="k-text">{st[1]}</p>
          {st[2] && <p className="k-why"><b>Why?</b> {st[2]}</p>}
          {mins && mins <= 180 && <div className="k-timer">
            {left === null ? <button className="btn main" onClick={() => { setLeft(mins * 60); setRun(true); }}>Start a {mins}-minute timer</button>
              : <><span className={left <= 0 ? 'done' : ''}>{left <= 0 ? 'Time!' : fmt(left)}</span><button className="btn" onClick={() => setRun(r => !r)}>{run ? 'Pause' : 'Resume'}</button><button className="btn" onClick={() => { setLeft(null); setRun(false); }}>Reset</button></>}
          </div>}
        </> : <>
          <p className="k-n">Before you start</p><h2>Get everything out</h2>
          <ul className="k-ings">{ingredients.map((x, j) => <li key={j}><label><input type="checkbox" /> <b>{x.amt}</b> {x.name}</label></li>)}</ul>
        </>}
      </div>
      <div className="k-nav">
        <button className="btn" disabled={i < 0} onClick={() => { setI(i - 1); setLeft(null); setRun(false); }}>← Back</button>
        {i < steps.length - 1 ? <button className="btn main" onClick={() => { setI(i + 1); setLeft(null); setRun(false); }}>{i < 0 ? 'Start cooking →' : 'Next step →'}</button> : <button className="btn main" onClick={onClose}>Done!</button>}
      </div>
    </div>
  );
}
