import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import AccountPanel from '@/components/AccountPanel';
import { features } from '@/lib/site';
import { syncFromStripe } from '@/lib/subs';
export const metadata: Metadata = { title: 'My bakes', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Account({ searchParams }: { searchParams: Promise<{ session_id?: string; sync?: string }> }) {
  const sp = await searchParams;
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login?next=/account');
  let syncNote = '';
  if (features.stripe() && (sp.session_id || sp.sync)) {
    try { const ok = await syncFromStripe(user.id, sp.session_id); if (!ok && sp.sync) syncNote = 'We couldn’t find a Lab Pro subscription for this account.'; }
    catch (e: any) { console.error('[stripe] sync failed', e?.message); syncNote = 'We couldn’t check your subscription just now. Try again in a minute.'; }
  }
  const [{ data: profile }, { data: sub }, { data: score }, { data: revs }, { data: box }, { data: logs }] = await Promise.all([
    sb.from('profiles').select('first_name,level').eq('id', user.id).maybeSingle(),
    sb.from('subscriptions').select('status,plan,current_period_end').eq('user_id', user.id).maybeSingle(),
    sb.from('judge_scores').select('*').eq('user_id', user.id).maybeSingle(),
    sb.from('reviews').select('id,recipe,stars,body,tags,updated_at,created_at,baked_on').eq('user_id', user.id).order('created_at', { ascending: false }),
    sb.from('saved_recipes').select('id,recipe,name,setup,notes,updated_at').eq('user_id', user.id).order('updated_at', { ascending: false }),
    sb.from('bake_logs').select('id,saved_id,recipe,baked_on,result,notes').eq('user_id', user.id).order('baked_on', { ascending: false }).limit(30),
  ]);
  return (
    <section className="band"><div className="wrap acct">
      <AccountPanel email={user.email || ''} profile={profile} sub={sub} score={score} revs={revs || []} box={box || []} logs={logs || []} stripe={features.stripe()} justPaid={!!sp.session_id} syncNote={syncNote} />
    </div></section>
  );
}
