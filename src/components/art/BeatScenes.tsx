/**
 * Extra full-screen backdrops that crossfade in at story beats.
 * Each chapter keeps its main scene (ChapterScenes.tsx) and swaps to these
 * as the dialogue moves (see src/content/scenes.ts for which node shows which).
 * Everything important sits in the top half, because the dialogue covers the bottom.
 */
import type { BeatSceneKey } from "@/lib/types";
import { Frame } from "./ChapterScenes";
import { Butterfly } from "./Butterfly";
import { Castle, Fireflies, Haze, Hill, Lantern, Moon, Mountains, Mushroom, Pine, Stars, rand } from "./primitives";

/* ---------- small shared bits ---------- */

function Rock({ x, y, s = 1, color = "#5a6470" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-130 0 C-140 -40 -110 -70 -96 -96 C-80 -126 -30 -140 10 -132 C60 -124 92 -100 112 -64 C126 -40 134 -18 132 0Z" fill={color} stroke="#2b1d12" strokeWidth="3" />
      <path d="M-96 -96 C-60 -70 -40 -40 -36 0 L-130 0 C-140 -40 -110 -70 -96 -96Z" fill="#2b1d12" opacity="0.22" />
      <path d="M10 -132 C30 -90 60 -70 112 -64" fill="none" stroke="#2b1d12" strokeWidth="2" opacity="0.35" />
      <path d="M-70 -110 C-40 -128 0 -134 40 -122" fill="none" stroke="#c4ced8" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
      <path d="M-110 -40 C-90 -50 -70 -46 -60 -34 C-80 -30 -100 -30 -110 -40Z M40 -10 C60 -24 90 -20 100 -6 C80 -2 60 -2 40 -10Z" fill="#4f7a4a" opacity="0.8" />
    </g>
  );
}

function Silhouette({ x, y, s = 1, scarf = "#a8505b" }: { x: number; y: number; s?: number; scarf?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-62" r="12" fill="#120c08" />
      <path d="M-16 0 C-16 -30 -12 -48 0 -48 C12 -48 16 -30 16 0Z" fill="#120c08" />
      <path d="M-10 -50 h20 l12 10 l-4 4 l-10 -6 h-18z" fill={scarf} />
      <path d="M10 -36 l30 -10" stroke="#120c08" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function Glider({ x, y, color, s = 1 }: { x: number; y: number; color: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="bob">
        <path d="M-60 0 C-40 -40 40 -40 60 0 C30 -12 -30 -12 -60 0Z" fill={color} stroke="#2b1d12" strokeWidth="2" />
        <path d="M-50 -4 L-6 60 M50 -4 L6 60 M0 -10 L0 60" stroke="#2b1d12" strokeWidth="1.2" opacity="0.7" />
        <circle cx="0" cy="66" r="8" fill="#120c08" />
        <path d="M-6 72 h12 l-2 16 h-8z" fill="#120c08" />
      </g>
    </g>
  );
}

/* ====================== Chapter 1 ====================== */

/** The first meeting: a hilltop at dusk, a glowing chest, two gliders coming in to land. */
function Meadow() {
  return (
    <Frame sky={["#2a2350", "#b0607a", "#f0b878"]}>
      <Stars count={30} h={220} seed={31} />
      <circle cx="1200" cy="420" r="160" fill="url(#glow-warm)" opacity="0.8" />
      <circle cx="1200" cy="440" r="60" fill="#ffe3a0" opacity="0.85" />
      {/* the storm, far away, minding its business for now */}
      <path d="M-60 520 C200 380 360 300 420 160 L-60 160Z" fill="#7a4fb0" opacity="0.35" />
      <Mountains y={560} color="#6e4a6e" snow={false} seed={33} peaks={8} height={160} />
      {/* rolling hills */}
      <Haze y={560} color="#f0b8a0" opacity={0.45} />
      <Hill d="M-50 640 C200 580 400 560 600 600 C800 640 1000 560 1250 560 C1450 560 1560 600 1650 620 V900 H-50Z" top="#7a8a6a" bottom="#55705a" seed={3} />
      <Hill d="M-50 620 C250 520 520 500 800 470 C1080 500 1350 540 1650 600 V900 H-50Z" top="#6a9a5a" bottom="#2d5a3d" rim="#f0c890" tufts={50} seed={5} tuftColor="#2d5a3d" yMin={560} yMax={880} />
      <Hill d="M-50 740 C300 680 600 700 900 690 C1200 680 1400 700 1650 690 V900 H-50Z" top="#3d6b45" bottom="#1b3a29" tufts={60} seed={9} tuftColor="#12261b" yMin={730} yMax={900} />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={rand(i, 3) * 1600} cy={560 + rand(i, 5) * 300} r={3 + rand(i, 7) * 3} fill={["#f5e4b3", "#e8a0b0", "#fbf5e6"][i % 3]} opacity="0.8" />
      ))}
      {/* the glowing chest on the crest */}
      <g transform="translate(800 470)">
        <path d="M-60 0 L-200 -420 L200 -420 L60 0Z" fill="url(#beam-fade)" />
        <circle cx="0" cy="-30" r="110" fill="url(#glow-warm)" className="pulse-glow" />
        <rect x="-44" y="-44" width="88" height="44" rx="4" fill="#8a5a24" stroke="#2b1d12" strokeWidth="3" />
        <path d="M-44 -44 C-44 -76 44 -76 44 -44Z" fill="#a8702c" stroke="#2b1d12" strokeWidth="3" />
        <path d="M-44 -44 h88 M0 -72 v72" stroke="#c9a24a" strokeWidth="5" />
        <rect x="-8" y="-50" width="16" height="16" fill="#f5e4b3" stroke="#2b1d12" strokeWidth="2" />
      </g>
      <Pine x={180} y={600} h={150} snow={false} color="#1b3a29" />
      <Pine x={250} y={610} h={110} snow={false} color="#255238" />
      <Pine x={1420} y={600} h={160} snow={false} color="#1b3a29" />
      {/* two gliders coming in, one red (Ian), one green (Arty) */}
      <Glider x={520} y={200} color="#b3352f" />
      <Glider x={1060} y={150} color="#2d5a3d" s={0.9} />
    </Frame>
  );
}

