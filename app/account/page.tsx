import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import AccountPanel from '@/components/AccountPanel';
import { features } from '@/lib/site';
export const metadata: Metadata = { title: 'My bakes', robots: { index: false } };
export const dynamic = 'force-dynamic';
export default async function Account() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login?next=/account');
  const [{ data: profile }, { data: sub }, { data: score }, { data: revs }] = await Promise.all([
    sb.from('profiles').select('first_name,level').eq('id', user.id).maybeSingle(),
    sb.from('subscriptions').select('status,plan,current_period_end').eq('user_id', user.id).maybeSingle(),
    sb.from('judge_scores').select('*').eq('user_id', user.id).maybeSingle(),
    sb.from('reviews').select('id,recipe,stars,body,tags,updated_at').eq('user_id', user.id).order('updated_at', { ascending: false }),
  ]);
  return (
    <section className="band"><div className="wrap acct">
      <h1 style={{ fontSize: 'clamp(30px,4vw,48px)' }}>My bakes</h1>
      <AccountPanel email={user.email || ''} profile={profile} sub={sub} score={score} revs={revs || []} stripe={features.stripe()} />
    </div></section>
  );
}
