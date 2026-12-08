'use client';
import { useEffect, useState } from 'react';
import { getConsent } from './Consent';
import { supabaseBrowser } from '@/lib/supabase/client';
/** Reserved ad space. Shown only when ads are enabled, never to Lab Pro members, never inside the recipe controls. */
export default function AdSlot({ name }: { name: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ADS_ENABLED !== '1') return;
    let alive = true;
    (async () => {
      const sb = supabaseBrowser();
      const { data } = await sb.auth.getUser();
      if (data.user) { const { data: pro } = await sb.rpc('am_i_pro'); if (pro) return; }
      if (alive) setOn(true);
    })();
    return () => { alive = false; };
  }, []);
  if (!on) return null;
  return <div className="adslot" data-ad-slot={name} data-consent={getConsent() || 'none'} aria-label="Advertisement">Advertisement</div>;
}