/** The ambush: a ruined tower, one big rock, three sweaty silhouettes on the ridge. */
function Tower() {
  return (
    <Frame sky={["#101a33", "#3a3a6a", "#a0607a"]}>
      <Stars count={50} h={300} seed={41} />
      <Moon x={1320} y={130} r={50} />
      <Mountains y={560} color="#2a2f52" snow={false} seed={44} peaks={6} height={200} />
      {/* ridge with the Sweaty Trio */}
      <Haze y={520} color="#b07aa0" opacity={0.4} />
      <Hill d="M800 520 C1000 420 1300 400 1650 440 V900 H800Z" top="#5a4a6a" bottom="#2a2440" rim="#d0a0c0" seed={11} />
      <Silhouette x={1180} y={436} s={1.1} />
      <Silhouette x={1260} y={430} s={1.1} />
      <Silhouette x={1340} y={432} s={1.1} />
      {/* tracer shots */}
      <path d="M1150 380 L760 300" stroke="#ffd98a" strokeWidth="3" strokeDasharray="30 30" opacity="0.8" className="route-dash" />
      <path d="M1240 372 L700 360" stroke="#ff8a7a" strokeWidth="2" strokeDasharray="24 36" opacity="0.7" className="route-dash" />
      {/* ruined tower */}
      <g transform="translate(330 560)">
        <path d="M-90 0 V-330 L-70 -360 L-40 -330 L-20 -380 L10 -340 L40 -370 L60 -330 L90 -350 V0Z" fill="#6b6f80" stroke="#2b1d12" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, r) => (
          <path key={r} d={`M-90 ${-r * 36} H90`} stroke="#4a4e5c" strokeWidth="2" />
        ))}
        <path d="M-24 -230 a24 30 0 0 1 48 0 V-180 H-24Z" fill="#120c08" />
        <path d="M-20 0 V-80 a20 24 0 0 1 40 0 V0Z" fill="#120c08" />
        <path d="M-90 -120 C-110 -160 -100 -220 -90 -240" stroke="#336b4a" strokeWidth="10" fill="none" />
      </g>
      <Hill d="M-50 600 C300 540 600 560 900 600 C1200 640 1400 620 1650 640 V900 H-50Z" top="#4a6a52" bottom="#1b3a29" rim="#c0a0c0" tufts={70} seed={13} tuftColor="#12261b" yMin={600} yMax={900} />
      {[[180, 640], [480, 620], [1000, 650], [1250, 660]].map(([x, y], i) => (
        <path key={i} d={`M${x - 26} ${y} q10 -18 26 -16 q14 2 22 16z`} fill="#5a6470" stroke="#2b1d12" strokeWidth="1.5" />
      ))}
      {/* the one very large rock */}
      <Rock x={760} y={610} s={1.3} />
      {/* dust from a slide */}
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={560 + i * 40} cy={600 - i * 6} r={18 - i * 3} fill="#c8b89a" opacity={0.35 - i * 0.06} className="drift" />
      ))}
    </Frame>
  );
}

/** After the fight: the storm closes in over a field of shining, soon-to-be-stolen loot. */
function Storm() {
  return (
    <Frame sky={["#1a0f33", "#4a2a7a", "#8a5ab0"]}>
      {/* storm wall */}
      <path d="M1000 -20 C1100 200 1180 500 1240 920 H1700 V-20Z" fill="#9b6fd0" opacity="0.55" />
      <path d="M1000 -20 C1100 200 1180 500 1240 920" fill="none" stroke="#e0c8ff" strokeWidth="10" opacity="0.7" strokeDasharray="40 24" className="route-dash" />
      <path d="M1300 80 l-40 110 l40 -10 l-60 140" fill="none" stroke="#fff6ff" strokeWidth="5" strokeLinejoin="round" className="flicker" />
      <path d="M1480 200 l-30 80 l30 -6 l-44 100" fill="none" stroke="#fff6ff" strokeWidth="4" strokeLinejoin="round" className="flicker-slow" />
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse key={i} cx={1100 + rand(i, 2) * 600} cy={rand(i, 4) * 600} rx={110} ry={40} fill="#c9a0ff" opacity="0.18" className="drift" />
      ))}
      <Mountains y={560} color="#3a2a5a" snow={false} seed={52} peaks={7} height={160} />
      <Haze y={570} color="#c9a0ff" opacity={0.35} />
      <Hill d="M-50 580 C300 540 700 560 1000 570 C1300 580 1500 560 1650 570 V900 H-50Z" top="#4a5a5a" bottom="#1b2a2a" rim="#e0c8ff" tufts={70} seed={17} tuftColor="#0c1a14" yMin={590} yMax={900} />
      {/* scattered loot, glowing by rarity */}
      {[
        [300, 520, "#ffd98a", 1.3],
        [480, 560, "#b07ae0", 1],
        [640, 500, "#7ab8ff", 0.9],
        [820, 540, "#ffd98a", 1.1],
        [960, 510, "#8ad0a0", 0.9],
        [560, 430, "#ffd98a", 0.8],
      ].map(([x, y, c, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-14 0 L-60 -260 L60 -260 L14 0Z" fill="url(#beam-fade)" opacity="0.8" />
          <circle r="40" fill={c as string} opacity="0.35" className="pulse-glow" style={{ animationDelay: `${i * 0.4}s` }} />
          <rect x="-22" y="-10" width="44" height="14" rx="3" fill={c as string} stroke="#2b1d12" strokeWidth="2" transform={`rotate(${i * 25 - 40})`} />
        </g>
      ))}
      {/* the loot bag, suspiciously full */}
      <g transform="translate(1080 470)">
        <path d="M-50 0 C-70 -60 -30 -90 0 -90 C30 -90 70 -60 50 0Z" fill="#6b4416" stroke="#2b1d12" strokeWidth="3" />
        <path d="M-20 -88 q20 -14 40 0" stroke="#c9a24a" strokeWidth="5" fill="none" />
        <circle cx="0" cy="-50" r="70" fill="url(#glow-warm)" className="pulse-glow" />
      </g>
    </Frame>
  );
}

