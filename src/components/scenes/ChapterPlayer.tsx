"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronRight, Lock, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BeatScene } from "@/components/art/BeatScenes";
import { ChapterScene, type SceneBeat } from "@/components/art/ChapterScenes";
import { SPEAKER_NAMES, SpeakerAvatar } from "@/components/art/Creatures";
import { ItemIcon } from "@/components/art/ItemIcon";
import { Divider, Parchment } from "@/components/ui/Ornaments";
import { Modal } from "@/components/ui/Modal";
import { OrnateButton, OrnateLink } from "@/components/ui/OrnateButton";
import { DiceRoller, type RollOutcome } from "@/components/game/DiceRoller";
import { HiddenCan } from "@/components/game/HiddenCan";
import { PhotoMode } from "@/components/game/PhotoMode";
import { GooseChase } from "@/components/game/GooseChase";
import { HeroStage } from "@/components/game/HeroStage";
import { Weather, weatherFor } from "@/components/game/Weather";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import { useParallax } from "@/components/game/useParallax";
import { CHAPTERS, getChapter } from "@/content/chapters";
import { ITEMS } from "@/content/catalog";
import { sceneFor } from "@/content/scenes";
import { ABILITY_NAMES, ARTY_CLASSES, HEROES, INIQUITY_CLASSES, modifier } from "@/content/heroes";
import { isChapterUnlocked, meetsRequirement, resolveText } from "@/lib/game";
import { stageMoods } from "@/lib/mood";
import type { Ambience } from "@/lib/audio";
import { sound } from "@/lib/audio";
import type { BeatSceneKey, Choice, SceneKey, Speaker } from "@/lib/types";
import { useReducedMotion } from "framer-motion";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
const AMBIENCE: Record<SceneKey, Ambience> = { realm: "night", tavern: "tavern", forest: "night", mountain: "wind", cave: "fire", jinglevale: "festive" };

/** Renders *emphasis* in story text. */
function Rich({ text, upto }: { text: string; upto?: number }) {
  const parts = text.split(/(\*[^*]+\*)/g).map((p) => {
    const em = p.startsWith("*") && p.endsWith("*");
    return { em, body: em ? p.slice(1, -1) : p };
  });
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((a, q) => a + q.body.length, 0));
  const limit = upto ?? Infinity;
  return (
    <>
      {parts.map(({ em, body }, i) => {
        const shown = body.slice(0, Math.max(0, limit - starts[i]));
        if (!shown) return null;
        return em ? (
          <em key={i} className="font-semibold">
            {shown}
          </em>
        ) : (
          <span key={i}>{shown}</span>
        );
      })}
    </>
  );
}

/** Visible length of a line once the *emphasis* markers are stripped. */
const plainLength = (text: string) => text.replace(/\*([^*]+)\*/g, "$1").length;

const VOICES: Record<Speaker, { f: number; type: OscillatorType; level?: number; every: number }> = {
  narrator: { f: 220, type: "sine", level: 0.03, every: 3 },
  iniquity: { f: 140, type: "square", level: 0.022, every: 2 },
  arty: { f: 340, type: "triangle", level: 0.06, every: 2 },
  wizard: { f: 115, type: "sawtooth", level: 0.018, every: 2 },
  crumble: { f: 78, type: "sawtooth", level: 0.03, every: 3 },
  mags: { f: 250, type: "square", level: 0.02, every: 2 },
  goose: { f: 520, type: "square", level: 0.022, every: 2 },
  sword: { f: 620, type: "sawtooth", level: 0.014, every: 2 },
  sprites: { f: 940, type: "sine", level: 0.04, every: 2 },
  gary: { f: 96, type: "triangle", level: 0.07, every: 3 },
};

