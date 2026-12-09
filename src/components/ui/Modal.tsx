"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { Parchment, Divider } from "./Ornaments";

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    const t = window.setTimeout(() => ref.current?.querySelector<HTMLElement>("button, [href], input, [tabindex]")?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, select, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-midnight-950/75 backdrop-blur-[3px]" onClick={onClose} aria-hidden />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={id}
            initial={{ y: 30, scale: 0.96, opacity: 0, rotate: -0.6 }}
            animate={{ y: 0, scale: 1, opacity: 1, rotate: 0 }}
            exit={{ y: 20, scale: 0.97, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className={`relative w-full ${wide ? "max-w-4xl" : "max-w-xl"}`}
          >
            <Parchment className="max-h-[88vh] overflow-y-auto scroll-thin px-6 pb-7 pt-8 sm:px-10">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 rounded-full border border-gold-700/60 bg-parchment-300/80 p-1.5 text-ink transition hover:bg-gold-300"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <h2 id={id} className="text-center font-display text-2xl text-burgundy-800 sm:text-3xl">
                {title}
              </h2>
              {subtitle && <p className="mt-1 text-center font-fell italic text-ink-soft">{subtitle}</p>}
              <Divider tone="ink" className="my-4" />
              <div className="font-serif text-lg text-ink">{children}</div>
            </Parchment>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
