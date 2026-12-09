import type { KeyboardEvent, ReactNode } from "react";

/** Deterministic pseudo-random so server and client render identically. */
export function rand(i: number, seed = 1) {
  const r = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return r - Math.floor(r);
}

export function Stars({ count = 60, w = 1600, h = 400, seed = 1 }: { count?: number; w?: number; h?: number; seed?: number }) {
  return (
    <g className="px-far">
      {Array.from({ length: count }).map((_, i) => {
        const x = rand(i, seed) * w;
        const y = rand(i, seed + 1) * h;
        const r = 0.6 + rand(i, seed + 2) * 1.8;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#fff6d5"
            className={i % 3 === 0 ? "twinkle" : undefined}
            style={i % 3 === 0 ? { animationDelay: `${rand(i, seed + 3) * 3}s` } : undefined}
            opacity={0.5 + rand(i, seed + 4) * 0.5}
          />
        );
      })}
    </g>
  );
}

export function Moon({ x, y, r = 46 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 3} fill="url(#glow-moon)" />
      <circle cx={x} cy={y} r={r} fill="#f6eedb" />
      <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#e6d3a9" />
      <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.12} fill="#e6d3a9" />
      <circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.08} fill="#e6d3a9" />
    </g>
  );
}

/** Shared gradients used by scenes. Render once per SVG. */
export function SceneDefs() {
  return (
    <defs>
      <radialGradient id="glow-moon">
        <stop offset="0" stopColor="#fff6d5" stopOpacity="0.45" />
        <stop offset="1" stopColor="#fff6d5" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="glow-warm">
        <stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" />
        <stop offset="0.4" stopColor="#ffb85a" stopOpacity="0.35" />
        <stop offset="1" stopColor="#ffb85a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="glow-teal">
        <stop offset="0" stopColor="#bff5ea" stopOpacity="0.9" />
        <stop offset="0.4" stopColor="#5e9e96" stopOpacity="0.35" />
        <stop offset="1" stopColor="#5e9e96" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="snow-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f7fbff" />
        <stop offset="1" stopColor="#b9c8dc" />
      </linearGradient>
      <linearGradient id="window-light" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9a8" />
        <stop offset="1" stopColor="#f0a54a" />
      </linearGradient>
      <linearGradient id="vignette-bottom" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.6" stopColor="#070d18" stopOpacity="0" />
        <stop offset="1" stopColor="#070d18" stopOpacity="0.75" />
      </linearGradient>
      <radialGradient id="paint-light" cx="0.35" cy="0.1" r="0.9">
        <stop offset="0" stopColor="#fff3d6" stopOpacity="0.55" />
        <stop offset="0.6" stopColor="#fff3d6" stopOpacity="0" />
        <stop offset="1" stopColor="#0c1526" stopOpacity="0.35" />
      </radialGradient>
      <filter id="paint-blotch" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="3" seed="7" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 1.6 -0.55" />
      </filter>
      <filter id="paper-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" />
        <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0.22 0" />
      </filter>
      <linearGradient id="beam-fade" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#fff3c8" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fff3c8" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stopColor="#070d18" stopOpacity="0" />
        <stop offset="1" stopColor="#070d18" stopOpacity="0.7" />
      </radialGradient>
    </defs>
  );
}

