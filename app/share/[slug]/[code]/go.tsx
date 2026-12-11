'use client';
import { useEffect } from 'react';
/** Sends people straight on to the recipe; link-preview bots don't run this and read the card instead. */
export default function Go({ href }: { href: string }) {
  useEffect(() => { const t = setTimeout(() => window.location.replace(href), 600); return () => clearTimeout(t); }, [href]);
  return null;
}
