import type { ReactNode } from "react";
import { Goose } from "./Creatures";
import { Hotspot, rand } from "./primitives";

function Peak({ x, y, s = 1, snow = true, color = "#8a6a3a" }: { x: number; y: number; s?: number; snow?: boolean; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 0 L0 -40 L26 0Z" fill={color} fillOpacity="0.35" stroke="#4a3624" strokeWidth="1.6" />
      <path d="M0 -40 L8 0" stroke="#4a3624" strokeWidth="1" opacity="0.7" />
      {snow && <path d="M-9 -26 L0 -40 L9 -26 L4 -29 L0 -24 L-4 -29Z" fill="#fbf5e6" stroke="#4a3624" strokeWidth="1" />}
    </g>
  );
}

function Tree({ x, y, s = 1, kind = "pine" }: { x: number; y: number; s?: number; kind?: "pine" | "round" | "acacia" | "baobab" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === "pine" && <path d="M0 -22 L8 -6 L4 -6 L10 4 L-10 4 L-4 -6 L-8 -6Z" fill="#255238" fillOpacity="0.7" stroke="#12261b" strokeWidth="1.2" />}
      {kind === "round" && <circle cx="0" cy="-8" r="9" fill="#336b4a" fillOpacity="0.6" stroke="#12261b" strokeWidth="1.2" />}
      {kind === "acacia" && (
        <>
          <path d="M0 4 v-12 M0 -6 l-6 -6 M0 -6 l6 -6" stroke="#4a3624" strokeWidth="1.5" />
          <ellipse cx="0" cy="-14" rx="14" ry="4" fill="#5a6b2a" fillOpacity="0.7" stroke="#2b1d12" strokeWidth="1" />
        </>
      )}
      {kind === "baobab" && (
        <>
          <path d="M-6 4 C-8 -10 -6 -16 -4 -20 h8 C6 -16 8 -10 6 4Z" fill="#8a6a3a" stroke="#4a3624" strokeWidth="1.2" />
          <path d="M-4 -20 l-8 -6 M0 -20 v-8 M4 -20 l8 -6" stroke="#4a3624" strokeWidth="1.5" />
        </>
      )}
    </g>
  );
}

