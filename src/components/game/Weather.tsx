"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Atmosphere } from "@/components/ui/Atmosphere";
import type { SceneKey } from "@/lib/types";

/** The journey's weather and time of day: dusk snow → tavern night → forest mist → mountain blizzard → dawn at the cave → Christmas morning. */
export type WeatherKey = "dusk" | "night-snow" | "indoors" | "mist" | "blizzard" | "pre-dawn" | "dawn" | "in-cave" | "grey-morning" | "christmas-morning";

export function weatherFor(scene: SceneKey, sceneId: string, lit: boolean, nodeId?: string): WeatherKey {
  switch (scene) {
    case "realm":
      return "dusk";
    case "tavern":
      return sceneId === "street" ? "night-snow" : "indoors";
    case "forest":
      return "mist";
    case "mountain":
      return nodeId === "c4-end" ? "dawn" : "blizzard";
    case "cave":
      return sceneId === "dawn" ? "dawn" : "in-cave";
    case "jinglevale":
      return lit ? "christmas-morning" : "grey-morning";
  }
}

const TINTS: Record<WeatherKey, string> = {
  dusk: "linear-gradient(to bottom, rgba(60,30,90,.25) 0%, transparent 45%, rgba(255,140,90,.22) 100%)",
  "night-snow": "linear-gradient(to bottom, rgba(10,20,50,.35), transparent 60%)",
  indoors: "radial-gradient(ellipse at 50% 60%, rgba(255,170,80,.12), transparent 70%)",
  mist: "linear-gradient(to bottom, rgba(20,40,40,.2), transparent 50%)",
  blizzard: "linear-gradient(to bottom, rgba(220,235,255,.28), rgba(200,220,245,.12) 60%, rgba(240,248,255,.25))",
  "pre-dawn": "linear-gradient(to bottom, rgba(30,30,80,.3), transparent 60%)",
  "in-cave": "radial-gradient(ellipse at 50% 30%, rgba(255,200,140,.14), transparent 70%)",
  dawn: "linear-gradient(to top, rgba(255,170,110,.35) 0%, rgba(255,210,160,.15) 40%, transparent 70%)",
  "grey-morning": "linear-gradient(to bottom, rgba(170,180,195,.28), rgba(150,160,175,.12))",
  "christmas-morning": "radial-gradient(ellipse at 70% 0%, rgba(255,230,170,.45), transparent 60%), linear-gradient(to bottom, rgba(255,245,220,.12), transparent)",
};

const LABELS: Record<WeatherKey, string> = {
  dusk: "Dusk · light snow",
  "night-snow": "Night · snowing",
  indoors: "Evening · by the fire",
  mist: "Forest mist",
  blizzard: "Blizzard",
  "pre-dawn": "Before dawn",
  dawn: "Dawn",
  "in-cave": "Morning · inside the cave",
  "grey-morning": "Christmas morning · grey",
  "christmas-morning": "Christmas morning",
};

export function Weather({ kind }: { kind: WeatherKey }) {
  return (
    <div className="pointer-events-none absolute inset-0" data-weather={kind} aria-hidden>
      <AnimatePresence initial={false}>
        <motion.div key={kind} className="absolute inset-0" style={{ background: TINTS[kind] }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 2 }} />
      </AnimatePresence>

      {/* effects and particles fade between weathers instead of popping in and out */}
      <AnimatePresence initial={false}>
        <motion.div key={kind} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6, ease: "easeInOut" }}>
        {kind === "mist" && (
          <>
            <div className="mist-band absolute inset-x-[-20%] bottom-[32%] h-[26%]" />
            <div className="mist-band mist-slow absolute inset-x-[-20%] bottom-[52%] h-[20%] opacity-70" />
          </>
        )}
        {kind === "blizzard" && <div className="gust absolute inset-0" />}
        {kind === "dawn" && <div className="sunrise absolute inset-x-0 bottom-0 h-[70%]" />}
        {kind === "christmas-morning" && <div className="sunrise sunrise-high absolute inset-x-0 top-0 h-[60%]" />}

        <div className="px-atmos absolute inset-0">
          {kind === "dusk" && <Atmosphere snow={45} motes={18} warm />}
          {kind === "night-snow" && <Atmosphere snow={120} motes={10} />}
          {kind === "indoors" && <Atmosphere snow={0} motes={30} warm />}
          {kind === "mist" && <Atmosphere snow={0} motes={40} />}
          {kind === "blizzard" && <Atmosphere snow={320} motes={0} wind={2.4} speed={2.2} />}
          {kind === "pre-dawn" && <Atmosphere snow={0} motes={26} warm />}
          {kind === "in-cave" && <Atmosphere snow={0} motes={26} warm />}
          {kind === "dawn" && <Atmosphere snow={0} motes={34} warm />}
          {kind === "grey-morning" && <Atmosphere snow={70} motes={6} />}
          {kind === "christmas-morning" && <Atmosphere snow={60} motes={40} warm />}
        </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={kind}
          className="absolute right-6 top-[4.5rem] hidden rounded-sm sm:block bg-midnight-950/60 px-2 py-0.5 font-heading text-[9px] uppercase tracking-[0.25em] text-gold-200/80 sm:top-[4.5rem] sm:text-[10px]"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          data-testid="weather-label"
        >
          {LABELS[kind]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
