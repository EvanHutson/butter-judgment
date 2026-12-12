/* Darkens a brand colour toward dark brown just enough that cream and butter-yellow text on it
   reach WCAG AA (4.5:1). Rich colours (chocolate, blueberry) come back unchanged. */
const DARK = [0x2a, 0x1a, 0x10];
const FG = ['#dccab8', '#FFD23F']; // #dccab8: dimmest hero text incl. style subtitles; lighter text passes once it does
const rgb = (h: string) => [0, 2, 4].map(i => parseInt(h.replace('#', '').slice(i, i + 2), 16));
const lum = (c: number[]) => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a: number[], b: number[]) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const hex = (c: number[]) => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

export function readableBg(color: string, min = 4.6): string {
  const base = rgb(color), fgs = FG.map(rgb);
  for (let keep = 1; keep >= 0; keep -= .02) {
    const m = base.map((v, i) => v * keep + DARK[i] * (1 - keep));
    if (fgs.every(f => ratio(m, f) >= min)) return hex(m);
  }
  return hex(DARK);
}
