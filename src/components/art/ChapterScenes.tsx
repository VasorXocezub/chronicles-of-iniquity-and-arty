import type { SceneKey } from "@/lib/types";
import { Castle, Cottage, Fireflies, Hotspot, Lantern, Moon, Mountains, Mushroom, Pine, SceneDefs, Stars, rand } from "./primitives";
import { Crumble, Goose } from "./Creatures";

export interface SceneEggs {
  goose?: () => void;
  menu?: () => void;
}

export const Frame = ({ children, sky }: { children: React.ReactNode; sky: [string, string, string] }) => (
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
    <SceneDefs />
    <defs>
      <linearGradient id={`sky-${sky.join("")}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={sky[0]} />
        <stop offset="0.6" stopColor={sky[1]} />
        <stop offset="1" stopColor={sky[2]} />
      </linearGradient>
    </defs>
    <rect width="1600" height="900" fill={`url(#sky-${sky.join("")})`} />
    <g className="px-mid">{children}</g>
    {/* painterly finish: soft light from above, blotchy brush texture and fine paper grain */}
    <rect width="1600" height="900" fill="url(#paint-light)" pointerEvents="none" style={{ mixBlendMode: "soft-light" }} />
    <rect width="1600" height="900" filter="url(#paint-blotch)" opacity="0.32" pointerEvents="none" style={{ mixBlendMode: "soft-light" }} />
    <rect width="1600" height="900" filter="url(#paper-grain)" opacity="0.5" pointerEvents="none" style={{ mixBlendMode: "multiply" }} />
    <rect width="1600" height="900" fill="url(#vignette)" pointerEvents="none" />
  </svg>
);

/* ---------- Chapter 1: the multiplayer realm ---------- */
function RealmScene() {
  return (
    <Frame sky={["#1c1336", "#3d2a5a", "#c9805a"]}>
      <Stars count={70} h={400} seed={8} />
      {/* storm wall */}
      <path d="M-100 900 C-60 300 300 60 800 40 C1300 60 1660 300 1700 900" fill="none" stroke="#9b6fd0" strokeWidth="90" opacity="0.25" />
      <path d="M-100 900 C-60 300 300 60 800 40 C1300 60 1660 300 1700 900" fill="none" stroke="#c9a0ff" strokeWidth="8" opacity="0.5" strokeDasharray="30 18" className="route-dash" />
      {/* clouds sea */}
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse key={i} cx={i * 130} cy={760 + rand(i, 3) * 40} rx={140} ry={50} fill="#f6eedb" opacity={0.25 + rand(i, 5) * 0.2} className="drift" />
      ))}
      {/* floating islands */}
      {[
        [300, 560, 1],
        [800, 470, 1.4],
        [1300, 580, 0.9],
        [560, 300, 0.55],
        [1100, 280, 0.6],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><g className="bob" style={{ animationDelay: `${i * 0.8}s`, animationDuration: `${6 + i}s` }}>
          <path d="M-140 0 C-120 -30 120 -30 140 0 C110 40 60 120 0 160 C-60 120 -110 40 -140 0Z" fill="#4a3624" />
          <path d="M-140 0 C-110 50 -60 110 0 160" fill="none" stroke="#2b1d12" strokeWidth="4" />
          <path d="M-145 0 C-120 -34 120 -34 145 0 C100 10 -100 10 -145 0Z" fill="#336b4a" />
          <Pine x={-70} y={-8} h={80} snow={false} color="#1b3a29" />
          <Pine x={-30} y={-10} h={110} snow={false} color="#255238" />
          {i === 2 ? (
            <g transform="translate(40 -10)">
              <rect x="-20" y="-50" width="40" height="50" fill="#8c3a46" stroke="#2b1d12" strokeWidth="2" />
              <path d="M-26 -50 L0 -76 L26 -50Z" fill="#1c2f4f" />
              <circle cx="0" cy="-30" r="20" fill="url(#glow-warm)" className="flicker" />
            </g>
          ) : (
            <Pine x={50} y={-8} h={90} snow={false} color="#12261b" />
          )}
          {/* waterfall */}
          {i === 1 && <path d="M90 10 C92 60 88 110 92 180" stroke="#9fd0c6" strokeWidth="8" opacity="0.6" />}
        </g></g>
      ))}
      {/* the flying omnibus */}
      <g transform="translate(1180 150)"><g className="bob">
        <ellipse cx="0" cy="-60" rx="90" ry="70" fill="#5e9e96" stroke="#1d3d3a" strokeWidth="3" />
        <path d="M-90 -60 C-60 -40 60 -40 90 -60" fill="none" stroke="#c9a24a" strokeWidth="4" />
        <path d="M-60 -10 L-50 30 M60 -10 L50 30 M0 10 L0 30" stroke="#2b1d12" strokeWidth="2" />
        <rect x="-80" y="30" width="160" height="56" rx="14" fill="#3a6ac0" stroke="#13213a" strokeWidth="3" />
        {[-58, -28, 2, 32].map((x) => (
          <rect key={x} x={x} y="42" width="22" height="18" rx="3" fill="url(#window-light)" />
        ))}
        <circle cx="-50" cy="92" r="10" fill="#2b1d12" />
        <circle cx="50" cy="92" r="10" fill="#2b1d12" />
        <path d="M-80 66 h160" stroke="#c9a24a" strokeWidth="3" />
      </g></g>
      {/* two tiny gliders */}
      <g transform="translate(700 200)">
        <path d="M0 0 l40 -10 l-12 14z" fill="#8c3a46" />
        <path d="M60 30 l40 -10 l-12 14z" fill="#3f7f7a" />
      </g>
    </Frame>
  );
}

