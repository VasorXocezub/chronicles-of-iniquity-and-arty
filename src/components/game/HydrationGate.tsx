"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useGame } from "./Providers";

export function ScrollLoader({ text = "Consulting the ancient scrolls…" }: { text?: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-midnight-950" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <motion.svg viewBox="0 0 120 80" className="h-20 w-28" animate={{ rotate: [0, -3, 3, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <rect x="20" y="16" width="80" height="48" fill="#efe2c2" stroke="#a07c2e" strokeWidth="2" />
          <rect x="10" y="10" width="14" height="60" rx="7" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="2" />
          <rect x="96" y="10" width="14" height="60" rx="7" fill="#c9a24a" stroke="#7d5f1f" strokeWidth="2" />
          {[28, 38, 48].map((y) => (
            <motion.path key={y} d={`M32 ${y} H88`} stroke="#6b4416" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, repeat: Infinity, delay: (y - 28) / 30 }} />
          ))}
        </motion.svg>
        <p className="font-fell text-lg italic text-gold-200">{text}</p>
      </div>
    </div>
  );
}

/** Waits until the saved game has been read from this browser before rendering game screens. */
export function HydrationGate({ children }: { children: ReactNode }) {
  const { hydrated } = useGame();
  if (!hydrated) return <ScrollLoader />;
  return <>{children}</>;
}
