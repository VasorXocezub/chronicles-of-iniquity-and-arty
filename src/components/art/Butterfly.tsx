/** Arty's motif: a small blue butterfly with gently flapping wings. Draw it inside an <svg>. */
export function Butterfly({ x = 0, y = 0, s = 1, color = "#5e9ed6", accent = "#9fd0f0", flap = true }: { x?: number; y?: number; s?: number; color?: string; accent?: string; flap?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={flap ? "bob" : undefined} style={{ animationDuration: "3.2s" }}>
        <g className={flap ? "flutter-l" : undefined} style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}>
          <path d="M0 0 C-8 -22 -30 -28 -34 -14 C-38 -2 -20 4 0 0Z" fill={color} stroke="#1c2f4f" strokeWidth="1.2" />
          <path d="M0 2 C-6 14 -24 22 -26 12 C-28 4 -14 0 0 2Z" fill={accent} stroke="#1c2f4f" strokeWidth="1.2" />
          <circle cx="-20" cy="-12" r="3" fill="#fbf5e6" opacity="0.85" />
        </g>
        <g className={flap ? "flutter-r" : undefined} style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}>
          <path d="M0 0 C8 -22 30 -28 34 -14 C38 -2 20 4 0 0Z" fill={color} stroke="#1c2f4f" strokeWidth="1.2" />
          <path d="M0 2 C6 14 24 22 26 12 C28 4 14 0 0 2Z" fill={accent} stroke="#1c2f4f" strokeWidth="1.2" />
          <circle cx="20" cy="-12" r="3" fill="#fbf5e6" opacity="0.85" />
        </g>
        <path d="M0 -8 C2 -2 2 8 0 14 C-2 8 -2 -2 0 -8Z" fill="#1c2f4f" />
        <path d="M0 -8 q-4 -10 -10 -12 M0 -8 q4 -10 10 -12" stroke="#1c2f4f" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}
