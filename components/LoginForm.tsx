'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function LoginForm({ next }: { next: string }) {
  const [em, setEm] = useState(''), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const cb = () => `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
  const magic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(em.trim())) { setMsg('That email doesn’t look right.'); return; }
    setBusy(true);
    const { error } = await supabaseBrowser().auth.signInWithOtp({ email: em.trim(), options: { emailRedirectTo: cb() } });
    setBusy(false);
    setMsg(error ? (error.status === 429 ? 'Too many tries. Wait a minute and try again.' : 'Couldn’t send the link. Try again in a moment.') : 'Check your inbox for a sign-in link. It works once and expires in an hour.');
  };
  const google = async () => { await supabaseBrowser().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: cb() } }); };
  return (
    <>
      <button className="gbtn" onClick={google}>Continue with Google</button>
      <p className="fine" style={{ textAlign: 'center', margin: '14px 0' }}>or</p>
      <form className="form" onSubmit={magic} noValidate>
        <label className="sr" htmlFor="lemail">Email address</label>
        <input id="lemail" type="email" value={em} onChange={e => setEm(e.target.value)} placeholder="you@example.com" autoComplete="email" />
        <button type="submit" disabled={busy}>Email me a link</button>
      </form>
      <p className="fmsg" aria-live="polite">{msg}</p>
      <p className="fine">By signing in you agree to the <a href="/terms">terms</a>. We use your email only to sign you in and, if you opt in, for the newsletter. <a href="/privacy">Privacy</a>.</p>
    </>
  );
}
