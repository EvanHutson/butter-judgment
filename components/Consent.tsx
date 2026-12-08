'use client';
import { useEffect, useState } from 'react';
import { ADSENSE } from '@/lib/ads';
export function getConsent(): 'yes' | 'no' | null { try { return (localStorage.getItem('bj-consent') as 'yes' | 'no') || null; } catch { return null; } }
export default function Consent() {
  const [show, setShow] = useState(false);
  useEffect(() => { /* With AdSense, Google's own consent message (set up in AdSense → Privacy & messaging) asks instead. */
    setShow(process.env.NEXT_PUBLIC_ADS_ENABLED === '1' && !ADSENSE && !getConsent()); }, []);
  if (!show) return null;
  const pick = (v: 'yes' | 'no') => { try { localStorage.setItem('bj-consent', v); } catch {} setShow(false); window.dispatchEvent(new Event('bj-consent')); };
  return (
    <div className="consent" role="dialog" aria-label="Cookie choices">
      <p>We use cookies to show ads that keep the free labs free. Essential cookies keep you signed in. <a href="/privacy">Privacy</a></p>
      <button className="btn" onClick={() => pick('no')}>Essential only</button>
      <button className="btn main" onClick={() => pick('yes')}>Accept ads cookies</button>
    </div>
  );
}