/** The montage: a snowy northern morning and a southern evening, one ocean, one shaky connection. */
function Split() {
  return (
    <Frame sky={["#1c2f4f", "#5e7fa8", "#c9805a"]}>
      <defs>
        <linearGradient id="split-north" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb6d8" />
          <stop offset="1" stopColor="#f6e6c8" />
        </linearGradient>
        <linearGradient id="split-south" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2350" />
          <stop offset="0.6" stopColor="#c9605a" />
          <stop offset="1" stopColor="#f0b070" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="800" height="900" fill="url(#split-north)" />
      <rect x="800" y="0" width="800" height="900" fill="url(#split-south)" />
      {/* north: morning sun, snowy pines, a cabin */}
      <circle cx="200" cy="300" r="70" fill="#fff3c8" opacity="0.9" />
      <circle cx="200" cy="300" r="140" fill="url(#glow-warm)" opacity="0.6" />
      <Mountains y={520} color="#9fb2c2" seed={61} peaks={4} height={220} w={800} />
      <path d="M-50 560 C200 520 500 540 760 560 V900 H-50Z" fill="url(#snow-ground)" />
      {Array.from({ length: 6 }).map((_, i) => (
        <Pine key={i} x={40 + i * 70} y={580 + (i % 2) * 10} h={120 + rand(i, 63) * 60} />
      ))}
      <g transform="translate(520 560)">
        <rect x="-60" y="-70" width="120" height="70" fill="#8a5a3a" stroke="#2b1d12" strokeWidth="3" />
        <path d="M-74 -70 L0 -130 L74 -70Z" fill="#f7fbff" stroke="#9fb2c2" strokeWidth="3" />
        <rect x="-20" y="-52" width="40" height="30" fill="url(#window-light)" />
        <circle cx="0" cy="-40" r="50" fill="url(#glow-warm)" opacity="0.6" className="flicker" />
        <path d="M40 -110 v-30 h14 v40" fill="#5a3a2a" />
      </g>
      {/* south: dusk, flat-topped mountain, acacia */}
      <Stars count={20} w={800} h={200} seed={65} />
      <circle cx="1420" cy="420" r="60" fill="#ffd08a" opacity="0.9" />
      <path d="M800 560 L880 480 L920 400 L1220 396 L1260 470 L1340 500 L1600 520 V900 H800Z" fill="#6e2a35" opacity="0.8" />
      <path d="M920 400 C1020 388 1140 388 1220 396 C1140 392 1020 394 920 400Z" fill="#fbf5e6" opacity="0.7" />
      <path d="M800 580 C1000 560 1300 570 1650 560 V900 H800Z" fill="#a07c2e" />
      <g fill="#2b1d12">
        <path d="M1480 580 v-70" stroke="#2b1d12" strokeWidth="6" />
        <ellipse cx="1480" cy="508" rx="70" ry="14" />
        <path d="M1480 540 l-24 -24 M1480 530 l26 -22" stroke="#2b1d12" strokeWidth="5" />
      </g>
      <g transform="translate(1080 560)">
        <rect x="-50" y="-60" width="100" height="60" fill="#e6d3a9" stroke="#2b1d12" strokeWidth="3" />
        <path d="M-60 -60 L0 -100 L60 -60Z" fill="#8c3a46" stroke="#2b1d12" strokeWidth="3" />
        <rect x="-16" y="-46" width="32" height="26" fill="url(#window-light)" />
        <circle cx="0" cy="-34" r="44" fill="url(#glow-warm)" opacity="0.6" className="flicker" />
      </g>
      {/* the seam: an ocean, and the connection arcing over it */}
      <path d="M760 0 C720 300 820 600 760 900 L860 900 C900 600 800 300 860 0Z" fill="#2f5f8c" />
      <path d="M770 0 C730 300 830 600 770 900" fill="none" stroke="#bfe7f0" strokeWidth="3" opacity="0.6" />
      <path d="M850 0 C890 300 790 600 850 900" fill="none" stroke="#bfe7f0" strokeWidth="3" opacity="0.6" />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${790 + (i % 3) * 12} ${40 + i * 72} q8 -6 16 0 q8 6 16 0`} stroke="#dff4ff" strokeWidth="2" fill="none" opacity="0.7" />
      ))}
      <path d="M520 470 C620 120 980 120 1080 470" fill="none" stroke="#ead08c" strokeWidth="5" strokeDasharray="14 16" className="route-dash" />
      {[0.25, 0.5, 0.75].map((t, i) => {
        const x = 520 + t * 560;
        const y = 470 - Math.sin(t * Math.PI) * 262;
        return <circle key={i} cx={x} cy={y} r="10" fill="#fff6d5" className="twinkle" style={{ animationDelay: `${i * 0.5}s` }} />;
      })}
      <Moon x={800} y={90} r={40} />
      <text x="800" y="200" textAnchor="middle" fontFamily="var(--font-display)" fontSize="34" fill="#fbf5e6" opacity="0.9">
        Same time tomorrow?
      </text>
    </Frame>
  );
}

/* ====================== Chapter 2 ====================== */

/** Old Mags' bar, up close: a bubbling cauldron and far too many bottles. */
function Bar() {
  return (
    <Frame sky={["#2b1d12", "#3d2410", "#2b1d12"]}>
      {Array.from({ length: 20 }).map((_, i) => (
        <rect key={i} x={i * 80} y="0" width="78" height="900" fill={i % 2 ? "#4f3118" : "#46290f"} />
      ))}
      {/* shelves of bottles */}
      {[150, 300, 450].map((y, r) => (
        <g key={y}>
          <rect x="80" y={y} width="1440" height="16" fill="#2b1d12" />
          {Array.from({ length: 22 }).map((_, i) => {
            const x = 110 + i * 64 + (r % 2) * 20;
            const c = ["#3f7f7a", "#8c3a46", "#7a5ac0", "#c9a24a", "#5e9e96"][(i + r) % 5];
            const h = 50 + rand(i, r + 3) * 40;
            return <path key={i} d={`M${x - 12} ${y} v-${h * 0.6} c0 -8 8 -10 8 -${h * 0.25} v-10 h8 v10 c0 ${h * 0.15} 8 ${h * 0.17} 8 ${h * 0.25} v${h * 0.6}z`} fill={c} stroke="#120c08" strokeWidth="1.5" opacity="0.9" />;
          })}
        </g>
      ))}
      {/* the cauldron of the Mystery Brew */}
      <g transform="translate(800 520)">
        <circle cx="0" cy="-40" r="220" fill="url(#glow-teal)" className="pulse-glow" />
        <path d="M-150 -60 C-160 60 -90 120 0 120 C90 120 160 60 150 -60Z" fill="#1d1d24" stroke="#120c08" strokeWidth="4" />
        <ellipse cx="0" cy="-60" rx="150" ry="30" fill="#5ac08a" />
        {[[-60, -70, 16], [20, -64, 22], [80, -74, 12], [-10, -110, 10], [40, -140, 8]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#8ae0aa" stroke="#3a8a5a" strokeWidth="2" className="bob" style={{ animationDelay: `${i * 0.5}s`, animationDuration: "2.5s" }} />
        ))}
        <path d="M-60 -160 C-80 -220 -20 -240 -40 -300 M30 -170 C10 -230 70 -250 50 -320" fill="none" stroke="#bff5ea" strokeWidth="6" opacity="0.5" className="smoke" />
        <path d="M-150 -60 C-190 -60 -190 0 -150 0 M150 -60 C190 -60 190 0 150 0" fill="none" stroke="#120c08" strokeWidth="8" />
      </g>
      {/* candles */}
      {[260, 1340].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={520} r="80" fill="url(#glow-warm)" className="flicker" style={{ animationDelay: `${i}s` }} />
          <rect x={x - 10} y={530} width="20" height="70" fill="#efe2c2" />
          <path className="flicker" d={`M${x} 506 c-8 10 -6 20 0 24 c6 -4 8 -14 0 -24z`} fill="#ffd98a" />
        </g>
      ))}
      <path d="M0 640 H1600 V900 H0Z" fill="#6b4416" />
      <rect x="0" y="630" width="1600" height="24" fill="#8a5a24" />
    </Frame>
  );
}

/** The back room: barrels, cobwebs and a sword stuck in a wheel of cheese, shouting. */
function Cellar() {
  return (
    <Frame sky={["#1a1612", "#2b231a", "#1a1612"]}>
      {Array.from({ length: 10 }).map((_, r) =>
        Array.from({ length: 14 }).map((__, c) => (
          <rect key={`${r}-${c}`} x={c * 120 + (r % 2) * 60 - 60} y={r * 70} width="116" height="66" rx="6" fill={rand(r * 14 + c, 3) > 0.5 ? "#3a3128" : "#332a22"} />
        )),
      )}
      <path d="M0 0 L180 0 C120 40 60 60 0 160Z M1600 0 L1420 0 C1480 40 1540 60 1600 160Z" fill="none" stroke="#c4ced8" strokeWidth="1.5" opacity="0.4" />
      <path d="M0 40 C60 60 120 30 180 0 M0 90 C80 90 140 50 170 0 M1600 40 C1540 60 1480 30 1420 0" fill="none" stroke="#c4ced8" strokeWidth="1" opacity="0.35" />
      {/* barrels stacked */}
      {[[200, 560], [360, 560], [280, 420], [1320, 560], [1460, 560], [1390, 420]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="0" rx="80" ry="70" fill="#6b4416" stroke="#2b1d12" strokeWidth="3" />
          <ellipse cx="0" cy="0" rx="50" ry="44" fill="none" stroke="#2b1d12" strokeWidth="3" />
          <circle cx="0" cy="0" r="8" fill="#2b1d12" />
        </g>
      ))}
      {/* the cheese and the sword */}
      <g transform="translate(800 520)">
        <circle cx="0" cy="-200" r="260" fill="url(#glow-teal)" className="pulse-glow" />
        <ellipse cx="0" cy="60" rx="230" ry="60" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="3" />
        <path d="M-230 60 V0 C-230 -40 230 -40 230 0 V60" fill="#e3c477" stroke="#7d5f1f" strokeWidth="3" />
        <ellipse cx="0" cy="0" rx="230" ry="50" fill="#f0d58a" stroke="#7d5f1f" strokeWidth="3" />
        {[[-120, 10, 14], [80, -10, 18], [150, 20, 10], [-40, -20, 9]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#c9a24a" />
        ))}
        <path d="M-10 -360 h20 l6 360 h-32z" fill="#dfe7ee" stroke="#2b1d12" strokeWidth="3" />
        <path d="M0 -350 V-10" stroke="#ffffff" strokeWidth="3" opacity="0.6" />
        <rect x="-56" y="-378" width="112" height="18" rx="4" fill="#c9a24a" stroke="#2b1d12" strokeWidth="2" />
        <rect x="-10" y="-440" width="20" height="62" fill="#6b4416" stroke="#2b1d12" strokeWidth="2" />
        <circle cx="0" cy="-450" r="16" fill="#3f7f7a" stroke="#2b1d12" strokeWidth="2" />
        {/* shouting lines */}
        <path d="M60 -420 l50 -30 M70 -380 l60 0 M60 -340 l50 30 M-60 -420 l-50 -30 M-70 -380 l-60 0 M-60 -340 l-50 30" stroke="#bff5ea" strokeWidth="5" strokeLinecap="round" className="flicker" />
      </g>
      <path d="M0 700 H1600 V900 H0Z" fill="#241d16" />
    </Frame>
  );
}

/** Out of the tavern: a snowy village lane at night, heading for the dark forest. */
function Street() {
  return (
    <Frame sky={["#0c1526", "#1c2f4f", "#2f5f5c"]}>
      <Stars count={80} h={360} seed={71} />
      <Moon x={1250} y={140} r={44} />
      {/* dark forest ahead */}
      {Array.from({ length: 18 }).map((_, i) => (
        <Pine key={i} x={500 + i * 40} y={470} h={140 + rand(i, 73) * 80} color="#0c1a14" snow />
      ))}
      {/* cottages along the lane */}
      {[[150, 560, 1.4, "#6e2a35"], [380, 500, 0.9, "#2f5f5c"], [1450, 560, 1.4, "#1c2f4f"], [1230, 500, 0.9, "#6e2a35"]].map(([x, y, s, roof], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x="-70" y="-80" width="140" height="80" fill="#e6d3a9" stroke="#2b1d12" strokeWidth="3" />
          <path d="M-90 -80 L0 -150 L90 -80Z" fill={roof as string} stroke="#2b1d12" strokeWidth="3" />
          <path d="M-80 -88 L0 -150 L80 -88" fill="none" stroke="#f7fbff" strokeWidth="10" strokeLinecap="round" />
          <rect x="-50" y="-60" width="30" height="30" fill="url(#window-light)" />
          <rect x="20" y="-60" width="30" height="30" fill="url(#window-light)" />
          <circle cx="0" cy="-45" r="70" fill="url(#glow-warm)" opacity="0.5" className="flicker" />
        </g>
      ))}
      {/* the lane */}
      <Haze y={480} color="#9fb2c2" opacity={0.45} height={120} />
      <path d="M-50 560 C300 540 600 520 800 480 C1000 520 1300 540 1650 560 V900 H-50Z" fill="url(#snow-ground)" />
      {/* a gently curving lane with cart ruts */}
      <path d="M470 900 C560 780 700 640 770 540 C786 512 798 494 804 482 C812 494 824 512 838 540 C900 640 1000 780 1130 900Z" fill="#dfe8f0" />
      <path d="M560 900 C640 780 740 640 796 500 M1040 900 C960 780 860 640 812 500" stroke="#9fb2c2" strokeWidth="5" fill="none" opacity="0.55" />
      <path d="M-50 700 C200 640 380 660 520 740 C560 780 560 860 540 900 H-50Z M1650 700 C1400 640 1220 660 1080 740 C1040 780 1040 860 1060 900 H1650Z" fill="#f7fbff" />
      <path d="M-50 700 C200 640 380 660 520 740 M1650 700 C1400 640 1220 660 1080 740" fill="none" stroke="#b9c8dc" strokeWidth="4" />
      <Lantern x={620} y={680} s={1.3} />
      <Lantern x={980} y={680} s={1.3} />
      {/* footprints, two sets */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <ellipse cx={780 - i * 6} cy={500 + i * 50} rx="5" ry="8" fill="#9fb2c2" />
          <ellipse cx={820 + i * 6} cy={520 + i * 50} rx="5" ry="8" fill="#9fb2c2" />
        </g>
      ))}
    </Frame>
  );
}

/* ====================== Chapter 3 ====================== */

/** The singing mushroom glade, close up. */
function Glade() {
  return (
    <Frame sky={["#070d18", "#13213a", "#1d3d3a"]}>
      <Stars count={40} h={260} seed={81} />
      <Moon x={800} y={120} r={46} />
      {Array.from({ length: 14 }).map((_, i) => (
        <Pine key={i} x={i * 120 + rand(i, 82) * 40} y={560} h={240 + rand(i, 83) * 100} color="#12261b" snow />
      ))}
      <path d="M-50 560 C300 520 1300 520 1650 560 V900 H-50Z" fill="#1b3a29" />
      {/* three giant singing mushrooms */}
      <Mushroom x={500} y={600} s={3.4} hue="teal" />
      <Mushroom x={800} y={560} s={4.4} hue="rose" />
      <Mushroom x={1100} y={600} s={3.4} hue="gold" />
      {/* faces */}
      {[[500, 520, 3.4], [800, 456, 4.4], [1100, 520, 3.4]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${(s as number) / 3})`}>
          <circle cx="-10" cy="0" r="3" fill="#2b1d12" />
          <circle cx="10" cy="0" r="3" fill="#2b1d12" />
          <ellipse cx="0" cy="12" rx="6" ry="8" fill="#5a1e1e" />
        </g>
      ))}
      {/* music notes */}
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i} transform={`translate(${380 + i * 100} ${260 + (i % 3) * 50})`} className="bob" style={{ animationDelay: `${i * 0.4}s` }}>
          <circle cx="0" cy="0" r="9" fill="#f5e4b3" />
          <path d="M8 0 V-40 l18 8" stroke="#f5e4b3" strokeWidth="4" fill="none" />
        </g>
      ))}
      <Fireflies count={24} seed={84} />
    </Frame>
  );
}

