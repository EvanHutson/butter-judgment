'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export type Slide = { key: string; kind: 'photo' | 'video'; url: string; poster?: string; alt: string; caption?: string };

/** Full-screen viewer: arrows, swipe, thumbnails, Esc to close. Videos play inside. */
export default function Lightbox({ slides, start, onClose }: { slides: Slide[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start), n = slides.length, s = slides[i];
  const closeRef = useRef<HTMLButtonElement>(null), touch = useRef<{ x: number; y: number } | null>(null);
  const go = (d: number) => setI(k => (k + d + n) % n);
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null, prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prevOverflow; prevFocus?.focus?.(); };
  }, [onClose, n]);
  if (!s) return null;
  return createPortal(
    <div className="lbox" role="dialog" aria-modal="true" aria-label="Bake photos" onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={e => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; }}
      onTouchEnd={e => {
        const t0 = touch.current, t = e.changedTouches[0]; touch.current = null; if (!t0) return;
        const dx = t.clientX - t0.x, dy = t.clientY - t0.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
      }}>
      <button ref={closeRef} type="button" className="lbx" aria-label="Close" onClick={onClose}>✕</button>
      <div className="lstage" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
        {s.kind === 'video'
          ? <video key={s.key} src={s.url} poster={s.poster} controls playsInline autoPlay />
          : <img key={s.key} src={s.url} alt={s.alt} />}
      </div>
      {n > 1 && <><button type="button" className="lnav prev" aria-label="Previous" onClick={() => go(-1)}>‹</button>
        <button type="button" className="lnav next" aria-label="Next" onClick={() => go(1)}>›</button></>}
      <div className="lfoot">
        <p aria-live="polite">{s.caption ? s.caption + ' · ' : ''}{i + 1} of {n}</p>
        {n > 1 && <div className="lthumbs">{slides.map((x, k) => (
          <button key={x.key} type="button" aria-label={`Show ${k + 1} of ${n}`} aria-current={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
            {x.kind === 'video' ? (x.poster ? <img src={x.poster} alt="" /> : <span>▶</span>) : <img src={x.url} alt="" />}
            {x.kind === 'video' && x.poster && <i aria-hidden="true">▶</i>}
          </button>))}</div>}
      </div>
    </div>, document.body);
}
