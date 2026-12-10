"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChapterScene } from "@/components/art/ChapterScenes";
import { SpeakerAvatar } from "@/components/art/Creatures";
import { TreasureChest } from "@/components/art/TreasureChest";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider } from "@/components/ui/Ornaments";
import { OrnateButton, OrnateLink } from "@/components/ui/OrnateButton";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import { LETTER } from "@/content/letter";
import { MEMORIES } from "@/content/memories";
import { GoldFrame, Thumb } from "@/components/scenes/Memories";
import { Butterfly } from "@/components/art/Butterfly";
import Link from "next/link";
import { ReplyToArty } from "@/components/game/ReplyToArty";
import { sound } from "@/lib/audio";
import { VictoryScreen } from "@/components/game/VictoryScreen";

const ENDING_LINE = {
  heartfelt: "You saved Christmas with a heart full of friendship.",
  chaotic: "You saved Christmas. A goose is now king. It counts.",
  barely: "You saved Christmas. Barely. With sticky tape.",
} as const;

function StringLights() {
  return (
    <svg viewBox="0 0 1600 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-20 w-full sm:h-28" aria-hidden>
      <path d="M0 20 Q200 90 400 30 T800 30 T1200 30 T1600 20" fill="none" stroke="#2b1d12" strokeWidth="3" />
      {Array.from({ length: 32 }).map((_, i) => {
        const x = i * 50 + 25;
        const seg = (x % 400) / 400;
        const y = 25 + Math.sin(seg * Math.PI) * 48 - (x < 400 ? 0 : 6);
        const c = ["#ffd98a", "#ff8a7a", "#9fd0c6", "#f5e4b3"][i % 4];
        return (
          <g key={i} className="flicker" style={{ animationDelay: `${(i % 7) * 0.35}s` }}>
            <circle cx={x} cy={y + 12} r="16" fill={c} opacity="0.25" />
            <ellipse cx={x} cy={y + 12} rx="5" ry="8" fill={c} />
            <rect x={x - 3} y={y} width="6" height="5" fill="#2b1d12" />
          </g>
        );
      })}
    </svg>
  );
}

function WaxSeal() {
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-lg" aria-hidden>
      <path d="M40 4 C52 6 58 2 64 10 C72 16 76 24 74 34 C78 46 74 56 66 64 C58 74 46 78 36 74 C24 76 14 70 8 60 C2 50 4 40 6 30 C8 18 18 8 28 6 C32 4 36 6 40 4Z" fill="#8c3a46" />
      <circle cx="40" cy="40" r="24" fill="none" stroke="#561d28" strokeWidth="3" />
      <text x="40" y="47" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="18" fill="#f0c2c8" opacity="0.9">
        I&amp;A
      </text>
    </svg>
  );
}

