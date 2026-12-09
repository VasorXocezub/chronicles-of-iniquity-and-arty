"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Trophy, Feather } from "lucide-react";
import { useEffect } from "react";
import { ItemIcon } from "@/components/art/ItemIcon";
import { Goose } from "@/components/art/Creatures";

export interface Toast {
  id: string;
  kind: "achievement" | "item" | "egg" | "goose" | "info";
  title: string;
  body: string;
  itemId?: string;
}

function ToastCard({ t, onDismiss }: { t: Toast; onDismiss: (id: string) => void }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(t.id), t.kind === "achievement" ? 6000 : 5000);
    return () => window.clearTimeout(timer);
  }, [t, onDismiss]);

  const label = { achievement: "Achievement Unlocked", item: "Item Acquired", egg: "Secret Found", goose: "A Goose", info: "A Whisper" }[t.kind];

  return (
    <motion.button
      layout
      initial={{ x: -40, opacity: 0, scale: 0.95 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      exit={{ x: -30, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      onClick={() => onDismiss(t.id)}
      className="parchment pointer-events-auto flex w-[min(92vw,380px)] items-start gap-3 border border-gold-600/70 p-3 text-left shadow-2xl"
    >
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-gold-600 bg-midnight-800 shadow-inner">
        {t.kind === "item" && t.itemId ? (
          <ItemIcon id={t.itemId} className="h-11 w-11" />
        ) : t.kind === "achievement" ? (
          <Trophy className="h-7 w-7 text-gold-300" />
        ) : t.kind === "goose" ? (
          <svg viewBox="0 0 80 100" className="h-11 w-11"><Goose /></svg>
        ) : t.kind === "egg" ? (
          <Sparkles className="h-7 w-7 text-teal-300" />
        ) : (
          <Feather className="h-7 w-7 text-gold-300" />
        )}
      </div>
      <div className="min-w-0">
        <div className="font-heading text-[11px] uppercase tracking-[0.2em] text-burgundy-700">{label}</div>
        <div className="font-display text-lg leading-tight text-ink">{t.title}</div>
        <div className="mt-0.5 font-serif text-[15px] leading-snug text-ink-soft">{t.body}</div>
      </div>
    </motion.button>
  );
}

export function Toaster({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: string) => void }) {
  return (
    <div className="pointer-events-none fixed inset-x-3 top-14 z-[60] flex flex-col items-center gap-2 sm:inset-x-auto sm:bottom-4 sm:left-5 sm:top-auto sm:items-start" aria-live="polite" role="status">
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <ToastCard key={t.id} t={t} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}
