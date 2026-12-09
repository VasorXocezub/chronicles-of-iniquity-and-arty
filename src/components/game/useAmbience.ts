"use client";

import { useEffect } from "react";
import { sound, type Ambience } from "@/lib/audio";

/** Sets the ambient soundscape while a screen is visible. Silent unless sound is on. */
export function useAmbience(a: Ambience) {
  useEffect(() => {
    sound.setAmbience(a);
  }, [a]);
}