function Letter() {
  const reduce = useReducedMotion();
  const d = (i: number) => (reduce ? 0 : 0.9 + i * 0.55);
  return (
    <motion.article
      initial={{ opacity: 0, scaleY: 0.1, y: 60 }}
      animate={{ opacity: 1, scaleY: 1, y: 0 }}
      transition={{ duration: reduce ? 0.2 : 1.2, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ transformOrigin: "top center" }}
      className="parchment relative mx-auto w-full max-w-2xl px-6 pb-12 pt-14 text-left sm:px-14"
      aria-label="A letter from Arty"
    >
      {/* scroll rods */}
      <div className="absolute -top-4 left-[-14px] right-[-14px] h-8 rounded-full border-2 border-gold-700 bg-[linear-gradient(180deg,#e3c477,#7d5f1f)] shadow-lg" aria-hidden />
      <div className="absolute -bottom-4 left-[-14px] right-[-14px] h-8 rounded-full border-2 border-gold-700 bg-[linear-gradient(180deg,#e3c477,#7d5f1f)] shadow-lg" aria-hidden />
      {/* holly corners */}
      {["left-3 top-5", "right-3 top-5 -scale-x-100"].map((pos) => (
        <svg key={pos} viewBox="0 0 80 60" className={`absolute h-12 w-16 ${pos}`} aria-hidden>
          <path d="M10 30 c10 -20 30 -20 34 -6 c-12 0 -22 6 -34 6z" fill="#336b4a" stroke="#12261b" strokeWidth="1.5" />
          <path d="M10 30 c6 18 26 24 34 10 c-12 -2 -22 -8 -34 -10z" fill="#255238" stroke="#12261b" strokeWidth="1.5" />
          <circle cx="44" cy="28" r="5" fill="#a8505b" />
          <circle cx="50" cy="34" r="5" fill="#8c3a46" />
          <circle cx="42" cy="36" r="4.5" fill="#a8505b" />
        </svg>
      ))}

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d(0) }} className="flex items-center justify-center gap-4">
        <div className="h-16 w-16">
          <SpeakerAvatar speaker="arty" />
        </div>
        <svg viewBox="0 0 60 30" className="h-6 w-12" aria-hidden>
          <path d="M2 15 H58" stroke="#a07c2e" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M30 8 c-4 -6 -12 -2 -8 4 l8 8 l8 -8 c4 -6 -4 -10 -8 -4z" fill="#8c3a46" />
        </svg>
        <div className="h-16 w-16">
          <SpeakerAvatar speaker="iniquity" />
        </div>
      </motion.div>
      <Divider tone="ink" className="my-5" />

      <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d(1) }} className="text-left font-script text-4xl text-burgundy-800 sm:text-5xl">
        {LETTER.greeting}
      </motion.p>
      <div className="mt-4 space-y-4">
        {LETTER.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d(i + 2), duration: 0.8 }}
            className={`font-serif text-[19px] leading-relaxed text-ink sm:text-xl ${i === 0 ? "drop-cap" : ""}`}
          >
            {p}
          </motion.p>
        ))}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d(LETTER.paragraphs.length + 2), duration: 1 }} className="mt-8 text-right">
        <p className="font-fell text-xl italic text-ink-soft">{LETTER.signoff}</p>
        <p className="font-script text-5xl leading-tight text-burgundy-800 sm:text-6xl">
          {LETTER.signature} <span className="text-burgundy-600">♡</span>
        </p>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: -8 }} transition={{ delay: d(LETTER.paragraphs.length + 3), type: "spring" }} className="absolute bottom-6 left-8">
        <WaxSeal />
      </motion.div>
    </motion.article>
  );
}

/** After the letter: one random memory floats up, so the Book of Memories can't be missed. */
function MemorySurfaced({ delay }: { delay: number }) {
  const [i, setI] = useState(() => Math.floor(Math.random() * MEMORIES.length));
  const mem = MEMORIES[i];
  if (!mem) return null;
  const another = () => {
    sound.play("page");
    setI((n) => (MEMORIES.length < 2 ? n : (n + 1 + Math.floor(Math.random() * (MEMORIES.length - 1))) % MEMORIES.length));
  };
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 1.2 }}
      aria-label="A memory has surfaced"
      className="relative mt-14 flex w-full flex-col items-center"
    >
      <div className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,140,.45),transparent_65%)] blur-md" aria-hidden />
      <p className="relative font-heading text-xs font-bold tracking-[0.4em] text-teal-300">FROM THE BOOK OF MEMORIES</p>
      <h2 className="gilded-text relative mt-1 font-display text-3xl sm:text-5xl">A memory has surfaced…</h2>
      <Divider className="mt-2" />
      <AnimatePresence mode="wait">
        <motion.div key={mem.id} initial={{ opacity: 0, scale: 0.9, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: -1.5 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6 }} className="relative mt-6 w-72 sm:w-96">
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <Link href={`/memories?open=${mem.id}`} onClick={() => sound.play("page")} className="group block" aria-label={mem.kind === "video" ? `Play this memory: ${mem.alt}` : `Open this memory: ${mem.alt}`}>
              <GoldFrame>
                <Thumb mem={mem} />
              </GoldFrame>
            </Link>
          </motion.div>
          <svg viewBox="-40 -32 80 56" className="absolute -right-6 -top-6 h-10 w-14 rotate-12" aria-hidden>
            <Butterfly />
          </svg>
        </motion.div>
      </AnimatePresence>
      <p className="relative mt-5 font-fell text-lg italic text-cream/90 text-glow">Tap it to {mem.kind === "video" ? "play it" : "look closer"}. There are more where that came from.</p>
      <OrnateLink href="/memories" className="relative mt-4 px-10 py-4 text-base">
        ✦ Open the Book of Memories ✦
      </OrnateLink>
      {MEMORIES.length > 1 && (
        <button type="button" onClick={another} className="relative mt-3 font-heading text-[11px] font-bold uppercase tracking-[0.25em] text-gold-200/80 underline underline-offset-4 hover:text-gold-100">
          Show me another
        </button>
      )}
    </motion.section>
  );
}

