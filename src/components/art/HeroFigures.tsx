"use client";

import type { CSSProperties } from "react";
import type { HeroId, Mood } from "@/lib/types";
import { ARTY_LOOK, INIQUITY_LOOK } from "./Portraits";

/* Full-body, storybook-chibi versions of the two portraits. Drawn in a 120×200 box,
   feet on the bottom edge. Arms and head pivot so each mood gets its own pose. */

type Pose = { l: number; r: number; head: number };
const POSES: Record<Mood, Pose> = {
  neutral: { l: 10, r: -10, head: 0 },
  laugh: { l: -38, r: 38, head: -4 },
  annoyed: { l: -78, r: 78, head: -7 },
  shocked: { l: 150, r: -150, head: 0 },
  smug: { l: 10, r: -40, head: 8 },
  soft: { l: -24, r: 24, head: 6 },
  emote: { l: 120, r: -60, head: 5 },
};

const pivot = (x: number, y: number, deg: number): CSSProperties => ({
  transform: `rotate(${deg}deg)`,
  transformOrigin: `${x}px ${y}px`,
  transformBox: "view-box",
  transition: "transform 380ms cubic-bezier(.3,1.4,.5,1)",
});

function Face({ mood, eyes, talking }: { mood: Mood; eyes: string; talking: boolean }) {
  const ink = "#2b1d12";
  const eye = (x: number) => {
    if (mood === "laugh" || mood === "emote") return <path key={x} d={`M${x - 4} 57 q4 -5 8 0`} stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />;
    if (mood === "shocked")
      return (
        <g key={x}>
          <circle cx={x} cy={55} r="4.6" fill="#fff" stroke={ink} strokeWidth="1" />
          <circle cx={x} cy={55} r="2.2" fill={eyes} />
        </g>
      );
    const lid = mood === "annoyed" ? 2.2 : mood === "smug" && x > 60 ? 2.4 : mood === "soft" ? 1.4 : 0;
    return (
      <g key={x}>
        <ellipse cx={x} cy={56} rx="3" ry="3.6" fill={eyes} />
        <circle cx={x - 0.8} cy={55} r="1.1" fill="#fff" />
        {lid > 0 && <rect x={x - 4} y={52.2} width="8" height={lid + 0.6} fill="var(--fig-skin)" />}
        <path d={`M${x - 4} ${52.6 + lid} h8`} stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
      </g>
    );
  };
  const mouth = (() => {
    if (talking) return <ellipse className="fig-mouth-talk" cx="60" cy="68" rx="3.6" ry="2.6" fill="#7a2a2a" />;
    switch (mood) {
      case "laugh":
      case "emote":
        return <path d="M53 65 q7 9 14 0z" fill="#7a2a2a" stroke={ink} strokeWidth="1" />;
      case "shocked":
        return <ellipse cx="60" cy="68" rx="3" ry="4" fill="#7a2a2a" />;
      case "annoyed":
        return <path d="M55 69 q5 -3 10 0" stroke={ink} strokeWidth="1.6" fill="none" strokeLinecap="round" />;
      case "smug":
        return <path d="M55 67 q6 2 11 -3" stroke={ink} strokeWidth="1.6" fill="none" strokeLinecap="round" />;
      default:
        return <path d="M55 66 q5 4 10 0" stroke={ink} strokeWidth="1.6" fill="none" strokeLinecap="round" />;
    }
  })();
  return (
    <>
      {eye(51)}
      {eye(69)}
      <circle cx="46" cy="63" r="3.4" fill="#e88a8a" opacity="0.35" />
      <circle cx="74" cy="63" r="3.4" fill="#e88a8a" opacity="0.35" />
      {mouth}
    </>
  );
}

function Arm({ x, y, deg, skin, sleeve, tattoo }: { x: number; y: number; deg: number; skin: string; sleeve?: string; tattoo?: boolean }) {
  return (
    <g style={pivot(x, y, deg)}>
      {sleeve && <rect x={x - 6} y={y - 2} width="12" height="14" rx="5" fill={sleeve} />}
      <rect x={x - 4.5} y={y} width="9" height="34" rx="4.5" fill={skin} stroke="#00000022" />
      {tattoo && <path d={`M${x - 3} ${y + 8} q3 3 6 0 M${x - 3} ${y + 15} q3 -3 6 0 M${x - 2} ${y + 22} l4 4`} stroke="#3c4f63" strokeWidth="1.2" fill="none" />}
      <circle cx={x} cy={y + 35} r="5" fill={skin} stroke="#00000022" />
    </g>
  );
}

