// "Share my version": a recipe setup packed into a short, URL-safe code. No database needed.
const KEYS = ['cc', 'style', 'pos', 'size', 'dv', 'count', 'pan', 'pans', 'mix', 'ex', 'sw', 'ls'];
const b64 = (t: string) => (typeof btoa === 'function' ? btoa(t) : Buffer.from(t, 'binary').toString('base64'));
const unb64 = (t: string) => (typeof atob === 'function' ? atob(t) : Buffer.from(t, 'base64').toString('binary'));
export function encodeSetup(s: any): string {
  const o: any = {};
  for (const k of KEYS) { const v = s?.[k]; if (v === undefined || v === null || v === false) continue; if (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length) continue; o[k] = Array.isArray(v) ? v.map((x: number) => Math.round(x * 100) / 100) : (typeof v === 'number' ? Math.round(v * 100) / 100 : v); }
  return b64(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decodeSetup(code: string): any | null {
  try {
    if (!code || code.length > 600) return null;
    const o = JSON.parse(decodeURIComponent(escape(unb64(code.replace(/-/g, '+').replace(/_/g, '/')))));
    if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
    const out: any = {}; for (const k of KEYS) if (k in o) out[k] = o[k];
    return out;
  } catch { return null; }
}
