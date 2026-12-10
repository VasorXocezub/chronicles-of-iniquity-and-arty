"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HiddenCan } from "@/components/game/HiddenCan";
import { Castle as CastleIcon, Flame, Gem, Landmark, Mountain, Skull, Trees, Beer, X } from "lucide-react";
import { useState } from "react";
import { WorldMapArt } from "@/components/art/WorldMapArt";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider } from "@/components/ui/Ornaments";
import { OrnateLink } from "@/components/ui/OrnateButton";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import { MARKERS, type MapMarker } from "@/content/map";
import { keyActivate } from "@/components/art/primitives";
import { sound } from "@/lib/audio";

const KIND_ICON = {
  castle: CastleIcon,
  village: Flame,
  tavern: Beer,
  dragon: Skull,
  landmark: Landmark,
  treasure: Gem,
  mountain: Mountain,
  forest: Trees,
} as const;

const REALM_COLOR = { iniquity: "#8c3a46", arty: "#2f5f5c", jinglevale: "#a07c2e", sea: "#1c2f4f" } as const;

const CRUMBLE_LINES = [
  "Crumble (in his sleep): “…five more minutes…”",
  "Crumble (in his sleep): “…no, Kevin, YOU'RE the best rock…”",
  "Crumble (in his sleep): “…carollers… so many carollers…”",
  "Crumble opens one eye, sees you poking the map, and closes it again. Pointedly.",
  "Crumble snores. A small cloud of glitter comes out.",
];

function Marker({ m, visited, active, onSelect }: { m: MapMarker; visited: boolean; active: boolean; onSelect: () => void }) {
  return (
    <g
      transform={`translate(${m.x} ${m.y})`}
      role="button"
      tabIndex={0}
      aria-label={`${m.title}${visited ? " (visited)" : ""}`}
      aria-pressed={active}
      onClick={onSelect}
      onKeyDown={keyActivate(onSelect)}
      className="cursor-pointer outline-none [&:focus-visible_.ring]:opacity-100 [&:hover_.pin]:-translate-y-1"
    >
      <circle r="30" fill="#fff" opacity="0.001" />
      <circle className="ring" r="24" fill="none" stroke="#f5e4b3" strokeWidth="3" opacity={active ? 1 : 0} />
      {!visited && <circle r="18" fill="#f5e4b3" opacity="0.5" className="pulse-glow" />}
      <g className="pin transition-transform">
        <path d="M0 10 C-14 -4 -14 -24 0 -24 C14 -24 14 -4 0 10Z" fill={REALM_COLOR[m.realm]} stroke="#2b1d12" strokeWidth="2" />
        <circle cy="-13" r="6" fill={visited ? "#f5e4b3" : "#fff"} stroke="#2b1d12" strokeWidth="1.2" />
      </g>
    </g>
  );
}