function Waves({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0 q6 -6 12 0 t12 0 t12 0" fill="none" stroke="#2f5f5c" strokeWidth="1.6" opacity="0.6" />;
}

/** A parchment ribbon banner that keeps realm names clear of coastlines and the frame. */
function Ribbon({ x, y, width, text }: { x: number; y: number; width: number; text: string }) {
  const w = width / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w - 34} -12 L${-w + 6} -12 L${-w + 6} 30 L${-w - 34} 30 L${-w - 20} 9Z`} fill="#8c3a46" stroke="#3d141c" strokeWidth="2" />
      <path d={`M${w + 34} -12 L${w - 6} -12 L${w - 6} 30 L${w + 34} 30 L${w + 20} 9Z`} fill="#8c3a46" stroke="#3d141c" strokeWidth="2" />
      <path d={`M${-w + 6} 30 L${-w + 16} 40 L${-w + 16} 30Z M${w - 6} 30 L${w - 16} 40 L${w - 16} 30Z`} fill="#3d141c" />
      <path d={`M${-w} -22 Q0 -30 ${w} -22 L${w} 30 Q0 22 ${-w} 30Z`} fill="#f3e3bd" stroke="#4a3624" strokeWidth="2.5" />
      <path d={`M${-w + 8} -15 Q0 -22 ${w - 8} -15`} fill="none" stroke="#c9a24a" strokeWidth="1.5" />
      <path d={`M${-w + 8} 23 Q0 16 ${w - 8} 23`} fill="none" stroke="#c9a24a" strokeWidth="1.5" />
      <text x="0" y="12" textAnchor="middle" fontFamily="var(--font-display)" fontSize="24" fill="#561d28" letterSpacing="1">
        {text}
      </text>
    </g>
  );
}

export function WorldMapArt({
  children,
  onBottle,
  onChest,
  onDragon,
  onGoose,
  chestFound,
}: {
  children?: ReactNode;
  onBottle?: () => void;
  onChest?: () => void;
  onDragon?: () => void;
  onGoose?: () => void;
  chestFound?: boolean;
}) {
  return (
    <svg viewBox="0 0 1600 1000" className="h-full w-full" role="group" aria-label="Illustrated world map of the two realms">
      <defs>
        <radialGradient id="map-paper" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#f3e6c6" />
          <stop offset="0.7" stopColor="#e6d3a9" />
          <stop offset="1" stopColor="#b8945a" />
        </radialGradient>
        <radialGradient id="map-sea" cx="0.5" cy="0.6" r="0.7">
          <stop offset="0" stopColor="#9fc8c0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#5e9e96" stopOpacity="0.55" />
        </radialGradient>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
        <linearGradient id="map-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5e4b3" />
          <stop offset="1" stopColor="#a07c2e" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#map-paper)" />
      <rect width="1600" height="1000" fill="url(#map-sea)" />
      {/* sea texture */}
      {Array.from({ length: 70 }).map((_, i) => (
        <Waves key={i} x={rand(i, 3) * 1560} y={rand(i, 4) * 960 + 20} s={0.8 + rand(i, 5) * 0.8} />
      ))}

      {/* ===== Kingdom of Iniquity (north-west) ===== */}
      <g filter="url(#rough)">
        <path
          d="M30 60 C140 40 300 50 420 80 C520 110 560 170 540 240 C600 280 590 360 520 420 C480 470 440 520 360 540 C280 560 220 520 160 560 C100 590 40 560 30 500Z"
          fill="#e9dcb8"
          stroke="#4a3624"
          strokeWidth="3"
        />
        <path d="M520 420 C560 440 590 470 570 500 C540 520 500 500 520 420Z" fill="#e9dcb8" stroke="#4a3624" strokeWidth="2" />
      </g>
      {/* frozen lake */}
      <ellipse cx="420" cy="440" rx="50" ry="26" fill="#cfe9e4" stroke="#4a3624" strokeWidth="1.5" />
      {/* aurora above */}
      <path d="M80 120 C180 80 280 140 380 100 S520 90 560 120" fill="none" stroke="#5e9e96" strokeWidth="10" opacity="0.35" />
      <path d="M90 140 C190 100 290 160 390 120" fill="none" stroke="#9fd0c6" strokeWidth="6" opacity="0.35" />
      {[[300, 240, 1.2], [340, 230, 1.4], [380, 250, 1.1], [260, 260, 0.9], [420, 280, 1], [460, 300, 0.9]].map(([x, y, s], i) => (
        <Peak key={i} x={x} y={y} s={s} />
      ))}
      {Array.from({ length: 34 }).map((_, i) => (
        <Tree key={i} x={60 + rand(i, 8) * 160} y={240 + rand(i, 9) * 120} s={0.9 + rand(i, 10) * 0.5} />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <Tree key={`b${i}`} x={240 + rand(i, 11) * 200} y={480 + rand(i, 12) * 40} s={0.8} />
      ))}
      {/* moose */}
      <g transform="translate(200 400)">
        <path d="M0 0 h26 v-10 c4 -6 10 -6 12 0 v4 h-6 v6 h0 v12 M4 0 v12 M20 0 v12" fill="#8a6a3a" stroke="#4a3624" strokeWidth="1.5" />
        <path d="M30 -10 l-6 -10 l4 0 l2 -6 M36 -10 l6 -10 l-4 0 l-2 -6" stroke="#4a3624" strokeWidth="1.5" fill="none" />
      </g>
      <Ribbon x={292} y={104} width={430} text="The Kingdom of Iniquity" />
      <text x="290" y="152" textAnchor="middle" fontFamily="var(--font-fell)" fontStyle="italic" fontSize="17" fill="#4a3624">
        where it is always slightly too cold
      </text>

      {/* ===== Realm of Arty (south-east) ===== */}
      <g filter="url(#rough)">
        <path
          d="M1100 520 C1180 480 1300 470 1420 490 C1520 510 1580 560 1580 640 C1580 760 1560 880 1480 940 C1400 980 1300 960 1220 900 C1140 860 1100 820 1080 740 C1060 660 1040 570 1100 520Z"
          fill="#ecd9a8"
          stroke="#4a3624"
          strokeWidth="3"
        />
      </g>
      {/* savanna shading */}
      <path d="M1140 760 C1220 720 1340 740 1420 720 C1480 700 1540 720 1560 760" fill="none" stroke="#c9a24a" strokeWidth="30" opacity="0.25" />
      {/* tabletop mountain */}
      <g transform="translate(1180 860)">
        <path d="M-70 0 L-50 -40 H50 L70 0Z" fill="#8a6a3a" fillOpacity="0.4" stroke="#4a3624" strokeWidth="1.6" />
        <path d="M-56 -40 C-30 -50 30 -50 56 -40" fill="#fbf5e6" stroke="#4a3624" strokeWidth="1" />
      </g>
      {[[1450, 560, 1], [1490, 580, 1.2], [1420, 590, 0.9]].map(([x, y, s], i) => (
        <g key={i}>
          <Peak x={x} y={y} s={s} snow={false} color="#8c3a46" />
          <path d={`M${x} ${y - 40 * s} q4 -10 0 -18`} stroke="#8a8a8a" strokeWidth="2" fill="none" opacity="0.6" />
        </g>
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <Tree key={`a${i}`} x={1150 + rand(i, 21) * 340} y={700 + rand(i, 22) * 140} s={1 + rand(i, 23) * 0.4} kind="acacia" />
      ))}
      <Tree x={1480} y={800} s={2} kind="baobab" />
      {/* protea fields */}
      {Array.from({ length: 18 }).map((_, i) => (
        <circle key={`p${i}`} cx={1200 + rand(i, 31) * 110} cy={540 + rand(i, 32) * 60} r="3.5" fill="#a8505b" opacity="0.7" />
      ))}
      {/* lion */}
      <g transform="translate(1320 790)">
        <circle cx="0" cy="-6" r="9" fill="#a07c2e" stroke="#4a3624" strokeWidth="1.2" />
        <circle cx="0" cy="-6" r="5" fill="#dcba66" />
        <path d="M6 -2 h22 v8 M10 6 v4 M24 6 v4 M28 -2 q8 -6 6 -12" stroke="#4a3624" strokeWidth="1.5" fill="#dcba66" />
      </g>
      <Ribbon x={1318} y={440} width={410} text="The Realm of Artemis" />
      <text x="1330" y="512" textAnchor="middle" fontFamily="var(--font-fell)" fontStyle="italic" fontSize="17" fill="#4a3624">
        where Christmas comes in summer
      </text>

      {/* ===== Jinglevale (centre island) ===== */}
      <g filter="url(#rough)">
        <path d="M640 360 C700 300 820 260 920 270 C1000 280 1020 340 990 400 C970 460 900 520 820 560 C740 590 660 580 630 520 C600 460 600 400 640 360Z" fill="#f3ead2" stroke="#4a3624" strokeWidth="3" />
      </g>
      {[[860, 340, 1.1], [900, 320, 1.3], [940, 300, 1]].map(([x, y, s], i) => (
        <Peak key={i} x={x} y={y} s={s} />
      ))}
      {Array.from({ length: 16 }).map((_, i) => (
        <Tree key={`j${i}`} x={660 + rand(i, 41) * 70} y={390 + rand(i, 42) * 60} s={0.9} />
      ))}
      <text x="810" y="610" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="22" fill="#561d28" letterSpacing="3">
        JINGLEVALE
      </text>

      {/* ===== Sea of Ping ===== */}
      <text x="760" y="798" textAnchor="middle" fontFamily="var(--font-fell)" fontStyle="italic" fontSize="30" fill="#1d3d3a" opacity="0.7" letterSpacing="3">
        The Sea of Ping
      </text>
      <text x="400" y="680" textAnchor="middle" fontFamily="var(--font-fell)" fontStyle="italic" fontSize="17" fill="#1d3d3a" opacity="0.7" transform="rotate(-12 400 680)">
        Here Be Time Zones
      </text>
      {/* maelstrom */}
      <g transform="translate(560 760)">
        {[40, 30, 20, 10].map((r) => (
          <path key={r} d={`M${-r} 0 a${r} ${r * 0.6} 0 1 1 ${r * 2} 0`} fill="none" stroke="#1d3d3a" strokeWidth="1.6" opacity="0.6" />
        ))}
      </g>
      {/* sea serpent */}
      <g transform="translate(980 700)">
        <path d="M0 0 q20 -30 40 0 M50 0 q20 -30 40 0 M100 0 q16 -40 34 -30 q8 6 0 14" fill="none" stroke="#2f5f5c" strokeWidth="9" strokeLinecap="round" />
        <path d="M0 0 q20 -30 40 0 M50 0 q20 -30 40 0" fill="none" stroke="#5e9e96" strokeWidth="4" strokeLinecap="round" />
        <circle cx="132" cy="-26" r="2" fill="#2b1d12" />
        <path d="M-10 4 h160" stroke="#2f5f5c" strokeWidth="1.5" opacity="0.5" />
      </g>
      {/* a little ship */}
      <g transform="translate(680 690)">
        <path d="M-30 0 h60 l-10 14 h-40z" fill="#6b4416" stroke="#2b1d12" strokeWidth="1.5" />
        <path d="M0 0 v-46" stroke="#2b1d12" strokeWidth="2" />
        <path d="M2 -44 q24 16 0 36z" fill="#fbf5e6" stroke="#2b1d12" strokeWidth="1.2" />
        <path d="M0 -46 l12 4 l-12 4" fill="#8c3a46" />
      </g>

      {/* the Zero Build Lands: a little island inside a shrinking storm */}
      <g transform="translate(1000 905)">
        <circle r="62" fill="none" stroke="#7a5ac0" strokeWidth="3" strokeDasharray="10 6" opacity="0.6" className="route-dash" />
        <path d="M-40 6 C-36 -16 -6 -22 12 -16 C34 -10 44 2 36 14 C20 24 -30 24 -40 6Z" fill="#ecd9a8" stroke="#4a3624" strokeWidth="2" />
        <path d="M-8 -10 l-6 10 h12z" fill="#6b7a88" stroke="#4a3624" strokeWidth="1" />
        <Tree x={14} y={6} s={0.8} kind="round" />
      </g>

      {/* ===== travel routes ===== */}
      <path d="M260 340 C380 360 480 380 560 420 C620 450 680 460 760 470" fill="none" stroke="#8c3a46" strokeWidth="4" strokeDasharray="14 10" className="route-dash" />
      <path d="M1330 690 C1250 640 1160 640 1060 600 C980 570 900 520 840 480" fill="none" stroke="#2f5f5c" strokeWidth="4" strokeDasharray="14 10" className="route-dash" />
      <circle cx="800" cy="470" r="20" fill="none" stroke="#c9a24a" strokeWidth="3" className="pulse-glow" />

      {/* compass rose */}
      <g transform="translate(130 840)">
        <circle r="70" fill="#f3e6c6" stroke="#4a3624" strokeWidth="2" />
        <circle r="56" fill="none" stroke="#4a3624" strokeWidth="1" />
        {[0, 90, 180, 270].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 -66 L10 0 L0 10 L-10 0Z" fill={a === 0 ? "#8c3a46" : "#4a3624"} />
        ))}
        {[45, 135, 225, 315].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 -44 L6 0 L0 6 L-6 0Z" fill="#c9a24a" />
        ))}
        <circle r="6" fill="url(#map-gold)" stroke="#4a3624" />
        <text y="-74" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="16" fill="#4a3624">N</text>
        <text y="92" textAnchor="middle" fontFamily="var(--font-fell)" fontStyle="italic" fontSize="13" fill="#4a3624">(roughly)</text>
      </g>

      {/* ===== secrets ===== */}
      <Hotspot label="A message in a bottle bobbing in the sea" onActivate={onBottle}>
        <g transform="translate(860 880) rotate(-20)"><g className="bob">
          <circle r="22" fill="#fff6d5" opacity="0.001" />
          <path d="M-14 -6 h20 c6 0 10 3 10 6 s-4 6 -10 6 h-20z" fill="#9fd0c6" fillOpacity="0.7" stroke="#1d3d3a" strokeWidth="1.5" />
          <rect x="16" y="-3" width="8" height="6" fill="#8a5a2b" />
          <path d="M-10 -2 h14" stroke="#efe2c2" strokeWidth="3" />
        </g></g>
      </Hotspot>
      <Hotspot label="A faint X marked on the map" onActivate={onChest}>
        <g transform="translate(1520 640)">
          <circle r="22" fill="#fff6d5" opacity="0.001" />
          {chestFound ? (
            <g>
              <rect x="-12" y="-8" width="24" height="16" fill="#8a5a2b" stroke="#2b1d12" strokeWidth="1.5" />
              <path d="M-12 -8 q12 -12 24 0" fill="#a07c2e" stroke="#2b1d12" strokeWidth="1.5" />
            </g>
          ) : (
            <path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="#8c3a46" strokeWidth="5" strokeLinecap="round" />
          )}
        </g>
      </Hotspot>
      <Hotspot label="A small sleeping dragon doodled on the map" onActivate={onDragon}>
        <g transform="translate(990 250) scale(0.7)">
          <circle r="40" fill="#fff6d5" opacity="0.001" />
          <path d="M-30 10 C-30 -20 30 -20 30 10Z" fill="#5e9e96" stroke="#1d3d3a" strokeWidth="2" />
          <circle cx="30" cy="0" r="13" fill="#5e9e96" stroke="#1d3d3a" strokeWidth="2" />
          <path d="M24 -2 q4 3 8 0" stroke="#1d3d3a" strokeWidth="1.5" fill="none" />
          <path d="M22 -12 l-2 -10 l6 6 M32 -12 l2 -10 l4 8" stroke="#1d3d3a" strokeWidth="1.5" fill="#f6eedb" />
          <path d="M-30 10 q-20 0 -16 -14" stroke="#1d3d3a" strokeWidth="2" fill="none" />
          <text x="46" y="-16" fontFamily="var(--font-fell)" fontSize="16" fill="#1d3d3a">z z</text>
        </g>
      </Hotspot>
      <Hotspot label="A goose that has wandered onto the map legend" onActivate={onGoose}>
        <g transform="translate(1495 70) scale(0.55)">
          <Goose />
        </g>
      </Hotspot>

      {children}

      {/* ornate border */}
      <rect x="10" y="10" width="1580" height="980" fill="none" stroke="#4a3624" strokeWidth="4" />
      <rect x="22" y="22" width="1556" height="956" fill="none" stroke="#a07c2e" strokeWidth="2" />
      {[[22, 22], [1578, 22], [22, 978], [1578, 978]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="14" fill="url(#map-gold)" stroke="#4a3624" strokeWidth="2" />
          <path d="M-6 0 h12 M0 -6 v12" stroke="#4a3624" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}
