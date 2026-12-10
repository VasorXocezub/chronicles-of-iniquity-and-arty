"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import { Butterfly } from "@/components/art/Butterfly";
import { useState } from "react";
import { HeroFigure } from "@/components/art/HeroFigures";
import type { Mood } from "@/lib/types";
import { Goose } from "@/components/art/Creatures";
import { ItemIcon } from "@/components/art/ItemIcon";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider, Parchment } from "@/components/ui/Ornaments";
import { OrnateLink } from "@/components/ui/OrnateButton";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import { HiddenCan } from "@/components/game/HiddenCan";
import { ABILITY_NAMES, ARTY_CLASSES, HEROES, INIQUITY_CLASSES, formatMod, modifier, type ClassInfo } from "@/content/heroes";
import type { Ability, ArtyClass, IniquityClass } from "@/lib/types";
import { sound } from "@/lib/audio";

function GearSlot({ icon, name, tip }: { icon: string; name: string; tip: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          sound.play("click");
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={`${name}: ${tip}`}
        aria-expanded={open}
        className="grid aspect-square w-full place-items-center rounded-sm border-2 border-gold-700/70 bg-[radial-gradient(circle,#3a2a1a,#1f150c)] p-1.5 shadow-inner transition hover:-translate-y-0.5 hover:border-gold-300"
      >
        <ItemIcon id={icon} className="h-full w-full" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            role="tooltip"
            className="absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 rounded-sm border border-gold-500 bg-midnight-900 p-2.5 text-left shadow-xl"
          >
            <div className="font-heading text-[11px] uppercase tracking-widest text-gold-300">{name}</div>
            <div className="mt-0.5 font-serif text-sm leading-snug text-cream">{tip}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatBlock({ ab, score, note, isKey }: { ab: Ability; score: number; note: string; isKey: boolean }) {
  return (
    <div className="group relative flex flex-col items-center" tabIndex={0} aria-label={`${ABILITY_NAMES[ab]} ${score}, modifier ${formatMod(modifier(score))}. ${note}`}>
      <svg viewBox="0 0 60 66" className="h-16 w-14" aria-hidden>
        <path d="M30 2 L57 17 V49 L30 64 L3 49 V17Z" fill={isKey ? "#6e2a35" : "#f6eedb"} stroke="#7d5f1f" strokeWidth="2.5" />
        <path d="M30 8 L52 20 V46 L30 58 L8 46 V20Z" fill="none" stroke="#c9a24a" strokeWidth="1" />
        <text x="30" y="24" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="9" fill={isKey ? "#f5e4b3" : "#4a3624"}>
          {ab}
        </text>
        <text x="30" y="42" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="17" fill={isKey ? "#fff6d5" : "#2b1d12"}>
          {score}
        </text>
      </svg>
      <span className="-mt-1 rounded-full border border-gold-700 bg-parchment-100 px-2 font-heading text-xs text-ink">{formatMod(modifier(score))}</span>
      <span className="pointer-events-none absolute -bottom-11 left-1/2 z-10 hidden w-40 -translate-x-1/2 rounded-sm bg-midnight-900 p-1.5 text-center font-serif text-xs text-cream group-hover:block group-focus:block">
        {note}
      </span>
    </div>
  );
}

function ClassPicker<T extends string>({ options, value, onChange, label }: { options: Record<T, ClassInfo>; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap justify-center gap-1.5">
      {(Object.keys(options) as T[]).map((k) => (
        <button
          key={k}
          role="radio"
          aria-checked={value === k}
          onClick={() => {
            onChange(k);
            sound.play("chime");
          }}
          className={`border px-3 py-1 font-heading text-[11px] uppercase tracking-[0.18em] transition ${
            value === k ? "border-burgundy-700 bg-burgundy-700 text-gold-200 shadow" : "border-gold-700/60 bg-parchment-100/50 text-ink hover:bg-gold-200/60"
          }`}
        >
          {options[k].name}
        </button>
      ))}
    </div>
  );
}

/* Same full-body figure as in the story, standing in a little moonlit frame. Tap to make them react. */
const PLATE_MOODS: Record<"iniquity" | "arty", Mood[]> = {
  iniquity: ["neutral", "smug", "annoyed", "laugh", "emote"],
  arty: ["neutral", "smug", "emote", "laugh", "soft"],
};

function HeroPlate({ hero }: { hero: "iniquity" | "arty" }) {
  const [n, setN] = useState(0);
  const moods = PLATE_MOODS[hero];
  const mood = moods[n % moods.length];
  return (
    <button
      type="button"
      onClick={() => {
        setN((v) => v + 1);
        sound.play("click");
      }}
      aria-label={`${hero === "iniquity" ? "Iniquity" : "Arty"}: tap to make them react`}
      className="relative block aspect-[4/5] w-full overflow-hidden rounded-[3px] border-[3px] border-gold-600 bg-[radial-gradient(ellipse_at_50%_25%,#2c4670,#101c33_60%,#070d18)] shadow-[inset_0_0_0_2px_#2b1d12,inset_0_0_30px_rgba(0,0,0,.6)]"
    >
      <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
        <circle cx={hero === "iniquity" ? 158 : 42} cy="44" r="16" fill="#fbf5e6" opacity="0.9" />
        <circle cx={hero === "iniquity" ? 165 : 49} cy="39" r="14" fill="#16253f" />
        {[[30, 30], [70, 18], [110, 40], [140, 90], [20, 100], [180, 120], [96, 76], [60, 110]].map(([x, y], i) => (
          <circle key={i} cx={hero === "iniquity" ? x : 200 - x} cy={y} r={i % 3 === 0 ? 1.6 : 1} fill="#ead08c" className="twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
        ))}
        <path d="M0 205 Q50 188 100 198 T200 192 V250 H0z" fill="#dfe8f0" />
        <path d="M0 222 Q60 210 120 218 T200 214 V250 H0z" fill="#c4d2df" />
      </svg>
      <div className={`absolute inset-x-0 bottom-[4%] mx-auto w-[62%] ${hero === "arty" ? "-scale-x-100" : ""}`}>
        <HeroFigure hero={hero} mood={mood} talking={mood !== "neutral"} className="h-auto w-full" />
      </div>
      <span className="absolute bottom-1.5 right-2 font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-midnight-900/70">Tap me</span>
    </button>
  );
}

function Sheet({ hero }: { hero: "iniquity" | "arty" }) {
  const { state, dispatch, findEgg, findGoose } = useGame();
  const [revealed, setRevealed] = useState(state.eggsFound.includes("fleefer"));
  const H = HEROES[hero];
  const cls = hero === "iniquity" ? INIQUITY_CLASSES[state.classes.iniquity] : ARTY_CLASSES[state.classes.arty];

  return (
    <Parchment as="article" className="px-5 pb-8 pt-9 sm:px-8 xl:row-span-8 xl:grid xl:grid-cols-[minmax(0,240px)_1fr] xl:grid-rows-subgrid xl:gap-x-6 xl:gap-y-4">
      {/* On wide screens both sheets share one set of grid rows, so matching sections line up exactly. */}
      <header className="text-center xl:col-span-2 xl:self-start">
        <div className="font-heading text-[11px] uppercase tracking-[0.35em] text-burgundy-700">Character Sheet</div>
        {H.fullName ? (
          <>
            <h2 className="flex items-center justify-center gap-2 font-display text-4xl text-ink sm:text-5xl">
              <button
                type="button"
                onClick={() => {
                  if (!state.eggsFound.includes("butterfly")) findEgg("butterfly", "A butterfly lands on the page.", "Iniquity, once: “Saw a butterfly and thought of you.” She screenshotted it. Obviously.");
                }}
                aria-label="A small blue butterfly resting on the page"
                className="h-10 w-12 transition hover:scale-110"
              >
                <svg viewBox="-40 -32 80 56" className="h-full w-full" aria-hidden="true">
                  <Butterfly />
                </svg>
              </button>
              {H.fullName}
              <svg viewBox="-40 -32 80 56" className="h-10 w-12 -scale-x-100 opacity-80" aria-hidden="true">
                <Butterfly flap={false} color="#7fb0dc" />
              </svg>
            </h2>
            <p className="-mt-1 font-heading text-xs uppercase tracking-[0.3em] text-burgundy-700">called {H.name}</p>
          </>
        ) : (
          <h2 className="font-display text-4xl text-ink sm:text-5xl">{H.name}</h2>
        )}
        <p className="font-fell text-lg italic text-ink-soft">{cls.title}</p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-heading text-xs uppercase tracking-[0.18em] text-ink-soft">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {H.home}
          </span>
          <span>
            Level {H.level} <span className="normal-case italic tracking-normal">({H.levelNote})</span>
          </span>
        </div>
      </header>

      <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,240px)_1fr] xl:contents">
        <div className="mx-auto w-full max-w-[260px] xl:col-start-1 xl:row-span-7 xl:row-start-2">
          <motion.div whileHover={{ rotate: hero === "iniquity" ? -1.5 : 1.5, scale: 1.02 }} className="drop-shadow-[0_12px_20px_rgba(40,20,5,.45)]">
            <HeroPlate hero={hero} />
          </motion.div>
          <div className="mt-3 text-center">
            <div className="font-heading text-[11px] font-bold uppercase tracking-[0.25em] text-burgundy-700">Choose a class (tap one)</div>
            {hero === "iniquity" ? (
              <ClassPicker<IniquityClass> label="Choose Iniquity's class" options={INIQUITY_CLASSES} value={state.classes.iniquity} onChange={(v) => dispatch({ type: "SET_CLASS", hero: "iniquity", value: v })} />
            ) : (
              <ClassPicker<ArtyClass> label="Choose Arty's class" options={ARTY_CLASSES} value={state.classes.arty} onChange={(v) => dispatch({ type: "SET_CLASS", hero: "arty", value: v })} />
            )}
            <p className="mt-1 font-fell text-sm italic text-ink-soft">
              {hero === "iniquity" ? "Not yet canon. Pick the one that fits." : "Choose her calling."} You can change it any time. Key ability: {ABILITY_NAMES[cls.keyAbility]} (+2 on checks).
            </p>
          </div>
        </div>

        <div className="space-y-4 xl:contents xl:space-y-0">
          <div className="grid grid-cols-3 gap-y-3 sm:grid-cols-6 xl:col-start-2">
            {(Object.keys(H.attributes) as Ability[]).map((ab) => (
              <StatBlock key={ab} ab={ab} score={H.attributes[ab]} note={H.attributeNotes[ab]} isKey={ab === cls.keyAbility} />
            ))}
          </div>

          <section className="rounded-sm border border-gold-700/50 bg-parchment-100/40 p-3 xl:col-start-2">
            <div className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.2em] text-burgundy-700">
              <Sparkles className="h-4 w-4" /> Special Ability
            </div>
            <div className="font-display text-lg leading-tight">{cls.ability.name}</div>
            <p className="leading-snug">{cls.ability.text}</p>
            <p className="mt-1 font-fell text-[15px] italic text-ink-soft">{cls.flavour}</p>
          </section>

          <div className="grid gap-4 sm:grid-cols-2 xl:col-start-2">
            <section>
              <h3 className="font-heading text-xs uppercase tracking-[0.2em] text-forest-700">Strengths</h3>
              <ul className="mt-1 list-['✦_'] space-y-0.5 pl-5 leading-snug marker:text-gold-700">
                {H.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="font-heading text-xs uppercase tracking-[0.2em] text-burgundy-700">Weaknesses</h3>
              <ul className="mt-1 list-['✧_'] space-y-0.5 pl-5 leading-snug marker:text-burgundy-600">
                {H.weaknesses.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="xl:col-start-2">
            <h3 className="font-heading text-xs uppercase tracking-[0.2em] text-ink-soft">Inventory (hover or tap)</h3>
            <div className="mt-2 grid grid-cols-6 gap-2">
              {H.gear.map((g) => (
                <GearSlot key={g.name} {...g} />
              ))}
            </div>
          </section>

          <section className="xl:col-start-2">
            <h3 className="font-heading text-xs uppercase tracking-[0.2em] text-ink-soft">Personality</h3>
            <p className="drop-cap leading-snug">{H.personality}</p>
          </section>

          <section className="text-base xl:col-start-2">
            <span className="font-heading text-xs uppercase tracking-[0.2em] text-ink-soft">Known aliases: </span>
            {H.aliases.join(", ")}
            {H.secretAlias && (
              <>
                {", "}
                <button
                  onClick={() => {
                    setRevealed(true);
                    if (!state.eggsFound.includes("fleefer")) {
                      findEgg("fleefer", "Fleefer detected.", "Arty: “I knew you'd click it. Fleefer. I swear.”");
                      dispatch({ type: "GRANT", effects: [{ type: "achievement", id: "fleefer-detected" }] });
                    }
                  }}
                  className={`rounded-sm px-1 font-semibold transition ${revealed ? "bg-burgundy-700 text-gold-200" : "bg-ink text-ink hover:bg-ink-soft"}`}
                  aria-label={revealed ? H.secretAlias : "A redacted alias. Click to reveal."}
                >
                  {revealed ? H.secretAlias : "[REDACTED]"}
                </button>
              </>
            )}
          </section>

          <blockquote className="self-start border-l-4 border-gold-600 pl-4 xl:col-start-2">
            <p className="font-fell text-xl italic">“{H.quote}”</p>
            <footer className="mt-1 text-base text-ink-soft">
              <span className="font-heading text-xs uppercase tracking-widest">{hero === "iniquity" ? "Arty, immediately" : "Iniquity, also immediately"}:</span> “{H.quoteReply}”
            </footer>
          </blockquote>
        </div>
      </div>

      {hero === "arty" && (
        <button
          onClick={() => findGoose("goose-heroes", "A goose has been sitting on Arty's character sheet this whole time. It has added itself to her inventory.")}
          aria-label="Something white and feathery peeking over the edge of the sheet"
          className="absolute -bottom-3 right-6 h-12 w-10 opacity-90 transition hover:scale-110"
        >
          <svg viewBox="0 0 80 95" className="h-full w-full">
            <Goose />
          </svg>
        </button>
      )}
    </Parchment>
  );
}

export function Heroes() {
  const { state } = useGame();
  useAmbience("fire");
  const firstTime = state.completedChapters.length === 0;
  return (
    <div className="relative min-h-dvh bg-[radial-gradient(ellipse_at_top,#1c2f4f,#070d18_70%)] pb-16">
      <Atmosphere snow={60} motes={18} warm />
      <div className="relative mx-auto max-w-7xl px-3 pt-20 sm:px-6">
        <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <p className="font-heading text-xs tracking-[0.4em] text-teal-300">CHAPTER THE ZEROTH</p>
          <h1 className="gilded-text font-display text-4xl sm:text-6xl">The Heroes</h1>
          <Divider className="mt-2" />
          <p className="mx-auto mt-3 max-w-2xl font-fell text-lg italic text-cream/90 sm:text-xl">
            One from the frozen north. One from the sun-drenched south. Between them: an ocean, a big time difference, and an alarming amount of banter.
          </p>
        </motion.header>

        {firstTime && (
          <motion.ol
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            aria-label="Before you begin"
            className="mx-auto mt-6 flex max-w-3xl flex-col gap-2 border-2 border-gold-500/70 bg-midnight-900/80 px-4 py-3 text-left font-serif text-base text-cream shadow-[0_0_24px_rgba(201,162,74,.25)] sm:flex-row sm:items-center sm:gap-5 sm:px-5"
          >
            <li className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold-300">Before you begin</li>
            <li>
              <strong className="text-gold-200">1.</strong> Choose a class for each hero: tap one under their portrait.
            </li>
            <li>
              <strong className="text-gold-200">2.</strong> Then tap <strong className="text-gold-200">Begin Chapter I</strong> at the bottom.
            </li>
          </motion.ol>
        )}

        <div className="mt-10 grid gap-10 xl:grid-cols-2 xl:gap-y-0">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="xl:row-span-8 xl:grid xl:grid-rows-subgrid">
            <Sheet hero="iniquity" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} className="xl:row-span-8 xl:grid xl:grid-rows-subgrid">
            <Sheet hero="arty" />
          </motion.div>
        </div>

        <div className="relative mt-12 flex flex-col items-center gap-3 text-center">
          <HiddenCan id="can-heroes" className="-top-8 right-[4%] z-20" tilt={14} />
          <p className="font-fell text-lg italic text-cream/80">{firstTime ? "Your party is assembled. Well, it's two people. That counts." : "The party stands ready."}</p>
          {firstTime && <p className="font-serif text-sm text-cream/70">Stuck at any point? Tap the ? button at the top for how to play.</p>}
          <div className="flex flex-col gap-3 sm:flex-row">
            <OrnateLink href="/map" variant="ghost">
              View the World Map
            </OrnateLink>
            <OrnateLink href={firstTime ? "/quest/accidental-fellowship" : "/quest"}>{firstTime ? "Begin Chapter I" : "Open the Book of Chapters"}</OrnateLink>
          </div>
        </div>
      </div>
    </div>
  );
}
