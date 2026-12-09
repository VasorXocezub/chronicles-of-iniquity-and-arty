import type React from "react";
/**
 * Hand-built layered SVG portraits for the two heroes.
 * Want them to look more like the real people? Tweak the palettes below
 * (skin, hair, eyes, cloak) — every shape uses these values.
 */

export const INIQUITY_LOOK = {
  skin: "#e8b995",
  skinShade: "#c98f6b",
  hair: "#3b2a1e",
  hairLight: "#5c4330",
  eyes: "#4a7a8c",
  cloak: "#1c2f4f",
  cloakLight: "#2a4268",
  cloakLining: "#3f7f7a",
  scarf: "#8c3a46",
};

export const ARTY_LOOK = {
  skin: "#dba98a",
  skinShade: "#b98166",
  hair: "#5a2a1c",
  hairLight: "#83402a",
  eyes: "#5a7a3a",
  cloak: "#1b3a29",
  cloakLight: "#2d5a3d",
  cloakLining: "#c9a24a",
  scarf: "#3f7f7a",
};

type Look = typeof INIQUITY_LOOK;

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

export function IniquityPortrait({ className, crop = false, ...rest }: { className?: string; crop?: boolean } & React.SVGProps<SVGSVGElement>) {
  const L = INIQUITY_LOOK;
  const id = "ini";
  return (
    <svg
      viewBox={crop ? "112 92 176 176" : "0 0 400 500"}
      className={className}
      {...rest}
      role="img"
      aria-label="Portrait of Iniquity: a grinning hooded adventurer in a midnight-blue cloak with a fur collar, a maple-leaf brooch and a lute over his shoulder, framed by a snowy northern night with aurora."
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

        {/* ---- Cloak body ---- */}
        <path d="M30 500 C40 390 110 330 200 322 C290 330 360 390 370 500Z" fill={`url(#${id}-cloak)`} stroke="#0c1526" strokeWidth="2" />
        <path d="M150 340 L200 440 L250 340 C232 332 168 332 150 340Z" fill="#13213a" />
        <path d="M168 336 L200 404 L232 336" fill="none" stroke={L.cloakLining} strokeWidth="3" />
        {/* tunic laces */}
        <path d="M190 360 L210 370 M210 360 L190 370 M192 378 L208 388 M208 378 L192 388" stroke="#c9a24a" strokeWidth="1.5" />
        {/* fold shading */}
        <path d="M80 500 C90 440 110 400 140 370" fill="none" stroke="#0c1526" strokeOpacity="0.6" strokeWidth="3" />
        <path d="M320 500 C312 440 292 400 262 372" fill="none" stroke="#0c1526" strokeOpacity="0.6" strokeWidth="3" />
        {/* fur collar */}
        <path
          d="M92 368 q10 -14 20 -6 q6 -16 20 -8 q8 -14 22 -6 q10 -10 22 -2 q12 -8 24 0 q12 -8 24 2 q12 -8 22 6 q14 -8 20 8 q12 -6 20 8 q-12 18 -30 10 q-12 12 -28 2 q-14 10 -28 0 q-14 10 -28 0 q-14 10 -28 0 q-16 10 -28 -2 q-18 8 -30 -12Z"
          fill="#efe2c2"
          stroke="#a08b6a"
          strokeWidth="1.5"
        />
        {/* scarf */}
        <path d="M160 300 C170 330 230 330 240 300 L246 318 C230 350 170 350 154 318Z" fill={L.scarf} stroke="#3d141c" strokeWidth="1.5" />
        <path d="M222 330 l18 60 l-16 4 l-14 -56z" fill={L.scarf} stroke="#3d141c" strokeWidth="1.5" />
        <path d="M226 382 h16 M228 390 l-2 8 M234 389 l-1 9 M240 388 l1 8" stroke="#3d141c" strokeWidth="1.2" />
        {/* maple brooch */}
        <g transform="translate(130 392) scale(0.55)">
          <circle cx="32" cy="32" r="28" fill={`url(#${id}-gold)`} stroke="#2b1d12" strokeWidth="2" />
          <path d="M32 10 l4 9 l6 -3 l-2 11 l8 -5 l-2 6 l7 2 l-7 6 l2 5 l-11 -2 l1 10 h-4 l1 -10 l-11 2 l2 -5 l-7 -6 l7 -2 l-2 -6 l8 5 l-2 -11 l6 3z" fill="#8c3a46" stroke="#3d141c" strokeWidth="1.2" />
        </g>

        {/* ---- Neck & head ---- */}
        <path d="M176 262 L176 306 C190 318 210 318 224 306 L224 262Z" fill={L.skinShade} />
        {/* hood back */}
        <path d="M112 230 C100 120 160 64 200 64 C240 64 300 120 288 230 C296 280 316 310 340 330 C300 316 270 300 250 282 L150 282 C130 300 100 316 60 330 C84 310 104 280 112 230Z" fill={`url(#${id}-cloak)`} stroke="#0c1526" strokeWidth="2" />
        <path d="M134 220 C128 140 168 100 200 100 C232 100 272 140 266 220 C266 250 250 276 200 282 C150 276 134 250 134 220Z" fill="#0c1526" />
        {/* ears */}
        <ellipse cx="141" cy="212" rx="9" ry="15" fill={L.skinShade} />
        <ellipse cx="259" cy="212" rx="9" ry="15" fill={L.skinShade} />
        {/* face */}
        <path d="M142 196 C142 136 258 136 258 196 C258 252 236 286 200 290 C164 286 142 252 142 196Z" fill={`url(#${id}-face)`} />
        {/* jaw shadow & stubble */}
        <path d="M150 240 C160 276 182 288 200 290 C218 288 240 276 250 240 C240 262 222 276 200 278 C178 276 160 262 150 240Z" fill={L.hair} opacity="0.18" />
        {/* hair fringe */}
        <path
          d="M140 196 C136 150 162 122 200 122 C240 122 266 150 260 198 C254 178 246 166 236 160 C238 172 232 178 226 180 C226 168 216 158 204 156 C206 168 198 174 188 176 C192 164 184 156 176 156 C172 168 160 176 150 180 C154 170 150 164 146 166 C142 176 142 186 140 196Z"
          fill={L.hair}
        />
        <path d="M176 156 C182 144 196 138 212 140 M222 150 C232 150 242 158 246 168" fill="none" stroke={L.hairLight} strokeWidth="3" strokeLinecap="round" />
        {/* brows: one cheekily raised */}
        <path d="M156 186 Q170 170 190 180" fill="none" stroke={L.hair} strokeWidth="5" strokeLinecap="round" />
        <path d="M210 186 Q226 182 244 188" fill="none" stroke={L.hair} strokeWidth="5" strokeLinecap="round" />
        <Eye x={174} y={204} color={L.eyes} look="side" />
        <Eye x={226} y={206} color={L.eyes} look="side" />
        {/* nose */}
        <path d="M202 212 Q198 232 191 238 Q200 245 210 239" fill="none" stroke={L.skinShade} strokeWidth="2.5" strokeLinecap="round" />
        {/* cheeks */}
        <ellipse cx="166" cy="236" rx="12" ry="7" fill="#d97a6a" opacity="0.25" />
        <ellipse cx="236" cy="236" rx="12" ry="7" fill="#d97a6a" opacity="0.25" />
        {/* smirk */}
        <path d="M180 258 Q202 266 226 250" fill="none" stroke="#6b3324" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M224 252 q4 -1 6 -5" fill="none" stroke="#6b3324" strokeWidth="2" strokeLinecap="round" />
        <path d="M190 263 Q204 268 216 262" fill="none" stroke="#fbf5e6" strokeOpacity="0.4" strokeWidth="1.5" />
        {/* hood rim highlight */}
        <path d="M128 230 C120 140 168 96 200 96 C232 96 280 140 272 230" fill="none" stroke={L.cloakLining} strokeWidth="4" opacity="0.9" />
        {/* hood snow */}
        <path d="M150 86 q20 -18 50 -20 q30 2 50 20 q-14 -4 -22 2 q-10 -8 -26 -4 q-14 -6 -26 2 q-10 -6 -26 0Z" fill="#f7fbff" opacity="0.9" />
      </g>
      <ArchFrame id={id} />
    </svg>
  );
}

