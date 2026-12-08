'use client';
import { useEffect } from 'react';
import { ADS_ON, ADSENSE } from '@/lib/ads';
import { supabaseBrowser } from '@/lib/supabase/client';
/** Loads Google AdSense for everyone except Lab Pro members. Auto ads only appear where this script runs. */
export default function AdsLoader() {
  useEffect(() => {
    if (!ADS_ON) return;
    let alive = true;
    (async () => {
      try {
        const sb = supabaseBrowser();
        const { data } = await sb.auth.getUser();
        if (data.user) { const { data: pro } = await sb.rpc('am_i_pro'); if (pro) return; }
      } catch {}
      if (!alive || document.getElementById('bj-adsense')) return;
      const s = document.createElement('script');
      s.id = 'bj-adsense'; s.async = true; s.crossOrigin = 'anonymous';
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}`;
      s.onload = () => window.dispatchEvent(new Event('bj-ads-ready'));
      document.head.appendChild(s);
    })();
    return () => { alive = false; };
  }, []);
  return null;
}
