"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Goose } from "@/components/art/Creatures";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider, Parchment } from "@/components/ui/Ornaments";
import { OrnateButton } from "@/components/ui/OrnateButton";
import { sound } from "@/lib/audio";
import { useGame } from "./Providers";

/** Christmas morning, first visit: snow, and Sir Honksworth waddles in with a note from Arty. */
export const CHRISTMAS_NOTE = {
  greeting: "Hey you! Merry Christmas!",
  lines: [
    "Sir Honksworth insisted on delivering this personally. He's been waiting by the door since midnight. Don't make eye contact.",
    "I made you a little something. Grab a Monster, get comfy & hop on. I'm waiting.",
  ],
  signoff: "Your favourite Birdie,",
  signature: "Arty",
};

export function ChristmasMorning() {
  const { state, hydrated, dispatch } = useGame();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<"walk" | "note">("walk");
  const show = hydrated && !state.questComplete && !state.flags.christmasGreeted;

  const done = () => {
    sound.play("page");
    dispatch({ type: "GRANT", effects: [{ type: "flag", key: "christmasGreeted", value: true }] });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="xmas"
          className="fixed inset-0 z-50 overflow-hidden bg-[radial-gradient(ellipse_at_top,#1c2f4f,#070d18_75%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
          role="dialog"
          aria-modal="true"
          aria-label="A Christmas morning delivery"
        >
          <Atmosphere snow={220} motes={24} warm />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#dfe8f0] to-[#dfe8f0]/0" />

          <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
            <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="font-heading text-xs font-bold tracking-[0.45em] text-teal-300">
              CHRISTMAS MORNING
            </motion.p>
            <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }} className="gilded-text mt-1 font-display text-4xl sm:text-6xl">
              A Special Delivery
            </motion.h1>

            {stage === "walk" ? (
              <>
                <motion.div
                  className="mt-8 h-32 w-28 sm:h-40 sm:w-32"
                  initial={{ x: reduce ? 0 : "-70vw" }}
                  animate={{ x: 0 }}
                  transition={{ duration: reduce ? 0 : 3.2, ease: "easeOut" }}
                  onAnimationComplete={() => sound.play("honk")}
                >
                  <svg viewBox="0 0 80 100" className={`h-full w-full ${reduce ? "" : "goose-bob"}`} aria-hidden>
                    <Goose />
                    {/* the envelope in his beak */}
                    <g transform="translate(52 22) rotate(-12)">
                      <rect x="0" y="0" width="22" height="15" rx="1.5" fill="#f6eedb" stroke="#7d5f1f" strokeWidth="1.2" />
                      <path d="M0 0 L11 8 L22 0" fill="none" stroke="#7d5f1f" strokeWidth="1.2" />
                      <circle cx="11" cy="9" r="3" fill="#8c3a46" />
                    </g>
                  </svg>
                </motion.div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 3.2 }} className="mt-4 max-w-sm font-fell text-xl italic text-cream/90 text-glow">
                  Sir Honksworth has waddled all the way from the south. He has something for you.
                </motion.p>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 3.6 }}>
                  <OrnateButton
                    onClick={() => {
                      sound.play("chime");
                      setStage("note");
                    }}
                    className="mt-6 px-10 text-base"
                  >
                    ✦ Open the envelope ✦
                  </OrnateButton>
                </motion.div>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: -1 }} transition={{ type: "spring", stiffness: 120, damping: 14 }} className="mt-6 w-full max-w-md">
                <Parchment className="px-6 py-7 text-left sm:px-9">
                  <p className="font-script text-4xl text-burgundy-800">{CHRISTMAS_NOTE.greeting}</p>
                  <Divider tone="ink" className="my-3" />
                  <div className="space-y-3">
                    {CHRISTMAS_NOTE.lines.map((l) => (
                      <p key={l} className="font-serif text-lg leading-snug text-ink">
                        {l}
                      </p>
                    ))}
                  </div>
                  <div className="mt-5 text-right">
                    <p className="font-fell text-lg italic text-ink-soft">{CHRISTMAS_NOTE.signoff}</p>
                    <p className="font-script text-4xl leading-tight text-burgundy-800">
                      {CHRISTMAS_NOTE.signature} <span className="text-burgundy-600">♡</span>
                    </p>
                  </div>
                </Parchment>
                <OrnateButton onClick={done} className="mt-6 px-10 text-base">
                  ✦ Let&apos;s go ✦
                </OrnateButton>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
