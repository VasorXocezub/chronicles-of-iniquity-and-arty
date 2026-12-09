"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { sound } from "@/lib/audio";

type Variant = "gold" | "ghost" | "burgundy";

const styles: Record<Variant, string> = {
  gold: "bg-gradient-to-b from-gold-300 via-gold-500 to-gold-700 text-ink border-gold-200/80 shadow-[0_0_0_2px_#2b1d12,0_0_0_4px_#c9a24a,0_10px_30px_rgba(0,0,0,.5),0_0_40px_rgba(234,208,140,.25)] hover:from-gold-200 hover:via-gold-400 hover:to-gold-600",
  burgundy: "bg-gradient-to-b from-burgundy-500 via-burgundy-700 to-burgundy-900 text-gold-200 border-gold-500/70 shadow-[0_0_0_2px_#2b1d12,0_0_0_3px_#a07c2e,0_8px_24px_rgba(0,0,0,.45)] hover:from-burgundy-500 hover:via-burgundy-600",
  ghost: "bg-midnight-900/60 text-gold-200 border-gold-500/50 hover:bg-midnight-800/80 hover:border-gold-300 backdrop-blur-sm",
};

const base =
  "relative inline-flex items-center justify-center gap-2 border px-6 py-3 font-heading text-sm tracking-[0.18em] uppercase transition-all duration-200 select-none disabled:cursor-not-allowed disabled:opacity-45 active:translate-y-px [clip-path:polygon(10px_0,calc(100%-10px)_0,100%_50%,calc(100%-10px)_100%,10px_100%,0_50%)] px-9";

export function OrnateButton({ variant = "gold", className = "", children, onClick, ...rest }: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button
      {...rest}
      onClick={(e) => {
        sound.play("click");
        onClick?.(e);
      }}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function OrnateLink({ href, variant = "gold", className = "", children }: { href: string; variant?: Variant; className?: string; children: ReactNode }) {
  return (
    <Link href={href} onClick={() => sound.play("click")} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
