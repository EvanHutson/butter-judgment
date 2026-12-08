import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';
export const metadata: Metadata = { title: 'Sign in', description: 'Sign in to Butter Judgment with Google or an email link. No password needed.', robots: { index: false } };
export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith('/') && !sp.next.startsWith('//') ? sp.next : '/account';
  return (
    <section className="band"><div className="wrap"><div className="authbox">
      <h1 style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Sign in to Butter Judgment</h1>
      <p className="lede2">No password. We email you a link. Signing in lets you post verdicts, earn crumbs, vote and ask the Butter Judge.</p>
      {sp.error && <p className="notice">That sign-in link didn’t work or has expired. Try again.</p>}
      <LoginForm next={next} />
    </div></div></section>
  );
}