/** The frost sprites' toll bridge over a moonlit stream. */
function Stream() {
  return (
    <Frame sky={["#070d18", "#1c2f4f", "#3f7f7a"]}>
      <Stars count={70} h={320} seed={91} />
      <Moon x={360} y={150} r={50} />
      {Array.from({ length: 16 }).map((_, i) => (
        <Pine key={i} x={i * 110 + rand(i, 92) * 30} y={520} h={200 + rand(i, 93) * 120} color="#13213a" snow />
      ))}
      <Haze y={520} color="#bfe7f0" opacity={0.4} height={120} />
      <Hill d="M-50 520 C300 500 1300 500 1650 520 V900 H-50Z" top="#f7fbff" bottom="#a9bed4" seed={21} />
      {[[120, 600], [380, 580], [1180, 590], [1460, 600]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="60" ry="26" fill="#2d5a3d" />
          <ellipse cx={x} cy={y - 10} rx="54" ry="14" fill="#f7fbff" />
        </g>
      ))}
      {/* the stream */}
      <path d="M-50 640 C300 580 600 640 800 600 C1000 560 1300 640 1650 600 V720 C1300 760 1000 680 800 720 C600 760 300 700 -50 760Z" fill="#2f5f8c" />
      <path d="M100 660 h80 M500 650 h120 M900 640 h100 M1300 660 h90" stroke="#bfe7f0" strokeWidth="4" strokeLinecap="round" opacity="0.6" className="drift" />
      {/* stone bridge */}
      <g transform="translate(800 640)">
        <path d="M-220 30 C-180 -90 180 -90 220 30 L180 30 C140 -40 -140 -40 -180 30Z" fill="#7a808c" stroke="#2b1d12" strokeWidth="3" />
        <path d="M-200 -10 C-150 -100 150 -100 200 -10" fill="none" stroke="#f7fbff" strokeWidth="10" strokeLinecap="round" />
        {/* toll booth */}
        <g transform="translate(140 -86)">
          <rect x="-30" y="-70" width="60" height="70" fill="#bfe7f0" stroke="#5e9e96" strokeWidth="3" opacity="0.9" />
          <path d="M-40 -70 L0 -100 L40 -70Z" fill="#f7fbff" stroke="#5e9e96" strokeWidth="3" />
          <text x="0" y="-30" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="14" fill="#1c2f4f">TOLL</text>
        </g>
        <path d="M-120 -76 h200" stroke="#a8505b" strokeWidth="6" strokeDasharray="16 10" />
      </g>
      {/* frost sprites, glittering furiously */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = 560 + rand(i, 94) * 480;
        const y = 300 + rand(i, 95) * 200;
        return (
          <g key={i} transform={`translate(${x} ${y})`} className="bob" style={{ animationDelay: `${rand(i, 96) * 3}s`, animationDuration: `${2 + rand(i, 97) * 2}s` }}>
            <circle r="22" fill="url(#glow-teal)" className="twinkle" />
            <path d="M-12 -4 C-20 -18 -6 -18 0 -4 C6 -18 20 -18 12 -4" fill="#e6fbff" opacity="0.8" />
            <circle r="5" fill="#ffffff" />
          </g>
        );
      })}
    </Frame>
  );
}

