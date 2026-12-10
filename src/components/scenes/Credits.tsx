"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";
import { useEffect, useRef } from "react";
import { HeroFigure } from "@/components/art/HeroFigures";
import { Butterfly } from "@/components/art/Butterfly";
import { SpeakerAvatar } from "@/components/art/Creatures";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider, Parchment } from "@/components/ui/Ornaments";
import { OrnateLink } from "@/components/ui/OrnateButton";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import type { Speaker } from "@/lib/types";

/* End credits: cast and crew. */

const CAST: [Speaker, string, string][] = [
  ["iniquity", "Iniquity", "the sweat that never misses, as himself"],
  ["arty", "Arty", "the loot thief, as herself"],
  ["goose", "Sir Honksworth", "the goose (uncredited, by his own request)"],
  ["wizard", "Archmage Bramblewhisk", "a wizard on a budget"],
  ["mags", "Old Mags", "the tavern keeper"],
  ["gary", "Gary the Yeti", "Head of Paperwork"],
  ["crumble", "Crumble", "a very fluffy dragon"],
  ["sprites", "The Frost Sprites", "toll collectors"],
  ["sword", "The Sword", "screaming, mostly"],
];

const CREW: [string, string][] = [
  ["Loot Management", "Arty"],
  ["Complaints Department", "Iniquity"],
  ["Hydration Consultant", "Arty (“Monster counts”)"],
  ["Lag", "Provided by the ocean between them"],
  ["Time Zone Maths", "Nobody. Nobody can do it."],
  ["Catering", "Elixir of the Green Claw"],
  ["Ping", "140, on a good day"],
  ["Filmed on location in", "The Zero Build Lands"],
];

export function Credits() {
  const { state, dispatch } = useGame();
  const reduce = useReducedMotion();
  useAmbience("festive");
  const stopped = useRef(false);

  /* Roll the credits: scroll slowly until the reader touches anything. */
  useEffect(() => {
    if (!state.questComplete || reduce) return;
    stopped.current = false;
    const stop = () => (stopped.current = true);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const start = window.setTimeout(() => {
      const tick = (t: number) => {
        if (stopped.current) return;
        acc += ((t - last) / 1000) * 38;
        last = t;
        if (acc >= 1) {
          window.scrollBy(0, Math.floor(acc));
          acc -= Math.floor(acc);
        }
        if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 2) raf = requestAnimationFrame(tick);
      };
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }, 1800);
    return () => {
      window.clearTimeout(start);
      cancelAnimationFrame(raf);
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, [state.questComplete, reduce]);

  if (!state.questComplete) {
    return (
      <div className="relative grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_top,#1c2f4f,#070d18_70%)] px-4">
        <Parchment className="max-w-lg p-10 text-center">
          <Lock className="mx-auto h-10 w-10 text-burgundy-700" />
          <h1 className="mt-2 font-display text-3xl text-ink">The credits haven&apos;t rolled yet</h1>
          <p className="mt-2 font-fell text-lg italic text-ink-soft">Finish the quest first. No skipping to the end, Fleefer.</p>
          <OrnateLink href="/quest" className="mt-6">
            Back to the Book of Chapters
          </OrnateLink>
        </Parchment>
      </div>
    );
  }

  return (
    <div className="relative min-h-dvh bg-[radial-gradient(ellipse_at_top,#1c2f4f,#070d18_70%)] pb-24 text-center">
      <Atmosphere snow={70} motes={20} warm />
      <div className="relative mx-auto max-w-2xl px-4 pt-[38vh]">
        <p className="font-heading text-xs font-bold tracking-[0.45em] text-teal-300">THE END</p>
        <h1 className="gilded-text mt-2 font-display text-4xl sm:text-6xl">The Chronicles of Iniquity &amp; Arty</h1>
        <Divider className="mt-3" />
        <p className="mt-3 font-fell text-xl italic text-cream/90">A Very Unwise Christmas Quest</p>

        <div className="mt-[22vh] flex items-end justify-center gap-6">
          <HeroFigure hero="iniquity" mood="smug" className="h-40 w-24" />
          <div className="-scale-x-100">
            <HeroFigure hero="arty" mood="emote" className="h-40 w-24" />
          </div>
        </div>

        <h2 className="mt-12 font-heading text-sm font-bold tracking-[0.4em] text-gold-300">STARRING</h2>
        <ul className="mt-6 space-y-6">
          {CAST.map(([sp, name, role]) => (
            <li key={sp} className="flex flex-col items-center">
              <div className="h-14 w-14">
                <SpeakerAvatar speaker={sp} />
              </div>
              <div className="mt-2 font-display text-2xl text-gold-100">{name}</div>
              <div className="font-fell text-lg italic text-cream/80">{role}</div>
            </li>
          ))}
        </ul>

        <h2 className="mt-[16vh] font-heading text-sm font-bold tracking-[0.4em] text-gold-300">CREW</h2>
        <dl className="mt-6 space-y-4">
          {CREW.map(([job, who]) => (
            <div key={job}>
              <dt className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-teal-300">{job}</dt>
              <dd className="font-serif text-xl text-cream">{who}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-[12vh] font-fell text-lg italic text-cream/80">No geese were harmed in the making of this quest. Several were annoyed.</p>

        <motion.div
          className="mt-[16vh]"
          onViewportEnter={() => dispatch({ type: "GRANT", effects: [{ type: "achievement", id: "roll-credits" }] })}
        >
          <svg viewBox="-40 -32 80 56" className="mx-auto h-12 w-16" aria-hidden="true">
            <Butterfly />
          </svg>
          <p className="mt-3 font-fell text-xl italic text-cream/90">Made with love (and a lot of stolen loot) by Arty, for Ian.</p>
          <p className="mt-6 font-display text-3xl text-gold-200 text-glow">Same time tomorrow?</p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <OrnateLink href="/memories">Book of Memories</OrnateLink>
            <OrnateLink href="/treasure" variant="ghost">
              Back to the letter
            </OrnateLink>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