export function Pine({ x, y, h, snow = true, color = "#12261b", lights = false }: { x: number; y: number; h: number; snow?: boolean; color?: string; lights?: boolean }) {
  const w = h * 0.45;
  const tiers = 4;
  return (
    <g>
      <rect x={x - h * 0.03} y={y - h * 0.08} width={h * 0.06} height={h * 0.1} fill="#2b1d12" />
      {Array.from({ length: tiers }).map((_, i) => {
        const ty = y - h * 0.08 - (i * h * 0.85) / tiers;
        const tw = w * (1 - i * 0.2);
        const th = h * 0.36;
        return (
          <g key={i}>
            <path d={`M${x - tw} ${ty} L${x} ${ty - th} L${x + tw} ${ty}Z`} fill={color} />
            {snow && <path d={`M${x - tw * 0.55} ${ty - th * 0.45} L${x} ${ty - th} L${x + tw * 0.55} ${ty - th * 0.45} Q${x} ${ty - th * 0.6} ${x - tw * 0.55} ${ty - th * 0.45}Z`} fill="#f7fbff" opacity="0.85" />}
          </g>
        );
      })}
      {lights &&
        Array.from({ length: 9 }).map((_, i) => (
          <circle
            key={i}
            cx={x + (rand(i, x) - 0.5) * w * 1.2 * (1 - (i / 9) * 0.7)}
            cy={y - h * 0.15 - (i / 9) * h * 0.75}
            r={h * 0.012 + 1.5}
            fill={["#ffd98a", "#ff8a7a", "#9fd0c6"][i % 3]}
            className="flicker"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
    </g>
  );
}

export function Cottage({ x, y, s = 1, roof = "#6e2a35", wall = "#e6d3a9", lit = true }: { x: number; y: number; s?: number; roof?: string; wall?: string; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* chimney + smoke */}
      <rect x="44" y="-92" width="14" height="34" fill="#4a3624" />
      <circle cx="51" cy="-100" r="8" fill="#c4ced8" className="smoke" opacity="0.5" />
      <circle cx="51" cy="-100" r="8" fill="#c4ced8" className="smoke" style={{ animationDelay: "-3s" }} opacity="0.5" />
      {/* walls */}
      <rect x="-50" y="-50" width="100" height="60" fill={wall} stroke="#2b1d12" strokeWidth="2" />
      <path d="M-50 -30 h100 M-50 -10 h100" stroke="#a08b6a" strokeWidth="1" opacity="0.5" />
      <path d="M-50 -50 v60 M50 -50 v60 M-20 -50 v60" stroke="#4a3624" strokeWidth="5" />
      {/* roof */}
      <path d="M-64 -46 L0 -104 L64 -46Z" fill={roof} stroke="#2b1d12" strokeWidth="2" />
      <path d="M-66 -44 Q-40 -60 -20 -78 L0 -106 L20 -78 Q40 -60 66 -44 Q50 -52 36 -48 Q20 -58 4 -52 Q-14 -60 -30 -50 Q-48 -56 -66 -44Z" fill="#f7fbff" />
      {/* door */}
      <path d="M-6 10 v-30 a12 12 0 0 1 24 0 v30z" fill="#4a2a10" stroke="#2b1d12" strokeWidth="1.5" />
      <circle cx="13" cy="-4" r="1.6" fill="#c9a24a" />
      {/* wreath */}
      <circle cx="6" cy="-22" r="5" fill="none" stroke="#255238" strokeWidth="3" />
      <circle cx="6" cy="-17" r="1.5" fill="#8c3a46" />
      {/* windows */}
      {[-38, 26].map((wx) => (
        <g key={wx}>
          {lit && <circle cx={wx + 8} cy={-26} r="26" fill="url(#glow-warm)" className="flicker" />}
          <rect x={wx} y={-36} width="16" height="18" fill={lit ? "url(#window-light)" : "#1c2f4f"} stroke="#2b1d12" strokeWidth="2" />
          <path d={`M${wx + 8} -36 v18 M${wx} -27 h16`} stroke="#2b1d12" strokeWidth="1.5" />
          <path d={`M${wx - 2} -17 h20`} stroke="#f7fbff" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* snow drift */}
      <path d="M-58 10 Q-30 2 0 8 Q30 2 58 10 Z" fill="#f7fbff" />
    </g>
  );
}

export function Castle({ x, y, s = 1, color = "#2a4268", trim = "#1c2f4f", glow = true, onWindowClick }: { x: number; y: number; s?: number; color?: string; trim?: string; glow?: boolean; onWindowClick?: () => void }) {
  const tower = (tx: number, ty: number, w: number, h: number, key: string) => (
    <g key={key}>
      <rect x={tx - w / 2} y={ty - h} width={w} height={h} fill={color} stroke={trim} strokeWidth="2" />
      <path d={`M${tx - w / 2 - 6} ${ty - h} L${tx} ${ty - h - w * 1.3} L${tx + w / 2 + 6} ${ty - h}Z`} fill="#561d28" stroke={trim} strokeWidth="2" />
      <path d={`M${tx - w / 4} ${ty - h - w * 0.65} L${tx} ${ty - h - w * 1.3} L${tx + w / 4} ${ty - h - w * 0.65}Z`} fill="#f7fbff" opacity="0.9" />
      <path d={`M${tx} ${ty - h - w * 1.3} v-16`} stroke="#c9a24a" strokeWidth="2" />
      <path d={`M${tx} ${ty - h - w * 1.3 - 16} l14 5 l-14 5z`} fill="#c9a24a" className="sway" />
      {[0.25, 0.55].map((f, i) => (
        <g key={i}>
          {glow && <circle cx={tx} cy={ty - h * (1 - f) - 4} r={w * 0.5} fill="url(#glow-warm)" className="flicker-slow" style={{ animationDelay: `${i}s` }} />}
          <rect x={tx - w * 0.12} y={ty - h * (1 - f) - 12} width={w * 0.24} height="16" rx={w * 0.12} fill={glow ? "url(#window-light)" : "#13213a"} />
        </g>
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* walls */}
      <rect x="-120" y="-80" width="240" height="80" fill={color} stroke={trim} strokeWidth="2" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={-120 + i * 20} y="-92" width="12" height="12" fill={color} stroke={trim} strokeWidth="1.5" />
      ))}
      <path d="M-20 0 v-40 a20 20 0 0 1 40 0 v40z" fill="#0c1526" />
      <path d="M-20 -40 a20 20 0 0 1 40 0" fill="none" stroke="#c9a24a" strokeWidth="2" />
      <path d="M-120 -92 h240" stroke="#f7fbff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      {tower(-120, 0, 44, 150, "l")}
      {tower(120, 0, 44, 150, "r")}
      {tower(-55, -60, 34, 110, "ml")}
      {tower(55, -60, 34, 110, "mr")}
      {tower(0, -80, 54, 170, "c")}
      {/* clickable secret window */}
      {onWindowClick && (
        <g
          role="button"
          tabIndex={0}
          aria-label="A window in the castle that is glowing a little too brightly"
          onClick={onWindowClick}
          onKeyDown={keyActivate(onWindowClick)}
          className="cursor-pointer"
        >
          <circle cx="0" cy="-200" r="20" fill="url(#glow-warm)" className="pulse-glow" />
          <rect x="-7" y="-210" width="14" height="20" rx="7" fill="#fff1c2" />
        </g>
      )}
    </g>
  );
}

export function Mountains({ y, color, snow = true, seed = 1, peaks = 7, height = 260, w = 1600 }: { y: number; color: string; snow?: boolean; seed?: number; peaks?: number; height?: number; w?: number }) {
  const pts: [number, number][] = [];
  for (let i = 0; i <= peaks * 2; i++) {
    const x = (i / (peaks * 2)) * (w + 200) - 100;
    const isPeak = i % 2 === 1;
    const h = isPeak ? height * (0.6 + rand(i, seed) * 0.4) : height * (0.15 + rand(i, seed + 5) * 0.25);
    pts.push([x, y - h]);
  }
  const d = `M-100 ${y + 400} L${pts.map(([x, py]) => `${x} ${py}`).join(" L")} L${w + 100} ${y + 400}Z`;
  return (
    <g>
      <path d={d} fill={color} />
      {snow &&
        pts.map(([x, py], i) => {
          if (i % 2 === 0) return null;
          const [lx, ly] = pts[i - 1];
          const [rx, ry] = pts[i + 1] ?? [x + 60, py + 60];
          const f = 0.3;
          const a = [x + (lx - x) * f, py + (ly - py) * f];
          const b = [x + (rx - x) * f, py + (ry - py) * f];
          const lerp = (t: number) => [b[0] + (a[0] - b[0]) * t, b[1] + (a[1] - b[1]) * t];
          const m1 = lerp(0.3);
          const m2 = lerp(0.55);
          const m3 = lerp(0.8);
          return (
            <path
              key={i}
              d={`M${a[0]} ${a[1]} L${x} ${py} L${b[0]} ${b[1]} L${m1[0]} ${m1[1] - 12} L${m2[0]} ${m2[1] + 4} L${m3[0]} ${m3[1] - 10}Z`}
              fill="#f7fbff"
              opacity="0.9"
            />
          );
        })}
    </g>
  );
}

export function Lantern({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-60" r="40" fill="url(#glow-warm)" className="flicker" />
      <rect x="-3" y="-50" width="6" height="60" fill="#2b1d12" />
      <path d="M-12 -72 h24 l-4 24 h-16z" fill="url(#window-light)" stroke="#2b1d12" strokeWidth="2" />
      <path d="M-14 -72 h28 l-14 -10z" fill="#2b1d12" />
      <path d="M-14 -73 h28" stroke="#f7fbff" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function Mushroom({ x, y, s = 1, hue = "teal" }: { x: number; y: number; s?: number; hue?: "teal" | "rose" | "gold" }) {
  const cap = { teal: "#5e9e96", rose: "#a8505b", gold: "#dcba66" }[hue];
  const glow = hue === "teal" ? "url(#glow-teal)" : "url(#glow-warm)";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-30" r="50" fill={glow} className="pulse-glow" style={{ animationDelay: `${(x % 7) * 0.3}s` }} />
      <path d="M-8 0 q-2 -20 2 -30 h12 q4 10 2 30z" fill="#efe2c2" stroke="#a08b6a" strokeWidth="1" />
      <path d="M-30 -28 q30 -40 60 0 q-30 8 -60 0z" fill={cap} stroke="#1d3d3a" strokeWidth="1.5" />
      {[[-14, -36], [4, -44], [16, -32]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.5" fill="#f7fbff" opacity="0.85" />
      ))}
    </g>
  );
}

export function Fireflies({ count = 20, w = 1600, h = 900, seed = 4 }: { count?: number; w?: number; h?: number; seed?: number }) {
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => (
        <g key={i} className="bob" style={{ animationDelay: `${rand(i, seed) * 5}s`, animationDuration: `${4 + rand(i, seed + 2) * 4}s` }}>
          <circle cx={rand(i, seed + 1) * w} cy={h * 0.3 + rand(i, seed + 3) * h * 0.6} r="10" fill="url(#glow-warm)" className="twinkle" style={{ animationDelay: `${rand(i, seed + 5) * 3}s` }} />
          <circle cx={rand(i, seed + 1) * w} cy={h * 0.3 + rand(i, seed + 3) * h * 0.6} r="2" fill="#fff1c2" />
        </g>
      ))}
    </g>
  );
}

export function keyActivate(fn: () => void) {
  return (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  };
}

/** Accessible clickable wrapper for hidden objects inside an SVG. */
export function Hotspot({ label, onActivate, children, className }: { label: string; onActivate?: () => void; children: ReactNode; className?: string }) {
  if (!onActivate) return <g className={className}>{children}</g>;
  return (
    <g role="button" tabIndex={0} aria-label={label} onClick={onActivate} onKeyDown={keyActivate(onActivate)} className={`cursor-pointer outline-none [&:hover]:brightness-125 ${className ?? ""}`}>
      {children}
    </g>
  );
}

/** A soft band of mist along a horizon: the cheapest way to add depth. */
export function Haze({ y, color = "#f6e6c8", height = 160, opacity = 0.35 }: { y: number; color?: string; height?: number; opacity?: number }) {
  const id = `haze-${color.replace("#", "")}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.55" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="-50" y={y - height * 0.6} width="1700" height={height} fill={`url(#${id})`} />
    </g>
  );
}

/** A rolling hill with a lit crest, shaded base and grass tufts, instead of a flat slab of colour. */
export function Hill({ d, top, bottom, rim, tufts = 0, seed = 1, tuftColor, yMin = 500, yMax = 900 }: { d: string; top: string; bottom: string; rim?: string; tufts?: number; seed?: number; tuftColor?: string; yMin?: number; yMax?: number }) {
  const id = `hill-${seed}-${top.replace("#", "")}`;
  return (
    <g className="px-near">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} />
      {rim && <path d={d} fill="none" stroke={rim} strokeWidth="3" opacity="0.35" strokeLinejoin="round" />}
      {Array.from({ length: tufts }).map((_, i) => {
        const x = rand(i, seed) * 1600;
        const y = yMin + rand(i, seed + 1) * (yMax - yMin);
        const h = 6 + rand(i, seed + 2) * 10;
        return <path key={i} d={`M${x - 5} ${y} q3 ${-h} 5 ${-h * 1.1} M${x} ${y} q1 ${-h * 1.2} 0 ${-h * 1.4} M${x + 5} ${y} q-2 ${-h} -6 ${-h * 1.1}`} stroke={tuftColor ?? bottom} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />;
      })}
    </g>
  );
}
