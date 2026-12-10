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

/* End credits, then a blooper reel of real lines from their games. */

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

type Line = { who: "ian" | "arty"; text: string };
const BLOOPERS: { title: string; lines: Line[] }[] = [
  {
    title: "Take 1: Avenge Me",
    lines: [
      { who: "ian", text: "You better not let him kill me… Avenge me." },
      { who: "arty", text: "I don't even see where he is." },
      { who: "ian", text: "Avenge me." },
      { who: "arty", text: "He's gonna kill me before I kill him." },
    ],
  },
  {
    title: "Take 2: The Infinite",
    lines: [
      { who: "ian", text: "You missed half of your shotgun shot. Bro, did you even hit him?" },
      { who: "arty", text: "Impossible. Then he had overshield." },
      { who: "ian", text: "His overshield says full too. You sure you hit him?" },
      { who: "arty", text: "Wow. He's probably an infinite." },
      { who: "ian", text: "He's not an infinite. We just tried to do the math." },
    ],
  },
  {
    title: "Take 3: Directly Above You",
    lines: [
      { who: "ian", text: "Bro, I'm all the way up here. Why are you down there?" },
      { who: "arty", text: "Where's up here, bro?" },
      { who: "ian", text: "Use your plunger gun. I am directly above you. I'm on the top of this building." },
      { who: "arty", text: "Jeez, then why didn't you say so? The person is here." },
      { who: "ian", text: "A person is here, yes." },
      { who: "arty", text: "Saved your life." },
    ],
  },
  {
    title: "Take 4: To You",
    lines: [
      { who: "arty", text: "Where are you going, bro?" },
      { who: "ian", text: "To you." },
    ],
  },
  {
    title: "Take 5: The Infinity Chest",
    lines: [
      { who: "arty", text: "Wow. You saw that? He stole my ammo." },
      { who: "ian", text: "Did you keep that spicy one, at least?" },
      { who: "ian", text: "The spicy ones are worth more." },
      { who: "ian", text: "And you say I don't give you anything." },
    ],
  },
  {
    title: "Take 6: Lobby Life",
    lines: [
      { who: "arty", text: "HOP ON THE GAMMMMMME. I'M WAITING." },
      { who: "ian", text: "Get in, my passenger princess." },
      { who: "arty", text: "Can you use that big stick to heal me at least?" },
      { who: "ian", text: "Or more to the point, we dead, BRA." },
      { who: "arty", text: "Get me a crown." },
      { who: "ian", text: "Wow." },
    ],
  },
  {
    title: "Take 7: The Loot",
    lines: [
      { who: "arty", text: "Still complaining about me taking your loot?" },
      { who: "ian", text: "Oh, you took my loot? I didn't notice." },
    ],
  },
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
          <p className="mt-2 font-fell text-lg italic text-ink-soft">Finish the quest first. No skipping to the bloopers, Fleefer.</p>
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

        <div className="mt-[16vh]">
          <h2 className="gilded-text font-display text-4xl sm:text-5xl">Bloopers</h2>
          <p className="mt-2 font-fell text-lg italic text-cream/80">Real lines. Real games. No retakes.</p>
          <Divider className="mt-3" />
        </div>
        <div className="mt-8 space-y-6 text-left">
          {BLOOPERS.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20, rotate: i % 2 ? 1 : -1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              onViewportEnter={() => {
                if (i === BLOOPERS.length - 1) dispatch({ type: "GRANT", effects: [{ type: "achievement", id: "roll-credits" }] });
              }}
            >
              <Parchment className="px-5 py-5 sm:px-8">
                <div className="flex items-center justify-between font-heading text-xs font-bold uppercase tracking-[0.25em] text-burgundy-700">
                  <span>{b.title}</span>
                  <span className="rounded-sm border border-burgundy-700/60 px-1.5 py-0.5 text-[10px]">Blooper</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {b.lines.map((l, j) => (
                    <li key={j} className="flex gap-3">
                      <span className={`w-12 shrink-0 pt-1 font-heading text-[11px] font-bold uppercase tracking-[0.15em] ${l.who === "ian" ? "text-burgundy-700" : "text-forest-700"}`}>{l.who === "ian" ? "Ian" : "Arty"}</span>
                      <span className="font-serif text-lg leading-snug text-ink">“{l.text}”</span>
                    </li>
                  ))}
                </ul>
              </Parchment>
            </motion.div>
          ))}
        </div>

        <div className="mt-[16vh]">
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
        </div>
      </div>
    </div>
  );
}
