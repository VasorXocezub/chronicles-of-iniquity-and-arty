"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Lock, Play, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useGame } from "@/components/game/Providers";
import { useAmbience } from "@/components/game/useAmbience";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { Divider, Parchment } from "@/components/ui/Ornaments";
import { OrnateLink } from "@/components/ui/OrnateButton";
import { Butterfly } from "@/components/art/Butterfly";
import { ALBUM as MEMORIES, youtubeId, type Memory } from "@/content/memories";
import { sound } from "@/lib/audio";

export function GoldFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-[3px] bg-gradient-to-br from-gold-200 via-gold-500 to-gold-700 p-[10px] shadow-[0_0_0_2px_#2b1d12,0_14px_30px_rgba(40,20,5,.45)]">
      <div className="rounded-[2px] bg-gradient-to-br from-gold-700 via-gold-300 to-gold-600 p-[3px]">
        <div className="relative overflow-hidden bg-ink shadow-[inset_0_0_18px_rgba(0,0,0,.7)]">{children}</div>
      </div>
      {["left-1 top-1", "right-1 top-1", "bottom-1 left-1", "bottom-1 right-1"].map((pos) => (
        <span key={pos} className={`absolute ${pos} h-2.5 w-2.5 rotate-45 border border-ink/60 bg-gold-200`} />
      ))}
    </div>
  );
}

export function Thumb({ mem, large = false }: { mem: Memory; large?: boolean }) {
  if (mem.kind === "photo")
    return <Image src={mem.image} alt={mem.alt} placeholder="blur" sizes={large ? "100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className="h-auto w-full transition duration-500 group-hover:scale-[1.03]" />;
  const id = youtubeId(mem.youtube);
  return (
    <div className="relative aspect-video w-full">
      {id && (
        // YouTube's own thumbnail; a plain img keeps it off the image optimiser
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={mem.alt} loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
      )}
      <span className="absolute inset-0 grid place-items-center bg-ink/20">
        <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-gold-200 bg-burgundy-700/90 text-gold-100 shadow-lg transition group-hover:scale-110">
          <Play className="ml-1 h-6 w-6" fill="currentColor" />
        </span>
      </span>
    </div>
  );
}

export function Memories() {
  const { state, dispatch } = useGame();
  useAmbience("fire");
  const [open, setOpen] = useState<number | null>(null);
  const unlocked = state.treasureOpened;
  const seen = !!state.flags.memoriesSeen;

  /* First visit: stop the HUD button glowing. ?open=<id> (from the memory that surfaces after the letter) opens that one. */
  useEffect(() => {
    if (!unlocked) return;
    if (!seen) dispatch({ type: "GRANT", effects: [{ type: "flag", key: "memoriesSeen", value: true }] });
    const url = new URL(window.location.href);
    const want = url.searchParams.get("open");
    if (!want) return;
    const i = MEMORIES.findIndex((m) => m.id === want);
    // Reading the URL is a sync with an external system, so setting state here is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (i >= 0) setOpen(i);
    url.searchParams.delete("open");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, [unlocked, seen, dispatch]);

  const step = useCallback((d: number) => {
    sound.play("page");
    setOpen((i) => (i === null ? i : (i + d + MEMORIES.length) % MEMORIES.length));
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  if (!unlocked) {
    return (
      <div className="relative grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_top,#1c2f4f,#070d18_70%)] px-4">
        <Parchment className="max-w-lg p-10 text-center">
          <Lock className="mx-auto h-10 w-10 text-burgundy-700" />
          <h1 className="mt-2 font-display text-3xl text-ink">The Book of Memories is sealed</h1>
          <p className="mt-2 font-fell text-lg italic text-ink-soft">Its clasp only opens once the whole quest is finished and the treasure at the end has been found. No peeking, Fleefer.</p>
          <OrnateLink href="/quest" className="mt-6">
            Back to the Book of Chapters
          </OrnateLink>
        </Parchment>
      </div>
    );
  }

  const m = open !== null ? MEMORIES[open] : null;

  return (
    <div className="relative min-h-dvh bg-[radial-gradient(ellipse_at_top,#1c2f4f,#070d18_70%)] pb-16">
      <Atmosphere snow={50} motes={16} warm />
      <div className="relative mx-auto max-w-6xl px-3 pt-20 sm:px-6">
        <header className="text-center">
          <svg viewBox="0 0 240 70" className="mx-auto mb-1 h-14 w-48" aria-hidden="true">
            <circle cx="120" cy="34" r="22" fill="#fbf5e6" />
            <circle cx="130" cy="28" r="20" fill="#13213a" />
            {[[40, 30, 2.4], [70, 14, 1.6], [86, 46, 1.8], [168, 16, 2], [190, 44, 2.4], [212, 24, 1.5], [24, 52, 1.4]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#ead08c" className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
            ))}
          </svg>
                    <h1 className="gilded-text font-display text-4xl sm:text-6xl">The Book of Memories</h1>
          <Divider className="mt-2" />
        </header>

        <Parchment className="mt-10 px-4 py-10 sm:px-10">
          <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {MEMORIES.map((mem, i) => (
              <motion.li key={mem.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} className="mb-6 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => {
                    sound.play("page");
                    setOpen(i);
                  }}
                  className={`group block w-full text-left transition ${i % 3 === 1 ? "sm:rotate-[0.8deg]" : i % 3 === 2 ? "sm:-rotate-[0.5deg]" : "sm:-rotate-[0.8deg]"} hover:rotate-0`}
                  aria-label={mem.kind === "video" ? `Play video: ${mem.alt}` : `Open photo: ${mem.alt}`}
                >
                  <GoldFrame>
                    <Thumb mem={mem} />
                  </GoldFrame>
                </button>
              </motion.li>
            ))}
          </ul>
          <svg viewBox="-40 -32 80 56" className="mx-auto mt-12 h-10 w-14" aria-hidden="true">
            <Butterfly />
          </svg>
        </Parchment>

        <div className="mt-10 flex justify-center">
          <OrnateLink href="/treasure" variant="ghost">
            Back to the letter
          </OrnateLink>
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {m && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight-950/90 p-3 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={m.kind === "video" ? "Video" : "Photo"}
          >
            <motion.div key={m.id} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <GoldFrame>
                {m.kind === "photo" ? (
                  <Image src={m.image} alt={m.alt} placeholder="blur" sizes="100vw" className="h-auto max-h-[82vh] w-full object-contain" priority />
                ) : (
                  <div className="relative aspect-video max-h-[82vh] w-full">
                    {youtubeId(m.youtube) ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${youtubeId(m.youtube)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                        title={m.alt}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                      />
                    ) : (
                      <p className="absolute inset-0 grid place-items-center font-fell text-cream">This video link doesn&apos;t look right.</p>
                    )}
                  </div>
                )}
              </GoldFrame>
            </motion.div>
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border-2 border-gold-500/80 bg-midnight-900/80 text-gold-200">
              <X className="h-5 w-5" />
            </button>
            {MEMORIES.length > 1 && (
              <>
                <button onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous" className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-gold-500/80 bg-midnight-900/80 text-gold-200">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next" className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-gold-500/80 bg-midnight-900/80 text-gold-200">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
