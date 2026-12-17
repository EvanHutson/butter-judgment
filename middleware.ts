import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

const CANONICAL = 'butterjudgment.com';

export async function middleware(req: NextRequest) {
  const host = req.headers.get('host') || '';
  // Send the alternate spelling and www to the main domain.
  if (host.endsWith('butterjudgement.com') || host === `www.${CANONICAL}`) {
    const url = req.nextUrl.clone();
    url.host = CANONICAL; url.protocol = 'https'; url.port = '';
    return NextResponse.redirect(url, 308);
  }
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser(); // refreshes the session cookie
  return res;
}

export const config = { matcher: ['/((?!mcp|_next/static|_next/image|favicon.ico|icon.svg|icon1.png|apple-icon.png|logo.png|manifest.webmanifest|robots.txt|sitemap.xml).*)'] };
