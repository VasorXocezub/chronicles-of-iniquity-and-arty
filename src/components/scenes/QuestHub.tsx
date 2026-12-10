"use client";

import { motion } from "framer-motion";
import { HiddenCan } from "@/components/game/HiddenCan";
import { CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ChapterScene } from "@/components/art/ChapterScenes";
import { TreasureChest } from "@/components/art/TreasureChest";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider } from "@/components/ui/Ornaments";
import { Modal } from "@/components/ui/Modal";
import { OrnateLink } from "@/components/ui/OrnateButton";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import { CHAPTERS } from "@/content/chapters";
import { currentChapterIndex, isChapterUnlocked } from "@/lib/game";
import { sound } from "@/lib/audio";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

function IlluminatedNumeral({ n, state }: { n: number; state: "done" | "open" | "locked" }) {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden>
      <rect x="2" y="2" width="44" height="44" fill={state === "locked" ? "#cbb07a" : state === "done" ? "#255238" : "#6e2a35"} stroke="#7d5f1f" strokeWidth="2" />
      <rect x="6" y="6" width="36" height="36" fill="none" stroke="#dcba66" strokeWidth="1" />
      <path d="M6 6 q6 6 0 12 M42 42 q-6 -6 0 -12" stroke="#dcba66" strokeWidth="1" fill="none" />
      <text x="24" y="31" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="17" fill={state === "locked" ? "#6b5a45" : "#f5e4b3"}>
        {ROMAN[n - 1]}
      </text>
    </svg>
  );
}

