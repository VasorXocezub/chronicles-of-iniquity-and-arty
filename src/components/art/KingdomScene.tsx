import { Castle, Cottage, Hotspot, Lantern, Moon, Mountains, Pine, SceneDefs, Stars, rand } from "./primitives";
import { Goose } from "./Creatures";

/** The opening vista: a snowy fantasy kingdom at night. 1600 × 900, sliced to fill. */
export function KingdomScene({ onGoose, onWindow }: { onGoose?: () => void; onWindow?: () => void }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden={!onGoose}>
      <SceneDefs />
      <defs>
        <linearGradient id="k-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070d18" />
          <stop offset="0.45" stopColor="#13213a" />
          <stop offset="0.75" stopColor="#2a4268" />
          <stop offset="1" stopColor="#3f7f7a" />
        </linearGradient>
        <linearGradient id="k-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe8f2" />
          <stop offset="1" stopColor="#8fa3bd" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#k-sky)" />
      <Stars count={120} h={520} seed={3} />
      {/* aurora */}
      <g opacity="0.6">
        <path className="aurora" d="M-50 260 C200 120 380 260 620 150 S1000 60 1250 170 S1550 120 1700 200 L1700 260 C1500 200 1300 260 1100 220 S700 240 500 250 S150 300 -50 330Z" fill="#5e9e96" opacity="0.4" />
        <path className="aurora" style={{ animationDelay: "-6s" }} d="M-50 200 C250 90 420 200 700 110 S1100 40 1300 120 S1580 80 1700 140 L1700 180 C1480 150 1300 200 1080 170 S760 180 560 200 S200 230 -50 260Z" fill="#9fd0c6" opacity="0.28" />
        <path className="aurora" style={{ animationDelay: "-11s" }} d="M200 300 C400 200 600 280 800 220 S1200 180 1400 240 L1400 270 C1200 230 1000 270 800 260 S400 300 200 330Z" fill="#a8505b" opacity="0.18" />
      </g>
      <Moon x={1340} y={150} r={52} />
      {/* far mountains */}
      <Mountains y={560} color="#1c2f4f" seed={11} peaks={8} height={300} />
      <Mountains y={600} color="#2a4268" seed={5} peaks={6} height={200} />
      {/* mid forest */}
      <path d="M-50 700 C200 620 420 640 640 680 C760 700 840 690 900 680 L900 900 L-50 900Z" fill="#1b3a29" />
      {Array.from({ length: 22 }).map((_, i) => (
        <Pine key={i} x={i * 44 - 20 + rand(i, 2) * 20} y={690 + rand(i, 7) * 40} h={80 + rand(i, 9) * 70} color={i % 3 ? "#12261b" : "#1b3a29"} />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <Pine key={`r${i}`} x={1380 + i * 26} y={700 + rand(i, 4) * 30} h={70 + rand(i, 3) * 50} />
      ))}
      {/* castle hill */}
      <path d="M880 620 C980 520 1120 470 1200 470 C1300 470 1440 540 1560 640 L1600 900 L800 900Z" fill="url(#k-hill)" />
      <path d="M1160 472 C1140 520 1120 560 1080 620" stroke="#8fa3bd" strokeWidth="3" fill="none" opacity="0.6" />
      <Castle x={1200} y={480} s={0.95} onWindowClick={onWindow} />
      {/* winding road of lanterns to castle */}
      <path d="M760 900 C820 800 980 760 1040 700 C1090 650 1140 560 1190 490" fill="none" stroke="#f6eedb" strokeOpacity="0.35" strokeWidth="18" strokeLinecap="round" />
      {[[930, 760], [1030, 690], [1110, 600]].map(([x, y], i) => (
        <Lantern key={i} x={x} y={y} s={0.6 - i * 0.1} />
      ))}
      {/* village foreground */}
      <path d="M-50 800 C200 760 500 770 800 790 C1100 810 1350 770 1650 790 L1650 900 L-50 900Z" fill="url(#snow-ground)" />
      <Cottage x={140} y={820} s={1.05} />
      <Cottage x={330} y={800} s={0.8} roof="#2f5f5c" />
      <Cottage x={1280} y={815} s={0.95} roof="#1c2f4f" wall="#efe2c2" />
      <Cottage x={1470} y={800} s={0.78} />
      {/* village tree */}
      <Pine x={560} y={830} h={190} lights color="#1b3a29" />
      <path d="M552 646 l8 -16 l8 16 l-16 -10 h16z" fill="#ead08c" className="pulse-glow" />
      <Lantern x={720} y={845} s={0.8} />
      <Lantern x={1120} y={850} s={0.85} />
      {/* hidden goose */}
      <Hotspot label="A suspicious goose hiding behind a cottage" onActivate={onGoose}>
        <g transform="translate(232 770) scale(0.62)">
          <Goose />
        </g>
      </Hotspot>
      {/* foreground drift */}
      <path d="M-50 880 C300 850 600 870 900 860 C1200 850 1400 870 1650 860 L1650 900 L-50 900Z" fill="#f7fbff" />
      <rect width="1600" height="900" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
