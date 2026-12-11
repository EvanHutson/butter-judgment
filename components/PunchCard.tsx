'use client';
import { useEffect, useMemo, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useUser } from '@/lib/useUser';
import { cardFor, stamps, earnedBadges, PUNCH_NEED, type Activity } from '@/lib/punch';
import { R } from '@/lib/bj';

/** This season's punch card: bake 3 recipes from the seasonal menu, earn a badge you can only get now. */
export default function PunchCard({ here = '/proof-it', only }: { here?: string; only?: string }) {
  const { user, ready } = useUser();
  const [acts, setActs] = useState<Activity[] | null>(null);
  const card = useMemo(() => cardFor(), []);
  useEffect(() => {
    if (!user) { setActs(null); return; }
    const sb = supabaseBrowser();
    Promise.all([
      sb.from('bake_logs').select('recipe,created_at').eq('user_id', user.id).limit(2000),
      sb.from('reviews').select('recipe,created_at').eq('user_id', user.id).limit(100),
    ]).then(([b, r]: any[]) => setActs([...(b.data || []), ...(r.data || [])]));
  }, [user]);
  if (only && card.season.k !== only) return null;
  const got = acts ? stamps(card, acts) : [];
  const done = got.length >= PUNCH_NEED;
  const past = acts ? earnedBadges(acts).filter(b => b.key !== card.key) : [];
  const last = new Date(+card.to - 864e5).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' });
  return (
    <div className="punch" style={{ ['--c' as any]: card.season.color }}>
      <div className="ph"><span className="pe" aria-hidden="true">{card.season.emoji}</span><div><b>{card.season.label} punch card</b>
        <small>Limited time · ends {last}</small></div></div>
      <p>Bake {PUNCH_NEED} different recipes from the <a href={card.season.href}>{card.season.label.toLowerCase()} menu</a> and earn the <b>{card.badge}</b> badge. Once the season ends, it’s gone until next year.</p>
      <ol className="slots" aria-label={`${got.length} of ${PUNCH_NEED} stamped`}>
        {Array.from({ length: PUNCH_NEED }, (_, i) => <li key={i} className={got[i] ? 'on' : ''}>{got[i] ? <><span aria-hidden="true">{card.season.emoji}</span>{R[got[i]]?.n || got[i]}</> : <span className="emp">{i + 1}</span>}</li>)}
      </ol>
      {done ? <p className="pdone">🎉 Card complete! The {card.badge} badge is yours.</p>
        : ready && !user ? <p className="fine"><a href={`/login?next=${encodeURIComponent(here)}`}>Sign in</a> (free) to start your card.</p>
        : <p className="fine">To get a stamp, post a verdict on the recipe or log a bake from your <a href="/account#box">recipe box</a>.</p>}
      {past.length > 0 && <div className="badges">{past.map(b => <span key={b.key}>{b.emoji} {b.badge}</span>)}</div>}
    </div>
  );
}
