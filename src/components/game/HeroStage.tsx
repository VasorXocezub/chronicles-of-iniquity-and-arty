"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type RefObject } from "react";
import { HeroFigure } from "@/components/art/HeroFigures";
import { ItemIcon } from "@/components/art/ItemIcon";
import { ArtyPortrait, IniquityPortrait } from "@/components/art/Portraits";
import { SPEAKER_NAMES, SpeakerAvatar } from "@/components/art/Creatures";
import type { StageMoods } from "@/lib/mood";
import type { HeroId, Mood, Speaker } from "@/lib/types";
import { useGame } from "./Providers";

export const EMOTE_EVENT = "chronicles:emote";

function HeroCard({ hero, mood, active, dim }: { hero: HeroId; mood: Mood; active: boolean; dim: boolean }) {
  const P = hero === "iniquity" ? IniquityPortrait : ArtyPortrait;
  const dancing = mood === "emote";
  return (
    <motion.div
      animate={{ scale: active ? 1.06 : 1, y: active ? -4 : 0, filter: dim ? "brightness(0.62) saturate(0.6)" : "brightness(1) saturate(1)" }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`relative shrink-0 ${hero === "arty" ? "origin-bottom-right" : "origin-bottom-left"}`}
      data-testid={`stage-${hero}`}
      data-mood={mood}
    >
      <div className={dancing ? "hero-dance" : mood === "laugh" ? "hero-giggle" : mood === "shocked" ? "hero-jolt" : undefined}>
        <div
          className={`h-16 w-16 overflow-hidden rounded-full border-[3px] shadow-lg sm:h-24 sm:w-24 lg:h-28 lg:w-28 ${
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

/** The heroes walk on when a chapter opens, then pose for every line. */
function Figure({ hero, mood, talking, dim, gulp, innerRef }: { hero: HeroId; mood: Mood; talking: boolean; dim: boolean; gulp?: number; innerRef: RefObject<HTMLDivElement | null> }) {
  const [walking, setWalking] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setWalking(false), 1500);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <motion.div
      ref={innerRef}
      className="relative shrink-0"
      initial={{ x: hero === "iniquity" ? "-45vw" : "45vw" }}
      animate={{ x: 0, filter: dim ? "brightness(0.75)" : "brightness(1)" }}
      transition={{ x: { duration: 1.5, ease: [0.25, 0.6, 0.35, 1] }, filter: { duration: 0.3 } }}
    >
      <HeroFigure hero={hero} mood={mood} talking={talking && !walking} walking={walking} gulp={gulp} className={`h-24 w-[3.6rem] sm:h-40 sm:w-24 lg:h-48 lg:w-[7.2rem] ${hero === "iniquity" ? "" : "-scale-x-100"}`} />
    </motion.div>
  );
}

type Flight = { k: number; kind: "loot" | "item"; item?: string; from: [number, number]; to: [number, number] };

/** Visual-novel style stage: both heroes react to every line. */
export function HeroStage({ moods, npc, loot, typing = false }: { moods: StageMoods; npc?: Speaker; loot?: boolean; typing?: boolean }) {
  const { state } = useGame();
  const [emoteEgg, setEmoteEgg] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const iniRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const seq = useRef(0);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [gulp, setGulp] = useState(0);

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

  /* Anything that lands in the satchel flies into Arty's bag first (she's the one holding it, obviously). */
  const launch = (kind: Flight["kind"], items: (string | undefined)[], fromIniquity: boolean) => {
    const stage = stageRef.current?.getBoundingClientRect();
    const ini = iniRef.current?.getBoundingClientRect();
    const art = artRef.current?.getBoundingClientRect();
    if (!stage || !ini || !art) return;
    // Arty is drawn mirrored, so her bag sits on the left of her figure
    const to: [number, number] = [art.left - stage.left + art.width * 0.22, art.top - stage.top + art.height * 0.67];
    const from: [number, number] = fromIniquity ? [ini.left - stage.left + ini.width * 0.5, ini.top - stage.top + ini.height * 0.55] : [stage.width / 2, -40];
    setFlights((f) => [...f.slice(-8), ...items.map((item, i) => ({ k: ++seq.current * 100 + i, kind, item, from, to }))]);
    window.setTimeout(() => setGulp((g) => g + 1), 900);
  };

  const prevInv = useRef<string[] | null>(null);
  useEffect(() => {
    const before = prevInv.current;
    prevInv.current = state.inventory;
    if (!before) return;
    const added = state.inventory.filter((i) => !before.includes(i));
    if (!added.length) return;
    const r = window.requestAnimationFrame(() => launch("item", added, false));
    return () => window.cancelAnimationFrame(r);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.inventory]);

  useEffect(() => {
    if (!loot) return;
    const fire = () => launch("loot", Array.from({ length: 6 }, () => undefined), true);
    const r = window.requestAnimationFrame(fire);
    const t = window.setInterval(fire, 2600);
    return () => {
      window.cancelAnimationFrame(r);
      window.clearInterval(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loot]);

  const ini = emoteEgg ? "emote" : moods.iniquity;
  const art = emoteEgg ? "emote" : moods.arty;
  const heroTalking = moods.speaking === "iniquity" || moods.speaking === "arty";
  return (
    <div ref={stageRef} className="pointer-events-none relative mb-3 flex items-end justify-between gap-1 px-1 sm:px-4">
      <HeroCard hero="iniquity" mood={ini} active={moods.speaking === "iniquity"} dim={heroTalking && moods.speaking !== "iniquity"} />
      <Figure hero="iniquity" mood={ini} talking={typing && moods.speaking === "iniquity"} dim={heroTalking && moods.speaking !== "iniquity"} innerRef={iniRef} />
      <div className="flex min-w-0 flex-1 justify-center">
        <AnimatePresence mode="wait">
          {npc && (
            <motion.div key={npc} initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="flex flex-col items-center">
              <div className="h-14 w-14 drop-shadow-lg sm:h-20 sm:w-20">
                <SpeakerAvatar speaker={npc} />
              </div>
              <div className="mt-1 rounded-sm bg-midnight-950/85 px-2 py-0.5 font-heading text-[9px] uppercase tracking-[0.2em] text-gold-200 sm:text-[10px]">{SPEAKER_NAMES[npc]}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Figure hero="arty" mood={art} talking={typing && moods.speaking === "arty"} dim={heroTalking && moods.speaking !== "arty"} gulp={gulp} innerRef={artRef} />
      <HeroCard hero="arty" mood={art} active={moods.speaking === "arty"} dim={heroTalking && moods.speaking !== "arty"} />

      {/* loot and new items arcing into Arty's bag */}
      <div className="absolute inset-0" data-testid={loot ? "loot-sparkle" : undefined}>
        <AnimatePresence>
          {flights.map((f, i) => {
            const [x0, y0] = f.from;
            const [x1, y1] = f.to;
            const lift = Math.min(160, Math.abs(x1 - x0) * 0.45 + 40);
            const delay = f.kind === "loot" ? (f.k % 100) * 0.12 : (f.k % 100) * 0.25;
            return (
              <motion.div
                key={f.k}
                className="absolute left-0 top-0"
                initial={{ x: x0, y: y0, opacity: 0, scale: 0.6 }}
                animate={{ x: [x0, (x0 + x1) / 2, x1], y: [y0, Math.min(y0, y1) - lift, y1], opacity: [0, 1, 1, 0], scale: [0.6, 1.15, 0.35] }}
                transition={{ duration: 1.1, delay, ease: "easeInOut" }}
                onAnimationComplete={() => setFlights((all) => all.filter((x) => x.k !== f.k))}
                data-flight={f.kind}
                style={{ zIndex: 5 + i }}
              >
                {f.kind === "item" && f.item ? (
                  <ItemIcon id={f.item} className="-ml-5 -mt-5 h-10 w-10 drop-shadow-[0_0_10px_rgba(245,228,179,.9)]" />
                ) : (
                  <span className="-ml-1.5 -mt-1.5 block h-3 w-3 rotate-45 rounded-[2px] bg-gold-300 shadow-[0_0_10px_#f5e4b3]" />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
