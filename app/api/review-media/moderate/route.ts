import { revalidatePath } from 'next/cache';
import { supabaseServer } from '@/lib/supabase/server';

export const runtime = 'nodejs';

/** Approve or hide a photo/video. Admins only: the database policy refuses anyone else too. */
export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return Response.json({ error: 'Sign in first.' }, { status: 401 });
  const { data: isAdmin } = await sb.rpc('is_admin');
  if (!isAdmin) return Response.json({ error: 'Admins only.' }, { status: 403 });
  let body: any; try { body = await req.json(); } catch { return Response.json({ error: 'bad request' }, { status: 400 }); }
  const status = body.status === 'approved' ? 'approved' : body.status === 'hidden' ? 'hidden' : null;
  if (!status) return Response.json({ error: 'bad status' }, { status: 400 });
  const patch: Record<string, unknown> = { status };
  if (status === 'approved') patch.reports = 0; // a fresh approval clears old reports
  const { error } = await sb.from('review_media').update(patch).eq('id', String(body.id || ''));
  if (error) return Response.json({ error: 'Couldn’t update.' }, { status: 500 });
  revalidatePath('/');
  return Response.json({ ok: true });
}
