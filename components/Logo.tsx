export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 40 32" aria-hidden="true">
      <g stroke="#2a1a10" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M4 10L10 4H36L30 10Z" fill="#FFE68A" />
        <path d="M30 10L36 4V22L30 28Z" fill="#E9A800" />
        <rect x="4" y="10" width="26" height="18" rx="2" fill="#FFD23F" />
      </g>
      <circle cx="13" cy="19" r="1.9" fill="#2a1a10" /><circle cx="22" cy="19" r="1.9" fill="#2a1a10" />
      <path d="M19.5 14.5Q22.5 11.5 25.5 13.5" stroke="#2a1a10" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M11 14.8H15.5" stroke="#2a1a10" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 24Q18 26 22 23" stroke="#2a1a10" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
export function Mascot() {
  return (
    <svg className="mascot" viewBox="0 0 260 210" role="img" aria-label="A stick of butter with one eyebrow raised, judging your bake">
      <ellipse cx="128" cy="196" rx="108" ry="10" fill="#2a1a1026" />
      <g stroke="#2a1a10" strokeWidth="6" strokeLinejoin="round">
        <path d="M26 66L66 26H234L194 66Z" fill="#FFE68A" /><path d="M194 66L234 26V146L194 186Z" fill="#E9A800" />
        <rect x="26" y="66" width="168" height="120" rx="10" fill="#FFD23F" />
      </g>
      <path d="M44 80H120" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
      <g fill="#2a1a10"><circle className="bj-eye" cx="84" cy="128" r="9" /><circle className="bj-eye" cx="140" cy="128" r="9" /></g>
      <g stroke="#2a1a10" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M70 104H98" /><path className="bj-brow" d="M126 104Q141 88 158 98" /><path d="M90 160Q114 172 140 154" />
      </g>
    </svg>
  );
}
