"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { HeroFigure } from "@/components/art/HeroFigures";
import { OrnateButton } from "@/components/ui/OrnateButton";
import { sound } from "@/lib/audio";
import { useGame } from "./Providers";

/** The "#1 Victory" moment between the last chapter and the chest. Storybook-drawn, battle-royale in spirit. */

const CONFETTI_COLOURS = ["#f5d27a", "#ffd98a", "#9fd0c6", "#a8505b", "#f5e4b3", "#7fb88f"];

function Confetti() {
  // Fixed layout so server and client agree; motion does the rest.
  const bits = Array.from({ length: 46 }, (_, i) => {
    const r = (n: number) => ((i * 9301 + n * 49297) % 233280) / 233280;
    return { left: r(1) * 100, delay: r(2) * 2.4, dur: 3.2 + r(3) * 2.6, rot: r(4) * 720 - 360, w: 6 + r(5) * 6, drift: r(6) * 80 - 40, c: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length] };
  });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute top-[-4%] block rounded-[1px]"
          style={{ left: `${b.left}%`, width: b.w, height: b.w * 0.45, background: b.c }}
          initial={{ y: "-5vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "110vh", x: b.drift, rotate: b.rot, opacity: [0, 1, 1, 0.8] }}
          transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

function Rays() {
  return (
    <svg viewBox="-100 -100 200 200" className="pointer-events-none absolute left-1/2 top-[30%] h-[160vmax] w-[160vmax] -translate-x-1/2 -translate-y-1/2 opacity-40" aria-hidden>
      <g className="victory-spin">
        {Array.from({ length: 18 }).map((_, i) => (
          <path key={i} d="M0 0 L-6 -100 L6 -100 Z" fill="#f5d27a" opacity={i % 2 ? 0.35 : 0.6} transform={`rotate(${i * 20})`} />
        ))}
      </g>
    </svg>
  );
}

export function VictoryScreen({ onContinue }: { onContinue: () => void }) {
  const { state } = useGame();
  const reduce = useReducedMotion();
  const [ianMood, setIanMood] = useState<"smug" | "laugh">("smug");

  useEffect(() => {
    sound.play("nat20");
    if (reduce) return;
    const t = window.setTimeout(() => setIanMood("laugh"), 2600);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const stats: [string, string][] = [
    ["Squad", "Iniquity & Arty"],
    ["Loot stolen by Arty", "All of it"],
    ["Complaints from Iniquity", "Lost count"],
    ["Green Claws drunk", `${state.cansFound.length || "Several"}`],
    ["Geese defeated", "0 (he let us win)"],
  ];

  return (
    <motion.section
      key="victory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-40 flex flex-col items-center overflow-y-auto overflow-x-hidden bg-[radial-gradient(ellipse_at_top,#3a2a5c_0%,#1c2f4f_40%,#070d18_85%)] px-4 py-10 text-center"
      aria-label="Number one, victory"
    >
      {!reduce && <Rays />}
      {!reduce && <Confetti />}

      <div className="relative m-auto flex w-full max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.2 }}
          className="font-heading text-xs font-bold tracking-[0.45em] text-teal-300 sm:text-sm"
        >
          LAST SQUAD STANDING
        </motion.p>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 2.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={reduce ? { duration: 0.2 } : { delay: 0.35, type: "spring", stiffness: 160, damping: 12 }}
          className="mt-1 flex items-baseline justify-center gap-3 sm:gap-5"
        >
          <span className="gilded-text font-display text-[5.5rem] leading-none sm:text-[7rem]" style={{ filter: "drop-shadow(0 6px 18px rgba(245,210,122,.45))" }}>
            #1
          </span>
        </motion.div>

        {/* the banner */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: reduce ? 0 : 0.9, duration: reduce ? 0.2 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mt-1 w-full max-w-md"
        >
          <svg viewBox="0 0 600 110" className="w-full" role="img" aria-label="Victory">
            <defs>
              <linearGradient id="vic-ribbon" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#f7dc8c" />
                <stop offset="0.55" stopColor="#d9a93f" />
                <stop offset="1" stopColor="#8a6420" />
              </linearGradient>
            </defs>
            <path d="M0 30 L60 30 L60 92 L0 92 L22 61 Z" fill="#8a6420" />
            <path d="M600 30 L540 30 L540 92 L600 92 L578 61 Z" fill="#8a6420" />
            <path d="M40 16 L560 16 L560 84 L40 84 Z" fill="url(#vic-ribbon)" stroke="#5a3f12" strokeWidth="3" />
            <path d="M40 84 L60 92 L60 84 Z M560 84 L540 92 L540 84 Z" fill="#5a3f12" />
            <path d="M52 24 L548 24" stroke="#fff3c9" strokeWidth="2" opacity="0.7" />
            {/* Centred inside the ribbon (16..84): alphabetic baseline placed so the caps sit on the middle line. */}
            <text
              x="300"
              y="50"
              dy="0.35em"
              textAnchor="middle"
              textLength="370"
              lengthAdjust="spacing"
              style={{ fontFamily: "var(--font-cinzel-deco), var(--font-cinzel), serif" }}
              fontWeight="900"
              fontSize="56"
              fill="#3b2208"
            >
              VICTORY
            </text>
          </svg>
        </motion.div>

        {/* the heroes, celebrating */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 1.4, duration: 0.7 }}
          className="mt-4 flex items-end justify-center gap-4 sm:gap-10"
        >
          <HeroFigure hero="iniquity" mood={ianMood} className="h-40 w-24 sm:h-44 sm:w-28" />
          <div className="-scale-x-100">
            <HeroFigure hero="arty" mood="emote" className="h-40 w-24 sm:h-44 sm:w-28" />
          </div>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 2.2 }}
          className="mt-2 font-fell text-lg italic text-cream/85"
        >
          Arty is emoting. Iniquity is pretending not to. He&apos;s joining in anyway.
        </motion.p>

        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 2.6 }}
          className="mt-5 grid w-full max-w-md grid-cols-1 gap-y-1 rounded-md border border-gold-500/40 bg-midnight-950/60 px-5 py-4 text-left"
        >
          {stats.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 border-b border-gold-500/15 pb-1">
              <dt className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-teal-300">{k}</dt>
              <dd className="font-serif text-lg leading-snug text-cream">{v}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 3.2 }} className="mt-5">
          <OrnateButton
            onClick={() => {
              sound.play("click");
              onContinue();
            }}
            className="px-10 py-4 text-base"
          >
            ✦ Claim the loot ✦
          </OrnateButton>
        </motion.div>
      </div>
    </motion.section>
  );
}
