import type React from "react";
import type { Mood } from "@/lib/types";
/**
 * Hand-built layered SVG portraits for the two heroes.
 * Want them to look more like the real people? Tweak the palettes below
 * (skin, hair, eyes, cloak) — every shape uses these values.
 */

type Look = {
  skin: string;
  skinShade: string;
  hair: string;
  hairLight: string;
  hairEnd: string;
  beard: string;
  beardGrey: string;
  eyes: string;
  cloak: string;
  cloakLight: string;
  cloakLining: string;
  scarf: string;
};

/** Stylised from Ian's photo: fair skin, auburn spiky top with shaved sides,
 *  ginger-grey goatee, blue-grey eyes, red sleeveless hooded jerkin. */
export const INIQUITY_LOOK: Look = {
  skin: "#f3cfb3",
  skinShade: "#d49c7c",
  hair: "#9a4a26",
  hairLight: "#cf7a44",
  hairEnd: "#9a4a26",
  beard: "#b06a3c",
  beardGrey: "#d6c6b2",
  eyes: "#6d8fa3",
  cloak: "#6e1a20",
  cloakLight: "#b3352f",
  cloakLining: "#c9a24a",
  scarf: "#8c3a46",
};

/** Stylised from Arty's photo: fair skin, light freckles, blue-grey eyes and
 *  long, voluminous wavy brown hair that fades to caramel at the ends. */
export const ARTY_LOOK: Look = {
  skin: "#f4d3bb",
  skinShade: "#d8a68a",
  hair: "#4a2c1c",
  hairLight: "#7c4f30",
  hairEnd: "#c9955e",
  beard: "#4a2c1c",
  beardGrey: "#4a2c1c",
  eyes: "#6d8fa3",
  cloak: "#1b3a29",
  cloakLight: "#2d5a3d",
  cloakLining: "#c9a24a",
  scarf: "#3f7f7a",
};