function Legs({ trousers, boots }: { trousers: string; boots: string }) {
  return (
    <>
      <g className="fig-leg-l">
        <rect x="47" y="142" width="11" height="40" rx="4" fill={trousers} />
        <path d="M44 180 h16 v8 a3 3 0 0 1 -3 3 h-15 a4 4 0 0 1 2 -11z" fill={boots} />
      </g>
      <g className="fig-leg-r">
        <rect x="62" y="142" width="11" height="40" rx="4" fill={trousers} />
        <path d="M60 180 h16 a4 4 0 0 1 2 11 h-15 a3 3 0 0 1 -3 -3z" fill={boots} />
      </g>
    </>
  );
}

function Iniquity({ mood, talking }: { mood: Mood; talking: boolean }) {
  const L = INIQUITY_LOOK;
  const p = POSES[mood];
  return (
    <>
      {/* lute on his back */}
      <g transform="rotate(38 60 112)">
        <rect x="57" y="66" width="6" height="50" rx="2" fill="#5c3a1c" />
        <rect x="55" y="60" width="10" height="9" rx="2" fill="#4a2a10" />
        <ellipse cx="60" cy="122" rx="11" ry="13" fill="#8a5a2b" stroke="#4a2a10" strokeWidth="1.5" />
      </g>
      <Legs trousers="#2a2f3a" boots="#3b2414" />
      {/* jerkin */}
      <path d="M40 92 Q60 84 80 92 L84 146 Q60 152 36 146Z" fill={L.cloak} />
      <path d="M44 94 Q60 88 76 94 L78 140 Q60 145 42 140Z" fill={L.cloakLight} />
      <path d="M60 92 V144" stroke={L.cloak} strokeWidth="2" />
      <rect x="40" y="130" width="40" height="6" fill="#3b2414" />
      <rect x="56" y="129" width="8" height="8" rx="1.5" fill={L.cloakLining} />
      {/* hood behind the neck */}
      <path d="M42 90 Q60 100 78 90 Q74 84 60 84 Q46 84 42 90Z" fill={L.cloak} />
      <Arm x={38} y={96} deg={p.l} skin={L.skin} tattoo />
      <Arm x={82} y={96} deg={p.r} skin={L.skin} />
      {/* head */}
      <g style={pivot(60, 86, p.head)}>
        <rect x="55" y="76" width="10" height="12" fill={L.skinShade} />
        <ellipse cx="60" cy="56" rx="24" ry="25" fill={L.skin} />
        {/* shaved sides */}
        <path d="M37 52 Q38 36 46 32 L46 50Z M83 52 Q82 36 74 32 L74 50Z" fill={L.hair} opacity="0.45" />
        {/* spiky auburn top */}
        <path d="M42 40 L40 26 L48 32 L49 18 L56 28 L60 14 L64 28 L71 18 L72 32 L80 26 L78 40 Q60 30 42 40Z" fill={L.hair} />
        <path d="M50 30 L56 28 L60 16 L62 28Z" fill={L.hairLight} opacity="0.8" />
        {/* goatee */}
        <path d="M52 64 q8 -4 16 0 q-2 -2 -8 -2 q-6 0 -8 2z" fill={L.beard} />
        <path d="M54 71 Q60 75 66 71 L67 77 Q60 84 53 77Z" fill={L.beard} />
        <path d="M58 77 q2 3 4 0" stroke={L.beardGrey} strokeWidth="1" fill="none" />
        <g style={{ ["--fig-skin" as string]: L.skin }}>
          <Face mood={mood} eyes={L.eyes} talking={talking} />
        </g>
        <path d="M45 47 l10 -1 M65 46 l10 1" stroke={L.hair} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </>
  );
}

