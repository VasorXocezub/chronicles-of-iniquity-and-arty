import type { ReactElement } from "react";

/** Hand-drawn SVG item illustrations, each on a 64 × 64 canvas. */
const ICONS: Record<string, ReactElement> = {
  bracelet: (
    <g>
      <ellipse cx="32" cy="34" rx="20" ry="13" fill="none" stroke="#7d5f1f" strokeWidth="6" />
      <ellipse cx="32" cy="34" rx="20" ry="13" fill="none" stroke="#dcba66" strokeWidth="3.5" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = (i / 7) * Math.PI * 2;
        return (
          <circle key={i} cx={32 + Math.cos(a) * 20} cy={34 + Math.sin(a) * 13} r="3.6" fill={["#3f7f7a", "#8c3a46", "#f5e4b3"][i % 3]} stroke="#2b1d12" strokeWidth="0.8" />
        );
      })}
      <path d="M28 19 l4 -6 l4 6 l-4 3z" fill="#9fd0c6" stroke="#2b1d12" strokeWidth="0.8" />
    </g>
  ),
  biscuit: (
    <g>
      <circle cx="32" cy="34" r="19" fill="#c98a3e" stroke="#6b4416" strokeWidth="2" />
      <circle cx="32" cy="34" r="15" fill="#dca055" />
      {[[25, 28], [37, 27], [30, 39], [40, 37], [24, 37]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#7a4a1a" />
      ))}
      <path d="M14 18 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="#fff6d5" />
      <path d="M48 46 l1.5 -3.5 l1.5 3.5 l3.5 1.5 l-3.5 1.5 l-1.5 3.5 l-1.5 -3.5 l-3.5 -1.5z" fill="#9fd0c6" />
    </g>
  ),
  potion: (
    <g>
      <path d="M26 10 h12 v10 c8 3 13 10 13 19 c0 11 -9 17 -19 17 s-19 -6 -19 -17 c0 -9 5 -16 13 -19z" fill="#cfe9e4" fillOpacity="0.35" stroke="#2b1d12" strokeWidth="2" />
      <path d="M15 38 c4 -3 9 2 17 0 s13 -3 17 0 c0 10 -8 15 -17 15 s-17 -5 -17 -15z" fill="#5e9e96" />
      <path d="M15 38 c4 -3 9 2 17 0 s13 -3 17 0" fill="none" stroke="#9fd0c6" strokeWidth="1.5" />
      <rect x="24" y="6" width="16" height="6" rx="2" fill="#8a5a2b" stroke="#2b1d12" strokeWidth="1.5" />
      <circle cx="26" cy="44" r="2" fill="#fff" fillOpacity="0.7" />
      <circle cx="36" cy="47" r="1.3" fill="#fff" fillOpacity="0.7" />
      <path d="M20 28 q2 -4 6 -5" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  ),
  sword: (
    <g transform="rotate(-40 32 32)">
      <path d="M30 4 h4 l2 38 h-8z" fill="#dfe7ee" stroke="#2b1d12" strokeWidth="1.5" />
      <path d="M32 6 v34" stroke="#9fb2c2" strokeWidth="1" />
      <rect x="20" y="41" width="24" height="5" rx="2" fill="#c9a24a" stroke="#2b1d12" strokeWidth="1.5" />
      <rect x="29.5" y="46" width="5" height="11" fill="#6e2a35" stroke="#2b1d12" strokeWidth="1.2" />
      <circle cx="32" cy="59" r="3.5" fill="#c9a24a" stroke="#2b1d12" strokeWidth="1.2" />
      <circle cx="30.5" cy="20" r="1.4" fill="#2b1d12" />
      <circle cx="33.5" cy="20" r="1.4" fill="#2b1d12" />
      <path d="M30 24 q2 2 4 0" stroke="#2b1d12" strokeWidth="1" fill="none" />
    </g>
  ),
  snack: (
    <g>
      <path d="M10 40 q22 -22 44 0 q-22 14 -44 0z" fill="#e8b84a" stroke="#6b4416" strokeWidth="2" />
      <path d="M14 40 q18 -15 36 0" fill="none" stroke="#f5d27a" strokeWidth="3" />
      <path d="M10 40 q-2 8 10 12 q12 3 24 0 q12 -4 10 -12" fill="#efe2c2" stroke="#6b4416" strokeWidth="1.5" />
      <path d="M22 52 v-6 M32 53 v-7 M42 52 v-6" stroke="#a07c2e" strokeWidth="1" />
      <path d="M24 20 q2 -6 0 -10 M32 18 q2 -6 0 -10 M40 20 q2 -6 0 -10" stroke="#f5e4b3" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8" />
    </g>
  ),
  lantern: (
    <g>
      <path d="M26 8 q6 -5 12 0" fill="none" stroke="#2b1d12" strokeWidth="2" />
      <rect x="22" y="10" width="20" height="6" rx="1" fill="#7d5f1f" stroke="#2b1d12" strokeWidth="1.5" />
      <rect x="20" y="16" width="24" height="32" rx="4" fill="#bfe7f0" fillOpacity="0.45" stroke="#2b1d12" strokeWidth="2" />
      <circle cx="32" cy="32" r="10" fill="#9fd0c6" opacity="0.55" />
      <circle cx="28" cy="28" r="2" fill="#fff" />
      <circle cx="35" cy="35" r="1.6" fill="#fff" />
      <circle cx="33" cy="25" r="1.2" fill="#fff" />
      <rect x="22" y="48" width="20" height="6" rx="1" fill="#7d5f1f" stroke="#2b1d12" strokeWidth="1.5" />
    </g>
  ),
  slip: (
    <g>
      <path d="M14 8 h30 l8 8 v40 h-38z" fill="#f6eedb" stroke="#2b1d12" strokeWidth="1.8" />
      <path d="M44 8 v8 h8" fill="#e6d3a9" stroke="#2b1d12" strokeWidth="1.5" />
      {[20, 25, 30, 35].map((y) => (
        <path key={y} d={`M19 ${y} h24`} stroke="#6b5a45" strokeWidth="1.4" />
      ))}
      <circle cx="40" cy="46" r="7" fill="#8c3a46" stroke="#561d28" strokeWidth="1.5" />
      <path d="M36 46 l3 3 l5 -6" stroke="#f5e4b3" strokeWidth="1.6" fill="none" />
      <text x="19" y="17" fontSize="5" fontFamily="serif" fill="#2b1d12">27B/SNOOZE</text>
    </g>
  ),
  scarf: (
    <g>
      <path d="M12 20 q20 -10 40 0 q-4 8 -20 8 q-16 0 -20 -8z" fill="#8c3a46" stroke="#3d141c" strokeWidth="1.5" />
      <path d="M36 26 l-4 26 l10 0 l2 -24z" fill="#8c3a46" stroke="#3d141c" strokeWidth="1.5" />
      {[30, 36, 42].map((y) => (
        <path key={y} d={`M34.5 ${y} h9`} stroke="#f5e4b3" strokeWidth="2" />
      ))}
      {[33, 36, 39, 42].map((x) => (
        <path key={x} d={`M${x} 52 v6`} stroke="#8c3a46" strokeWidth="1.5" />
      ))}
      <path d="M16 19 h32" stroke="#f5e4b3" strokeWidth="2" strokeDasharray="3 3" />
    </g>
  ),
  tome: (
    <g>
      <path d="M12 12 h34 a4 4 0 0 1 4 4 v36 a4 4 0 0 1 -4 4 h-34z" fill="#2a4268" stroke="#0c1526" strokeWidth="2" />
      <path d="M12 12 v44" stroke="#c9a24a" strokeWidth="3" />
      <rect x="18" y="18" width="26" height="32" fill="none" stroke="#c9a24a" strokeWidth="1.2" />
      <circle cx="31" cy="34" r="7" fill="none" stroke="#dcba66" strokeWidth="1.5" />
      <path d="M31 27 v14 M24 34 h14" stroke="#dcba66" strokeWidth="1" />
      <circle cx="31" cy="34" r="2.5" fill="#9fd0c6" />
      <path d="M50 20 h3 v32 h-3" fill="#f6eedb" stroke="#0c1526" strokeWidth="1" />
    </g>
  ),
  feather: (
    <g>
      <path d="M48 8 c-20 4 -32 22 -32 42 c10 -2 28 -14 32 -42z" fill="#e3c477" stroke="#7d5f1f" strokeWidth="1.5" />
      <path d="M48 8 l-34 48" stroke="#7d5f1f" strokeWidth="1.8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${40 - i * 5} ${20 + i * 7} l-6 -2`} stroke="#a07c2e" strokeWidth="1" />
      ))}
      <path d="M12 58 l3 -4" stroke="#7d5f1f" strokeWidth="2" />
    </g>
  ),
  mistletoe: (
    <g>
      <circle cx="32" cy="32" r="24" fill="#f5e4b3" opacity="0.25" />
      <path d="M32 6 v14" stroke="#7d5f1f" strokeWidth="2" />
      <path d="M32 20 c-14 -4 -22 6 -20 14 c8 2 16 -4 20 -14z" fill="#336b4a" stroke="#12261b" strokeWidth="1.3" />
      <path d="M32 20 c14 -4 22 6 20 14 c-8 2 -16 -4 -20 -14z" fill="#3f7f5a" stroke="#12261b" strokeWidth="1.3" />
      <path d="M32 22 c-6 8 -6 18 -2 24 c6 -6 6 -16 2 -24z" fill="#255238" stroke="#12261b" strokeWidth="1.2" />
      {[[28, 40], [34, 42], [31, 46], [37, 37], [26, 34]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.2" fill="#fbf5e6" stroke="#a07c2e" strokeWidth="0.8" />
      ))}
      <path d="M26 16 q6 -4 12 0" fill="none" stroke="#8c3a46" strokeWidth="3" />
    </g>
  ),
  hiccups: (
    <g>
      <path d="M24 12 h16 v8 c7 3 11 10 11 18 c0 10 -8 16 -19 16 s-19 -6 -19 -16 c0 -8 4 -15 11 -18z" fill="#6e2a35" fillOpacity="0.25" stroke="#2b1d12" strokeWidth="2" />
      <circle cx="26" cy="40" r="5" fill="#b07ac0" opacity="0.7" />
      <circle cx="37" cy="34" r="4" fill="#b07ac0" opacity="0.7" />
      <circle cx="33" cy="46" r="3" fill="#b07ac0" opacity="0.7" />
      <circle cx="40" cy="44" r="2" fill="#b07ac0" opacity="0.7" />
      <rect x="22" y="8" width="20" height="6" rx="2" fill="#8a5a2b" stroke="#2b1d12" strokeWidth="1.5" />
    </g>
  ),
  lute: (
    <g transform="rotate(-30 32 32)">
      <ellipse cx="32" cy="42" rx="14" ry="16" fill="#a0612a" stroke="#4a2a10" strokeWidth="2" />
      <circle cx="32" cy="40" r="4" fill="#3d2410" />
      <rect x="29" y="6" width="6" height="22" fill="#6b4416" stroke="#4a2a10" strokeWidth="1.5" />
      <path d="M30 8 v44 M32 8 v44 M34 8 v44" stroke="#f5e4b3" strokeWidth="0.5" />
      <rect x="27" y="50" width="10" height="3" fill="#4a2a10" />
    </g>
  ),
  maple: (
    <g>
      <path d="M32 6 l4 10 l6 -3 l-2 12 l9 -5 l-2 7 l8 2 l-8 7 l2 5 l-12 -2 l1 11 h-4 l1 -11 l-12 2 l2 -5 l-8 -7 l8 -2 l-2 -7 l9 5 l-2 -12 l6 3z" fill="#a8505b" stroke="#561d28" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M32 18 v38" stroke="#561d28" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="27" fill="none" stroke="#c9a24a" strokeWidth="2" />
    </g>
  ),
  dagger: (
    <g transform="rotate(35 32 32)">
      <path d="M30 6 l2 -3 l2 3 l1 30 h-6z" fill="#dfe7ee" stroke="#2b1d12" strokeWidth="1.5" />
      <rect x="23" y="36" width="18" height="4" rx="2" fill="#3f7f7a" stroke="#2b1d12" strokeWidth="1.2" />
      <rect x="29.5" y="40" width="5" height="14" fill="#2a4268" stroke="#2b1d12" strokeWidth="1.2" />
      <circle cx="32" cy="57" r="3" fill="#c9a24a" stroke="#2b1d12" strokeWidth="1.2" />
    </g>
  ),
  controller: (
    <g>
      <path d="M14 22 h36 c6 0 10 6 10 16 c0 8 -4 12 -8 12 c-4 0 -6 -6 -10 -6 h-20 c-4 0 -6 6 -10 6 c-4 0 -8 -4 -8 -12 c0 -10 4 -16 10 -16z" fill="#3a3f55" stroke="#12131c" strokeWidth="2" />
      <path d="M20 31 v8 M16 35 h8" stroke="#c9a24a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="44" cy="31" r="2.2" fill="#8c3a46" />
      <circle cx="48" cy="35" r="2.2" fill="#3f7f7a" />
      <circle cx="40" cy="35" r="2.2" fill="#dcba66" />
      <circle cx="44" cy="39" r="2.2" fill="#9fd0c6" />
      <path d="M26 22 c0 -8 12 -8 12 0" fill="none" stroke="#c9a24a" strokeWidth="1" strokeDasharray="2 2" />
    </g>
  ),
  cocoa: (
    <g>
      <rect x="18" y="16" width="26" height="40" rx="5" fill="#8c3a46" stroke="#3d141c" strokeWidth="2" />
      <rect x="20" y="10" width="22" height="8" rx="2" fill="#c9a24a" stroke="#3d141c" strokeWidth="1.5" />
      <path d="M18 28 h26 M18 46 h26" stroke="#f5e4b3" strokeWidth="1.5" />
      <path d="M26 8 q2 -4 0 -6 M34 8 q2 -4 0 -6" stroke="#f5e4b3" strokeWidth="1.2" fill="none" opacity="0.7" />
      <path d="M44 24 h4 a4 4 0 0 1 4 4 v8 a4 4 0 0 1 -4 4 h-4" fill="none" stroke="#3d141c" strokeWidth="2.5" />
    </g>
  ),
  bow: (
    <g>
      <path d="M18 6 q30 26 0 52" fill="none" stroke="#6b4416" strokeWidth="4" strokeLinecap="round" />
      <path d="M18 6 q30 26 0 52" fill="none" stroke="#a0612a" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 6 v52" stroke="#f5e4b3" strokeWidth="1" />
      <path d="M10 32 h44" stroke="#4a3624" strokeWidth="1.6" />
      <path d="M54 32 l-6 -3 v6z" fill="#c9a24a" stroke="#2b1d12" strokeWidth="1" />
      <path d="M10 32 l4 -4 M10 32 l4 4 M14 32 l4 -4 M14 32 l4 4" stroke="#8c3a46" strokeWidth="1.5" />
    </g>
  ),
  protea: (
    <g>
      {Array.from({ length: 11 }).map((_, i) => {
        const a = -Math.PI + (i / 10) * Math.PI;
        return (
          <path
            key={i}
            d={`M32 40 Q${32 + Math.cos(a) * 12} ${40 + Math.sin(a) * 12 - 4} ${32 + Math.cos(a) * 22} ${40 + Math.sin(a) * 26}`}
            stroke="#a8505b"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
      <ellipse cx="32" cy="34" rx="9" ry="10" fill="#f0c2c8" stroke="#8c3a46" strokeWidth="1" />
      <path d="M26 30 q6 -6 12 0 M25 35 q7 -6 14 0" stroke="#fbf5e6" strokeWidth="1" fill="none" />
      <path d="M32 44 v16" stroke="#255238" strokeWidth="3" />
      <path d="M32 52 q-8 -2 -10 -8 M32 54 q8 -2 10 -8" stroke="#336b4a" strokeWidth="2.5" fill="none" />
    </g>
  ),
  "feather-quill": (
    <g>
      <path d="M50 6 c-16 2 -30 20 -32 40 c10 -2 30 -16 32 -40z" fill="#5e9e96" stroke="#2f5f5c" strokeWidth="1.5" />
      <path d="M50 6 c-6 10 -16 22 -30 40" fill="none" stroke="#fbf5e6" strokeWidth="1.2" />
      <path d="M20 46 l-8 12" stroke="#2b1d12" strokeWidth="2" />
      <path d="M11 59 l2 -1" stroke="#2b1d12" strokeWidth="2" />
      <circle cx="40" cy="20" r="2" fill="#c9a24a" />
    </g>
  ),
  compass: (
    <g>
      <circle cx="32" cy="32" r="24" fill="#c9a24a" stroke="#4a3624" strokeWidth="2" />
      <circle cx="32" cy="32" r="19" fill="#f6eedb" stroke="#7d5f1f" strokeWidth="1.2" />
      <path d="M32 14 l5 18 l-5 4 l-5 -4z" fill="#8c3a46" transform="rotate(18 32 32)" />
      <path d="M32 50 l5 -18 l-5 -4 l-5 4z" fill="#2a4268" transform="rotate(18 32 32)" />
      <circle cx="32" cy="32" r="2.5" fill="#c9a24a" stroke="#4a3624" />
      <rect x="29" y="4" width="6" height="6" rx="2" fill="#c9a24a" stroke="#4a3624" />
    </g>
  ),
  "fetch-potion": (
    <g>
      <path d="M26 10 h12 v10 c8 3 13 10 13 19 c0 11 -9 17 -19 17 s-19 -6 -19 -17 c0 -9 5 -16 13 -19z" fill="#cfe9f4" fillOpacity="0.35" stroke="#2b1d12" strokeWidth="2" />
      <path d="M15 38 c4 -3 9 2 17 0 s13 -3 17 0 c0 10 -8 15 -17 15 s-17 -5 -17 -15z" fill="#4a8ad8" />
      <path d="M32 30 l8 3 v6 c0 5 -4 8 -8 10 c-4 -2 -8 -5 -8 -10 v-6z" fill="#cfe4ff" stroke="#1c2f4f" strokeWidth="1.4" />
      <rect x="24" y="6" width="16" height="6" rx="2" fill="#8a5a2b" stroke="#2b1d12" strokeWidth="1.5" />
      <path d="M50 14 c4 -4 10 -2 10 3 M52 22 c3 -2 6 -1 7 1" stroke="#c9a24a" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  ),
  elixir: (
    <g>
      <rect x="20" y="8" width="24" height="50" rx="6" fill="#1a1d1f" stroke="#2b1d12" strokeWidth="2" />
      <rect x="22" y="6" width="20" height="6" rx="2" fill="#9aa3ad" stroke="#2b1d12" strokeWidth="1.2" />
      <circle cx="32" cy="34" r="14" fill="#5ac08a" opacity="0.25" />
      <ellipse cx="32" cy="38" rx="5" ry="6" fill="#7cf0a0" />
      {[[-7, -4], [-2.5, -9], [2.5, -9], [7, -4]].map(([dx, dy], i) => (
        <path key={i} d={`M${32 + dx} ${32 + dy} l${dx * 0.25} -5`} stroke="#7cf0a0" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      <path d="M24 14 v38" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
      <circle cx="48" cy="14" r="1.6" fill="#7cf0a0" />
      <circle cx="51" cy="20" r="1.1" fill="#7cf0a0" />
    </g>
  ),
  "golden-claw": (
    <g>
      <circle cx="32" cy="33" r="27" fill="#ffd98a" opacity="0.28" />
      <rect x="20" y="8" width="24" height="50" rx="6" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="2" />
      <rect x="22" y="6" width="20" height="6" rx="2" fill="#f5e4b3" stroke="#7d5f1f" strokeWidth="1.2" />
      <ellipse cx="32" cy="38" rx="5" ry="6" fill="#fff3c4" />
      {[[-7, -4], [-2.5, -9], [2.5, -9], [7, -4]].map(([dx, dy], i) => (
        <path key={i} d={`M${32 + dx} ${32 + dy} l${dx * 0.25} -5`} stroke="#fff3c4" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      <path d="M24 14 v38" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M52 10 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5z" fill="#fff3c4" />
    </g>
  ),
  "spicy-one": (
    <g>
      <circle cx="32" cy="34" r="22" fill="#ff8a3c" opacity="0.22" />
      <path d="M32 8 C40 20 48 26 46 40 C44 52 36 58 32 58 C28 58 20 52 18 40 C17 30 24 26 26 18 C30 24 30 28 32 30 C34 24 34 16 32 8Z" fill="#e2502c" stroke="#7a1f10" strokeWidth="2" />
      <path d="M32 26 C37 34 40 38 39 45 C38 51 35 54 32 54 C29 54 26 51 25 45 C25 40 28 37 30 32 C31 35 32 36 33 37 C34 33 34 30 32 26Z" fill="#ffc24a" />
      <path d="M30 44 q2 4 4 0" stroke="#7a1f10" strokeWidth="1.6" fill="none" />
      <circle cx="50" cy="16" r="1.6" fill="#ffc24a" />
      <circle cx="14" cy="22" r="1.2" fill="#ffc24a" />
    </g>
  ),
  rusk: (
    <g>
      <rect x="12" y="20" width="40" height="34" rx="4" fill="#3f7f7a" stroke="#1d3d3a" strokeWidth="2" />
      <rect x="10" y="14" width="44" height="9" rx="3" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="1.5" />
      <rect x="20" y="28" width="24" height="16" rx="2" fill="#f6eedb" />
      <rect x="24" y="31" width="7" height="10" rx="1" fill="#c98a3e" />
      <rect x="33" y="31" width="7" height="10" rx="1" fill="#dca055" />
    </g>
  ),
};

export function ItemIcon({ id, className, title }: { id: string; className?: string; title?: string }) {
  const icon = ICONS[id] ?? ICONS.tome;
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : "presentation"} aria-label={title} aria-hidden={!title}>
      {icon}
    </svg>
  );
}
