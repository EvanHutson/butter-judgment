'use client';
import { useState } from 'react';
import { R, FIX } from '@/lib/bj';

export function AskJudge({ id, styleName, level }: { id: string; styleName?: string; level: string }) {
  const [q, setQ] = useState(''), [out, setOut] = useState(''), [busy, setBusy] = useState(false);
  const ask = async () => {
    if (!q.trim()) { setOut('Tell the Butter Judge what happened first.'); return; }
    setBusy(true); setOut('Deliberating…');
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ recipe: id, style: styleName, level, question: q.slice(0, 600) }) });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        setOut(res.status === 401 ? 'Sign in (free) to ask the Butter Judge.' : res.status === 429 ? (j.error || 'You’ve used today’s questions. Lab Pro gets more.') : res.status === 503 ? 'The judge isn’t on the bench yet. Check back soon.' : 'The judge is unavailable right now.');
      } else {
        const rd = res.body.getReader(), dec = new TextDecoder(); let t = '';
        for (;;) { const { done, value } = await rd.read(); if (done) break; t += dec.decode(value, { stream: true }); setOut(t); }
      }
    } catch { setOut('The judge is unavailable right now.'); }
    setBusy(false);
  };
  return (
    <div className="ask">
      <label htmlFor={'ask-' + id}>Something else? Ask the Butter Judge</label>
      <textarea id={'ask-' + id} value={q} maxLength={600} onChange={e => setQ(e.target.value)} placeholder={`e.g. My ${R[id].n.toLowerCase()} sank in the middle`} />
      <button className="btn main" disabled={busy} onClick={ask} style={{ marginTop: 6 }}>Ask</button>
      <p className="askout" aria-live="polite" style={{ whiteSpace: 'pre-line' }}>{out}</p>
    </div>
  );
}

export default function Fixer({ id, onApply, level, styleName }: { id: string; onApply?: (a: any) => void; level: string; styleName?: string }) {
  const list = FIX[id] || [];
  const [i, setI] = useState(0);
  const p = list[Math.min(i, list.length - 1)];
  if (!p) return null;
  return (
    <div className="fixer">
      <div className="probs">{list.map((x: any, j: number) => <button key={x.q} aria-pressed={j === i} onClick={() => setI(j)}>{x.q}</button>)}</div>
      <div className="diag"><h3>{p.q}</h3>
        <dl><dt>Likely cause</dt><dd>{p.cause}</dd><dt>The fix</dt><dd>{p.fix}</dd></dl>
        {p.apply && (onApply ? <button className="btn main" style={{ marginTop: 14 }} onClick={() => onApply(p.apply)}>{p.apply.l} →</button>
          : <a className="btn main" style={{ marginTop: 14, display: 'inline-flex', textDecoration: 'none' }} href={`/recipes/${id}?${p.apply.style ? 'style=' + p.apply.style : 'sw=' + p.apply.sw.join(':')}`}>{p.apply.l} →</a>)}
        <AskJudge id={id} level={level} styleName={styleName} />
      </div>
    </div>
  );
}
