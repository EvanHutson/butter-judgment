// Google Analytics events. Safe to call anywhere: does nothing until GA has loaded.
export function track(name: string, params: Record<string, string | number | undefined> = {}) {
  try { (window as any).gtag?.('event', name, params); } catch { /* analytics never breaks the page */ }
}