function Defs({ id, look, sky }: { id: string; look: Look; sky: [string, string, string] }) {
  return (
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={sky[0]} />
        <stop offset="0.6" stopColor={sky[1]} />
        <stop offset="1" stopColor={sky[2]} />
      </linearGradient>
      <radialGradient id={`${id}-face`} cx="0.45" cy="0.4" r="0.7">
        <stop offset="0" stopColor={look.skin} />
        <stop offset="0.75" stopColor={look.skin} />
        <stop offset="1" stopColor={look.skinShade} />
      </radialGradient>
      <linearGradient id={`${id}-cloak`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={look.cloakLight} />
        <stop offset="1" stopColor={look.cloak} />
      </linearGradient>
      <linearGradient id={`${id}-hair`} gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="420">
        <stop offset="0" stopColor={look.hair} />
        <stop offset="0.45" stopColor={look.hair} />
        <stop offset="0.72" stopColor={look.hairLight} />
        <stop offset="1" stopColor={look.hairEnd} />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f5e4b3" />
        <stop offset="0.5" stopColor="#c9a24a" />
        <stop offset="1" stopColor="#7d5f1f" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff6d5" stopOpacity="0.9" />
        <stop offset="1" stopColor="#fff6d5" stopOpacity="0" />
      </radialGradient>
      <clipPath id={`${id}-arch`}>
        <path d="M30 500 V180 A170 170 0 0 1 370 180 V500Z" />
      </clipPath>
    </defs>
  );
}

function Eye({ x, y, color, look = "ahead" }: { x: number; y: number; color: string; look?: "ahead" | "side" }) {
  const dx = look === "side" ? 2.5 : 0;
  return (
    <g>
      <path d={`M${x - 13} ${y} Q${x} ${y - 11} ${x + 13} ${y} Q${x} ${y + 8} ${x - 13} ${y}Z`} fill="#fbf5e6" />
      <circle cx={x + dx} cy={y} r="6.2" fill={color} />
      <circle cx={x + dx} cy={y} r="3" fill="#120c08" />
      <circle cx={x + dx + 2} cy={y - 2.2} r="1.8" fill="#fff" />
      <path d={`M${x - 14} ${y + 0.5} Q${x} ${y - 13} ${x + 14} ${y - 1}`} fill="none" stroke="#2b1d12" strokeWidth="2.6" strokeLinecap="round" />
      <path d={`M${x - 9} ${y + 6} Q${x} ${y + 9} ${x + 9} ${y + 5}`} fill="none" stroke="#2b1d12" strokeOpacity="0.25" strokeWidth="1" />
    </g>
  );
}


export type { Mood };

function Eyes({ mood, lx, ly, rx, ry, color, look, lashes, lid: lidColor = "#c98f6b" }: { mood: Mood; lx: number; ly: number; rx: number; ry: number; color: string; look?: "ahead" | "side"; lashes?: boolean; lid?: string }) {
  if (mood === "laugh" || mood === "emote") {
    return (
      <g fill="none" stroke="#2b1d12" strokeWidth="3.2" strokeLinecap="round">
        <path d={`M${lx - 12} ${ly + 3} Q${lx} ${ly - 10} ${lx + 12} ${ly + 3}`} />
        <path d={`M${rx - 12} ${ry + 3} Q${rx} ${ry - 10} ${rx + 12} ${ry + 3}`} />
      </g>
    );
  }
  const lid = mood === "smug" || mood === "annoyed" || mood === "soft";
  return (
    <g>
      <g transform={mood === "shocked" ? `translate(${lx} ${ly}) scale(1.18) translate(${-lx} ${-ly})` : undefined}>
        <Eye x={lx} y={ly} color={color} look={mood === "shocked" ? "ahead" : look} />
      </g>
      <g transform={mood === "shocked" ? `translate(${rx} ${ry}) scale(1.18) translate(${-rx} ${-ry})` : undefined}>
        <Eye x={rx} y={ry} color={color} look={mood === "shocked" ? "ahead" : look} />
      </g>
      {lid &&
        [
          [lx, ly],
          [rx, ry],
        ].map(([x, y], i) => (
          <path
            key={i}
            d={`M${x - 15} ${y + (mood === "soft" ? -1 : 1)} Q${x} ${y - 14} ${x + 15} ${y + (mood === "soft" ? -1 : 1)} L${x + 15} ${y - 12} L${x - 15} ${y - 12}Z`}
            fill={lidColor}
            opacity="0.95"
            transform={mood === "soft" ? `translate(0 -2)` : undefined}
          />
        ))}
      {lid &&
        [
          [lx, ly],
          [rx, ry],
        ].map(([x, y], i) => <path key={`l${i}`} d={`M${x - 14} ${y + 1} Q${x} ${y - 4} ${x + 14} ${y + 1}`} fill="none" stroke="#2b1d12" strokeWidth="2.6" strokeLinecap="round" />)}
      {lashes && <path d={`M${lx - 13} ${ly - 6} l-5 -4 M${rx + 14} ${ry - 7} l5 -4`} stroke="#2b1d12" strokeWidth="2" strokeLinecap="round" />}
    </g>
  );
}

function Brows({ mood, hero, color }: { mood: Mood; hero: "iniquity" | "arty"; color: string }) {
  const w = hero === "iniquity" ? 5 : 4.5;
  const d: Record<Mood, [string, string]> =
    hero === "iniquity"
      ? {
          neutral: ["M156 186 Q170 170 190 180", "M210 186 Q226 182 244 188"],
          smug: ["M156 182 Q170 164 190 176", "M210 188 Q226 186 244 190"],
          annoyed: ["M156 180 Q172 182 190 190", "M210 190 Q228 182 244 180"],
          laugh: ["M156 182 Q170 170 190 178", "M210 178 Q226 170 244 182"],
          shocked: ["M156 176 Q172 160 190 170", "M210 170 Q228 160 244 176"],
          emote: ["M156 180 Q170 168 190 176", "M210 176 Q226 168 244 180"],
          soft: ["M156 186 Q172 178 190 184", "M210 184 Q228 178 244 186"],
        }
      : {
          neutral: ["M158 188 Q174 178 192 184", "M208 182 Q226 170 244 182"],
          smug: ["M158 190 Q174 186 192 188", "M208 178 Q226 162 244 178"],
          annoyed: ["M158 182 Q176 184 192 192", "M208 192 Q226 184 244 182"],
          laugh: ["M158 184 Q174 174 192 180", "M208 180 Q226 172 244 184"],
          shocked: ["M158 176 Q174 162 192 172", "M208 172 Q226 162 244 176"],
          emote: ["M158 182 Q174 172 192 178", "M208 178 Q226 170 244 182"],
          soft: ["M158 188 Q174 182 192 186", "M208 186 Q226 182 244 188"],
        };
  return (
    <g fill="none" stroke={color} strokeWidth={w} strokeLinecap="round">
      <path d={d[mood][0]} />
      <path d={d[mood][1]} />
    </g>
  );
}

function Mouth({ mood, x, y, color, smirk }: { mood: Mood; x: number; y: number; color: string; smirk?: boolean }) {
  switch (mood) {
    case "laugh":
    case "emote":
      return (
        <g>
          <path d={`M${x - 20} ${y - 4} Q${x} ${y - 2} ${x + 20} ${y - 4} Q${x + 14} ${y + 18} ${x} ${y + 18} Q${x - 14} ${y + 18} ${x - 20} ${y - 4}Z`} fill="#5a1e1e" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
          <path d={`M${x - 16} ${y - 2} Q${x} ${y + 1} ${x + 16} ${y - 2} L${x + 14} ${y + 3} Q${x} ${y + 5} ${x - 14} ${y + 3}Z`} fill="#fbf5e6" />
          <ellipse cx={x} cy={y + 13} rx="8" ry="4" fill="#c0505a" />
        </g>
      );
    case "shocked":
      return <ellipse cx={x} cy={y + 2} rx="8" ry="10" fill="#5a1e1e" stroke={color} strokeWidth="2.5" />;
    case "annoyed":
      return <path d={`M${x - 16} ${y + 4} Q${x} ${y - 2} ${x + 16} ${y + 4}`} fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" />;
    case "smug":
      return (
        <g fill="none" stroke={color} strokeLinecap="round">
          <path d={`M${x - 18} ${y + 2} Q${x + 2} ${y + 8} ${x + 24} ${y - 10}`} strokeWidth="3.2" />
          <path d={`M${x + 22} ${y - 8} q4 -1 6 -5`} strokeWidth="2" />
        </g>
      );
    case "soft":
      return <path d={`M${x - 14} ${y} Q${x} ${y + 8} ${x + 14} ${y}`} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />;
    default:
      return smirk ? (
        <g fill="none" stroke={color} strokeLinecap="round">
          <path d={`M${x - 23} ${y} Q${x - 1} ${y + 8} ${x + 23} ${y - 8}`} strokeWidth="3.2" />
          <path d={`M${x + 21} ${y - 6} q4 -1 6 -5`} strokeWidth="2" />
        </g>
      ) : (
        <g fill="none" stroke={color} strokeLinecap="round">
          <path d={`M${x - 19} ${y} Q${x - 1} ${y + 10} ${x + 19} ${y - 2}`} strokeWidth="3" />
          <path d={`M${x - 21} ${y - 1} q-3 -2 -4 -5`} strokeWidth="2" />
        </g>
      );
  }
}

function Snow({ seed = 1, color = "#fff" }: { seed?: number; color?: string }) {
  const flakes = Array.from({ length: 34 }).map((_, i) => {
    const r = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
    const f = r - Math.floor(r);
    const r2 = Math.sin(i * 4.1414 + seed * 3.7) * 9631.123;
    const g = r2 - Math.floor(r2);
    return { x: 30 + f * 340, y: 20 + g * 470, s: 0.8 + ((f * 7) % 1) * 2.2 };
  });
  return (
    <g fill={color}>
      {flakes.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.s} opacity={0.4 + (p.s / 3) * 0.5} />
      ))}
    </g>
  );
}

