'use client';
import { useEffect, useMemo, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useUser } from '@/lib/useUser';
import { R } from '@/lib/bj';
import { report, accountAvg, type Row } from '@/lib/reviewSettings';

export default function SettingsReport() {
  const { user, ready } = useUser();
  const [admin, setAdmin] = useState<boolean | null>(null);
  const [rows, setRows] = useState<Row[] | null>(null), [recipe, setRecipe] = useState(''), [min, setMin] = useState(1);

  useEffect(() => { if (user) supabaseBrowser().rpc('is_admin').then(({ data }: any) => setAdmin(!!data)); else if (ready) setAdmin(false); }, [user, ready]);
  useEffect(() => {
    if (!admin) return;
    (async () => {
      const sb = supabaseBrowser(), all: Row[] = [];
      for (let from = 0; from < 20000; from += 1000) {
        const { data } = await sb.from('reviews').select('user_id,recipe,stars,settings,style,tags').order('created_at').range(from, from + 999);
        all.push(...((data || []) as Row[])); if (!data || data.length < 1000) break;
      }
      setRows(all);
    })();
  }, [admin]);

  const recipes = useMemo(() => {
    const m = new Map<string, Row[]>(); for (const r of rows || []) { if (!m.has(r.recipe)) m.set(r.recipe, []); m.get(r.recipe)!.push(r); }
    return [...m.entries()].map(([k, v]) => ({ k, n: R[k]?.n || k, ...accountAvg(v) })).sort((a, b) => b.accounts - a.accounts || a.n.localeCompare(b.n));
  }, [rows]);
  const buckets = useMemo(() => rows ? report(rows, recipe || undefined).filter(b => b.accounts >= min) : [], [rows, recipe, min]);
  const byDim = useMemo(() => { const m = new Map<string, typeof buckets>(); for (const b of buckets) { if (!m.has(b.dim)) m.set(b.dim, []); m.get(b.dim)!.push(b); } return [...m.entries()]; }, [buckets]);

  const csv = () => {
    const lines = [['recipe', 'setting', 'value', 'avg_stars', 'bakers', 'verdicts'].join(',')];
    for (const b of buckets) lines.push([recipe || 'all', b.dim, b.value, b.avg, b.accounts, b.verdicts].map(v => '"' + String(v).replace(/"/g, '""') + '"').join(','));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' })); a.download = `settings-report-${recipe || 'all'}.csv`; a.click();
  };

  if (!ready || admin === null) return <p className="empty">Checking…</p>;
  if (!user) return <p><a href="/login?next=/admin/settings">Sign in</a> to see the report.</p>;
  if (!admin) return <p>This page is for the Butter Judgment team.</p>;
  if (!rows) return <p className="empty">Loading verdicts…</p>;
  const cell: React.CSSProperties = { padding: '6px 10px', borderBottom: '1px solid var(--line2)', textAlign: 'left' };
  return (
    <div style={{ marginTop: 18, display: 'grid', gap: 18 }}>
      <p><b>{rows.length}</b> verdicts from <b>{new Set(rows.map(r => r.user_id)).size}</b> bakers on <b>{recipes.length}</b> recipes.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <label>Recipe <select value={recipe} onChange={e => setRecipe(e.target.value)}><option value="">All recipes</option>{recipes.map(r => <option key={r.k} value={r.k}>{r.n} ({r.accounts} baker{r.accounts > 1 ? 's' : ''}, {r.avg.toFixed(1)}★)</option>)}</select></label>
        <label>At least <select value={min} onChange={e => setMin(+e.target.value)}>{[1, 2, 3, 5, 10, 20].map(n => <option key={n} value={n}>{n}</option>)}</select> baker{min > 1 ? 's' : ''} per setting</label>
        <button className="btn" type="button" onClick={csv} disabled={!buckets.length}>Download CSV</button>
      </div>
      {!recipe && <p className="fine" style={{ color: 'var(--soft)' }}>Tip: pick a recipe. Across all recipes, textures and sizes from different recipes mix together.</p>}
      {!byDim.length && <p className="empty">No settings with that many bakers yet.</p>}
      {byDim.map(([dim, list]) => (
        <div key={dim} className="card" style={{ overflowX: 'auto' }}>
          <h3 style={{ fontSize: 19, marginBottom: 8 }}>{dim}</h3>
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 15 }}>
            <thead><tr><th style={cell}>Setting</th><th style={cell}>Avg stars</th><th style={cell}>Bakers</th><th style={cell}>Verdicts</th></tr></thead>
            <tbody>{list.map((b, i) => <tr key={b.value} style={i === 0 && list.length > 1 ? { background: 'var(--tint)' } : undefined}><td style={cell}>{i === 0 && list.length > 1 ? '🏆 ' : ''}{b.value}</td><td style={cell}>{b.avg.toFixed(2)}★</td><td style={cell}>{b.accounts}</td><td style={cell}>{b.verdicts}</td></tr>)}</tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