const TAVERN_MENU: ReactNode = (
  <div className="space-y-2 text-center">
    <p className="font-fell italic text-ink-soft">The chalkboard is covered in Old Mags&apos; handwriting. Something on it is definitely moving.</p>
    <ul className="mx-auto max-w-sm space-y-1.5 text-left">
      {[
        ["The Mystery Brew", "?? gold", "Do not ask what's in it. It will tell you."],
        ["Pie of Uncertain Origin", "4 gold", "Sentient on Tuesdays. Today is Tuesday."],
        ["Fleefer's Feast", "12 gold", "Whatever Ian ordered last time, but more of it."],
        ["Birdie's Usual", "free", "Rusks and coffee. Do not touch the rusks."],
        ["Elixir of the Green Claw", "2 for 1", "One for each of you. Fizzes ominously. Ian and Arty's tab is ongoing."],
        ["Roast Goose", "NOT FOOD", "Sir Honksworth has asked us to stop writing this."],
        ["Glass of Water", "1 gold", "In this economy?"],
        ["Building Materials", "NOT SOLD", "This is a Zero Build establishment. Please slide responsibly."],
        ["The Questionable Decision", "your dignity", "House special. Comes with a free sword."],
      ].map(([n, p, d]) => (
        <li key={n} className="border-b border-dotted border-gold-700/50 pb-1">
          <div className="flex justify-between font-display">
            <span>{n}</span>
            <span className="text-burgundy-700">{p}</span>
          </div>
          <div className="font-fell text-base italic text-ink-soft">{d}</div>
        </li>
      ))}
    </ul>
    <p className="font-fell text-sm italic text-ink-soft">Small print: management not responsible for prophecies, goose attacks or swords that talk.</p>
  </div>
);

