'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { R } from '@/lib/bj';
import { starStr } from './Reviews';

type Saved = { id: string; recipe: string; name: string; setup: any; notes: string | null; updated_at: string };
type Log = { id: string; saved_id: string | null; recipe: string; baked_on: string; result: number | null; notes: string | null };

export default function RecipeBox({ box, logs, pro }: { box: Saved[]; logs: Log[]; pro: boolean }) {
  const [items, setItems] = useState(box), [log, setLog] = useState(logs);
  const [open, setOpen] = useState<string | null>(null), [res, setRes] = useState(0), [note, setNote] = useState(''), [day, setDay] = useState(new Date().toISOString().slice(0, 10)), [msg, setMsg] = useState('');
  const sb = supabaseBrowser();
  const del = async (id: string) => { const { error } = await sb.from('saved_recipes').delete().eq('id', id); if (!error) setItems(v => v.filter(x => x.id !== id)); };
  const addLog = async (it: Saved) => {
    const { data: u } = await sb.auth.getUser(); if (!u.user) return;
    const row = { user_id: u.user.id, saved_id: it.id, recipe: it.recipe, setup: it.setup, baked_on: day, result: res || null, notes: note.slice(0, 1000) || null };
    const { data, error } = await sb.from('bake_logs').insert(row).select('id,saved_id,recipe,baked_on,result,notes').single();
    if (error) { setMsg('Couldn’t log that bake just now.'); return; }
    setLog(v => [data as Log, ...v]); setOpen(null); setRes(0); setNote(''); setMsg('Bake logged.');
  };
  const name = (id: string | null) => items.find(x => x.id === id)?.name;
  return (
    <div className="card" id="box">
      <h3 style={{ fontSize: 22, marginBottom: 6 }}>Recipe box <small className="boxcount">{items.length}{pro ? '' : ' of 3'}</small></h3>
      <p className="fine" style={{ marginTop: 0 }}>Your perfected versions, with the exact texture, batch and swaps. Tap one to bake it again. {!pro && <>Free accounts keep 3; <a href="/pro">Lab Pro</a> saves unlimited.</>}</p>
      {items.length ? <div className="rlist">{items.map(it => (
        <div className="ritem" key={it.id}>
          <div className="top"><a className="who" href={`/recipes/${it.recipe}?saved=${it.id}`}>{it.name}</a><span className="when">{R[it.recipe]?.n || it.recipe}</span>
            <button className="btn" style={{ marginLeft: 'auto', padding: '2px 12px', minHeight: 34 }} onClick={() => setOpen(open === it.id ? null : it.id)}>Log a bake</button>
            <button className="btn" style={{ padding: '2px 12px', minHeight: 34 }} onClick={() => del(it.id)} aria-label={`Delete ${it.name}`}>Delete</button></div>
          {it.notes && <p>{it.notes}</p>}
          {open === it.id && <div className="savebox" style={{ marginTop: 10 }}>
            <label>Baked on<input type="date" value={day} onChange={e => setDay(e.target.value)} /></label>
            <div><b style={{ fontSize: 14 }}>How did it turn out?</b><div className="pick" role="radiogroup" aria-label="Result">{[1, 2, 3, 4, 5].map(k => <button key={k} type="button" role="radio" aria-checked={res === k} className={k <= res ? 'on' : ''} onClick={() => setRes(k)}>★</button>)}</div></div>
            <label>Notes<textarea value={note} maxLength={1000} onChange={e => setNote(e.target.value)} placeholder="Oven ran hot, pulled at 11 min, perfect" /></label>
            <button className="btn main" onClick={() => addLog(it)}>Save to bake log</button>
          </div>}
        </div>))}</div>
        : <p className="empty">Nothing saved yet. Open any recipe, set it up exactly how you like it, and tap <b>★ Save this version</b>.</p>}
      <p className="fmsg" aria-live="polite">{msg}</p>
      <h3 style={{ fontSize: 20, margin: '22px 0 8px' }}>Bake log</h3>
      {log.length ? <ul className="bakelog">{log.map(l => <li key={l.id}><span className="when">{new Date(l.baked_on + 'T12:00').toLocaleDateString()}</span> <b>{name(l.saved_id) || R[l.recipe]?.n}</b>{l.result ? <span className="st"> {starStr(l.result)}</span> : null}{l.notes && <span className="lognote"> · {l.notes}</span>}</li>)}</ul>
        : <p className="empty">Log each bake to see what you changed and how it went.</p>}
    </div>
  );
}
