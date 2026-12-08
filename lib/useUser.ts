'use client';
import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabaseBrowser } from './supabase/client';
export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sb = supabaseBrowser();
    sb.auth.getUser().then(({ data }: { data: { user: User | null } }) => { setUser(data.user); setReady(true); });
    const { data } = sb.auth.onAuthStateChange((_e: string, s: { user: User } | null) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return { user, ready };
}
