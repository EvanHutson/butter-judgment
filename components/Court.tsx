'use client';
import { useEffect, useState } from 'react';
import { RANKS, GOLD_AT, rankOf, type Score } from '@/lib/game';
import PunchCard from './PunchCard';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useUser } from '@/lib/useUser';
import { JudgeCard } from './Reviews';
import { R } from '@/lib/bj';

export default function Court() {
  const { user, ready } = useUser();
  const [top, setTop] = useState<Score[] | null>(null), [me, setMe] = useState<Score | null>(null);
  const [chal, setChal] = useState<any>(null);
  useEffect(() => {
    const sb = supabaseBrowser(), today = new Date().toISOString().slice(0, 10);
    sb.from('judge_scores').select('*').order('crumbs', { ascending: false }).limit(10).then(({ data }: any) => setTop(data || []));
    sb.from('challenges').select('*').lte('starts_on', today).gte('ends_on', today).limit(1).then(({ data }: any) => setChal(data?.[0] || null));
  }, []);
  useEffect(() => { if (user) supabaseBrowser().from('judge_scores').select('*').eq('user_id', user.id).maybeSingle().then(({ data }: any) => setMe(data || null)); }, [user]);
  const mi = rankOf(me?.crumbs || 0);
  return (
    <div className="courtgrid">
      <div>{ready && (user ? <JudgeCard score={me} /> : <p className="lede2"><a href="/login?next=/proof-it">Sign in</a> to track your crumbs and badges.</p>)}
        <h3 style={{ fontSize: 22, marginTop: 22 }}>Ranks and rewards</h3>
        <div className="ladder">{RANKS.map((r, j) => <div key={r[1]} className={me && j <= mi ? 'got' : j === mi + 1 || (!me && j === 1) ? 'next' : ''}><em aria-hidden="true">{r[2]}</em><div><b>{r[1]}</b><span>{r[3]}</span></div><small>{r[0]} crumbs</small></div>)}</div>
      </div>
      <div><h3 style={{ fontSize: 22 }}>Top judges</h3>
        <ol className="board">{top === null ? <li className="none">Loading judges…</li> : top.length ? top.map(u => <li key={u.user_id} className={[u.user_id === user?.id ? 'me' : '', u.crumbs >= GOLD_AT ? 'gold' : ''].join(' ').trim()}><span>{u.display_name || 'A baker'}<br /><small>{RANKS[rankOf(u.crumbs)][1]}</small></span><b>{u.crumbs}</b></li>) : <li className="none">No judges yet. The top spot is wide open.</li>}</ol>
        <h3 style={{ fontSize: 22, marginTop: 22 }}>Seasonal special</h3>
        <PunchCard />
        <h3 style={{ fontSize: 22, marginTop: 22 }}>This week’s challenge</h3>
        <div className="chal">{chal ? <><b>{chal.title}</b><p style={{ margin: '4px 0 10px' }}>{chal.description || `Post a ${R[chal.recipe]?.n.toLowerCase() || ''} verdict${chal.needs_swap ? ' that uses a swap' : ''} and earn double crumbs for it.`}</p><a className="btn main" href={`/recipes/${chal.recipe}#reviews`} style={{ display: 'inline-flex', textDecoration: 'none' }}>Take the challenge →</a></> : <p style={{ margin: 0 }}>A new challenge drops soon.</p>}</div>
        <p className="fine" style={{ marginTop: 12 }}>How crumbs work: 10 per verdict, +5 for a note of 40+ characters, +5 for using a swap, +5 for a custom blend, all doubled for the weekly challenge. One verdict per setup counts. Logging a bake from your recipe box earns 5 (once a day), and every week you bake or judge in a row adds a 10-crumb streak bonus.</p>
      </div>
    </div>
  );
}
