'use client';
import { useEffect, useRef, useState } from 'react';
import { ADS_ON, ADSENSE, AD_SLOT } from '@/lib/ads';
declare global { interface Window { adsbygoogle?: unknown[] } }
/** One in-page ad unit. Shown only when ads are on and an ad unit id is set; never to Lab Pro (the script never loads for them). */
export default function AdSlot({ name }: { name: string }) {
  const [ready, setReady] = useState(false);
  const pushed = useRef(false);
  useEffect(() => {
    if (!ADS_ON || !AD_SLOT) return;
    const go = () => setReady(true);
    if (document.getElementById('bj-adsense')) go();
    window.addEventListener('bj-ads-ready', go);
    return () => window.removeEventListener('bj-ads-ready', go);
  }, []);
  useEffect(() => {
    if (!ready || pushed.current) return;
    pushed.current = true;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
  }, [ready]);
  if (!ready) return null;
  return (
    <div className="adslot" aria-label="Advertisement" data-name={name}>
      <span className="adlabel">Advertisement</span>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={ADSENSE} data-ad-slot={AD_SLOT} data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  );
}
