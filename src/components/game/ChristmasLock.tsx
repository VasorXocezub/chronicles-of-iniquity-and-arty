"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { Butterfly } from "@/components/art/Butterfly";
import { Goose } from "@/components/art/Creatures";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { sound } from "@/lib/audio";
import { exitPreview, hasEarlyUnlock, rememberPreview, tryEarlyUnlock, unlockTime } from "@/lib/preview";

type Gate = "checking" | "locked" | "open";

const HONKS = [
  "HONK. (Translation: not yet.)",
  "Sir Honksworth has been bribed with bread. He is not moving.",
  "HONK HONK. (He says Arty already stole the key.)",
  "The goose stares at you. You feel judged.",
];

export function ChristmasLock({ children }: { children: ReactNode }) {
  const [gate, setGate] = useState<Gate>("checking");
  const [now, setNow] = useState(0);
  const [previewing, setPreviewing] = useState(false);

  useEffect(() => {
    const preview = rememberPreview();
    const tick = () => {
      const t = Date.now();
      setNow(t);
      if (preview || hasEarlyUnlock() || t >= unlockTime()) {
        setPreviewing(preview && t < unlockTime());
        setGate("open");
        return true;
      }
      setGate("locked");
      return false;
    };
    if (tick()) return;
    const id = window.setInterval(() => {
      if (tick()) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (gate === "locked") return <LockedCover now={now} onUnlock={() => setGate("open")} />;
  // While checking (server render and first paint) the page is rendered but hidden, so routes still prerender
  // and the tree doesn't remount when it opens.
  return (
    <>
      {gate === "checking" && <div className="fixed inset-0 z-[100] bg-midnight-950" aria-busy="true" />}
      <div style={{ display: gate === "open" ? "contents" : "none" }}>{children}</div>
      {previewing && (
        <button
          type="button"
          onClick={() => {
            exitPreview();
            window.location.href = "/";
          }}
          className="fixed bottom-2 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-teal-300/60 bg-midnight-950/90 px-3 py-1 font-heading text-[10px] uppercase tracking-[0.2em] text-teal-200"
        >
          Preview mode (lock skipped) · Exit
        </button>
      )}
    </>
  );
}

function LockedCover({ now, onUnlock }: { now: number; onUnlock: () => void }) {
  const [honk, setHonk] = useState(-1);
  const [askPw, setAskPw] = useState(false);
  const [pw, setPw] = useState("");
  const [wrong, setWrong] = useState(0);
  const left = Math.max(0, unlockTime() - now);
  const parts = [
    { label: "Days", v: Math.floor(left / 86_400_000) },
    { label: "Hours", v: Math.floor(left / 3_600_000) % 24 },
    { label: "Minutes", v: Math.floor(left / 60_000) % 60 },
    { label: "Seconds", v: Math.floor(left / 1000) % 60 },
  ];

  return (
    <div className="relative grid min-h-dvh grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_top,#1c2f4f_0%,#0c1526_45%,#070d18_100%)] px-4 py-10 text-center">
      <Atmosphere snow={160} motes={14} />
      <div className="relative w-full max-w-md">
        <motion.div initial={{ opacity: 0, y: 16, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.2, ease: "easeOut" }}>
          <svg viewBox="0 0 400 520" className="mx-auto w-full max-w-[340px] drop-shadow-[0_24px_40px_rgba(0,0,0,.6)]" role="img" aria-label="A leather storybook, chained shut with a golden padlock, guarded by a goose in a scarf">
            <defs>
              <linearGradient id="lk-leather" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7a2c38" />
                <stop offset="0.55" stopColor="#561d28" />
                <stop offset="1" stopColor="#3d141c" />
              </linearGradient>
              <linearGradient id="lk-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f5e4b3" />
                <stop offset="0.5" stopColor="#c9a24a" />
                <stop offset="1" stopColor="#7d5f1f" />
              </linearGradient>
              <radialGradient id="lk-glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
                <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* pages and spine */}
            <rect x="40" y="26" width="336" height="470" rx="10" fill="#efe2c2" />
            <path d="M48 32 H372 M48 40 H372" stroke="#cdbb93" strokeWidth="1.5" />
            <rect x="24" y="16" width="340" height="476" rx="14" fill="url(#lk-leather)" stroke="#2a0c12" strokeWidth="3" />
            <rect x="24" y="16" width="30" height="476" rx="10" fill="#3d141c" opacity="0.55" />
            {/* gold frame */}
            <rect x="66" y="40" width="276" height="428" rx="8" fill="none" stroke="url(#lk-gold)" strokeWidth="3" />
            <rect x="76" y="50" width="256" height="408" rx="4" fill="none" stroke="#c9a24a" strokeWidth="1" opacity="0.7" />
            {[[66, 40], [342, 40], [66, 468], [342, 468]].map(([x, y], i) => (
              <path key={i} d={`M${x - 12} ${y} L${x} ${y - 12} L${x + 12} ${y} L${x} ${y + 12}Z`} fill="url(#lk-gold)" stroke="#5c4415" />
            ))}
            {/* moon and stars */}
            <mask id="lk-moon">
              <rect x="150" y="60" width="110" height="90" fill="#fff" />
              <circle cx="216" cy="96" r="24" fill="#000" />
            </mask>
            <circle cx="204" cy="104" r="26" fill="#f5e4b3" mask="url(#lk-moon)" />
            {[[132, 84, 2.4], [280, 78, 2], [296, 128, 1.6], [116, 138, 1.8], [160, 118, 1.2], [252, 112, 1.3]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#f5e4b3" className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
            ))}
            {/* title */}
            <text x="204" y="168" textAnchor="middle" fill="url(#lk-gold)" fontFamily="var(--font-cinzel-deco)" fontSize="19" fontWeight="700" letterSpacing="1">The Chronicles of</text>
            <text x="204" y="200" textAnchor="middle" fill="url(#lk-gold)" fontFamily="var(--font-cinzel-deco)" fontSize="25" fontWeight="900">Iniquity &amp; Arty</text>
            {/* chains */}
            <g stroke="#b8933c" strokeWidth="5" fill="none" opacity="0.95">
              <path d="M24 250 Q120 268 204 300 Q288 268 364 250" />
              <path d="M24 360 Q120 340 204 312 Q288 340 364 360" />
            </g>
            <g stroke="#5c4415" strokeWidth="1" fill="none" strokeDasharray="7 5">
              <path d="M24 250 Q120 268 204 300 Q288 268 364 250" />
              <path d="M24 360 Q120 340 204 312 Q288 340 364 360" />
            </g>
            {/* padlock */}
            <circle cx="204" cy="320" r="70" fill="url(#lk-glow)" />
            <path d="M178 300 V282 a26 26 0 0 1 52 0 V300" fill="none" stroke="url(#lk-gold)" strokeWidth="9" />
            <rect x="166" y="296" width="76" height="62" rx="9" fill="url(#lk-gold)" stroke="#5c4415" strokeWidth="2" />
            <circle cx="204" cy="320" r="7" fill="#3d141c" />
            <path d="M200 324 h8 l-2 16 h-4z" fill="#3d141c" />
            <path d="M184 308 c6 -6 10 -2 14 2" stroke="#fff7dc" strokeWidth="2" fill="none" opacity="0.6" />
            {/* holly */}
            <g transform="translate(120 412)">
              <path d="M0 0 q14 -16 30 -4 q-12 2 -14 14 q-6 -10 -16 -10z" fill="#2f6b3c" stroke="#173a20" />
              <path d="M30 -4 q18 -12 30 6 q-12 -2 -18 8 q-4 -10 -12 -14z" fill="#2f6b3c" stroke="#173a20" />
              <circle cx="30" cy="0" r="5" fill="#b3263a" />
              <circle cx="37" cy="5" r="4.5" fill="#b3263a" />
            </g>
            <Butterfly x={108} y={236} s={0.8} />
            {/* the guard */}
            <g
              transform="translate(258 380) scale(1.15)"
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Poke the goose"
              onClick={() => {
                sound.play("honk");
                setHonk((h) => (h + 1) % HONKS.length);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  sound.play("honk");
                  setHonk((h) => (h + 1) % HONKS.length);
                }
              }}
            >
              <ellipse cx="38" cy="82" rx="30" ry="5" fill="#000" opacity="0.3" />
              <Goose />
            </g>
          </svg>
        </motion.div>

        <h1 className="gilded-text mt-6 font-display text-3xl sm:text-4xl">Sealed until Christmas Eve</h1>
        <p className="mt-2 font-fell text-lg italic text-cream/90">No peeking, Fleefer.</p>

        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off" aria-label={`${parts[0].v} days, ${parts[1].v} hours, ${parts[2].v} minutes until Christmas Eve`}>
          {parts.map((p) => (
            <div key={p.label} className="rounded-md border-2 border-gold-600/80 bg-midnight-900/80 px-1 py-2 shadow-[inset_0_0_14px_rgba(201,162,74,.15)]">
              <div className="font-display text-2xl tabular-nums text-gold-200 sm:text-3xl">{String(p.v).padStart(2, "0")}</div>
              <div className="font-heading text-[10px] uppercase tracking-widest text-gold-400/90">{p.label}</div>
            </div>
          ))}
        </div>

        <p className="mt-5 font-serif text-base text-cream/75">
          The clasp opens at midnight on Christmas Eve, wherever you are. Sir Honksworth is on guard until then.
        </p>
        <p className="mt-2 min-h-[1.75rem] font-hand text-xl text-gold-300" aria-live="polite">
          {honk >= 0 ? HONKS[honk] : ""}
        </p>

        {/* early unlock, if Arty hands over the password */}
        <div className="mt-4">
          {!askPw ? (
            <button
              type="button"
              onClick={() => setAskPw(true)}
              className="font-heading text-[11px] font-bold uppercase tracking-[0.25em] text-gold-300/80 underline underline-offset-4 hover:text-gold-100"
            >
              Have a password?
            </button>
          ) : (
            <form
              className="mx-auto max-w-sm rounded-lg border border-gold-500/40 bg-midnight-950/85 p-4 shadow-lg"
              onSubmit={(e) => {
                e.preventDefault();
                if (tryEarlyUnlock(pw)) {
                  sound.play("chest");
                  onUnlock();
                } else {
                  sound.play("honk");
                  setWrong((n) => n + 1);
                }
              }}
            >
              <label htmlFor="early-pw" className="block font-heading text-[11px] font-bold uppercase tracking-[0.25em] text-teal-300">
                The secret word
              </label>
              <motion.div key={wrong} animate={wrong ? { x: [0, -8, 8, -5, 5, 0] } : {}} transition={{ duration: 0.4 }} className="mt-2 flex gap-2">
                <input
                  id="early-pw"
                  type="password"
                  autoComplete="off"
                  autoFocus
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  size={1}
                  className="min-w-0 flex-1 rounded-md border border-gold-600/70 bg-midnight-900 px-3 py-2 font-serif text-lg text-cream outline-none focus:border-gold-300"
                />
                <button type="submit" className="rounded-md border border-gold-400 bg-gradient-to-b from-gold-300 to-gold-600 px-4 font-heading text-xs font-bold uppercase tracking-[0.2em] text-ink">
                  Unlock
                </button>
              </motion.div>
              <p className="mt-2 min-h-[1.5rem] font-serif text-base text-cream/80" aria-live="polite">
                {wrong ? "HONK. (Wrong word. Ask Arty nicely.)" : "Only if Arty gave it to you."}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