function ArchFrame({ id }: { id: string }) {
  return (
    <g>
      <path d="M30 500 V180 A170 170 0 0 1 370 180 V500" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="10" />
      <path d="M42 500 V182 A158 158 0 0 1 358 182 V500" fill="none" stroke="#2b1d12" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M22 500 V178 A178 178 0 0 1 378 178 V500" fill="none" stroke="#7d5f1f" strokeWidth="2" />
      <circle cx="200" cy="10" r="9" fill={`url(#${id}-gold)`} stroke="#2b1d12" strokeWidth="1.5" />
      <path d="M186 12 q14 -18 28 0" fill="none" stroke="#7d5f1f" strokeWidth="2" />
    </g>
  );
}

/* ====================================================================== */

export function IniquityPortrait({ className, crop = false, mood = "neutral", ...rest }: { className?: string; crop?: boolean; mood?: Mood } & React.SVGProps<SVGSVGElement>) {
  const L = INIQUITY_LOOK;
  const id = "ini";
  return (
    <svg
      viewBox={crop ? "112 100 176 176" : "0 0 400 500"}
      className={className}
      {...rest}
      role="img"
      aria-label="Portrait of Iniquity: a grinning bard with a spiky auburn crop, shaved sides and a ginger-grey goatee, in a red sleeveless hooded jerkin with tattoos down one arm, a maple-leaf brooch and a lute over his shoulder, framed by a snowy northern night with aurora."
    >
      <Defs id={id} look={L} sky={["#0c1526", "#1c2f4f", "#2f5f5c"]} />
      <g clipPath={`url(#${id}-arch)`}>
        <rect width="400" height="500" fill={`url(#${id}-sky)`} />
        {/* aurora */}
        <path className="aurora" d="M20 150 C90 90 140 170 210 110 S330 80 390 130 L390 175 C320 130 270 190 200 160 S80 150 20 200Z" fill="#5e9e96" opacity="0.45" />
        <path className="aurora" style={{ animationDelay: "-5s" }} d="M20 120 C110 70 170 130 240 90 S350 60 390 90 L390 120 C330 95 270 140 210 125 S90 110 20 150Z" fill="#9fd0c6" opacity="0.25" />
        {/* stars */}
        {[[70, 60], [120, 40], [300, 50], [340, 100], [260, 30], [90, 110], [180, 50]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 2 ? 1.4 : 2} fill="#fff6d5" className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
        ))}
        {/* distant peaks and pines */}
        <path d="M0 330 L70 250 L120 300 L180 230 L240 300 L300 240 L400 320 V500 H0Z" fill="#2a4268" opacity="0.6" />
        <path d="M60 262 L70 250 L82 264 L74 262 L70 268Z M172 240 L180 230 L190 244 L181 241Z M292 250 L300 240 L310 252 L301 250Z" fill="#f7fbff" opacity="0.8" />
        {Array.from({ length: 12 }).map((_, i) => {
          const x = i * 36 - 6;
          const h = 60 + ((i * 37) % 40);
          return (
            <g key={i}>
              <path d={`M${x} 360 L${x + 16} ${360 - h} L${x + 32} 360Z`} fill="#12261b" />
              <path d={`M${x + 9} ${360 - h * 0.6} L${x + 16} ${360 - h} L${x + 23} ${360 - h * 0.6} L${x + 16} ${360 - h * 0.7}Z`} fill="#f7fbff" opacity="0.7" />
            </g>
          );
        })}
        <Snow seed={2} />

        {/* ---- Lute behind shoulder ---- */}
        <g transform="rotate(24 300 330)">
          <rect x="292" y="150" width="16" height="190" rx="3" fill="#5c3a1c" stroke="#2b1d12" strokeWidth="2" />
          <rect x="286" y="132" width="28" height="30" rx="5" fill="#4a2a10" stroke="#2b1d12" strokeWidth="2" />
          {[140, 150].map((y) => (
            <g key={y}>
              <circle cx="284" cy={y} r="3.5" fill="#c9a24a" />
              <circle cx="316" cy={y} r="3.5" fill="#c9a24a" />
            </g>
          ))}
          {[296, 300, 304].map((x) => (
            <path key={x} d={`M${x} 162 V340`} stroke="#f5e4b3" strokeWidth="0.8" />
          ))}
        </g>

        {/* ---- Arms (sleeveless jerkin, so: bare arms; tattoos on his left) ---- */}
        <path d="M114 344 C86 360 70 420 64 500 L128 500 C130 440 134 400 144 372Z" fill={`url(#${id}-face)`} stroke={L.skinShade} strokeWidth="2" />
        <path d="M286 344 C314 360 330 420 336 500 L272 500 C270 440 266 400 256 372Z" fill={`url(#${id}-face)`} stroke={L.skinShade} strokeWidth="2" />
        <path d="M120 360 C104 390 96 430 92 500" fill="none" stroke={L.skinShade} strokeOpacity="0.5" strokeWidth="3" />
        <g fill="none" stroke="#2c4a5a" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
          <path d="M98 384 c12 -8 26 2 18 14 c-6 8 -18 2 -12 -6 c4 -4 8 -2 7 1" />
          <path d="M88 420 c16 -6 32 6 22 20 c-8 10 -24 2 -16 -8 c5 -5 11 -2 9 2" />
          <path d="M110 372 q10 18 0 36 q-8 14 4 28" />
          <path d="M80 462 q24 10 50 -2" strokeWidth="3.2" />
          <path d="M80 472 q24 10 50 -2" strokeWidth="1.6" />
          <path d="M84 452 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8" strokeWidth="1.6" />
        </g>
        {/* ---- Red hooded jerkin ---- */}
        <path d="M116 346 C150 330 176 326 200 326 C224 326 250 330 284 346 C270 390 266 450 274 500 L126 500 C134 450 130 390 116 346Z" fill={`url(#${id}-cloak)`} stroke="#3d1014" strokeWidth="2" />
        <path d="M116 346 C130 390 134 450 126 500 M284 346 C270 390 266 450 274 500" fill="none" stroke={L.cloakLining} strokeWidth="3" />
        {/* V neck & laces */}
        <path d="M174 330 L200 394 L226 330 C214 326 186 326 174 330Z" fill={L.skinShade} />
        <path d="M174 330 L200 394 L226 330" fill="none" stroke={L.cloakLining} strokeWidth="2.5" />
        <path d="M188 350 L212 360 M212 350 L188 360 M192 368 L208 376 M208 368 L192 376" stroke="#2b1d12" strokeWidth="1.6" />
        {/* belt & lute strap */}
        <path d="M128 470 Q200 482 272 470 L272 486 Q200 498 128 486Z" fill="#4a2a10" stroke="#2b1d12" strokeWidth="1.5" />
        <rect x="190" y="470" width="20" height="18" rx="2" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3" />
        <path d="M150 340 L276 470" stroke="#5c3a1c" strokeWidth="9" />
        <path d="M150 340 L276 470" stroke="#c9a24a" strokeWidth="1.2" strokeDasharray="5 7" />
        <path d="M150 420 C160 450 160 480 156 500 M250 420 C240 450 242 480 246 500" fill="none" stroke="#3d1014" strokeOpacity="0.5" strokeWidth="3" />
        {/* hood, down and bunched around the shoulders */}
        <path d="M128 344 C116 312 150 288 200 292 C250 288 284 312 272 344 C252 330 228 322 200 322 C172 322 148 330 128 344Z" fill={L.cloakLight} stroke="#3d1014" strokeWidth="2" />
        <path d="M146 330 C160 312 180 306 200 306 C220 306 240 312 254 330" fill="none" stroke="#3d1014" strokeOpacity="0.55" strokeWidth="3" />
        {/* maple brooch pinning the hood */}
        <g transform="translate(140 336) scale(0.5)">
          <circle cx="32" cy="32" r="28" fill={`url(#${id}-gold)`} stroke="#2b1d12" strokeWidth="2" />
          <path d="M32 10 l4 9 l6 -3 l-2 11 l8 -5 l-2 6 l7 2 l-7 6 l2 5 l-11 -2 l1 10 h-4 l1 -10 l-11 2 l2 -5 l-7 -6 l7 -2 l-2 -6 l8 5 l-2 -11 l6 3z" fill="#8c3a46" stroke="#3d141c" strokeWidth="1.2" />
        </g>

        {/* ---- Neck & head ---- */}
        <path d="M176 262 L176 306 C190 318 210 318 224 306 L224 262Z" fill={L.skinShade} />
        {/* ears */}
        <ellipse cx="141" cy="212" rx="9" ry="15" fill={L.skinShade} />
        <ellipse cx="259" cy="212" rx="9" ry="15" fill={L.skinShade} />
        {/* face, a touch squarer in the jaw */}
        <path d="M142 194 C142 134 258 134 258 194 C258 250 240 284 200 290 C160 284 142 250 142 194Z" fill={`url(#${id}-face)`} />
        {/* shaved sides (stubbly) */}
        <g fill={L.hair} opacity="0.38">
          <path d="M141 204 C138 172 146 152 162 142 L168 168 C156 176 150 190 148 208Z" />
          <path d="M259 204 C262 172 254 152 238 142 L232 168 C244 176 250 190 252 208Z" />
        </g>
        {/* jaw stubble & goatee (ginger with grey) */}
        <path d="M148 236 C156 274 180 288 200 290 C220 288 244 274 252 236 C244 262 224 278 200 280 C176 278 156 262 148 236Z" fill={L.beard} opacity="0.4" />
        {Array.from({ length: 26 }).map((_, i) => {
          const t = i / 25;
          const x = 154 + t * 92;
          const y = 246 + Math.sin(t * Math.PI) * 30 + ((i * 7) % 5);
          return <circle key={i} cx={x} cy={y} r="1" fill={L.beard} opacity="0.7" />;
        })}
        <path d="M180 250 C188 240 218 240 226 250 C218 247 210 246 203 248 C196 246 188 247 180 250Z" fill={L.beard} />
        <path d="M186 268 Q203 276 220 268 L224 284 Q214 298 203 299 Q192 298 182 284Z" fill={L.beard} />
        <path d="M196 280 q7 12 14 0 M190 284 q4 6 6 9 M216 284 q-4 6 -6 9" fill="none" stroke={L.beardGrey} strokeWidth="2" strokeLinecap="round" />
        {/* short spiky auburn top */}
        <path
          d="M146 184 C144 152 156 134 170 128 L166 106 L184 120 L188 94 L204 116 L214 92 L222 118 L240 102 L238 128 C252 138 258 158 254 184 C246 166 234 158 220 156 C206 152 190 152 176 156 C162 160 152 170 146 184Z"
          fill={L.hair}
          stroke="#5a2414"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M172 150 L178 124 M190 146 L192 108 M206 146 L212 104 M222 150 L234 116 M162 162 L166 140" fill="none" stroke={L.hairLight} strokeWidth="3" strokeLinecap="round" />
        <Brows mood={mood} hero="iniquity" color={L.hair} />
        <Eyes mood={mood} lx={174} ly={204} rx={226} ry={206} color={L.eyes} look="side" lid={L.skinShade} />
        {/* nose */}
        <path d="M202 212 Q198 232 191 238 Q200 245 210 239" fill="none" stroke={L.skinShade} strokeWidth="2.5" strokeLinecap="round" />
        {/* cheeks */}
        <ellipse cx="166" cy="232" rx="12" ry="7" fill="#d97a6a" opacity="0.3" />
        <ellipse cx="236" cy="232" rx="12" ry="7" fill="#d97a6a" opacity="0.3" />
        <Mouth mood={mood} x={203} y={258} color="#6b3324" smirk />
      </g>
      <ArchFrame id={id} />
    </svg>
  );
}

