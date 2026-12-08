'use client';
import { useEffect, useState, useCallback } from 'react';
export type Prefs = { units: 'us' | 'metric'; level: 'beginner' | 'comfortable' | 'confident'; sciHidden: boolean; showWhy: boolean; gear: Record<string, string> };
const DEF: Prefs = { units: 'us', level: 'comfortable', sciHidden: false, showWhy: false, gear: {} };
const KEY = 'bj-prefs';
function read(): Prefs { try { return { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEF; } }
export function usePrefs(): [Prefs, (p: Partial<Prefs>) => void] {
  const [p, setP] = useState<Prefs>(DEF);
  useEffect(() => {
    setP(read());
    const on = () => setP(read());
    window.addEventListener('bj-prefs', on); window.addEventListener('storage', on);
    return () => { window.removeEventListener('bj-prefs', on); window.removeEventListener('storage', on); };
  }, []);
  const update = useCallback((patch: Partial<Prefs>) => {
    const next = { ...read(), ...patch };
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setP(next); window.dispatchEvent(new Event('bj-prefs'));
  }, []);
  return [p, update];
}
export function loadRecipeState(id: string) { try { return JSON.parse(localStorage.getItem('bj-r-' + id) || 'null'); } catch { return null; } }
export function saveRecipeState(id: string, s: unknown) { try { localStorage.setItem('bj-r-' + id, JSON.stringify(s)); } catch {} }