export function ChapterPlayer({ chapterId }: { chapterId: string }) {
  const { state, dispatch, findEgg, findGoose } = useGame();
  const chapter = getChapter(chapterId)!;
  const unlocked = isChapterUnlocked(chapterId, state);
  const completed = state.completedChapters.includes(chapterId);
  const nodeId = state.chapterNode[chapterId];
  const node = nodeId ? chapter.nodes[nodeId] : undefined;
  const [rev, setRev] = useState<{ node?: string; n: number }>({ node: nodeId, n: 1 });
  const revealed = rev.node === nodeId ? rev.n : 1;
  const [rolling, setRolling] = useState(false);
  const [chasing, setChasing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const par = useParallax();
  const [flash, setFlash] = useState<{ kind: "nat20" | "good" | "bad" | "nat1"; k: number } | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const flashSeq = useRef(0);
  useAmbience(AMBIENCE[chapter.scene]);

  const lines = node ? node.lines.filter((l) => !l.when || l.when(state)) : [];

  /* ---- typewriter: the newest line types itself out with its speaker's voice ---- */
  const systemReduce = useReducedMotion();
  const instant = state.settings.motion === "reduced" || (state.settings.motion === "system" && !!systemReduce);
  const typingLine = node ? lines[revealed - 1] : undefined;
  const typingKey = `${nodeId}-${revealed}`;
  const typingText = typingLine ? resolveText(typingLine.text, state) : "";
  const typingLen = plainLength(typingText);
  const [typed, setTyped] = useState<{ key: string; n: number }>({ key: "", n: 0 });
  const typedN = instant ? Infinity : typed.key === typingKey ? typed.n : 0;
  const typingDone = !typingLine || typedN >= typingLen;
  useEffect(() => {
    if (instant || !typingLine || typingDone) return;
    const voice = VOICES[typingLine.speaker] ?? VOICES.narrator;
    const plain = typingText.replace(/\*([^*]+)\*/g, "$1");
    const speed = typingLine.speaker === "narrator" ? 16 : 24;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      const ch = plain[n - 1] ?? "";
      if (/[a-z0-9]/i.test(ch) && n % voice.every === 0) sound.blip(voice, ch);
      setTyped({ key: typingKey, n });
      if (n >= plain.length) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [instant, typingLine, typingDone, typingKey, typingText]);
  const finishTyping = () => setTyped({ key: typingKey, n: typingLen });

  const allShown = revealed >= lines.length && typingDone;

  /* ---- who is on stage, and how do they look right now ---- */
  const current = node ? lines[Math.max(0, revealed - 1)] : undefined;
  const currentText = current ? resolveText(current.text, state) : "";
  const together = Boolean(state.flags.emoted_together) || nodeId === "c1-loot-dance";
  const moods = stageMoods(current, currentText, together);
  const npc = current && current.speaker !== "narrator" && current.speaker !== "iniquity" && current.speaker !== "arty" ? current.speaker : undefined;
  const loot = (nodeId === "c1-loot" && revealed >= 2) || (nodeId === "c1-meet-loot" && revealed >= 2 && revealed <= 4);
  const sceneId = sceneFor(chapterId, chapter.scene, nodeId);
  const beat: SceneBeat = {
    crumbleAwake: chapter.scene === "cave" && !!nodeId && nodeId !== "c5-start",
    goose: chapter.scene === "forest" && !!nodeId?.startsWith("c3-goose"),
    lit: chapter.scene === "jinglevale" && ((!!nodeId && (nodeId === "c6-spark" || nodeId === "c6-final" || nodeId.startsWith("c6-ending"))) || (!nodeId && completed)),
  };

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [revealed, nodeId]);

  const begin = (force = false) => {
    if (!force && nodeId) return; // title card is fading out; ignore double clicks
    sound.play("page");
    dispatch({ type: "GOTO_NODE", chapterId, nodeId: chapter.start });
  };
  const replay = () => {
    dispatch({ type: "RESTART_CHAPTER", chapterId });
    window.setTimeout(() => begin(true), 0);
  };
  const advanceLine = () => {
    if (!typingDone) {
      finishTyping();
      return;
    }
    sound.play("click");
    setRev({ node: nodeId, n: Math.min(lines.length, revealed + 1) });
  };
  const goto = (next: string) => {
    sound.play("page");
    dispatch({ type: "GOTO_NODE", chapterId, nodeId: next });
  };
  const choose = (c: Choice) => {
    sound.play("page");
    dispatch({ type: "CHOOSE", chapterId, nodeId: node!.id, choice: c });
  };
  const finishChapter = () => {
    sound.play("chime");
    dispatch({ type: "COMPLETE_CHAPTER", chapterId });
  };
  const onRoll = (o: RollOutcome) => {
    const r = node!.roll!;
    const next = o.natural === 20 && r.nat20 ? r.nat20 : o.natural === 1 && r.nat1 ? r.nat1 : o.success ? r.success : r.failure;
    setRolling(false);
    setFlash({ kind: o.natural === 20 ? "nat20" : o.natural === 1 ? "nat1" : o.success ? "good" : "bad", k: ++flashSeq.current });
    dispatch({ type: "ROLL_RESULT", natural: o.natural, chapterId, nodeId: node!.id, nextId: next });
  };

  const eggs = {
    goose:
      chapter.scene === "tavern"
        ? () => findGoose("goose-tavern", "There's a goose under the bar. It's been here the whole time. Old Mags says it's 'not hers' in a way that suggests it absolutely is.")
        : chapter.scene === "forest"
          ? () => findGoose("goose-forest", "A goose behind a glowing mushroom. Not Sir Honksworth. His cousin. Sir Honksworth the Lesser.")
          : undefined,
    menu:
      chapter.scene === "tavern"
        ? () => {
            setMenuOpen(true);
            if (!state.eggsFound.includes("tavern-menu")) findEgg("tavern-menu", "The Suspicious Tavern Menu", "You read the menu. The menu reads you back.");
          }
        : undefined,
  };

  const nextChapter = CHAPTERS[chapter.number] ?? null;
  const roll = node?.roll;
  const rollHero = roll ? HEROES[roll.hero] : null;
  const rollClass = roll ? (roll.hero === "iniquity" ? INIQUITY_CLASSES[state.classes.iniquity] : ARTY_CLASSES[state.classes.arty]) : null;
  const rollMod = roll && rollHero ? modifier(rollHero.attributes[roll.ability]) + (rollClass?.keyAbility === roll.ability ? 2 : 0) : 0;
  const rollBonus = roll?.boostItem && state.inventory.includes(roll.boostItem.id) ? { amount: roll.boostItem.bonus, note: roll.boostItem.note } : undefined;

  /* ---------------- locked ---------------- */
  if (!unlocked) {
    return (
      <div className="relative grid min-h-dvh place-items-center overflow-hidden px-4">
        <div className="absolute inset-0 opacity-30 blur-sm">
          <ChapterScene scene={chapter.scene} />
        </div>
        <Parchment className="relative max-w-lg p-10 text-center">
          <Lock className="mx-auto h-10 w-10 text-burgundy-700" />
          <h1 className="mt-2 font-display text-3xl text-ink">This chapter is sealed</h1>
          <p className="mt-2 font-fell text-lg italic text-ink-soft">
            The pages are stuck together with what appears to be cocoa. Finish the previous chapter first. No skipping ahead, Fleefer.
          </p>
          <OrnateLink href="/quest" className="mt-6">
            Back to the Book
          </OrnateLink>
        </Parchment>
      </div>
    );
  }

  return (
    <motion.div className="relative h-dvh min-h-[600px] overflow-hidden bg-midnight-950" style={{ ["--px" as string]: par.x, ["--py" as string]: par.y }}>
      <div className="px-scene absolute inset-0">
      <div
        key={flash?.kind === "nat1" ? `shake-${flash.k}` : "scene"}
        className={`absolute inset-0 ${flash?.kind === "nat1" ? "screen-shake" : ""} ${chapter.scene === "jinglevale" ? (beat.lit ? "scene-lit" : "scene-grey") : ""}`}
        data-testid="scene-wrap"
        data-beat={Object.entries(beat).filter(([, v]) => v).map(([k]) => k).join(" ")}
        data-scene={sceneId}
      >
        {/* backgrounds crossfade as the story moves */}
        <AnimatePresence initial={false}>
          <motion.div
            key={sceneId}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            // the old scene stays fully visible underneath while the new one fades in on top, so there is no dark dip between them
            exit={{ opacity: 0, transition: { delay: 1.3, duration: 0.01 } }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
          >
            {sceneId === chapter.scene ? <ChapterScene scene={chapter.scene} eggs={eggs} beat={beat} /> : <BeatScene id={sceneId as BeatSceneKey} />}
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
      {/* dice result flash */}
      <AnimatePresence>
        {flash && (
          <motion.div
            key={flash.k}
            className="pointer-events-none absolute inset-0 z-[15]"
            data-testid="dice-flash"
            data-kind={flash.kind}
            style={{
              background:
                flash.kind === "nat20" || flash.kind === "good"
                  ? "radial-gradient(circle at 50% 45%, rgba(245,228,179,0.75), rgba(201,162,74,0.25) 45%, transparent 75%)"
                  : "radial-gradient(circle at 50% 45%, rgba(140,58,70,0.7), rgba(110,42,53,0.3) 45%, transparent 75%)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, flash.kind === "nat20" || flash.kind === "nat1" ? 1 : 0.7, 0] }}
            transition={{ duration: flash.kind === "nat20" || flash.kind === "nat1" ? 1.6 : 1 }}
            onAnimationComplete={() => setFlash((f) => (f && f.k === flash.k && f.kind !== "nat1" ? null : f))}
          />
        )}
      </AnimatePresence>
      <Weather kind={weatherFor(chapter.scene, sceneId, !!beat.lit, nodeId)} />
      {chapterId === "tavern" && <HiddenCan id="can-tavern" className="left-[5%] top-[46%] z-[15]" tilt={8} />}
      {chapterId === "mountain" && <HiddenCan id="can-mountain" className="right-[5%] top-[34%] z-[15]" tilt={-22} />}
      {chapterId === "jinglevale" && <HiddenCan id="can-jinglevale" className="left-[46%] top-[26%] z-[15]" tilt={6} />}

      {/* chapter heading */}
      <div className="pointer-events-none absolute left-3 top-[6.5rem] z-20 max-w-[80vw] sm:left-6 sm:top-5 sm:max-w-[45vw]">
        <Link href="/quest" className="pointer-events-auto inline-flex items-center gap-1 font-heading text-[10px] uppercase tracking-[0.3em] text-gold-200/80 hover:text-gold-200">
          <BookOpen className="h-3.5 w-3.5" /> Chapter {ROMAN[chapter.number - 1]}
        </Link>
        <div className="font-display text-lg leading-tight text-cream text-glow sm:text-2xl">{chapter.title}</div>
        {node && <PhotoMode chapterLabel={`Chapter ${ROMAN[chapter.number - 1]}: ${chapter.title}`} />}
      </div>

      {/* ---------------- title card ---------------- */}
      <AnimatePresence>
        {!node && (
          <motion.div
            key="title"
            className="absolute inset-0 z-30 grid place-items-center bg-midnight-950/55 px-4 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
          >
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-center">
              <p className="font-heading text-sm tracking-[0.5em] text-teal-300">CHAPTER {ROMAN[chapter.number - 1]}</p>
              <h1 className="gilded-text mt-2 font-display text-4xl sm:text-6xl">{chapter.title}</h1>
              <Divider className="mt-3" />
              <p className="mx-auto mt-3 max-w-xl font-fell text-lg italic text-cream/90 sm:text-xl">{chapter.subtitle}</p>
              <p className="mt-4 font-fell text-base text-gold-200/80">{chapter.epigraph}</p>
              <div className="mt-8 flex flex-col items-center gap-3">
                <OrnateButton onClick={() => begin()} className="text-base">
                  {completed ? "Play it again" : "Turn the page"} <ChevronRight className="h-4 w-4" />
                </OrnateButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- dialogue panel ---------------- */}
      {node && (
        <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center px-2 pb-2 sm:px-6 sm:pb-6">
          <motion.div key={chapterId} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-4xl">
            <div className="px-stage">
              <HeroStage moods={moods} npc={npc} loot={loot} typing={!typingDone} />
            </div>
            <Parchment className="px-4 pb-4 pt-5 sm:px-8 sm:pb-6 sm:pt-7">
              <div ref={logRef} className="max-h-[38vh] space-y-3 overflow-y-auto pr-1 scroll-thin sm:max-h-[34vh]" aria-live="polite">
                <AnimatePresence initial={false}>
                  {lines.slice(0, revealed).map((l, i) => {
                    const text = resolveText(l.text, state);
                    const typing = i === revealed - 1 && !typingDone;
                    const isNarr = l.speaker === "narrator";
                    return (
                      <motion.div key={`${node.id}-${i}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="flex gap-3">
                        <div className={`shrink-0 ${isNarr ? "h-9 w-9 sm:h-10 sm:w-10" : "h-12 w-12 sm:h-14 sm:w-14"}`}>
                          <SpeakerAvatar speaker={l.speaker} />
                        </div>
                        <div className="min-w-0">
                          {!isNarr && <div className="font-heading text-[11px] uppercase tracking-[0.22em] text-burgundy-700">{SPEAKER_NAMES[l.speaker]}</div>}
                          <p className={`leading-snug text-ink ${isNarr ? "font-fell text-[17px] italic sm:text-lg" : "font-serif text-lg sm:text-xl"}`}>
                            {typing ? (
                              <span className="grid cursor-pointer" onClick={finishTyping}>
                                <span className="sr-only">{text.replace(/\*/g, "")}</span>
                                <span aria-hidden className="invisible [grid-area:1/1]">
                                  {isNarr ? <Rich text={text} /> : <>“<Rich text={text} />”</>}
                                </span>
                                <span aria-hidden className="[grid-area:1/1]">
                                  {isNarr ? <Rich text={text} upto={typedN} /> : <>“<Rich text={text} upto={typedN} /></>}
                                  <span className="type-caret" />
                                </span>
                              </span>
                            ) : isNarr ? (
                              <Rich text={text} />
                            ) : (
                              <>“<Rich text={text} />”</>
                            )}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="mt-4 border-t border-gold-700/40 pt-4">
                {!allShown ? (
                  <div className="flex items-center justify-end gap-3">
                    {chapter.number === 1 && !completed && (
                      <p className="flex-1 font-serif text-sm leading-snug text-ink-soft">Tap Continue to read on. Tap the words to skip the typing.</p>
                    )}
                    <OrnateButton variant="burgundy" onClick={advanceLine} autoFocus>
                      Continue <ChevronRight className="h-4 w-4" />
                    </OrnateButton>
                  </div>
                ) : node.choices ? (
                  <div className="grid gap-2" role="group" aria-label="Choose your response">
                    <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-burgundy-700">What do you do? Tap a choice.</p>
                    {node.choices.map((c) => {
                      const ok = meetsRequirement(c.requires, state);
                      if (!ok && c.hideIfLocked) return null;
                      const reqItem = c.requires?.item ? ITEMS[c.requires.item] : null;
                      return (
                        <motion.button
                          key={c.id}
                          whileHover={ok ? { x: 4 } : undefined}
                          disabled={!ok}
                          onClick={() => choose(c)}
                          className={`group flex items-center gap-3 border px-3 py-2.5 text-left transition sm:px-4 ${
                            ok ? "border-gold-700/70 bg-parchment-100/60 hover:border-burgundy-700 hover:bg-gold-200/60" : "cursor-not-allowed border-ink/20 bg-parchment-400/30 opacity-60"
                          }`}
                        >
                          <span className={`text-gold-700 transition ${ok ? "group-hover:text-burgundy-700" : ""}`}>{ok ? "❧" : <Lock className="h-4 w-4" />}</span>
                          {reqItem && <ItemIcon id={reqItem.id} className="h-7 w-7 shrink-0" />}
                          <span className="flex-1 font-serif text-lg leading-snug text-ink">{resolveText(c.label, state)}</span>
                          {c.hint && ok && <span className="hidden shrink-0 font-heading text-[10px] uppercase tracking-widest text-teal-700 sm:inline">{c.hint}</span>}
                          {!ok && reqItem && <span className="shrink-0 font-heading text-[10px] uppercase tracking-widest text-burgundy-700">Needs {reqItem.name}</span>}
                          {!ok && !reqItem && <span className="shrink-0 font-heading text-[10px] uppercase tracking-widest text-burgundy-700">Locked</span>}
                        </motion.button>
                      );
                    })}
                  </div>
                ) : node.minigame ? (
                  <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
                    <p className="font-fell text-lg italic text-ink-soft">Mini-game: can you catch a goose that does not wish to be caught?</p>
                    <div className="flex flex-col items-center gap-1">
                      <OrnateButton
                        onClick={() => {
                          sound.play("page");
                          setChasing(true);
                        }}
                      >
                        <Sparkles className="h-4 w-4" /> Start the goose chase
                      </OrnateButton>
                      {node.roll && (
                        <button type="button" onClick={() => setRolling(true)} className="font-heading text-[11px] uppercase tracking-widest text-ink-soft underline underline-offset-4 hover:text-burgundy-700">
                          Roll the dice instead
                        </button>
                      )}
                    </div>
                  </div>
                ) : node.roll ? (
                  <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
                    <p className="font-fell text-lg italic text-ink-soft">
                      {rollHero?.name} must make a {ABILITY_NAMES[node.roll.ability]} check.
                      <span className="block font-serif text-sm not-italic">Roll the d20 and beat the target number.</span>
                    </p>
                    <OrnateButton onClick={() => setRolling(true)}>
                      <Sparkles className="h-4 w-4" /> Roll for it
                    </OrnateButton>
                  </div>
                ) : node.branch ? (
                  <div className="flex justify-end">
                    <OrnateButton onClick={() => goto(node.branch!(state))}>
                      And then… <ChevronRight className="h-4 w-4" />
                    </OrnateButton>
                  </div>
                ) : node.end ? (
                  completed ? (
                    <div className="flex flex-col items-center gap-3 text-center">
                      <p className="font-display text-xl text-burgundy-800">~ End of Chapter {ROMAN[chapter.number - 1]} ~</p>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <OrnateLink href="/quest" variant="ghost" className="!text-ink">
                          Book of Chapters
                        </OrnateLink>
                        {nextChapter ? (
                          <OrnateLink href={`/quest/${nextChapter.id}`}>Chapter {ROMAN[nextChapter.number - 1]}</OrnateLink>
                        ) : (
                          <OrnateLink href="/treasure">✦ A glowing chest awaits ✦</OrnateLink>
                        )}
                      </div>
                      <button onClick={replay} className="inline-flex items-center gap-1 font-heading text-[10px] uppercase tracking-widest text-ink-soft hover:text-ink">
                        <RotateCcw className="h-3 w-3" /> Replay chapter
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-end">
                      <OrnateButton onClick={finishChapter}>Close the chapter</OrnateButton>
                    </div>
                  )
                ) : node.next ? (
                  <div className="flex justify-end">
                    <OrnateButton variant="burgundy" onClick={() => goto(node.next!)}>
                      {node.continueLabel ?? "Continue"} <ChevronRight className="h-4 w-4" />
                    </OrnateButton>
                  </div>
                ) : null}
              </div>
            </Parchment>
          </motion.div>
        </div>
      )}

      {/* ---------------- dice overlay ---------------- */}
      <AnimatePresence>
        {chasing && node?.minigame && (
          <GooseChase
            key="goose-chase"
            onSkip={() => {
              setChasing(false);
              if (node.roll) setRolling(true);
            }}
            onDone={(won) => {
              setChasing(false);
              goto(won ? node.minigame!.win : node.minigame!.lose);
            }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {rolling && roll && rollHero && (
          <motion.div className="fixed inset-0 z-40 grid place-items-center bg-midnight-950/70 p-3 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-lg">
              <Parchment className="px-6 py-8">
                <DiceRoller label={roll.label} heroName={rollHero.name} abilityName={ABILITY_NAMES[roll.ability]} modifier={rollMod} dc={roll.dc} bonus={rollBonus} onDone={onRoll} />
              </Parchment>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal open={menuOpen} onClose={() => setMenuOpen(false)} title="Today at The Questionable Decision">
        {TAVERN_MENU}
      </Modal>
    </motion.div>
  );
}