/* ====================== Chapter 4 ====================== */

/** The rope bridge with a missing plank (and one sad plank), clouds below. */
function Chasm() {
  return (
    <Frame sky={["#13213a", "#5e7fa8", "#e6d3a9"]}>
      <Mountains y={460} color="#9fb2c2" seed={101} peaks={6} height={300} />
      {/* cliffs */}
      <path d="M-50 380 L360 380 L420 900 L-50 900Z" fill="#2a4268" />
      <path d="M1650 380 L1240 380 L1180 900 L1650 900Z" fill="#2a4268" />
      <path d="M-50 380 L360 380 L330 410 L-50 400Z M1650 380 L1240 380 L1270 410 L1650 400Z" fill="#f7fbff" />
      <Pine x={120} y={390} h={130} />
      <Pine x={220} y={386} h={100} />
      <Pine x={1460} y={390} h={130} />
      <defs>
        <linearGradient id="chasm-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e7fa8" />
          <stop offset="1" stopColor="#0c1526" />
        </linearGradient>
      </defs>
      <path d="M360 380 L1240 380 L1180 900 L420 900Z" fill="url(#chasm-depth)" />
      {/* clouds far below */}
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse key={i} cx={420 + i * 90} cy={720 + rand(i, 102) * 80} rx={120} ry={40} fill="#f6eedb" opacity="0.5" className="drift" />
      ))}
      {/* the bridge */}
      <path d="M360 330 C600 450 1000 450 1240 330" fill="none" stroke="#6b4416" strokeWidth="5" />
      <path d="M360 390 C600 510 1000 510 1240 390" fill="none" stroke="#4a3624" strokeWidth="6" />
      {Array.from({ length: 22 }).map((_, i) => {
        const t = i / 21;
        const x = 360 + t * 880;
        const y = 390 + Math.sin(t * Math.PI) * 90;
        if (i === 10) return null;
        return (
          <g key={i} transform={`rotate(${(t - 0.5) * 22} ${x} ${y})`}>
            <rect x={x - 16} y={y - 6} width="32" height="12" fill="#8a6a3a" stroke="#2b1d12" strokeWidth="1.5" />
            {i === 13 && (
              <g>
                <circle cx={x - 5} cy={y - 1} r="1.5" fill="#2b1d12" />
                <circle cx={x + 5} cy={y - 1} r="1.5" fill="#2b1d12" />
                <path d={`M${x - 5} ${y + 4} q5 -4 10 0`} stroke="#2b1d12" strokeWidth="1.2" fill="none" />
              </g>
            )}
            <path d={`M${x} ${y} L${x} ${330 + Math.sin(t * Math.PI) * 90}`} stroke="#6b4416" strokeWidth="1.5" />
          </g>
        );
      })}
      {/* the falling plank */}
      <rect x="784" y="560" width="32" height="12" fill="#8a6a3a" transform="rotate(30 800 566)" opacity="0.7" />
      {/* wind, only in their faces */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${1100 - i * 60} ${200 + i * 40} c-60 -20 -120 20 -180 0`} fill="none" stroke="#f7fbff" strokeWidth="4" opacity="0.6" strokeLinecap="round" className="drift" />
      ))}
    </Frame>
  );
}

/** Gary's office: an ice reception desk, a ticket machine and a great deal of paperwork. */
function Office() {
  return (
    <Frame sky={["#1c2f4f", "#5e9eb6", "#bfe7f0"]}>
      {/* ice walls */}
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${i * 140} 0 L${i * 140 + 140} 0 L${i * 140 + 120} 900 L${i * 140 - 20} 900Z`} fill={i % 2 ? "#8fc0d8" : "#a8d4e6"} opacity="0.7" />
      ))}
      {/* icicles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d={`M${i * 55} 0 l14 ${40 + rand(i, 111) * 60} l14 -${40 + rand(i, 111) * 60}z`} fill="#e6fbff" />
      ))}
      {/* posters */}
      <g transform="translate(260 180) rotate(-4)">
        <rect x="-90" y="-60" width="180" height="140" fill="#f6eedb" stroke="#2b1d12" strokeWidth="3" />
        <text x="0" y="-24" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="16" fill="#6e2a35">FORM 27B/SNOOZE</text>
        <text x="0" y="4" textAnchor="middle" fontFamily="var(--font-fell)" fontSize="14" fill="#2b1d12">Required for all</text>
        <text x="0" y="24" textAnchor="middle" fontFamily="var(--font-fell)" fontSize="14" fill="#2b1d12">dragon-adjacent</text>
        <text x="0" y="44" textAnchor="middle" fontFamily="var(--font-fell)" fontSize="14" fill="#2b1d12">activities.</text>
      </g>
      <g transform="translate(1340 170) rotate(3)">
        <rect x="-80" y="-50" width="160" height="110" fill="#f6eedb" stroke="#2b1d12" strokeWidth="3" />
        <text x="0" y="-10" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="15" fill="#1c2f4f">NOW SERVING</text>
        <text x="0" y="34" textAnchor="middle" fontFamily="var(--font-display)" fontSize="40" fill="#6e2a35">003</text>
      </g>
      {/* Gary, a large shape behind a large desk */}
      <g transform="translate(800 470)">
        <path d="M-150 0 C-170 -160 -110 -280 0 -290 C110 -280 170 -160 150 0Z" fill="#f2f5f8" stroke="#9fb2c2" strokeWidth="4" />
        <ellipse cx="0" cy="-200" rx="70" ry="56" fill="#9fb2c2" />
        <circle cx="-26" cy="-210" r="22" fill="none" stroke="#2b1d12" strokeWidth="5" />
        <circle cx="26" cy="-210" r="22" fill="none" stroke="#2b1d12" strokeWidth="5" />
        <path d="M-4 -210 h8" stroke="#2b1d12" strokeWidth="5" />
        <circle cx="-26" cy="-210" r="5" fill="#2b1d12" />
        <circle cx="26" cy="-210" r="5" fill="#2b1d12" />
        <path d="M-24 -170 q24 10 48 0" stroke="#2b1d12" strokeWidth="4" fill="none" />
      </g>
      {/* the ice desk */}
      <g transform="translate(800 600)">
        <rect x="-340" y="-140" width="680" height="200" fill="#d8f2fa" stroke="#8fc0d8" strokeWidth="4" opacity="0.95" />
        <rect x="-340" y="-160" width="680" height="24" fill="#e6fbff" stroke="#8fc0d8" strokeWidth="3" />
        <text x="0" y="-60" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="34" fill="#1c2f4f">RECEPTION</text>
        {/* paper stacks */}
        {[-260, -200, 200, 260].map((x, i) => (
          <g key={x}>
            {Array.from({ length: 6 + i }).map((_, k) => (
              <rect key={k} x={x - 30} y={-170 - k * 8} width="60" height="7" fill="#fbf5e6" stroke="#a08b6a" strokeWidth="1" />
            ))}
          </g>
        ))}
        <circle cx="120" cy="-176" r="14" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="2" />
      </g>
    </Frame>
  );
}