/* ====================================================================== */

export function ArtyPortrait({ className, crop = false, ...rest }: { className?: string; crop?: boolean } & React.SVGProps<SVGSVGElement>) {
  const L = ARTY_LOOK;
  const id = "art";
  return (
    <svg
      viewBox={crop ? "112 92 176 176" : "0 0 400 500"}
      className={className}
      {...rest}
      role="img"
      aria-label="Portrait of Arty: a sharp-eyed ranger in a forest-green cloak, auburn braid tied with feathers, a protea brooch and a little sunbird on her shoulder, framed by a warm southern summer sky and a flat-topped mountain."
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
        <g transform="translate(244 366) scale(0.7)">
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
        {/* back hair volume */}
        <path d="M136 220 C120 140 160 108 200 108 C244 108 282 140 266 222 C262 250 254 268 246 280 L154 280 C146 266 138 248 136 220Z" fill={L.hair} />
        {/* ears */}
        <ellipse cx="143" cy="214" rx="8" ry="14" fill={L.skinShade} />
        <ellipse cx="257" cy="214" rx="8" ry="14" fill={L.skinShade} />
        <circle cx="145" cy="230" r="3" fill="#c9a24a" />
        {/* face */}
        <path d="M144 198 C144 140 256 140 256 198 C256 250 234 284 200 288 C166 284 144 250 144 198Z" fill={`url(#${id}-face)`} />
        {/* side-swept fringe */}
        <path d="M142 204 C134 150 170 120 206 122 C240 124 266 150 262 196 C252 170 236 156 214 152 C196 150 178 160 164 176 C156 186 148 196 142 204Z" fill={L.hair} />
        <path d="M168 168 C184 150 210 140 238 150" fill="none" stroke={L.hairLight} strokeWidth="3" strokeLinecap="round" />
        {/* braid over shoulder */}
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse key={i} cx={262 + i * 3} cy={250 + i * 20} rx="13" ry="12" fill={i % 2 ? L.hair : L.hairLight} stroke="#2b1d12" strokeWidth="1" />
          ))}
          <path d="M276 360 l-4 24 l10 -2z" fill={L.hair} />
          <rect x="268" y="356" width="16" height="6" rx="2" fill="#c9a24a" />
          {/* feathers tied to braid */}
          <path d="M280 362 c18 10 22 28 18 44 c-10 -10 -18 -26 -18 -44z" fill="#5e9e96" stroke="#2f5f5c" strokeWidth="1" />
          <path d="M276 362 c6 16 4 32 -4 44 c-4 -14 -2 -30 4 -44z" fill="#fbf5e6" stroke="#a08b6a" strokeWidth="1" />
        </g>
        {/* brows: knowing, one arched */}
        <path d="M158 188 Q174 178 192 184" fill="none" stroke={L.hair} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M208 182 Q226 170 244 182" fill="none" stroke={L.hair} strokeWidth="4.5" strokeLinecap="round" />
        <Eye x={176} y={206} color={L.eyes} />
        <Eye x={226} y={205} color={L.eyes} />
        {/* lashes */}
        <path d="M163 200 l-5 -4 M240 199 l5 -4" stroke="#2b1d12" strokeWidth="2" strokeLinecap="round" />
        {/* nose */}
        <path d="M201 214 Q198 232 193 237 Q201 243 208 238" fill="none" stroke={L.skinShade} strokeWidth="2.4" strokeLinecap="round" />
        {/* freckles */}
        {[[168, 228], [174, 232], [180, 228], [222, 230], [228, 226], [232, 232]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.3" fill="#8a5a3a" opacity="0.55" />
        ))}
        <ellipse cx="168" cy="240" rx="12" ry="7" fill="#d97a6a" opacity="0.25" />
        <ellipse cx="234" cy="240" rx="12" ry="7" fill="#d97a6a" opacity="0.25" />
        {/* knowing half-smile */}
        <path d="M182 258 Q200 268 220 256" fill="none" stroke="#7a3328" strokeWidth="3" strokeLinecap="round" />
        <path d="M180 257 q-3 -2 -4 -5" fill="none" stroke="#7a3328" strokeWidth="2" strokeLinecap="round" />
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