export function WorldMap() {
  const { state, dispatch, findEgg, findGoose } = useGame();
  const [sel, setSel] = useState<MapMarker | null>(null);
  const [showSecret, setShowSecret] = useState(false);
  const [crumbleIdx, setCrumbleIdx] = useState(0);
  useAmbience("wind");

  const select = (m: MapMarker) => {
    setSel(m);
    setShowSecret(false);
    sound.play("page");
    dispatch({ type: "VISIT_MARKER", id: m.id });
  };

  const Icon = sel ? KIND_ICON[sel.kind] : null;

  return (
    <div className="relative min-h-dvh bg-[radial-gradient(ellipse_at_center,#1c2f4f,#070d18_75%)] pb-14">
      <Atmosphere snow={40} motes={14} />
      <div className="relative mx-auto max-w-[1500px] px-2 pt-20 sm:px-6">
        <header className="text-center">
          <p className="font-heading text-xs tracking-[0.4em] text-teal-300">CARTOGRAPHY OF QUESTIONABLE ACCURACY</p>
          <h1 className="gilded-text font-display text-4xl sm:text-6xl">The Known World</h1>
          <Divider className="mt-2" />
          <p className="mx-auto mt-2 max-w-2xl font-fell text-lg italic text-cream/85">
            Tap a marker to read its lore. Some things on this map aren&apos;t markers at all. ({state.markersVisited.length}/{MARKERS.length} landmarks visited)
          </p>
        </header>

        <div className="relative mt-6">
          <div className="overflow-x-auto rounded-sm border-4 border-gold-700/80 shadow-[0_30px_60px_rgba(0,0,0,.6)] scroll-thin">
            <div className="relative min-w-[980px]">
              <HiddenCan id="can-map" className="bottom-[14%] left-[39%] z-20" tilt={-30} />
              <WorldMapArt
                chestFound={state.eggsFound.includes("hidden-chest")}
                onBottle={() =>
                  findEgg(
                    "bottle-message",
                    "A message in a bottle",
                    "It reads: “Ian. If you've found this, you're clicking random things on the map instead of doing the quest. Respect. — B.”",
                  )
                }
                onChest={() => {
                  if (state.eggsFound.includes("hidden-chest")) {
                    findEgg("hidden-chest", "An empty chest", "Just a note now: “Already looted. By you. Obviously.”");
                    return;
                  }
                  findEgg("hidden-chest", "X marks the spot!", "You dig up a tiny buried chest. Inside: a compass that's mostly sure where north is.");
                  dispatch({ type: "GRANT", effects: [{ type: "item", id: "compass" }] });
                }}
                onDragon={() => {
                  findEgg("crumble-map", "A doodled dragon", CRUMBLE_LINES[crumbleIdx % CRUMBLE_LINES.length]);
                  setCrumbleIdx((i) => i + 1);
                }}
                onGoose={() => findGoose("goose-map", "A goose is standing on the map legend. It has replaced the scale bar with itself. 1 goose = 100 leagues.")}
              >
                {MARKERS.map((m) => (
                  <Marker key={m.id} m={m} visited={state.markersVisited.includes(m.id)} active={sel?.id === m.id} onSelect={() => select(m)} />
                ))}
              </WorldMapArt>
            </div>
          </div>

          <AnimatePresence>
            {sel && Icon && (
              <motion.aside
                key={sel.id}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                className="parchment fixed inset-x-3 bottom-3 z-30 max-h-[50vh] overflow-y-auto border-2 border-gold-700 p-5 sm:absolute sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-96"
                aria-live="polite"
              >
                <button onClick={() => setSel(null)} aria-label="Close" className="absolute right-3 top-3 rounded-full p-1 text-ink hover:bg-gold-200">
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 font-heading text-[11px] uppercase tracking-[0.25em]" style={{ color: REALM_COLOR[sel.realm] }}>
                  <Icon className="h-4 w-4" />
                  {sel.realm === "iniquity" ? "Kingdom of Iniquity" : sel.realm === "arty" ? "Realm of Artemis" : sel.realm === "jinglevale" ? "Jinglevale" : "The Open Sea"}
                </div>
                <h2 className="font-display text-2xl leading-tight text-ink">{sel.title}</h2>
                <p className="mt-2 font-serif text-lg leading-snug text-ink">{sel.lore}</p>
                {sel.secret && (
                  <div className="mt-3">
                    {showSecret ? (
                      <p className="border-l-2 border-burgundy-600 pl-3 font-fell italic text-burgundy-800">{sel.secret}</p>
                    ) : (
                      <button onClick={() => setShowSecret(true)} className="font-heading text-xs uppercase tracking-widest text-burgundy-700 underline decoration-dotted">
                        Look closer…
                      </button>
                    )}
                  </div>
                )}
              </motion.aside>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <OrnateLink href="/heroes" variant="ghost">
            The Heroes
          </OrnateLink>
          <OrnateLink href="/quest">Open the Book of Chapters</OrnateLink>
        </div>
      </div>
    </div>
  );
}
