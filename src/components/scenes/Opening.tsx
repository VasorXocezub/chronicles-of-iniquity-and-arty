"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookHeart, FastForward } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { KingdomScene } from "@/components/art/KingdomScene";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider } from "@/components/ui/Ornaments";
import { Butterfly } from "@/components/art/Butterfly";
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

/* Timings (seconds) for the storybook opening. Slow on purpose: it should feel like a real book. */
const BOOK = {
  rise: 0.9,
  coverAt: 1.0,
  coverDur: 1.9,
  pagesAt: 2.1,
  pageDur: 1.1,
  pageGap: 0.28,
  textAt: 3.7,
  zoomAt: 5.4,
  total: 6.5,
};
const LEAVES = 3;

/** One sheet hinged on the spine: a front face and a back face, swung over in 3D. */
function Leaf({
  at,
  dur,
  z,
  front,
  back,
}: {
  at: number;
  dur: number;
  z: number;
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  return (
    <motion.div
      className="absolute inset-y-0 left-1/2 w-1/2 origin-left [transform-style:preserve-3d]"
      initial={{ rotateY: 0 }}
      animate={{ rotateY: -180 }}
      transition={{ delay: at, duration: dur, ease: [0.45, 0.05, 0.25, 1] }}
    >
      <div
        className="absolute inset-0 [transform-style:preserve-3d]"
        style={{ transform: `translateZ(${z}px)` }}
      >
        <div className="absolute inset-0 [backface-visibility:hidden]">
          {front}
        </div>
        <div
          className="absolute inset-0 [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          {back}
        </div>
      </div>
    </motion.div>
  );
}

function PageFace({
  side,
  children,
}: {
  side: "left" | "right";
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`parchment absolute inset-0 grid place-items-center overflow-hidden px-[8%] text-center ${side === "left" ? "rounded-l-sm" : "rounded-r-sm"}`}
      style={{
        boxShadow:
          side === "left"
            ? "inset -18px 0 24px -12px rgba(60,35,10,.45)"
            : "inset 18px 0 24px -12px rgba(60,35,10,.45)",
      }}
    >
      {children}
    </div>
  );
}