/** Sheltering from the blizzard: a little cave, a campfire, an aurora outside. */
function Campfire() {
  return (
    <Frame sky={["#070d18", "#13213a", "#1c2f4f"]}>
      {/* view out of the cave mouth */}
      <Stars count={80} h={420} seed={121} />
      <path className="aurora" d="M100 360 C300 260 500 420 800 320 S1300 260 1500 360 L1500 420 C1300 340 1000 460 800 400 S300 380 100 460Z" fill="#5e9e96" opacity="0.5" />
      <path className="aurora" style={{ animationDelay: "-4s" }} d="M100 300 C350 230 600 350 900 270 S1350 240 1500 290 L1500 340 C1300 290 1000 370 850 340 S300 310 100 370Z" fill="#9fd0c6" opacity="0.3" />
      <Mountains y={520} color="#2a4268" seed={122} peaks={6} height={240} />
      {/* blizzard streaks */}
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={`M${rand(i, 123) * 1600} ${rand(i, 124) * 500} l-40 14`} stroke="#f7fbff" strokeWidth="2" opacity="0.5" />
      ))}
      <path d="M120 900 L150 590 C420 560 1180 560 1450 590 L1480 900Z" fill="#3a2a1e" />
      <ellipse cx="800" cy="600" rx="520" ry="60" fill="#4a3624" opacity="0.6" />
      {/* cave rim */}
      <path d="M0 0 H1600 V900 H0Z M140 900 C100 600 240 260 800 230 C1360 260 1500 600 1460 900Z" fill="#0c1526" fillRule="evenodd" />
      <path d="M140 900 C100 600 240 260 800 230 C1360 260 1500 600 1460 900" fill="none" stroke="#1c2f4f" strokeWidth="20" />
      {/* the fire */}
      <g transform="translate(800 540)">
        <circle cx="0" cy="-40" r="360" fill="url(#glow-warm)" opacity="0.8" className="flicker" />
        <path className="flicker" d="M-60 0 C-70 -70 -20 -80 -10 -150 C20 -90 40 -110 40 -170 C80 -100 80 -60 60 0Z" fill="#f0a54a" />
        <path className="flicker-slow" d="M-30 0 C-36 -50 -6 -60 0 -110 C20 -60 36 -50 30 0Z" fill="#ffe9a8" />
        <path d="M-90 10 l180 -20 M-90 -10 l180 20" stroke="#4a2a10" strokeWidth="16" strokeLinecap="round" />
        {Array.from({ length: 8 }).map((_, i) => (
          <circle key={i} cx={-30 + rand(i, 125) * 60} cy={-200 - rand(i, 126) * 160} r="3" fill="#ffd98a" className="twinkle" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </g>
      {/* two logs to sit on, two mugs */}
      <rect x="380" y="560" width="220" height="40" rx="20" fill="#6b4416" stroke="#2b1d12" strokeWidth="3" />
      <rect x="1000" y="560" width="220" height="40" rx="20" fill="#6b4416" stroke="#2b1d12" strokeWidth="3" />
      <rect x="560" y="520" width="26" height="34" rx="4" fill="#b3352f" stroke="#2b1d12" strokeWidth="2" />
      <rect x="1014" y="520" width="26" height="34" rx="4" fill="#2d5a3d" stroke="#2b1d12" strokeWidth="2" />
    </Frame>
  );
}

/* ====================== Chapter 5 ====================== */

/** Leaving the cave: sunrise over the peaks, mistletoe in hand. */
function Dawn() {
  return (
    <Frame sky={["#2a4268", "#e0906a", "#ffe3a0"]}>
      <circle cx="800" cy="460" r="300" fill="url(#glow-warm)" />
      <circle cx="800" cy="470" r="90" fill="#fff3c8" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = Math.PI + (i / 11) * Math.PI;
        return <path key={i} d={`M800 470 L${800 + Math.cos(a) * 700} ${470 + Math.sin(a) * 700}`} stroke="#fff3c8" strokeWidth="30" opacity="0.12" />;
      })}
      <Mountains y={560} color="#7a6a9a" seed={131} peaks={7} height={260} />
      <Mountains y={640} color="#4a5a8a" seed={132} peaks={6} height={200} />
      {/* Jinglevale, tiny and grey in the distance */}
      <Castle x={1220} y={600} s={0.35} glow={false} />
      {/* cave mouth framing */}
      <path d="M0 0 H1600 V900 H0Z M120 900 C80 560 300 120 800 90 C1300 120 1520 560 1480 900Z" fill="#13213a" fillRule="evenodd" />
      <path d="M-50 760 C400 700 1200 700 1650 760 V900 H-50Z" fill="url(#snow-ground)" />
      {/* Crumble's tail, waving goodbye */}
      <path d="M1480 700 C1380 660 1320 600 1360 540 C1380 510 1420 520 1410 550" fill="none" stroke="#7fbfae" strokeWidth="30" strokeLinecap="round" className="sway" />
    </Frame>
  );
}

