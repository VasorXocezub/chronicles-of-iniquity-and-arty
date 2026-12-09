"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArtyPortrait, IniquityPortrait } from "@/components/art/Portraits";
import { SPEAKER_NAMES, SpeakerAvatar } from "@/components/art/Creatures";
import type { StageMoods } from "@/lib/mood";
import type { HeroId, Mood, Speaker } from "@/lib/types";

export const EMOTE_EVENT = "chronicles:emote";

function HeroCard({ hero, mood, active, dim }: { hero: HeroId; mood: Mood; active: boolean; dim: boolean }) {
  const P = hero === "iniquity" ? IniquityPortrait : ArtyPortrait;
  const dancing = mood === "emote";
  return (
    <motion.div
      animate={{ scale: active ? 1.06 : 1, y: active ? -4 : 0, filter: dim ? "brightness(0.62) saturate(0.6)" : "brightness(1) saturate(1)" }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`relative ${hero === "arty" ? "origin-bottom-right" : "origin-bottom-left"}`}
      data-testid={`stage-${hero}`}
      data-mood={mood}
    >
      <div className={dancing ? "hero-dance" : mood === "laugh" ? "hero-giggle" : mood === "shocked" ? "hero-jolt" : undefined}>
        <div
          className={`h-20 w-20 overflow-hidden rounded-full border-[3px] shadow-lg sm:h-28 sm:w-28 ${
            active ? "border-gold-300 shadow-gold-500/40" : "border-gold-700/80"
          }`}
        >
          <P crop mood={mood} className="h-full w-full" aria-label={`${hero === "iniquity" ? "Iniquity" : "Arty"} looks ${mood === "neutral" ? "on" : mood}`} />
        </div>
      </div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-midnight-950/85 px-2 py-0.5 font-heading text-[9px] uppercase tracking-[0.2em] text-gold-200 sm:text-[10px]">
        {hero === "iniquity" ? "Iniquity" : "Arty"}
      </div>
    </motion.div>
  );
}

/** Visual-novel style stage: both heroes react to every line. */
export function HeroStage({ moods, npc, loot }: { moods: StageMoods; npc?: Speaker; loot?: boolean }) {
  const [emoteEgg, setEmoteEgg] = useState(false);
  useEffect(() => {
    let t: number | undefined;
    const on = () => {
      setEmoteEgg(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => setEmoteEgg(false), 4000);
    };
    window.addEventListener(EMOTE_EVENT, on);
    return () => {
      window.removeEventListener(EMOTE_EVENT, on);
      window.clearTimeout(t);
    };
  }, []);
  const ini = emoteEgg ? "emote" : moods.iniquity;
  const art = emoteEgg ? "emote" : moods.arty;
  const heroTalking = moods.speaking === "iniquity" || moods.speaking === "arty";
  return (
    <div className="pointer-events-none relative mb-3 flex items-end justify-between px-1 sm:px-4" aria-hidden={false}>
      <HeroCard hero="iniquity" mood={ini} active={moods.speaking === "iniquity"} dim={heroTalking && moods.speaking !== "iniquity"} />
      <div className="flex flex-1 justify-center">
        <AnimatePresence mode="wait">
          {npc && (
            <motion.div key={npc} initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="flex flex-col items-center">
              <div className="h-16 w-16 drop-shadow-lg sm:h-20 sm:w-20">
                <SpeakerAvatar speaker={npc} />
              </div>
              <div className="mt-1 rounded-sm bg-midnight-950/85 px-2 py-0.5 font-heading text-[9px] uppercase tracking-[0.2em] text-gold-200 sm:text-[10px]">{SPEAKER_NAMES[npc]}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <HeroCard hero="arty" mood={art} active={moods.speaking === "arty"} dim={heroTalking && moods.speaking !== "arty"} />
      {/* loot vanishing into Arty's bag */}
      <AnimatePresence>
        {loot && (
          <motion.div key="loot" className="absolute inset-0" initial={{ opacity: 1 }} exit={{ opacity: 0 }} data-testid="loot-sparkle">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute left-[18%] top-1/2 block h-3 w-3 rotate-45 rounded-[2px] bg-gold-300 shadow-[0_0_10px_#f5e4b3]"
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.6 }}
                animate={{ x: ["0vw", `${30 + i * 3}vw`, "62vw"], y: [0, -60 - i * 6, -10], opacity: [0, 1, 0], scale: [0.6, 1.1, 0.3] }}
                transition={{ duration: 1.4, delay: i * 0.12, repeat: Infinity, repeatDelay: 1.2 }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
