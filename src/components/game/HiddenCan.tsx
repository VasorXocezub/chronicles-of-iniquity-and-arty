"use client";

import { ItemIcon } from "@/components/art/ItemIcon";
import { useGame } from "./Providers";

/** A small, easy-to-miss can of Elixir of the Green Claw. Tap to collect it. */
export function HiddenCan({ id, className = "z-20", tilt = -12 }: { id: string; className?: string; tilt?: number }) {
  const { state, hydrated, findCan } = useGame();
  if (!hydrated || state.cansFound.includes(id)) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        findCan(id);
      }}
      aria-label="Something green glints here"
      title="Something green glints here"
      className={`group absolute h-10 w-10 opacity-85 transition hover:scale-125 hover:opacity-100 focus-visible:scale-125 sm:h-12 sm:w-12 ${className}`}
      style={{ rotate: `${tilt}deg` }}
    >
      <ItemIcon id="elixir" className="h-full w-full drop-shadow-[0_0_6px_rgba(124,240,160,.55)]" />
    </button>
  );
}