/* ====================== Chapter 6 ====================== */

/** The castle steps after the party: cocoa, fireworks and a glowing chest under the tree. */
function Steps() {
  return (
    <Frame sky={["#0c1526", "#1c2f4f", "#3f7f7a"]}>
      <Stars count={90} h={420} seed={141} />
      {[[300, 160, "#ead08c"], [1300, 130, "#9fd0c6"], [800, 90, "#a8505b"], [1000, 220, "#ead08c"]].map(([x, y, c], i) => (
        <g key={i} className="pulse-glow" style={{ animationDelay: `${i * 0.7}s` }}>
          {Array.from({ length: 16 }).map((_, k) => {
            const a = (k / 16) * Math.PI * 2;
            return <path key={k} d={`M${x} ${y} l${Math.cos(a) * 70} ${Math.sin(a) * 70}`} stroke={c as string} strokeWidth="3" strokeLinecap="round" opacity="0.85" />;
          })}
        </g>
      ))}
      <Moon x={1460} y={120} r={56} />
      {/* the Great Tree, glowing */}
      <circle cx="420" cy="420" r="300" fill="url(#glow-warm)" opacity="0.5" />
      <Pine x={420} y={640} h={460} lights color="#1b3a29" />
      <g transform="translate(420 520)">
        <circle cx="0" cy="80" r="90" fill="url(#glow-warm)" className="pulse-glow" />
        <rect x="-34" y="60" width="68" height="40" rx="4" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="3" />
        <path d="M-34 60 C-34 34 34 34 34 60Z" fill="#e3c477" stroke="#7d5f1f" strokeWidth="3" />
        <Butterfly x={6} y={30} s={0.8} />
      </g>
      {/* castle steps */}
      <g transform="translate(1100 300)">
        <rect x="-260" y="-200" width="520" height="300" fill="#2a4268" stroke="#1c2f4f" strokeWidth="4" />
        <path d="M-60 100 V-60 a60 60 0 0 1 120 0 V100Z" fill="url(#window-light)" />
        <circle cx="0" cy="20" r="160" fill="url(#glow-warm)" opacity="0.5" className="flicker" />
        {[-200, 160].map((x) => (
          <rect key={x} x={x} y="-150" width="40" height="60" fill="url(#window-light)" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} x={-280 - i * 30} y={100 + i * 40} width={560 + i * 60} height="40" fill={i % 2 ? "#5e7fa8" : "#6b8db6"} stroke="#1c2f4f" strokeWidth="2" />
        ))}
      </g>
      {/* two steaming mugs on the steps */}
      {[[1020, 430, "#b3352f"], [1180, 430, "#2d5a3d"]].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-20" y="-36" width="40" height="36" rx="5" fill={c as string} stroke="#2b1d12" strokeWidth="2" />
          <path d="M20 -28 h10 v16 h-10" fill="none" stroke="#2b1d12" strokeWidth="4" />
          <path d="M-6 -44 c-8 -16 8 -20 0 -36 M8 -44 c-8 -16 8 -20 0 -36" fill="none" stroke="#f7fbff" strokeWidth="3" opacity="0.6" className="smoke" />
        </g>
      ))}
      <path d="M-50 700 C400 660 1200 660 1650 700 V900 H-50Z" fill="url(#snow-ground)" />
      <Lantern x={760} y={720} s={1.2} />
    </Frame>
  );
}

export function BeatScene({ id }: { id: BeatSceneKey }) {
  switch (id) {
    case "meadow":
      return <Meadow />;
    case "tower":
      return <Tower />;
    case "storm":
      return <Storm />;
    case "split":
      return <Split />;
    case "bar":
      return <Bar />;
    case "cellar":
      return <Cellar />;
    case "street":
      return <Street />;
    case "glade":
      return <Glade />;
    case "stream":
      return <Stream />;
    case "chasm":
      return <Chasm />;
    case "office":
      return <Office />;
    case "campfire":
      return <Campfire />;
    case "dawn":
      return <Dawn />;
    case "steps":
      return <Steps />;
  }
}