/* ---------- Chapter 2: the tavern interior ---------- */
function TavernScene({ eggs }: { eggs?: SceneEggs }) {
  return (
    <Frame sky={["#2b1d12", "#4a2a10", "#2b1d12"]}>
      {/* back wall planks */}
      {Array.from({ length: 20 }).map((_, i) => (
        <rect key={i} x={i * 80} y="0" width="78" height="640" fill={i % 2 ? "#5c3a1c" : "#4f3118"} />
      ))}
      {/* window with snowy night */}
      <g transform="translate(220 140)">
        <rect x="0" y="0" width="200" height="240" rx="100" fill="#13213a" stroke="#2b1d12" strokeWidth="12" />
        <Stars count={14} w={200} h={120} seed={2} />
        <path d="M0 200 C50 170 150 170 200 200 V240 H0Z" fill="#f7fbff" />
        <Pine x={60} y={210} h={70} />
        <Pine x={150} y={200} h={90} />
        <path d="M100 0 V240 M0 120 H200" stroke="#2b1d12" strokeWidth="8" />
        <path d="M-10 240 h220" stroke="#4a2a10" strokeWidth="14" />
      </g>
      {/* beams with holly */}
      <rect x="0" y="40" width="1600" height="36" fill="#2b1d12" />
      <path d="M0 76 C200 110 400 110 600 76 C800 110 1000 110 1200 76 C1400 110 1600 110 1700 76" fill="none" stroke="#255238" strokeWidth="14" />
      {Array.from({ length: 24 }).map((_, i) => (
        <circle key={i} cx={i * 70 + 20} cy={90 + Math.sin(i) * 10} r="6" fill="#8c3a46" />
      ))}
      {/* hanging lanterns */}
      {[420, 820, 1220].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 76 v80`} stroke="#2b1d12" strokeWidth="3" />
          <circle cx={x} cy={180} r="90" fill="url(#glow-warm)" className="flicker" style={{ animationDelay: `${i * 0.7}s` }} />
          <path d={`M${x - 18} 160 h36 l-6 40 h-24z`} fill="url(#window-light)" stroke="#2b1d12" strokeWidth="3" />
        </g>
      ))}
      {/* fireplace */}
      <g transform="translate(1180 360)">
        <rect x="-170" y="-60" width="340" height="300" fill="#6b5a45" stroke="#2b1d12" strokeWidth="4" />
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 6 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={-170 + c * 57 + (r % 2) * 28} y={-60 + r * 38} width="54" height="34" fill="#7a6a52" stroke="#4a3624" strokeWidth="2" />
          )),
        )}
        <rect x="-200" y="-80" width="400" height="30" fill="#4a2a10" />
        <path d="M-100 240 V60 a100 100 0 0 1 200 0 V240Z" fill="#120c08" />
        <circle cx="0" cy="180" r="160" fill="url(#glow-warm)" className="flicker" />
        <path className="flicker" d="M-60 240 C-70 180 -30 170 -20 120 C0 160 10 140 20 100 C40 150 70 170 60 240Z" fill="#f0a54a" />
        <path className="flicker-slow" d="M-30 240 C-36 200 -10 190 0 150 C14 190 34 200 30 240Z" fill="#ffe9a8" />
        <path d="M-70 240 l140 -14 M-70 226 l140 14" stroke="#4a2a10" strokeWidth="12" />
        {/* stockings */}
        {[-150, 120].map((x, i) => (
          <g key={x} transform={`translate(${x} -50)`}>
            <path d="M0 0 h26 v40 c0 12 -6 18 -20 18 h-16 c-10 0 -10 -14 0 -14 h10z" fill={i ? "#3f7f7a" : "#8c3a46"} />
            <rect x="-2" y="0" width="30" height="10" fill="#f7fbff" />
          </g>
        ))}
      </g>
      {/* the suspicious menu */}
      <Hotspot label="A chalkboard menu above the bar. Some of the items appear to be moving." onActivate={eggs?.menu}>
        <g transform="translate(560 150)">
          <rect x="0" y="0" width="230" height="170" fill="#1d2a22" stroke="#6b4416" strokeWidth="10" />
          <text x="115" y="34" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="20" fill="#f6eedb">TODAY</text>
          {["Mystery Brew ....... ?", "Pie (sentient) ..... 4g", "Goose ...... NOT FOOD", "Water ...... in this economy?"].map((t, i) => (
            <text key={i} x="16" y={66 + i * 26} fontFamily="var(--font-fell)" fontSize="15" fill="#e6d3a9" className={i === 1 ? "bob" : undefined}>
              {t}
            </text>
          ))}
          {eggs?.menu && <circle cx="210" cy="20" r="6" fill="#ead08c" className="pulse-glow" />}
        </g>
      </Hotspot>
      {/* bar counter */}
      <path d="M0 640 H1600 V900 H0Z" fill="#3d2410" />
      <rect x="0" y="560" width="1000" height="40" fill="#6b4416" stroke="#2b1d12" strokeWidth="3" />
      <rect x="20" y="600" width="960" height="300" fill="#4a2a10" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={40 + i * 120} y="620" width="100" height="260" fill="none" stroke="#2b1d12" strokeWidth="3" />
      ))}
      {/* tankards & bottles */}
      {[[120, 560], [300, 560], [700, 560]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-16" y="-40" width="32" height="40" rx="4" fill="#a07c2e" stroke="#2b1d12" strokeWidth="2" />
          <path d="M16 -30 h10 v18 h-10" fill="none" stroke="#2b1d12" strokeWidth="4" />
          <ellipse cx="0" cy="-40" rx="16" ry="5" fill="#f6eedb" />
        </g>
      ))}
      {[[460, 560, "#3f7f7a"], [500, 560, "#8c3a46"], [540, 560, "#7a5ac0"]].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M-12 0 v-40 c0 -10 8 -14 8 -24 v-10 h8 v10 c0 10 8 14 8 24 v40z" fill={c as string} stroke="#2b1d12" strokeWidth="2" opacity="0.9" />
        </g>
      ))}
      {/* barrels */}
      {[[1080, 800], [1220, 820], [1380, 790]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="0" rx="70" ry="90" fill="#6b4416" stroke="#2b1d12" strokeWidth="3" />
          <path d="M-68 -40 h136 M-68 40 h136" stroke="#2b1d12" strokeWidth="6" />
        </g>
      ))}
      {/* sword in cheese */}
      <g transform="translate(1500 760)">
        <path d="M-50 40 L0 -10 L50 40Z" fill="#e3c477" stroke="#a07c2e" strokeWidth="2" />
        <path d="M-6 -150 h12 l3 130 h-18z" fill="#dfe7ee" stroke="#2b1d12" strokeWidth="2" />
        <rect x="-26" y="-160" width="52" height="10" fill="#c9a24a" />
        <circle cx="0" cy="-90" r="50" fill="url(#glow-teal)" className="pulse-glow" />
      </g>
      {/* hidden goose under table */}
      <Hotspot label="A goose sitting very still under the bar, hoping you won't notice" onActivate={eggs?.goose}>
        <g transform="translate(860 790) scale(0.8)">
          <Goose />
        </g>
      </Hotspot>
    </Frame>
  );
}

/* ---------- Chapter 3: the forest ---------- */
function ForestScene({ eggs, beat }: { eggs?: SceneEggs; beat?: SceneBeat }) {
  return (
    <Frame sky={["#070d18", "#13213a", "#1d3d3a"]}>
      <Stars count={50} h={300} seed={9} />
      <Moon x={300} y={140} r={40} />
      {Array.from({ length: 16 }).map((_, i) => (
        <Pine key={`b${i}`} x={i * 110 + rand(i, 1) * 40} y={620} h={260 + rand(i, 2) * 100} color="#13213a" snow />
      ))}
      <path d="M-50 640 C300 600 700 660 1000 620 C1300 590 1500 640 1650 620 V900 H-50Z" fill="#1b3a29" />
      {Array.from({ length: 12 }).map((_, i) => (
        <Pine key={`m${i}`} x={i * 150 + rand(i, 4) * 50} y={700} h={220 + rand(i, 5) * 120} color="#12261b" />
      ))}
      {/* path */}
      <path d="M700 900 C740 800 820 760 800 680 C790 640 830 620 860 610" fill="none" stroke="#9fb2c2" strokeOpacity="0.4" strokeWidth="60" strokeLinecap="round" />
      {/* signpost */}
      <g transform="translate(860 640)">
        <rect x="-6" y="-120" width="12" height="130" fill="#4a3624" />
        <path d="M-130 -110 h120 v34 h-120 l-14 -17z" fill="#8a6a3a" stroke="#2b1d12" strokeWidth="2" />
        <text x="-70" y="-87" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="13" fill="#2b1d12">TERRIBLE IDEAS</text>
        <path d="M10 -70 h120 l14 17 l-14 17 h-120z" fill="#8a6a3a" stroke="#2b1d12" strokeWidth="2" />
        <text x="70" y="-47" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="13" fill="#2b1d12">WORSE IDEAS</text>
      </g>
      {/* mushroom ring */}
      {[[240, 780, 1.4, "teal"], [360, 820, 1, "rose"], [140, 840, 0.9, "gold"], [470, 790, 0.8, "teal"], [1320, 800, 1.3, "teal"], [1450, 840, 0.9, "rose"], [1200, 850, 0.7, "gold"]].map(
        ([x, y, s, h], i) => (
          <Mushroom key={i} x={x as number} y={y as number} s={s as number} hue={h as "teal" | "rose" | "gold"} />
        ),
      )}
      <Fireflies count={26} seed={6} />
      {/* foreground pines */}
      <Pine x={40} y={920} h={520} color="#070d18" snow={false} />
      <Pine x={1580} y={920} h={560} color="#070d18" snow={false} />
      {beat?.goose && (
        <g transform="translate(780 700) scale(0.95)" data-testid="beat-goose">
          <g className="pop-in">
            <Goose />
          </g>
        </g>
      )}
      <Hotspot label="A goose peeking out from behind a glowing mushroom" onActivate={eggs?.goose}>
        <g transform="translate(1010 770) scale(0.7)">
          <Goose />
        </g>
      </Hotspot>
    </Frame>
  );
}

/* ---------- Chapter 4: the mountain ---------- */
function MountainScene() {
  return (
    <Frame sky={["#13213a", "#5e7fa8", "#e6d3a9"]}>
      <Stars count={30} h={200} seed={12} />
      <Mountains y={520} color="#9fb2c2" seed={2} peaks={5} height={380} />
      <Mountains y={620} color="#5e7fa8" seed={7} peaks={6} height={300} />
      {/* main peak with cave */}
      <path d="M500 900 L900 160 L1050 260 L1180 200 L1650 900Z" fill="#2a4268" />
      <path d="M840 270 L900 160 L960 270 L930 250 L900 290 L870 250Z M1140 270 L1180 200 L1220 290 L1190 270Z" fill="#f7fbff" />
      <ellipse cx="1080" cy="420" rx="50" ry="34" fill="#070d18" />
      <ellipse cx="1080" cy="390" rx="30" ry="16" fill="#c4ced8" opacity="0.5" className="smoke" />
      {/* chasm and bridge */}
      <path d="M-50 640 L560 640 L600 900 L-50 900Z" fill="#1c2f4f" />
      <path d="M980 640 L1650 640 L1650 900 L940 900Z" fill="#1c2f4f" />
      <path d="M560 640 C700 700 840 700 980 640" fill="none" stroke="#4a3624" strokeWidth="4" />
      <path d="M560 610 C700 670 840 670 980 610" fill="none" stroke="#6b4416" strokeWidth="3" />
      {Array.from({ length: 14 }).map((_, i) => {
        const t = i / 13;
        const x = 560 + t * 420;
        const y = 640 + Math.sin(t * Math.PI) * 45;
        return i === 6 ? null : <rect key={i} x={x - 10} y={y - 4} width="20" height="8" fill="#8a6a3a" transform={`rotate(${(t - 0.5) * 20} ${x} ${y})`} />;
      })}
      {/* ice desk of Gary */}
      <g transform="translate(1300 620)">
        <rect x="-70" y="-60" width="140" height="60" fill="#bfe7f0" opacity="0.8" stroke="#9fb2c2" strokeWidth="2" />
        <text x="0" y="-26" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="14" fill="#1c2f4f">RECEPTION</text>
        <path d="M-50 -60 v-30 h20 v30" fill="#f6eedb" />
      </g>
      {/* sign */}
      <g transform="translate(200 640)">
        <rect x="-5" y="-100" width="10" height="100" fill="#4a3624" />
        <rect x="-110" y="-150" width="220" height="60" fill="#8a6a3a" stroke="#2b1d12" strokeWidth="2" />
        <text x="0" y="-126" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="14" fill="#2b1d12">MOUNTAIN OF MILD</text>
        <text x="0" y="-104" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="14" fill="#2b1d12">INCONVENIENCE</text>
      </g>
      {Array.from({ length: 8 }).map((_, i) => (
        <Pine key={i} x={40 + i * 60} y={660} h={80 + rand(i, 3) * 40} />
      ))}
      <path d="M-50 900 C300 840 600 870 900 850 C1200 830 1400 860 1650 850 V900Z" fill="#f7fbff" />
      {/* campfire */}
      <g transform="translate(1460 820)">
        <circle cx="0" cy="-20" r="80" fill="url(#glow-warm)" className="flicker" />
        <path className="flicker" d="M-20 0 C-24 -30 -6 -34 0 -60 C10 -36 26 -30 20 0Z" fill="#f0a54a" />
        <path d="M-30 4 l60 -8 M-30 -4 l60 8" stroke="#4a2a10" strokeWidth="8" />
      </g>
    </Frame>
  );
}

/* ---------- Chapter 5: the dragon's cave ---------- */
function CaveScene({ beat }: { beat?: SceneBeat }) {
  return (
    <Frame sky={["#0c1526", "#13213a", "#1c2f4f"]}>
      {/* cave walls */}
      <path d="M0 0 H1600 V900 H0Z" fill="#13213a" />
      <path d="M0 0 C200 120 120 380 260 520 C160 700 120 800 0 900Z" fill="#070d18" />
      <path d="M1600 0 C1400 140 1500 360 1360 520 C1460 700 1500 800 1600 900Z" fill="#070d18" />
      <path d="M0 0 H1600 C1400 60 1200 100 800 90 C400 80 200 60 0 0Z" fill="#070d18" />
      {/* stalactites with tiny bells */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 200 + i * 90;
        const h = 60 + rand(i, 2) * 80;
        return (
          <g key={i}>
            <path d={`M${x - 16} 80 L${x} ${80 + h} L${x + 16} 80Z`} fill="#1c2f4f" />
            {i % 3 === 0 && <circle cx={x} cy={88 + h} r="6" fill="#c9a24a" className="sway" />}
          </g>
        );
      })}
      {/* warm hearth glow from mistletoe */}
      <circle cx="830" cy="560" r="420" fill="url(#glow-warm)" opacity="0.6" />
      {/* cushions & blankets hoard */}
      {[[460, 760, "#8c3a46"], [620, 800, "#3f7f7a"], [1000, 790, "#a07c2e"], [1180, 760, "#6e2a35"], [860, 830, "#2a4268"], [340, 820, "#336b4a"], [1300, 820, "#5e9e96"]].map(([x, y, c], i) => (
        <ellipse key={i} cx={x as number} cy={y as number} rx="110" ry="46" fill={c as string} stroke="#070d18" strokeWidth="3" />
      ))}
      <path d="M200 900 C400 760 1200 760 1400 900Z" fill="#4a3624" opacity="0.5" />
      {/* SHHH sign */}
      <g transform="translate(300 380) rotate(-6)">
        <rect x="-70" y="-40" width="140" height="70" fill="#efe2c2" stroke="#6b4416" strokeWidth="6" />
        <text x="0" y="10" textAnchor="middle" fontFamily="var(--font-display)" fontSize="34" fill="#6e2a35">SHHH</text>
      </g>
      {/* Crumble */}
      <g transform="translate(460 470) scale(1.35)">
        <Crumble sleeping={!beat?.crumbleAwake} />
      </g>
      {/* mistletoe glow */}
      <g transform="translate(820 640)">
        <circle r="70" fill="url(#glow-warm)" className="pulse-glow" />
        <path d="M0 -20 c-20 -6 -30 8 -26 18 c10 2 20 -6 26 -18z M0 -20 c20 -6 30 8 26 18 c-10 2 -20 -6 -26 -18z" fill="#336b4a" />
        {[[-6, 0], [6, 2], [0, 8]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#fbf5e6" />
        ))}
      </g>
      {/* Kevin the rock in a party hat */}
      <g transform="translate(1260 700)">
        <ellipse cx="0" cy="0" rx="36" ry="26" fill="#6b7a88" stroke="#2b1d12" strokeWidth="2" />
        <path d="M-10 -22 L4 -64 L18 -20Z" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="1.5" />
        <circle cx="4" cy="-66" r="5" fill="#8c3a46" />
      </g>
    </Frame>
  );
}

/* ---------- Chapter 6: festive Jinglevale ---------- */
function JinglevaleScene({ beat }: { beat?: SceneBeat }) {
  return (
    <Frame sky={["#0c1526", "#1c2f4f", "#3f7f7a"]}>
      <Stars count={90} h={420} seed={14} />
      <Moon x={180} y={120} r={52} />
      {/* fireworks */}
      {[[300, 180, "#ead08c"], [1300, 140, "#9fd0c6"], [900, 100, "#a8505b"]].map(([x, y, c], i) => (
        <g key={i} className="pulse-glow" style={{ animationDelay: `${i * 0.9}s` }}>
          {Array.from({ length: 14 }).map((_, k) => {
            const a = (k / 14) * Math.PI * 2;
            return <path key={k} d={`M${x} ${y} l${Math.cos(a) * 60} ${Math.sin(a) * 60}`} stroke={c as string} strokeWidth="3" strokeLinecap="round" opacity="0.8" />;
          })}
        </g>
      ))}
      <Mountains y={560} color="#1c2f4f" seed={21} peaks={7} height={220} />
      <Castle x={1250} y={560} s={0.85} />
      {/* rooftops */}
      <path d="M-50 640 H1650 V900 H-50Z" fill="#13213a" />
      <Cottage x={120} y={720} s={1} />
      <Cottage x={300} y={700} s={0.8} roof="#2f5f5c" />
      <Cottage x={1320} y={720} s={0.95} roof="#1c2f4f" />
      <Cottage x={1500} y={705} s={0.85} />
      {/* bunting */}
      <path d="M0 520 C300 580 500 580 800 520 C1100 580 1300 580 1600 520" fill="none" stroke="#2b1d12" strokeWidth="2" />
      {Array.from({ length: 30 }).map((_, i) => {
        const x = i * 55 + 10;
        const t = (x % 800) / 800;
        const y = 520 + Math.sin(t * Math.PI) * 52;
        return <path key={i} d={`M${x} ${y} l12 0 l-6 18z`} fill={["#8c3a46", "#c9a24a", "#3f7f7a", "#f7fbff"][i % 4]} />;
      })}
      {/* square */}
      <path d="M-50 760 C400 720 1200 720 1650 760 V900 H-50Z" fill="url(#snow-ground)" />
      {/* the Great Tree */}
      <Pine x={800} y={800} h={520} lights color="#1b3a29" />
      <g transform="translate(800 280)">
        <circle r="70" fill="url(#glow-warm)" className="pulse-glow" />
        <path d="M0 -24 c-22 -6 -32 8 -28 20 c10 2 22 -6 28 -20z M0 -24 c22 -6 32 8 28 20 c-10 2 -22 -6 -28 -20z" fill="#336b4a" />
        {[[-6, -2], [6, 0], [0, 6]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#fbf5e6" />
        ))}
      </g>
      {beat?.lit && <circle cx="800" cy="420" r="520" fill="url(#glow-warm)" opacity="0.45" className="pulse-glow" data-testid="beat-lit" />}
      {/* presents */}
      {[[700, 800, "#8c3a46"], [760, 812, "#3f7f7a"], [860, 806, "#c9a24a"], [920, 816, "#2a4268"]].map(([x, y, c], i) => (
        <g key={i}>
          <rect x={(x as number) - 22} y={(y as number) - 34} width="44" height="34" fill={c as string} stroke="#2b1d12" strokeWidth="2" />
          <path d={`M${x} ${(y as number) - 34} v34 M${(x as number) - 22} ${(y as number) - 18} h44`} stroke="#f6eedb" strokeWidth="4" />
        </g>
      ))}
      <Lantern x={520} y={800} s={0.9} />
      <Lantern x={1080} y={800} s={0.9} />
      {/* villagers silhouettes */}
      {[400, 450, 1150, 1200, 1240].map((x, i) => (
        <g key={x} transform={`translate(${x} ${830 - (i % 2) * 6})`}>
          <circle cx="0" cy="-60" r="12" fill="#070d18" />
          <path d="M-16 0 C-16 -30 -12 -48 0 -48 C12 -48 16 -30 16 0Z" fill="#070d18" />
        </g>
      ))}
    </Frame>
  );
}

export interface SceneBeat {
  /** Crumble has woken up */
  crumbleAwake?: boolean;
  /** Sir Honksworth has appeared on the forest path */
  goose?: boolean;
  /** the Mistletoe is lit and Jinglevale glows again */
  lit?: boolean;
}

export function ChapterScene({ scene, eggs, beat }: { scene: SceneKey; eggs?: SceneEggs; beat?: SceneBeat }) {
  switch (scene) {
    case "realm":
      return <RealmScene />;
    case "tavern":
      return <TavernScene eggs={eggs} />;
    case "forest":
      return <ForestScene eggs={eggs} beat={beat} />;
    case "mountain":
      return <MountainScene />;
    case "cave":
      return <CaveScene beat={beat} />;
    case "jinglevale":
      return <JinglevaleScene beat={beat} />;
  }
}