export function Treasure() {
  const { state, dispatch, hydrated } = useGame();
  const [opened, setOpened] = useState(false);
  const [victoryDone, setVictoryDone] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const reduce = useReducedMotion();
  useAmbience(state.questComplete ? "festive" : "wind");

  useEffect(() => {
    if (!opened) return;
    const t = window.setTimeout(() => setShowLetter(true), reduce ? 100 : 2200);
    return () => window.clearTimeout(t);
  }, [opened, reduce]);

  const open = () => {
    sound.play("chest");
    setOpened(true);
    dispatch({ type: "OPEN_TREASURE" });
  };

  if (!state.questComplete) {
    return (
      <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-midnight-950 px-4 py-24 text-center">
        <div className="absolute inset-0 opacity-25 blur-[3px]">
          <ChapterScene scene="mountain" />
        </div>
        <Atmosphere snow={90} motes={10} />
        <div className="relative max-w-lg">
          <TreasureChest open={false} locked className="mx-auto w-64" />
          <h1 className="gilded-text mt-4 font-display text-3xl sm:text-4xl">A Sealed Chest</h1>
          <p className="mt-3 font-fell text-lg italic text-cream/90">
            Bound in enchanted chains that hum faintly with Christmas magic. A tag on the lock reads: <span className="not-italic text-gold-200">“For Iniquity. Not until the quest is done. Yes, this means you, Fleefer.”</span>
          </p>
          <p className="mt-2 font-serif text-cream/70">
            Chapters complete: {state.completedChapters.length} of 6
          </p>
          <OrnateLink href="/quest" className="mt-6">
            Return to the Quest
          </OrnateLink>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-dvh overflow-hidden bg-[radial-gradient(ellipse_at_bottom,#6e2a35_0%,#2b1d12_35%,#070d18_80%)]">
      <div className="absolute inset-0 opacity-30 blur-[2px]">
        <ChapterScene scene="jinglevale" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,200,120,.18),transparent_60%)]" />
      <Atmosphere snow={140} motes={40} warm />
      <StringLights />

      <AnimatePresence>{hydrated && !state.treasureOpened && !victoryDone && <VictoryScreen key="victory" onContinue={() => setVictoryDone(true)} />}</AnimatePresence>

      <div className="relative mx-auto flex min-h-dvh max-w-4xl flex-col items-center px-4 pb-24 pt-28 text-center">
        <AnimatePresence mode="wait">
          {!showLetter ? (
            <motion.div key="chest" exit={{ opacity: 0, y: -40, transition: { duration: 0.6 } }} className="flex flex-col items-center">
              <p className="font-heading text-xs tracking-[0.45em] text-teal-300">THE SECRET ENDING</p>
              <h1 className="gilded-text mt-1 font-display text-4xl sm:text-6xl">A Gift Beneath the Tree</h1>
              <Divider className="mt-2" />
              {state.ending && <p className="mt-3 font-fell text-lg italic text-cream/85">{ENDING_LINE[state.ending]}</p>}
              <motion.div className="mt-6 w-72 sm:w-96" animate={opened ? {} : { y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <TreasureChest open={opened} />
              </motion.div>
              {!opened ? (
                <OrnateButton onClick={open} className="mt-4 px-12 py-4 text-base">
                  ✦ Open the Chest ✦
                </OrnateButton>
              ) : (
                <p className="mt-4 font-fell text-xl italic text-gold-200 text-glow">Something is inside… a letter.</p>
              )}
            </motion.div>
          ) : (
            <motion.div key="letter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full">
              <Letter />
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 6 }} className="mt-12 flex flex-col items-center gap-3">
                <p className="font-display text-2xl text-gold-200 text-glow">Merry Christmas, Iniquity.</p>
              </motion.div>
              <ReplyToArty delay={reduce ? 0 : 6.5} />
              <MemorySurfaced delay={reduce ? 0 : 7} />
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 8 }} className="mt-12 flex flex-col items-center gap-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <OrnateButton
                    variant="ghost"
                    onClick={() => {
                      setShowLetter(false);
                      setOpened(false);
                    }}
                  >
                    Close the chest
                  </OrnateButton>
                  <OrnateLink href="/quest">Back to the Book</OrnateLink>
                </div>
                <OrnateLink href="/credits" variant="burgundy" className="mt-2">
                  ✦ Roll the credits ✦
                </OrnateLink>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
