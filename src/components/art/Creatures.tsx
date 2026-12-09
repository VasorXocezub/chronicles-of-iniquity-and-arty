import type { SVGProps } from "react";
import type { Speaker } from "@/lib/types";
import { ArtyPortrait, IniquityPortrait } from "./Portraits";

/* ---------------- Crumble the dragon ---------------- */
export function Crumble({ sleeping = true, ...props }: { sleeping?: boolean } & SVGProps<SVGGElement>) {
  return (
    <g {...props}>
      <defs>
        <radialGradient id="crumble-body" cx="0.45" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#7fbfae" />
          <stop offset="0.7" stopColor="#3f7f7a" />
          <stop offset="1" stopColor="#2f5f5c" />
        </radialGradient>
        <radialGradient id="crumble-belly" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#f6eedb" />
          <stop offset="1" stopColor="#e3c477" />
        </radialGradient>
      </defs>
      {/* tail curling around */}
      <path d="M40 210 C-10 200 -10 120 40 120 C70 120 80 150 60 160" fill="none" stroke="#2f5f5c" strokeWidth="26" strokeLinecap="round" />
      <path d="M40 210 C-10 200 -10 120 40 120 C70 120 80 150 60 160" fill="none" stroke="#5e9e96" strokeWidth="18" strokeLinecap="round" />
      <path d="M56 150 l18 -6 l-6 18z" fill="#c9a24a" />
      <g className="snore">
        {/* fluffy body */}
        <ellipse cx="160" cy="170" rx="130" ry="70" fill="url(#crumble-body)" stroke="#1d3d3a" strokeWidth="3" />
        {/* fluff tufts */}
        {[60, 90, 120, 150, 180, 210, 240].map((x, i) => (
          <circle key={x} cx={x} cy={108 + (i % 2) * 6} r="16" fill="#7fbfae" />
        ))}
        <ellipse cx="160" cy="190" rx="80" ry="40" fill="url(#crumble-belly)" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${110 + i * 30} 178 q15 8 30 0`} fill="none" stroke="#c9a24a" strokeWidth="2" opacity="0.6" />
        ))}
        {/* folded wing */}
        <path d="M150 120 C180 60 250 60 270 100 C250 96 240 110 226 106 C214 118 196 112 186 124 C172 120 160 126 150 120Z" fill="#336b5a" stroke="#1d3d3a" strokeWidth="2.5" />
        <path d="M170 116 L230 76 M200 118 L246 88" stroke="#1d3d3a" strokeWidth="1.5" />
        {/* paws */}
        <ellipse cx="230" cy="226" rx="30" ry="14" fill="#5e9e96" stroke="#1d3d3a" strokeWidth="2" />
        <path d="M212 232 v6 M226 234 v6 M240 233 v6" stroke="#f6eedb" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* head resting on paws */}
      <g transform="translate(250 150)">
        <path d="M0 40 C0 0 40 -14 80 0 C110 10 124 40 110 62 C96 82 40 86 14 74 C4 66 0 54 0 40Z" fill="url(#crumble-body)" stroke="#1d3d3a" strokeWidth="3" />
        {/* snout */}
        <ellipse cx="104" cy="54" rx="22" ry="16" fill="#7fbfae" stroke="#1d3d3a" strokeWidth="2" />
        <circle cx="112" cy="48" r="2.5" fill="#1d3d3a" />
        <circle cx="120" cy="52" r="2.5" fill="#1d3d3a" />
        {/* horns */}
        <path d="M20 8 C14 -20 30 -30 40 -34 C34 -20 36 -6 38 4Z" fill="#f6eedb" stroke="#a08b6a" strokeWidth="1.5" />
        <path d="M50 2 C50 -26 66 -34 78 -36 C70 -22 68 -8 66 4Z" fill="#f6eedb" stroke="#a08b6a" strokeWidth="1.5" />
        {/* nightcap */}
        <path d="M14 10 C30 -30 90 -40 96 6 C70 -4 40 -2 14 10Z" fill="#8c3a46" stroke="#3d141c" strokeWidth="2" />
        <path d="M80 -24 C110 -40 130 -10 130 20" fill="none" stroke="#8c3a46" strokeWidth="12" strokeLinecap="round" />
        <circle cx="130" cy="24" r="9" fill="#fbf5e6" />
        <path d="M12 10 C40 -2 70 -4 98 6" fill="none" stroke="#fbf5e6" strokeWidth="7" strokeLinecap="round" />
        {/* eyes */}
        {sleeping ? (
          <>
            <path d="M40 34 q10 8 20 0" fill="none" stroke="#1d3d3a" strokeWidth="3" strokeLinecap="round" />
            <path d="M70 32 q10 8 20 0" fill="none" stroke="#1d3d3a" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="50" cy="32" rx="9" ry="10" fill="#f5e4b3" />
            <ellipse cx="50" cy="32" rx="3" ry="8" fill="#2b1d12" />
            <ellipse cx="80" cy="30" rx="9" ry="10" fill="#f5e4b3" />
            <ellipse cx="80" cy="30" rx="3" ry="8" fill="#2b1d12" />
          </>
        )}
        <ellipse cx="44" cy="52" rx="10" ry="6" fill="#d97a6a" opacity="0.35" />
        <path d="M84 70 q8 4 16 0" fill="none" stroke="#1d3d3a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {sleeping && (
        <g fill="#fbf5e6" fontFamily="var(--font-fell)" className="bob">
          <text x="370" y="150" fontSize="22">z</text>
          <text x="388" y="126" fontSize="28">z</text>
          <text x="408" y="98" fontSize="36">Z</text>
        </g>
      )}
    </g>
  );
}

/* ---------------- Sir Honksworth (and his many cousins) ---------------- */
export function Goose({ scarf = true, ...props }: { scarf?: boolean } & SVGProps<SVGGElement>) {
  return (
    <g {...props}>
      <ellipse cx="34" cy="64" rx="26" ry="16" fill="#f7fbff" stroke="#6b7a88" strokeWidth="1.5" />
      <path d="M14 60 c-8 -4 -12 -10 -12 -16 c8 2 14 6 18 12z" fill="#e8eef4" stroke="#6b7a88" strokeWidth="1.2" />
      <path d="M44 56 C48 40 46 26 50 18 C54 10 64 10 66 18 C68 26 60 30 58 40 C56 50 56 56 52 62Z" fill="#f7fbff" stroke="#6b7a88" strokeWidth="1.5" />
      <path d="M64 16 l12 4 l-12 4z" fill="#e8913a" stroke="#8a4a10" strokeWidth="1" />
      <circle cx="60" cy="17" r="2" fill="#120c08" />
      <path d="M56 13 l7 2" stroke="#120c08" strokeWidth="1.5" />
      {scarf && (
        <>
          <path d="M46 36 q8 4 14 0 l1 6 q-8 4 -16 0z" fill="#8c3a46" />
          <path d="M48 40 l-4 12 l6 -1 l2 -10z" fill="#8c3a46" />
        </>
      )}
      <path d="M28 78 v8 l-5 3 M28 86 l5 3 M40 78 v8 l-5 3 M40 86 l5 3" stroke="#e8913a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M22 62 q12 -6 24 2" fill="none" stroke="#c4ced8" strokeWidth="1.5" />
    </g>
  );
}

/* ---------------- Speaker medallions ---------------- */

function Medallion({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <defs>
        <clipPath id="medal-clip">
          <circle cx="50" cy="50" r="44" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="48" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="2" />
      <g clipPath="url(#medal-clip)">
        <rect width="100" height="100" fill={bg} />
        {children}
      </g>
    </svg>
  );
}

function WizardAvatar() {
  return (
    <Medallion bg="#2a4268">
      {[[16, 20], [80, 16], [70, 34], [24, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="#f5e4b3" />
      ))}
      <path d="M20 100 C24 76 36 68 50 68 C64 68 76 76 80 100Z" fill="#561d28" />
      <ellipse cx="50" cy="56" rx="16" ry="17" fill="#e8c4a0" />
      <path d="M32 58 C30 86 44 98 50 100 C56 98 70 86 68 58 C62 70 56 72 50 72 C44 72 38 70 32 58Z" fill="#f6eedb" />
      <path d="M28 46 L50 -2 L74 46 Q50 38 28 46Z" fill="#561d28" stroke="#3d141c" strokeWidth="1.5" />
      <path d="M26 46 Q50 36 76 46 Q50 52 26 46Z" fill="#c9a24a" />
      <path d="M48 22 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" fill="#f5e4b3" />
      <circle cx="44" cy="54" r="2" fill="#2b1d12" />
      <circle cx="56" cy="54" r="2" fill="#2b1d12" />
      <path d="M38 48 q6 -3 10 0 M52 48 q6 -3 10 0" stroke="#f6eedb" strokeWidth="2.5" fill="none" />
      <circle cx="50" cy="60" r="3" fill="#d4a080" />
    </Medallion>
  );
}

function MagsAvatar() {
  return (
    <Medallion bg="#6e2a35">
      <rect x="0" y="0" width="100" height="100" fill="#3d2410" opacity="0.4" />
      <path d="M18 100 C22 76 36 68 50 68 C64 68 78 76 82 100Z" fill="#336b4a" />
      <path d="M38 70 L50 92 L62 70" fill="#efe2c2" />
      <ellipse cx="50" cy="52" rx="17" ry="18" fill="#d9a585" />
      <path d="M30 50 C28 26 72 26 70 50 C66 38 58 34 50 34 C42 34 34 38 30 50Z" fill="#c4ced8" />
      <circle cx="50" cy="26" r="10" fill="#c4ced8" />
      <path d="M40 50 q4 -2 8 0 M52 50 q4 -2 8 0" stroke="#2b1d12" strokeWidth="2" fill="none" />
      <path d="M43 63 q7 3 14 -1" stroke="#7a3328" strokeWidth="2" fill="none" />
      <path d="M38 46 l10 2 M52 47 l10 -2" stroke="#8a8a8a" strokeWidth="2" />
      <circle cx="44" cy="54" r="1.5" fill="#2b1d12" />
      <circle cx="56" cy="54" r="1.5" fill="#2b1d12" />
    </Medallion>
  );
}

function GooseAvatar() {
  return (
    <Medallion bg="#3f7f7a">
      <g transform="translate(6 6) scale(1.05)">
        <Goose />
      </g>
    </Medallion>
  );
}

function CrumbleAvatar() {
  return (
    <Medallion bg="#13213a">
      <g transform="translate(-196 -70) scale(0.95)">
        <Crumble sleeping={false} />
      </g>
    </Medallion>
  );
}

function SwordAvatar() {
  return (
    <Medallion bg="#1c2f4f">
      <g transform="rotate(30 50 50)">
        <path d="M46 4 h8 l3 62 h-14z" fill="#dfe7ee" stroke="#2b1d12" strokeWidth="1.5" />
        <rect x="30" y="64" width="40" height="7" rx="3" fill="#c9a24a" stroke="#2b1d12" strokeWidth="1.2" />
        <rect x="46" y="71" width="8" height="20" fill="#6e2a35" />
        <circle cx="46" cy="28" r="2.5" fill="#2b1d12" />
        <circle cx="54" cy="28" r="2.5" fill="#2b1d12" />
        <path d="M44 36 q6 6 12 0" stroke="#2b1d12" strokeWidth="2" fill="#8c3a46" />
      </g>
      <path d="M14 20 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3z" fill="#f5e4b3" />
    </Medallion>
  );
}

function SpritesAvatar() {
  return (
    <Medallion bg="#12261b">
      {[[30, 40, 1], [62, 34, 0.8], [48, 66, 0.9]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <circle r="16" fill="#9fd0c6" opacity="0.25" />
          <ellipse cx="-9" cy="-4" rx="9" ry="5" fill="#dff4f0" opacity="0.8" transform="rotate(-30)" />
          <ellipse cx="9" cy="-4" rx="9" ry="5" fill="#dff4f0" opacity="0.8" transform="rotate(30)" />
          <circle r="6" fill="#f7fbff" />
          <circle cx="-2" cy="-1" r="1" fill="#1c2f4f" />
          <circle cx="2" cy="-1" r="1" fill="#1c2f4f" />
          <path d="M-2 2.5 q2 -1.5 4 0" stroke="#1c2f4f" strokeWidth="0.8" fill="none" />
        </g>
      ))}
    </Medallion>
  );
}

function GaryAvatar() {
  return (
    <Medallion bg="#2a4268">
      <path d="M8 100 C8 60 26 30 50 30 C74 30 92 60 92 100Z" fill="#f7fbff" />
      {[20, 34, 50, 66, 80].map((x) => (
        <circle key={x} cx={x} cy={40 + Math.abs(50 - x) * 0.5} r="9" fill="#f7fbff" />
      ))}
      <ellipse cx="50" cy="60" rx="20" ry="16" fill="#9fb2c2" />
      <circle cx="42" cy="56" r="7" fill="none" stroke="#2b1d12" strokeWidth="2" />
      <circle cx="58" cy="56" r="7" fill="none" stroke="#2b1d12" strokeWidth="2" />
      <path d="M49 56 h2" stroke="#2b1d12" strokeWidth="2" />
      <circle cx="42" cy="56" r="2" fill="#2b1d12" />
      <circle cx="58" cy="56" r="2" fill="#2b1d12" />
      <path d="M42 68 q8 4 16 0" stroke="#2b1d12" strokeWidth="2" fill="none" />
      <path d="M20 82 C40 92 60 92 80 82 L80 94 C60 102 40 102 20 94Z" fill="#8c3a46" />
    </Medallion>
  );
}

function NarratorAvatar() {
  return (
    <Medallion bg="#efe2c2">
      <path d="M70 14 c-20 4 -34 26 -36 48 c12 -3 34 -20 36 -48z" fill="#6e2a35" stroke="#3d141c" strokeWidth="1.2" />
      <path d="M70 14 c-8 14 -20 30 -36 48" fill="none" stroke="#f5e4b3" strokeWidth="1" />
      <path d="M34 62 l-8 16" stroke="#2b1d12" strokeWidth="2.5" />
      <path d="M22 84 q14 -6 28 2 t28 -2" fill="none" stroke="#2b1d12" strokeWidth="1.5" />
      <ellipse cx="74" cy="78" rx="10" ry="6" fill="#2b1d12" />
    </Medallion>
  );
}

function HeroAvatar({ hero }: { hero: "iniquity" | "arty" }) {
  const P = hero === "iniquity" ? IniquityPortrait : ArtyPortrait;
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <defs>
        <clipPath id={`hero-medal-${hero}`}>
          <circle cx="50" cy="50" r="44" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="48" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="2" />
      <g clipPath={`url(#hero-medal-${hero})`}>
        <P crop x={6} y={6} width={88} height={88} />
      </g>
    </svg>
  );
}

export const SPEAKER_NAMES: Record<Speaker, string> = {
  narrator: "The Chronicle",
  iniquity: "Iniquity",
  arty: "Arty",
  wizard: "Archmage Bramblewhisk",
  crumble: "Crumble",
  mags: "Old Mags",
  goose: "Sir Honksworth",
  sword: "The Sword",
  sprites: "Frost Sprites",
  gary: "Gary the Yeti",
};

export function SpeakerAvatar({ speaker }: { speaker: Speaker }) {
  switch (speaker) {
    case "iniquity":
    case "arty":
      return <HeroAvatar hero={speaker} />;
    case "wizard":
      return <WizardAvatar />;
    case "mags":
      return <MagsAvatar />;
    case "goose":
      return <GooseAvatar />;
    case "crumble":
      return <CrumbleAvatar />;
    case "sword":
      return <SwordAvatar />;
    case "sprites":
      return <SpritesAvatar />;
    case "gary":
      return <GaryAvatar />;
    default:
      return <NarratorAvatar />;
  }
}
