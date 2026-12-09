"use client";

import { useMotionValue, useReducedMotion, useSpring, type MotionValue } from "framer-motion";
import { useEffect } from "react";
import { useGame } from "./Providers";

type IOSOrientation = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<"granted" | "denied"> };

/** -1…1 on both axes, from the mouse on desktop or the tilt of a phone. Springs back to 0 with reduced motion. */
export function useParallax(): { x: MotionValue<number>; y: MotionValue<number> } {
  const { state } = useGame();
  const systemReduce = useReducedMotion();
  const off = state.settings.motion === "reduced" || (state.settings.motion === "system" && !!systemReduce);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const x = useSpring(rx, { stiffness: 60, damping: 18, mass: 0.6 });
  const y = useSpring(ry, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    rx.set(0);
    ry.set(0);
    if (off) return;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rx.set(clamp((e.clientX / window.innerWidth) * 2 - 1));
      ry.set(clamp((e.clientY / window.innerHeight) * 2 - 1));
    };
    let base: { b: number; g: number } | null = null;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      // measure from however the phone was held when the chapter opened
      base ??= { b: e.beta, g: e.gamma };
      rx.set(clamp((e.gamma - base.g) / 20));
      ry.set(clamp((e.beta - base.b) / 20));
    };
    const askTilt = () => {
      const D = window.DeviceOrientationEvent as IOSOrientation | undefined;
      if (D?.requestPermission) D.requestPermission().then((r) => r === "granted" && window.addEventListener("deviceorientation", onTilt)).catch(() => {});
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const D = window.DeviceOrientationEvent as IOSOrientation | undefined;
    if (D && !D.requestPermission) window.addEventListener("deviceorientation", onTilt);
    else window.addEventListener("pointerdown", askTilt, { once: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
      window.removeEventListener("pointerdown", askTilt);
    };
  }, [off, rx, ry]);

  return { x, y };
}