export function QuestHub() {
  const { state, findEgg, dispatch } = useGame();
  const [bookOpen, setBookOpen] = useState(false);
  const cur = currentChapterIndex(state);
  const [selected, setSelected] = useState(cur);
  useAmbience("fire");
  const ch = CHAPTERS[selected];
  const done = state.completedChapters.includes(ch.id);
  const inProgress = Boolean(state.chapterNode[ch.id]) && !done;

  return (
    <div className="relative min-h-dvh bg-[radial-gradient(ellipse_at_top,#2b1d12,#070d18_75%)] pb-14">
      <Atmosphere snow={0} motes={26} warm />
      <div className="relative mx-auto max-w-6xl px-3 pt-20 sm:px-6">
        <header className="text-center">
          <p className="font-heading text-xs tracking-[0.4em] text-teal-300">A VERY UNWISE CHRISTMAS QUEST</p>
          <h1 className="gilded-text font-display text-4xl sm:text-6xl">The Book of Chapters</h1>
          <Divider className="mt-2" />
        </header>

        {/* the open book */}
        <motion.div initial={{ rotateX: 12, opacity: 0, y: 20 }} animate={{ rotateX: 0, opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative mx-auto mt-8 [perspective:1600px]">
          <div className="absolute -inset-3 rounded-md bg-[linear-gradient(135deg,#561d28,#3d141c)] shadow-[0_40px_80px_rgba(0,0,0,.7)] sm:-inset-5" aria-hidden />
          <div className="relative grid overflow-hidden rounded-sm md:grid-cols-2">
            {/* left page: contents */}
            <div className="parchment relative px-5 py-7 sm:px-9 md:border-r md:border-ink/20">
              <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-10 bg-gradient-to-l from-black/20 to-transparent md:block" />
              <HiddenCan id="can-quest" className="bottom-2 left-2 z-20" tilt={-8} />
              <h2 className="text-center font-display text-2xl text-burgundy-800">Contents</h2>
              <Divider tone="ink" className="my-3" />
              <ol className="space-y-2">
                {CHAPTERS.map((c, i) => {
                  const unlocked = isChapterUnlocked(c.id, state);
                  const isDone = state.completedChapters.includes(c.id);
                  return (
                    <li key={c.id}>
                      <button
                        onClick={() => {
                          setSelected(i);
                          sound.play("page");
                        }}
                        className={`flex w-full items-center gap-3 border p-2 text-left transition ${
                          selected === i ? "border-burgundy-700 bg-gold-200/50" : "border-transparent hover:border-gold-700/50 hover:bg-parchment-100/50"
                        }`}
                        aria-current={selected === i}
                      >
                        <IlluminatedNumeral n={c.number} state={isDone ? "done" : unlocked ? "open" : "locked"} />
                        <span className="min-w-0 flex-1">
                          <span className={`block font-display text-lg leading-tight ${unlocked ? "text-ink" : "text-ink/50"}`}>{c.title}</span>
                          <span className="block truncate font-fell text-sm italic text-ink-soft">{unlocked ? c.subtitle : "Sealed until the previous chapter is complete."}</span>
                        </span>
                        {isDone ? <CheckCircle2 className="h-5 w-5 text-forest-600" /> : !unlocked ? <Lock className="h-4 w-4 text-ink/40" /> : null}
                      </button>
                    </li>
                  );
                })}
              </ol>
              {/* the mysterious book in the margin */}
              <button
                onClick={() => {
                  setBookOpen(true);
                  if (!state.eggsFound.includes("mysterious-book")) {
                    findEgg("mysterious-book", "The Mysterious Tome", "A tiny book slips out from between the pages. It's writing itself.");
                    dispatch({ type: "GRANT", effects: [{ type: "item", id: "tome" }] });
                  }
                }}
                aria-label="A tiny glowing book tucked into the margin"
                className="absolute bottom-3 left-3 h-9 w-9 opacity-70 transition hover:scale-110 hover:opacity-100"
              >
                <svg viewBox="0 0 64 64" className="h-full w-full">
                  <circle cx="32" cy="32" r="28" fill="#9fd0c6" opacity="0.25" className="pulse-glow" />
                  <path d="M12 16 h30 a4 4 0 0 1 4 4 v28 a4 4 0 0 1 -4 4 h-30z" fill="#2a4268" stroke="#0c1526" strokeWidth="2" />
                  <path d="M12 16 v36" stroke="#c9a24a" strokeWidth="3" />
                  <circle cx="29" cy="34" r="5" fill="none" stroke="#dcba66" strokeWidth="1.5" />
                </svg>
              </button>
            </div>

            {/* right page: selected chapter */}
            <div className="parchment relative px-5 py-7 sm:px-9">
              <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-10 bg-gradient-to-r from-black/20 to-transparent md:block" />
              <p className="text-center font-heading text-xs tracking-[0.35em] text-burgundy-700">CHAPTER {ROMAN[ch.number - 1]}</p>
              <h2 className="text-center font-display text-3xl leading-tight text-ink">{ch.title}</h2>
              <div className="relative mx-auto mt-4 aspect-[16/9] w-full overflow-hidden border-4 border-double border-gold-700 shadow-inner">
                <ChapterScene scene={ch.scene} />
                {!isChapterUnlocked(ch.id, state) && (
                  <div className="absolute inset-0 grid place-items-center bg-midnight-950/70 backdrop-blur-sm">
                    <Lock className="h-10 w-10 text-gold-300" />
                  </div>
                )}
              </div>
              <p className="drop-cap mt-4 font-serif text-lg leading-snug">{ch.subtitle}</p>
              <p className="mt-2 text-center font-fell italic text-ink-soft">{ch.epigraph}</p>
              <div className="mt-6 flex justify-center">
                {isChapterUnlocked(ch.id, state) ? (
                  <OrnateLink href={`/quest/${ch.id}`}>{done ? "Revisit chapter" : inProgress ? "Continue reading" : "Begin chapter"}</OrnateLink>
                ) : (
                  <p className="font-fell italic text-ink-soft">Complete Chapter {ROMAN[ch.number - 2]} to break the seal.</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {state.questComplete && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-12 flex flex-col items-center text-center">
            <Link href="/treasure" className="group block w-56" aria-label="Open the secret Christmas treasure chest">
              <TreasureChest open={false} className="w-full transition group-hover:scale-105 group-hover:drop-shadow-[0_0_30px_rgba(255,217,138,.6)]" />
            </Link>
            <p className="mt-2 font-fell text-xl italic text-gold-200">A chest has appeared beneath the Great Tree…</p>
          </motion.div>
        )}
      </div>

      <Modal open={bookOpen} onClose={() => setBookOpen(false)} title="The Mysterious Tome" subtitle="It has no title. It is writing itself as you watch.">
        <div className="space-y-3 font-fell text-lg italic">
          <p>Page 1: “Once, two strangers joined the same party. One of them stole the other&apos;s chest within forty seconds.”</p>
          <p>Page 2: “They played again the next day. And the next. Nobody was surprised except them.”</p>
          <p>Page 3: “Somewhere, it is breakfast. Somewhere else, it is dinner. In the lobby, it is always the same time.”</p>
          <p className="text-burgundy-800">Most recent page: “He&apos;s reading this right now. Hi, Ian.”</p>
        </div>
      </Modal>
    </div>
  );
}
