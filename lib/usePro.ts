'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from './supabase/client';
import { useUser } from './useUser';

let cache: { uid: string; pro: boolean } | null = null;
/** Whether the signed-in baker has Lab Pro (active or in a free trial). */
export function usePro() {
  const { user, ready } = useUser();
  const [pro, setPro] = useState(false), [known, setKnown] = useState(false);
  useEffect(() => {
    if (!ready) return;
    if (!user) { setPro(false); setKnown(true); return; }
    if (cache?.uid === user.id) { setPro(cache.pro); setKnown(true); return; }
    supabaseBrowser().rpc('am_i_pro').then(({ data }: { data: boolean | null }) => { cache = { uid: user.id, pro: !!data }; setPro(!!data); setKnown(true); });
  }, [user, ready]);
  return { user, pro, ready: ready && known };
}
