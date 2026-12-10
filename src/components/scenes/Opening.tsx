"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookHeart, FastForward } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { KingdomScene } from "@/components/art/KingdomScene";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider } from "@/components/ui/Ornaments";
import { OrnateButton } from "@/components/ui/OrnateButton";
import { Modal } from "@/components/ui/Modal";
import { SoundToggle } from "@/components/game/Hud";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import { HiddenCan } from "@/components/game/HiddenCan";
import { ChristmasMorning } from "@/components/game/ChristmasMorning";
import { hasProgress } from "@/lib/game";
import { sound } from "@/lib/audio";

const TITLE_TOP = "THE CHRONICLES OF";
const TITLE_MAIN = "INIQUITY & ARTY";

/**
 * The book opening, about 4.6 seconds: the closed book rises and rests for a
 * moment, the covers lift slowly, the first line appears on the glowing pages,
 * and then we fall into the story. Click anywhere (or the Skip button) to skip.
 */
function BookTransition({ onDone }: { onDone: () => void }) {
  const done = useRef(false);
  useEffect(() => {
    const t = window.setTimeout(() => sound.play("creak"), 1100);
    return () => window.clearTimeout(t);
  }, []);
  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone();
  };
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-midnight-950/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ perspective: 1800 }} onClick={finish}>
      <button type="button" onClick={finish} className="absolute bottom-6 right-6 z-10 font-heading text-[10px] uppercase tracking-[0.25em] text-gold-200/70 hover:text-gold-200">
        Skip ›
      </button>
      <motion.div
        className="relative"
        style={{ height: "min(78vh, 640px)", width: "min(92vw, 900px)" }}
        initial={{ scale: 0.7, y: 60 }}
        animate={{ scale: [0.7, 1, 1, 2.4], y: [60, 0, 0, 0], opacity: [1, 1, 1, 0] }}
        transition={{ duration: 4.6, times: [0, 0.18, 0.8, 1], ease: "easeInOut" }}
        onAnimationComplete={finish}
      >
        {/* glowing pages revealed underneath */}
        <div className="parchment absolute inset-0 grid place-items-center overflow-hidden rounded-sm">
          <div className="absolute inset-y-0 left-1/2 w-px bg-ink/30 shadow-[0_0_30px_10px_rgba(80,50,20,.25)]" />
          <motion.div className="text-center" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.9 }}>
            <p className="font-fell text-2xl italic text-ink-soft">Once upon a time, in two very distant lands…</p>
          </motion.div>
          <motion.div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,240,190,.9),transparent_60%)]" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.45] }} transition={{ delay: 1.5, duration: 2.2 }} />
        </div>
        {/* left cover */}
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 origin-left rounded-l-md border-4 border-gold-700 bg-[linear-gradient(135deg,#6e2a35,#3d141c)] shadow-2xl [backface-visibility:hidden]"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: -170 }}
          transition={{ delay: 1.1, duration: 2.1, ease: [0.45, 0, 0.25, 1] }}
        >
          <div className="absolute inset-4 border-2 border-gold-500/70" />
        </motion.div>
        {/* right cover */}
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 origin-right rounded-r-md border-4 border-gold-700 bg-[linear-gradient(225deg,#6e2a35,#3d141c)] shadow-2xl [backface-visibility:hidden]"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: 170 }}
          transition={{ delay: 1.1, duration: 2.1, ease: [0.45, 0, 0.25, 1] }}
        >
          <div className="absolute inset-4 border-2 border-gold-500/70" />
        </motion.div>
        {/* emblem spanning the seam, fades as covers open */}
        <motion.div className="pointer-events-none absolute inset-0 grid place-items-center" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 0.95, duration: 0.5 }}>
          <div className="text-center">
            <div className="gilded-text font-display text-4xl sm:text-6xl">I &amp; A</div>
            <Divider />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Opening() {
  const { state, hydrated, findGoose, findEgg, dispatch } = useGame();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [skip, setSkip] = useState(false);
  const [opening, setOpening] = useState(false);
  const [target, setTarget] = useState("/heroes");
  useAmbience("night");

  useEffect(() => {
    // sessionStorage only exists in the browser, so this must run after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (sessionStorage.getItem("chronicles-skip-intro") === "1") setSkip(true);
  }, []);

  // wait for hydration: the server cannot know the visitor's motion preference
  const quick = skip || (hydrated && !!reduce);
  // Hide the Skip button once the intro has finished playing.
  const [introDone, setIntroDone] = useState(false);
  useEffect(() => {
    if (quick) return;
    const t = window.setTimeout(() => setIntroDone(true), 5200);
    return () => window.clearTimeout(t);
  }, [quick]);
  const returning = hydrated && hasProgress(state);

  const go = (dest: string) => {
    setTarget(dest);
    sound.play("page");
    // the storybook opening is for starting the story; the treasure goes straight to the chest
    if (quick || dest === "/treasure") router.push(dest);
    else setOpening(true);
  };

  /* First visit: offer the Book of Memories straight away, now or later. */
  // at the end of the quest the chest comes first; the memories surface after the letter instead
  const shouldAsk = hydrated && !state.questComplete && !!state.flags.christmasGreeted && !state.flags.memoriesSeen && !state.flags.memoriesPrompted;
  const [askReady, setAskReady] = useState(false);
  useEffect(() => {
    if (!shouldAsk) return;
    const t = window.setTimeout(() => setAskReady(true), quick ? 400 : 5200);
    return () => window.clearTimeout(t);
  }, [shouldAsk, quick]);
  const answerMemories = (now: boolean) => {
    dispatch({ type: "GRANT", effects: [{ type: "flag", key: "memoriesPrompted", value: true }] });
    if (now) go("/memories");
  };

  const letterDelay = (i: number, base: number) => (quick ? 0 : base + i * 0.05);

  return (
    <div className="relative h-dvh min-h-[560px] overflow-hidden bg-midnight-950">
      <KingdomScene
        onGoose={() => findGoose("goose-village", "A goose was hiding behind the cottage. It looks at you as if YOU are the one who's out of place.")}
        onWindow={() =>
          findEgg(
            "castle-window",
            "Through the glowing window…",
            "…you see Arty, long past her bedtime, waiting in a lobby. “He said five minutes,” she mutters. It has been forty. She waits anyway.",
          )
        }
      />
      <Atmosphere snow={160} motes={30} />
      <HiddenCan id="can-title" className="bottom-[7%] left-[3%] z-20 sm:left-[12%]" tilt={-18} />

      {/* top controls */}
      <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-5 sm:top-5">
        {!quick && !introDone && (
          <button
            onClick={() => {
              setSkip(true);
              sessionStorage.setItem("chronicles-skip-intro", "1");
            }}
            className="flex items-center gap-1.5 rounded-full border border-gold-500/60 bg-midnight-900/70 px-3 py-2 font-heading text-[11px] uppercase tracking-[0.2em] text-gold-200 backdrop-blur-sm hover:border-gold-200"
          >
            <FastForward className="h-3.5 w-3.5" /> Skip animation
          </button>
        )}
        <SoundToggle />
      </div>

      {/* title block */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-[8vh] pt-16 text-center sm:pb-[16vh] sm:pt-0">
        <div className="absolute left-1/2 top-[40%] h-[60vh] w-[min(1100px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(7,13,24,.7),transparent)]" aria-hidden />
        <h1 className="relative">
          <span className="block font-heading text-sm tracking-[0.5em] text-gold-200 sm:text-lg" aria-label={TITLE_TOP}>
            {TITLE_TOP.split("").map((ch, i) => (
              <motion.span key={i} aria-hidden initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: letterDelay(i, 0.4), duration: 0.5 }} className="inline-block whitespace-pre">
                {ch}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="gilded-text mt-2 block font-display text-[clamp(2.3rem,8vw,6.5rem)] font-black leading-[0.95]"
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ delay: quick ? 0 : 1.3, duration: quick ? 0.2 : 1.6, ease: "easeOut" }}
          >
            {TITLE_MAIN}
          </motion.span>
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: quick ? 0 : 2.6, duration: 0.8 }} className="relative">
          <Divider className="mt-4" />
          <p className="mt-2 font-heading text-xs tracking-[0.45em] text-teal-300 sm:text-base">A VERY UNWISE CHRISTMAS QUEST</p>
        </motion.div>
        <motion.p
          className="relative mt-6 max-w-xl font-fell text-lg italic leading-relaxed text-cream/95 text-glow sm:text-2xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: quick ? 0 : 3.3, duration: 1 }}
        >
          “Two adventurers. Two distant worlds. One friendship that probably shouldn&apos;t be left unsupervised.”
        </motion.p>
        <motion.div
          className="relative mt-9 flex flex-col items-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: quick ? 0 : 4.1, duration: 0.8 }}
        >
          {returning ? (
            <>
              <OrnateButton onClick={() => go(state.questComplete ? "/treasure" : "/quest")} className="text-base">
                {state.questComplete ? "Return to the Treasure" : "Continue the Adventure"}
              </OrnateButton>
              <OrnateButton variant="ghost" onClick={() => go("/heroes")}>
                Meet the Heroes
              </OrnateButton>
              <OrnateButton variant="ghost" onClick={() => go("/memories")}>
                Book of Memories
              </OrnateButton>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <OrnateButton onClick={() => go("/heroes")} className="px-12 py-4 text-base">
                ✦ Start Adventure ✦
              </OrnateButton>
              <p className="rounded-lg border border-gold-500/35 bg-midnight-950/85 px-4 py-2 text-center font-serif text-[15px] leading-snug text-cream shadow-lg shadow-black/40 sm:text-lg">
                First you&apos;ll meet the heroes and choose their classes.
              </p>
              <OrnateButton variant="burgundy" onClick={() => go("/memories")} className="mt-1">
                <BookHeart className="mr-2 inline h-4 w-4 align-[-2px]" aria-hidden /> Book of Memories
              </OrnateButton>
            </div>
          )}
        </motion.div>
        {returning && (
          <button
            className="relative mt-4 rounded-full bg-midnight-950/55 px-3 py-1 font-heading text-[10px] uppercase tracking-[0.25em] text-gold-200/80 hover:text-gold-200"
            onClick={() => {
              if (window.confirm("Start a brand-new adventure? Your current progress will be erased.")) {
                dispatch({ type: "RESET" });
              }
            }}
          >
            Begin a new adventure
          </button>
        )}
      </div>

      <Modal open={shouldAsk && askReady && !opening} onClose={() => answerMemories(false)} title="Before You Begin…" subtitle="Arty tucked something in with the story">
        <div className="flex flex-col items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-gold-500 bg-midnight-900 text-gold-200 shadow-[0_0_24px_rgba(201,162,74,.5)]">
            <BookHeart className="h-8 w-8" />
          </span>
          <h3 className="mt-3 font-display text-2xl text-ink">The Book of Memories</h3>
          <p className="mt-2 max-w-md font-serif text-lg leading-snug text-ink">Photos and videos of the two of you. Would you like to look now, or save it for later?</p>
          <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row">
            <OrnateButton onClick={() => answerMemories(true)} className="px-8 text-base">
              ✦ View it now ✦
            </OrnateButton>
            <OrnateButton variant="ghost" onClick={() => answerMemories(false)}>
              Save it for later
            </OrnateButton>
          </div>
          <p className="mt-4 max-w-md font-fell text-base italic text-ink-soft">It will wait for you behind the glowing book button at the top of every page.</p>
        </div>
      </Modal>

      <ChristmasMorning />

      <AnimatePresence>{opening && <BookTransition onDone={() => router.push(target)} />}</AnimatePresence>
    </div>
  );
}