function CoverFront() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-r-md border-[3px] border-gold-700 bg-[radial-gradient(ellipse_at_30%_20%,#8c3a46,#4a1820_70%)] shadow-[0_20px_50px_rgba(0,0,0,.6)]">
      <div className="absolute inset-y-0 left-0 w-[9%] bg-[linear-gradient(90deg,#2a0c11,#5a1f29_60%,#3d141c)]" />
      <div className="absolute inset-[7%] left-[14%] rounded-sm border-2 border-gold-500/70" />
      <div className="absolute inset-[9.5%] left-[16.5%] rounded-sm border border-gold-500/40" />
      <div className="absolute inset-0 left-[9%] grid place-items-center text-center">
        <div>
          <p className="font-heading text-[clamp(7px,1.3vw,12px)] tracking-[0.35em] text-gold-200/90">
            THE CHRONICLES OF
          </p>
          <p className="gilded-text mt-1 font-display text-[clamp(22px,5.5vw,54px)] leading-none">
            I &amp; A
          </p>
          <Divider className="mt-1 scale-75" />
          <p className="font-fell text-[clamp(8px,1.4vw,14px)] italic text-gold-200/80">
            A Very Unwise Christmas Quest
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * The storybook opening, about 6.5 seconds. The closed book rises, its cover swings
 * open on the spine, a few pages fan across, the first line appears on the spread,
 * and then we fall into the page. Click anywhere (or Skip) to skip.
 */
function BookTransition({
  onDone,
  line,
}: {
  onDone: () => void;
  line: string;
}) {
  const done = useRef(false);
  // opening -> hold (spread stays open until a tap) -> zoom (slowly falls into the page)
  const [phase, setPhase] = useState<"opening" | "hold" | "zoom">("opening");
  useEffect(() => {
    const h = window.setTimeout(() => setPhase((p) => (p === "opening" ? "hold" : p)), (BOOK.textAt + 1.2) * 1000);
    return () => window.clearTimeout(h);
  }, []);
  useEffect(() => {
    const t = window.setTimeout(() => sound.play("creak"), BOOK.coverAt * 1000);
    const pages = Array.from({ length: LEAVES }, (_, i) =>
      window.setTimeout(
        () => sound.play("page"),
        (BOOK.pagesAt + i * BOOK.pageGap + 0.3) * 1000,
      ),
    );
    return () => [t, ...pages].forEach((x) => window.clearTimeout(x));
  }, []);
  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone();
  };
  const at = (sec: number) => sec / BOOK.total;
  const turn = () => {
    if (phase === "hold") {
      sound.play("page");
      setPhase("zoom");
    } else if (phase === "opening") finish();
  };
  const openEnd = BOOK.coverAt + BOOK.coverDur;
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-midnight-950/90"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={turn}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="absolute bottom-6 right-6 z-10 font-heading text-[10px] uppercase tracking-[0.25em] text-gold-200/70 hover:text-gold-200"
      >
        Skip ›
      </button>
      <AnimatePresence>
        {phase === "hold" && (
          <motion.button
            key="turn"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              turn();
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-0 bottom-[6vh] z-10 mx-auto w-fit rounded-full border border-gold-500/70 bg-midnight-900/85 px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold-100 shadow-lg hover:border-gold-200"
          >
            <span className="animate-pulse">Turn the page ›</span>
          </motion.button>
        )}
      </AnimatePresence>
      {/* zoom into the page at the end */}
      <motion.div
        style={{ perspective: 2200 }}
        animate={phase === "zoom" ? { scale: 2.3, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: phase === "zoom" ? 2.2 : 0, ease: "easeIn" }}
        onAnimationComplete={() => {
          if (phase === "zoom") finish();
        }}
      >
        {/* the book: rises closed (cover centred), then slides so the open spread is centred */}
        <motion.div
          className="relative [transform-style:preserve-3d]"
          style={{
            width: "min(94vw, 900px)",
            height: "min(68vh, calc(min(94vw, 900px) * 0.68))",
          }}
          initial={{ y: 80, scale: 0.75, x: "-25%", rotateX: 8 }}
          animate={{
            y: [80, 0, 0, 0],
            scale: [0.75, 1, 1, 1],
            x: ["-25%", "-25%", "-25%", "0%"],
            rotateX: [8, 8, 8, 4],
          }}
          transition={{
            duration: openEnd,
            times: [
              0,
              at(BOOK.rise) * (BOOK.total / openEnd),
              BOOK.coverAt / openEnd,
              1,
            ],
            ease: "easeInOut",
          }}
        >
          {/* back cover under the right-hand pages */}
          <div className="absolute inset-y-0 left-1/2 w-1/2 rounded-r-md border-[3px] border-gold-700 bg-[linear-gradient(225deg,#6e2a35,#3d141c)] shadow-[0_20px_50px_rgba(0,0,0,.6)]" />
          {/* page block on the right: stacked page edges and the first line */}
          <div className="absolute inset-y-[2.5%] left-1/2 w-[48%]">
            <div className="absolute inset-y-[1%] -right-[6px] w-[8px] rounded-r-sm bg-[repeating-linear-gradient(180deg,#efe0bb_0_2px,#cdb98c_2px_3px)]" />
            <PageFace side="right">
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: BOOK.textAt, duration: 1 }}
              >
                <p className="font-script text-[clamp(26px,5vw,48px)] leading-none text-burgundy-800">
                  Chapter the First
                </p>
                <Divider tone="ink" className="my-2 scale-75" />
                <p className="font-fell text-[clamp(13px,2.3vw,24px)] italic leading-snug text-ink-soft">
                  {line}
                </p>
              </motion.div>
              <motion.div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,240,190,.75),transparent_65%)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.8, 0.35] }}
                transition={{ delay: BOOK.textAt - 0.4, duration: 2 }}
              />
            </PageFace>
          </div>
          {/* fanning pages, top sheet flips last so it lands on top of the left side */}
          {Array.from({ length: LEAVES }).map((_, i) => {
            const isLast = i === LEAVES - 1;
            return (
              <Leaf
                key={i}
                at={BOOK.pagesAt + i * BOOK.pageGap}
                dur={BOOK.pageDur}
                z={LEAVES - i}
                front={
                  <div className="absolute inset-y-[2.5%] left-0 right-[4%]">
                    <PageFace side="right" />
                  </div>
                }
                back={
                  <div className="absolute inset-y-[2.5%] left-[4%] right-0">
                    <PageFace side="left">
                      {isLast && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: BOOK.textAt, duration: 1 }}
                        >
                          <svg
                            viewBox="-40 -32 80 56"
                            className="mx-auto h-10 w-14 sm:h-14 sm:w-20"
                            aria-hidden
                          >
                            <Butterfly />
                          </svg>
                          <p className="mt-2 font-heading text-[clamp(8px,1.4vw,13px)] tracking-[0.3em] text-ink-soft">
                            FOR INIQUITY
                          </p>
                          <p className="font-fell text-[clamp(11px,1.8vw,17px)] italic text-ink-soft">
                            with love, from Arty
                          </p>
                        </motion.div>
                      )}
                    </PageFace>
                  </div>
                }
              />
            );
          })}
          {/* the front cover, hinged on the spine; its inside is the endpaper */}
          <Leaf
            at={BOOK.coverAt}
            dur={BOOK.coverDur}
            z={LEAVES + 2}
            front={<CoverFront />}
            back={
              <div className="absolute inset-0 rounded-l-md border-[3px] border-gold-700 bg-[radial-gradient(circle_at_50%_50%,#6e2a35,#3d141c)]">
                <div className="absolute inset-[5%] rounded-sm bg-[repeating-linear-gradient(45deg,#e9d6a8_0_6px,#dcc694_6px_12px)] opacity-90" />
              </div>
            }
          />
          {/* spine shadow */}
          <div
            className="pointer-events-none absolute inset-y-0 left-[48.5%] w-[3%] bg-[linear-gradient(90deg,transparent,rgba(40,20,5,.35),transparent)]"
            style={{ transform: "translateZ(8px)" }}
          />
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
  const shouldAsk =
    hydrated &&
    !state.questComplete &&
    !!state.flags.christmasGreeted &&
    !state.flags.memoriesSeen &&
    !state.flags.memoriesPrompted;
  const [askReady, setAskReady] = useState(false);
  useEffect(() => {
    if (!shouldAsk) return;
    const t = window.setTimeout(() => setAskReady(true), quick ? 400 : 5200);
    return () => window.clearTimeout(t);
  }, [shouldAsk, quick]);
  const answerMemories = (now: boolean) => {
    dispatch({
      type: "GRANT",
      effects: [{ type: "flag", key: "memoriesPrompted", value: true }],
    });
    if (now) go("/memories");
  };

  const letterDelay = (i: number, base: number) =>
    quick ? 0 : base + i * 0.05;

  return (
    <div className="relative h-dvh min-h-[560px] overflow-hidden bg-midnight-950">
      <KingdomScene
        onGoose={() =>
          findGoose(
            "goose-village",
            "A goose was hiding behind the cottage. It looks at you as if YOU are the one who's out of place.",
          )
        }
        onWindow={() =>
          findEgg(
            "castle-window",
            "Through the glowing window…",
            "…you see Arty, long past her bedtime, waiting in a lobby. “He said five minutes,” she mutters. It has been forty. She waits anyway.",
          )
        }
      />
      <Atmosphere snow={160} motes={30} />
      <HiddenCan
        id="can-title"
        className="bottom-[7%] left-[3%] z-20 sm:left-[12%]"
        tilt={-18}
      />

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
        <div
          className="absolute left-1/2 top-[40%] h-[60vh] w-[min(1100px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(7,13,24,.7),transparent)]"
          aria-hidden
        />
        <h1 className="relative">
          <span
            className="block font-heading text-sm tracking-[0.5em] text-gold-200 sm:text-lg"
            aria-label={TITLE_TOP}
          >
            {TITLE_TOP.split("").map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: letterDelay(i, 0.4), duration: 0.5 }}
                className="inline-block whitespace-pre"
              >
                {ch}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="gilded-text mt-2 block font-display text-[clamp(2.3rem,8vw,6.5rem)] font-black leading-[0.95]"
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{
              delay: quick ? 0 : 1.3,
              duration: quick ? 0.2 : 1.6,
              ease: "easeOut",
            }}
          >
            {TITLE_MAIN}
          </motion.span>
        </h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: quick ? 0 : 2.6, duration: 0.8 }}
          className="relative"
        >
          <Divider className="mt-4" />
          <p className="mt-2 font-heading text-xs tracking-[0.45em] text-teal-300 sm:text-base">
            A VERY UNWISE CHRISTMAS QUEST
          </p>
        </motion.div>
        <motion.p
          className="relative mt-6 max-w-xl font-fell text-lg italic leading-relaxed text-cream/95 text-glow sm:text-2xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: quick ? 0 : 3.3, duration: 1 }}
        >
          “Two adventurers. Two distant worlds. One friendship that probably
          shouldn&apos;t be left unsupervised.”
        </motion.p>
        <motion.div
          className="relative mt-9 flex flex-col items-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: quick ? 0 : 4.1, duration: 0.8 }}
        >
          {returning ? (
            <>
              <OrnateButton
                onClick={() => go(state.questComplete ? "/treasure" : "/quest")}
                className="text-base"
              >
                {state.questComplete
                  ? "Return to the Treasure"
                  : "Continue the Adventure"}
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
              <OrnateButton
                onClick={() => go("/heroes")}
                className="px-12 py-4 text-base"
              >
                ✦ Start Adventure ✦
              </OrnateButton>
              <p className="rounded-lg border border-gold-500/35 bg-midnight-950/85 px-4 py-2 text-center font-serif text-[15px] leading-snug text-cream shadow-lg shadow-black/40 sm:text-lg">
                First you&apos;ll meet the heroes and choose their classes.
              </p>
              <OrnateButton
                variant="burgundy"
                onClick={() => go("/memories")}
                className="mt-1"
              >
                <BookHeart
                  className="mr-2 inline h-4 w-4 align-[-2px]"
                  aria-hidden
                />{" "}
                Book of Memories
              </OrnateButton>
            </div>
          )}
        </motion.div>
        {returning && (
          <button
            className="relative mt-4 rounded-full bg-midnight-950/55 px-3 py-1 font-heading text-[10px] uppercase tracking-[0.25em] text-gold-200/80 hover:text-gold-200"
            onClick={() => {
              if (
                window.confirm(
                  "Start a brand-new adventure? Your current progress will be erased.",
                )
              ) {
                dispatch({ type: "RESET" });
              }
            }}
          >
            Begin a new adventure
          </button>
        )}
      </div>

      <Modal
        open={shouldAsk && askReady && !opening}
        onClose={() => answerMemories(false)}
        title="Before You Begin…"
        subtitle="Arty tucked something in with the story"
      >
        <div className="flex flex-col items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-gold-500 bg-midnight-900 text-gold-200 shadow-[0_0_24px_rgba(201,162,74,.5)]">
            <BookHeart className="h-8 w-8" />
          </span>
          <h3 className="mt-3 font-display text-2xl text-ink">
            The Book of Memories
          </h3>
          <p className="mt-2 max-w-md font-serif text-lg leading-snug text-ink">
            Photos and videos of the two of you. Would you like to look now, or
            save it for later?
          </p>
          <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row">
            <OrnateButton
              onClick={() => answerMemories(true)}
              className="px-8 text-base"
            >
              ✦ View it now ✦
            </OrnateButton>
            <OrnateButton variant="ghost" onClick={() => answerMemories(false)}>
              Save it for later
            </OrnateButton>
          </div>
          <p className="mt-4 max-w-md font-fell text-base italic text-ink-soft">
            It will wait for you behind the glowing book button at the top of
            every page.
          </p>
        </div>
      </Modal>

      <ChristmasMorning />

      <AnimatePresence>
        {opening && (
          <BookTransition
            onDone={() => router.push(target)}
            line={
              target === "/memories"
                ? "A little book of moments, kept safe for you."
                : "Once upon a time, in two very distant lands…"
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
}