/* ====================================================================== */

export function ArtyPortrait({ className, crop = false, mood = "neutral", ...rest }: { className?: string; crop?: boolean; mood?: Mood } & React.SVGProps<SVGSVGElement>) {
  const L = ARTY_LOOK;
  const id = "art";
  return (
    <svg
      viewBox={crop ? "112 100 176 176" : "0 0 400 500"}
      className={className}
      {...rest}
      role="img"
      aria-label="Portrait of Arty: a freckled, smiling ranger with long wavy brown hair fading to caramel, in a forest-green cloak with a protea brooch and a little sunbird on her shoulder, framed by a warm southern summer sky and a flat-topped mountain."
    >
      <Defs id={id} look={L} sky={["#2a4268", "#c9805a", "#ead08c"]} />
      <g clipPath={`url(#${id}-arch)`}>
        <rect width="400" height="500" fill={`url(#${id}-sky)`} />
        {/* sun */}
        <circle cx="300" cy="250" r="70" fill={`url(#${id}-glow)`} />
        <circle cx="300" cy="250" r="34" fill="#f5e4b3" opacity="0.9" />
        {/* stars fading into dusk */}
        {[[80, 60], [140, 36], [250, 44], [330, 80], [60, 120]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="#fff6d5" className="twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
        ))}
        {/* table mountain */}
        <path d="M0 330 L40 300 L70 250 L250 246 L280 280 L320 270 L400 320 V500 H0Z" fill="#6e2a35" opacity="0.55" />
        <path d="M70 250 C120 236 200 236 250 246 C210 240 120 242 70 250Z" fill="#fbf5e6" opacity="0.8" />
        {/* savanna & acacia */}
        <path d="M0 360 C80 340 160 350 220 344 C300 338 360 350 400 346 V500 H0Z" fill="#a07c2e" opacity="0.7" />
        <g fill="#2b1d12" opacity="0.85">
          <path d="M58 360 v-40 M58 322 l-12 -12 M58 330 l14 -14" stroke="#2b1d12" strokeWidth="3" />
          <ellipse cx="58" cy="306" rx="34" ry="8" />
          <path d="M344 352 v-30" stroke="#2b1d12" strokeWidth="2.5" />
          <ellipse cx="344" cy="318" rx="24" ry="6" />
        </g>
        {/* birds */}
        <path d="M110 120 q6 -6 12 0 q6 -6 12 0 M150 96 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#2b1d12" strokeWidth="1.8" />

        {/* ---- Quiver behind shoulder ---- */}
        <g transform="rotate(-22 90 330)">
          <rect x="74" y="170" width="34" height="170" rx="8" fill="#6b4416" stroke="#2b1d12" strokeWidth="2" />
          <path d="M74 200 h34 M74 300 h34" stroke="#c9a24a" strokeWidth="3" />
          {[80, 90, 100].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 172 V130`} stroke="#4a3624" strokeWidth="2" />
              <path d={`M${x - 5} ${140 - i * 4} l5 -18 l5 18z`} fill={i === 1 ? "#5e9e96" : "#f6eedb"} stroke="#2b1d12" strokeWidth="1" />
            </g>
          ))}
        </g>

        {/* ---- Cloak body ---- */}
        <path d="M30 500 C40 390 110 330 200 322 C290 330 360 390 370 500Z" fill={`url(#${id}-cloak)`} stroke="#12261b" strokeWidth="2" />
        <path d="M150 340 L200 450 L250 340 C232 332 168 332 150 340Z" fill="#6e2a35" />
        <path d="M150 340 L200 450 L250 340" fill="none" stroke={L.cloakLining} strokeWidth="3" />
        {/* leather strap */}
        <path d="M110 360 L290 470" stroke="#6b4416" strokeWidth="14" />
        <path d="M110 360 L290 470" stroke="#c9a24a" strokeWidth="2" strokeDasharray="6 8" />
        <path d="M80 500 C90 440 110 400 140 370" fill="none" stroke="#12261b" strokeOpacity="0.6" strokeWidth="3" />
        <path d="M320 500 C312 440 292 400 262 372" fill="none" stroke="#12261b" strokeOpacity="0.6" strokeWidth="3" />
        {/* cape clasp collar */}
        <path d="M110 362 C140 340 170 336 200 336 C230 336 260 340 290 362 C260 356 230 352 200 354 C170 352 140 356 110 362Z" fill={L.cloakLining} />
        {/* teal scarf */}
        <path d="M162 302 C172 330 228 330 238 302 L244 318 C228 346 172 346 156 318Z" fill={L.scarf} stroke="#1d3d3a" strokeWidth="1.5" />
        {/* protea brooch */}
        <g transform="translate(178 384) scale(0.7)">
          <circle cx="32" cy="32" r="26" fill={`url(#${id}-gold)`} stroke="#2b1d12" strokeWidth="2" />
          {Array.from({ length: 9 }).map((_, i) => {
            const a = -Math.PI + (i / 8) * Math.PI;
            return <path key={i} d={`M32 38 L${32 + Math.cos(a) * 17} ${38 + Math.sin(a) * 19}`} stroke="#a8505b" strokeWidth="5" strokeLinecap="round" />;
          })}
          <ellipse cx="32" cy="34" rx="7" ry="8" fill="#f0c2c8" stroke="#8c3a46" strokeWidth="1" />
        </g>

        {/* ---- Neck & head ---- */}
        <path d="M178 262 L178 306 C190 316 210 316 222 306 L222 262Z" fill={L.skinShade} />
        {/* hood (down, draped behind) */}
        <path d="M100 300 C90 220 120 120 200 112 C280 120 310 220 300 300 C280 290 260 284 240 284 L160 284 C140 284 120 290 100 300Z" fill={`url(#${id}-cloak)`} stroke="#12261b" strokeWidth="2" />
        {/* long, voluminous waves (behind the face) */}
        <path d="M200 104 C138 104 108 150 114 212 C116 252 100 282 98 322 C96 362 108 398 132 412 C150 420 170 406 166 384 C162 360 176 340 170 314 C166 292 158 272 158 252 L242 252 C242 272 234 292 230 314 C224 340 238 360 234 384 C230 406 250 420 268 412 C292 398 304 362 302 322 C300 282 284 252 286 212 C292 150 262 104 200 104Z" fill={`url(#${id}-hair)`} />
        {/* ears */}
        <ellipse cx="143" cy="214" rx="8" ry="14" fill={L.skinShade} />
        <ellipse cx="257" cy="214" rx="8" ry="14" fill={L.skinShade} />
        <circle cx="145" cy="230" r="3" fill="#c9a24a" />
        {/* face */}
        <path d="M144 198 C144 140 256 140 256 198 C256 250 234 284 200 288 C166 284 144 250 144 198Z" fill={`url(#${id}-face)`} />
        {/* side-swept fringe */}
        <path d="M142 204 C134 150 170 120 206 122 C240 124 266 150 262 196 C252 170 236 156 214 152 C196 150 178 160 164 176 C156 186 148 196 142 204Z" fill={L.hair} />
        <path d="M168 168 C184 150 210 140 238 150" fill="none" stroke={L.hairLight} strokeWidth="3" strokeLinecap="round" />
        {/* front locks tumbling over the shoulders, caramel at the ends */}
        <path d="M146 200 C130 240 138 270 126 300 C114 330 118 370 136 398 C146 410 160 404 158 390 C150 366 160 344 156 318 C152 292 160 262 158 236 C156 222 152 210 146 200Z" fill={`url(#${id}-hair)`} stroke="#2b1d12" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M254 200 C270 240 262 270 274 300 C286 330 282 370 264 398 C254 410 240 404 242 390 C250 366 240 344 244 318 C248 292 240 262 242 236 C244 222 248 210 254 200Z" fill={`url(#${id}-hair)`} stroke="#2b1d12" strokeOpacity="0.35" strokeWidth="1" />
        <g fill="none" strokeLinecap="round" strokeWidth="2.4">
          <path d="M142 236 C134 266 146 284 134 312 C124 336 132 362 142 384" stroke={L.hairLight} />
          <path d="M258 236 C266 266 254 284 266 312 C276 336 268 362 258 384" stroke={L.hairLight} />
          <path d="M120 300 C110 330 116 360 126 388" stroke={L.hairEnd} opacity="0.8" />
          <path d="M280 300 C290 330 284 360 274 388" stroke={L.hairEnd} opacity="0.8" />
        </g>
        <Brows mood={mood} hero="arty" color={L.hair} />
        <Eyes mood={mood} lx={176} ly={206} rx={226} ry={205} color={L.eyes} lashes lid={L.skinShade} />
        {/* nose */}
        <path d="M201 214 Q198 232 193 237 Q201 243 208 238" fill="none" stroke={L.skinShade} strokeWidth="2.4" strokeLinecap="round" />
        {/* freckles */}
        {[[168, 228], [174, 232], [180, 228], [222, 230], [228, 226], [232, 232]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.3" fill="#8a5a3a" opacity="0.55" />
        ))}
        <ellipse cx="168" cy="240" rx="12" ry="7" fill="#d97a6a" opacity="0.25" />
        <ellipse cx="234" cy="240" rx="12" ry="7" fill="#d97a6a" opacity="0.25" />
        <Mouth mood={mood} x={201} y={258} color="#7a3328" />
        {/* feather hair clip */}
        <g transform="translate(230 136) rotate(30)">
          <path d="M0 0 c10 -12 26 -14 36 -10 c-8 8 -22 12 -36 10z" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="1" />
          <path d="M0 0 l36 -10" stroke="#7d5f1f" strokeWidth="1" />
        </g>

        {/* ---- Sunbird on shoulder ---- */}
        <g transform="translate(96 330)"><g className="bob">
          <path d="M0 18 c0 -14 14 -22 28 -18 c10 3 14 12 12 20 c-6 8 -30 10 -40 -2z" fill="#336b4a" stroke="#12261b" strokeWidth="1.2" />
          <path d="M6 20 c8 2 20 2 30 -2 c-2 8 -14 12 -24 10z" fill="#8c3a46" />
          <path d="M-14 26 l16 -6 l-2 8z" fill="#1b3a29" />
          <circle cx="30" cy="4" r="9" fill="#3f7f7a" stroke="#12261b" strokeWidth="1.2" />
          <circle cx="33" cy="2" r="2" fill="#120c08" />
          <circle cx="33.7" cy="1.3" r="0.7" fill="#fff" />
          <path d="M38 5 q12 4 18 14 q-10 -4 -18 -8z" fill="#2b1d12" />
          <path d="M14 30 v8 M22 30 v8" stroke="#2b1d12" strokeWidth="1.5" />
        </g></g>
      </g>
      <ArchFrame id={id} />
    </svg>
  );
}
