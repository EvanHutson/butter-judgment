'use client';
import { useState } from 'react';
import { SITE } from '@/lib/site';
import { encodeSetup } from '@/lib/share';
/** Save and share buttons for a recipe. Pinterest gets the tall pin image. */
export default function ShareBar({ id, title, setup }: { id: string; title: string; setup?: any }) {
  const [msg, setMsg] = useState('');
  const url = `${SITE.url}/recipes/${id}`, text = `${title}: tune it to your texture, batch and kitchen. Better bakes start with Butter Judgment.`;
  const pin = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(`${SITE.url}/pin/${id}`)}&description=${encodeURIComponent(text)}`;
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title, text, url }); return; }
      await navigator.clipboard.writeText(url); setMsg('Link copied');
    } catch {}
    setTimeout(() => setMsg(''), 2000);
  };
  const mine = async () => {
    const link = `${SITE.url}/share/${id}/${encodeSetup(setup || {})}`;
    try {
      if (navigator.share) { await navigator.share({ title: `My ${title}`, text: 'Here’s my version. Open it, tweak it, bake it:', url: link }); return; }
      await navigator.clipboard.writeText(link); setMsg('Link to your version copied');
    } catch {}
    setTimeout(() => setMsg(''), 2500);
  };
  return (
    <div className="sharebar">
      {setup && <button className="btn minebtn" onClick={mine}>Share my version</button>}
      <a className="btn pinbtn" href={pin} target="_blank" rel="noopener">Save to Pinterest</a>
      <a className="btn" href={fb} target="_blank" rel="noopener">Facebook</a>
      <button className="btn" onClick={share}>Share link</button>
      <span className="fmsg" aria-live="polite">{msg}</span>
    </div>
  );
}
