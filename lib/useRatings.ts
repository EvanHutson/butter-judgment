'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from './supabase/client';

export type Rating = { avg_stars: number; review_count: number };
let cache: Promise<Record<string, Rating>> | null = null, at = 0;

/** Live average stars per recipe, fetched once per page view and shared by every tile. */
export function loadRatings(fresh = false) {
  if (!cache || fresh || Date.now() - at > 60_000) {
    at = Date.now();
    cache = Promise.resolve(supabaseBrowser().from('recipe_ratings').select('recipe,avg_stars,review_count'))
      .then(({ data }: any) => Object.fromEntries((data || []).filter((r: any) => r.review_count > 0).map((r: any) => [r.recipe, { avg_stars: Number(r.avg_stars), review_count: r.review_count }])))
      .catch(() => ({}));
  }
  return cache;
}

export function useRating(id: string, initial: Rating | null = null) {
  const [r, setR] = useState<Rating | null>(initial);
  useEffect(() => { let on = true; loadRatings().then(m => { if (on && m[id]) setR(m[id]); }); return () => { on = false; }; }, [id]);
  return r;
}