function Arty({ mood, talking, gulp }: { mood: Mood; talking: boolean; gulp: number }) {
  const L = ARTY_LOOK;
  const p = POSES[mood];
  return (
    <>
      {/* long wavy hair behind */}
      <g style={pivot(60, 86, p.head)}>
        <path d="M34 54 C30 80 28 104 36 124 C42 116 40 100 44 90 L76 90 C80 100 78 116 84 124 C92 104 90 80 86 54Z" fill={L.hair} />
        <path d="M33 104 C34 114 36 120 38 124 C42 118 41 110 42 104Z M87 104 C86 114 84 120 82 124 C78 118 79 110 78 104Z" fill={L.hairEnd} />
      </g>
      <Legs trousers="#3b2a1e" boots="#2b1d12" />
      {/* cloak and tunic */}
      <path d="M38 92 Q60 84 82 92 L88 150 Q60 156 32 150Z" fill={L.cloak} />
      <path d="M45 94 Q60 89 75 94 L76 144 Q60 148 44 144Z" fill={L.cloakLight} />
      <rect x="42" y="128" width="36" height="5" fill="#5c3a1c" />
      {/* scarf */}
      <path d="M44 88 Q60 98 76 88 L76 95 Q60 104 44 95Z" fill={L.scarf} />
      <path d="M68 96 l4 18 l-7 -2z" fill={L.scarf} />
      {/* Arty's satchel: everything ends up in here */}
      <g key={gulp} className={gulp ? "fig-bag-gulp" : undefined} style={{ transformOrigin: "84px 136px", transformBox: "view-box" }} data-bag>
        <path d="M50 92 L86 128" stroke="#5c3a1c" strokeWidth="3" />
        <rect x="76" y="124" width="20" height="18" rx="4" fill="#7a4a24" stroke="#3b2414" strokeWidth="1.5" />
        <path d="M76 128 h20 v4 q-10 5 -20 0z" fill="#5c3a1c" />
        <circle cx="86" cy="132" r="1.8" fill={L.cloakLining} />
      </g>
      <Arm x={38} y={96} deg={p.l} skin={L.skin} sleeve={L.cloakLight} />
      <Arm x={82} y={96} deg={p.r} skin={L.skin} sleeve={L.cloakLight} />
      {/* head */}
      <g style={pivot(60, 86, p.head)}>
        <rect x="55" y="76" width="10" height="12" fill={L.skinShade} />
        <ellipse cx="60" cy="57" rx="23" ry="24" fill={L.skin} />
        {/* fringe and waves */}
        <path d="M36 58 C34 34 50 26 62 28 C76 28 88 38 84 60 C80 48 74 42 66 40 C60 46 50 46 42 46 C40 50 38 54 36 58Z" fill={L.hair} />
        <path d="M50 34 C56 30 64 30 70 34" stroke={L.hairLight} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* freckles */}
        {[[47, 62], [50, 64], [44, 64], [70, 62], [73, 64], [76, 62]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="0.7" fill="#a8664a" opacity="0.8" />
        ))}
        <g style={{ ["--fig-skin" as string]: L.skin }}>
          <Face mood={mood} eyes={L.eyes} talking={talking} />
        </g>
        <path d="M46 48 q5 -2 10 0 M64 48 q5 -2 10 0" stroke={L.hair} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

export function HeroFigure({
  hero,
  mood,
  talking = false,
  walking = false,
  gulp = 0,
  className,
}: {
  hero: HeroId;
  mood: Mood;
  talking?: boolean;
  walking?: boolean;
  gulp?: number;
  className?: string;
}) {
  const anim = walking ? "fig-walk" : mood === "emote" ? "fig-dance" : mood === "laugh" ? "fig-laugh" : mood === "shocked" ? "fig-jump" : mood === "annoyed" ? "fig-tap" : talking ? "fig-talk" : "fig-idle";
  return (
    <svg viewBox="0 0 120 200" className={className} role="img" aria-label={`${hero === "iniquity" ? "Iniquity" : "Arty"} looks ${mood === "neutral" ? "on" : mood}`} data-testid={`figure-${hero}`} data-mood={mood}>
      <ellipse cx="60" cy="192" rx="30" ry="5" fill="#000" opacity="0.35" />
      <g className={anim} style={{ transformOrigin: "60px 192px", transformBox: "view-box" }}>
        {hero === "iniquity" ? <Iniquity mood={mood} talking={talking} /> : <Arty mood={mood} talking={talking} gulp={gulp} />}
      </g>
    </svg>
  );
}
