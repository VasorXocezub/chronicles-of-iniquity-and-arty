import type { BeatSceneKey, SceneKey } from "@/lib/types";

/**
 * Which backdrop shows behind which part of each chapter.
 * The first rule whose pattern matches the current story node wins;
 * anything unmatched (and the title card) uses the chapter's main scene.
 * Add or reorder rules here to change when the background changes.
 */
const RULES: Record<string, [RegExp, BeatSceneKey][]> = {
  "accidental-fellowship": [
    [/^c1-meet/, "meadow"], // the first meeting and the glowing chest
    [/^c1-ambush/, "tower"], // the Sweaty Trio at the ruined tower
    [/^c1-loot/, "storm"], // the storm closes in; the loot vanishes
    [/^c1-(after|birdie|fleefer|montage|end)/, "split"], // Day 1… Day 300 across the ocean
  ],
  tavern: [
    [/^c2-(mags|potion|brew|water)/, "bar"],
    [/^c2-sword/, "cellar"],
    [/^c2-(brawl|end)/, "street"],
  ],
  forest: [
    [/^c3-(mushrooms|lick|resist)/, "glade"],
    [/^c3-sprites/, "stream"],
  ],
  mountain: [
    [/^c4-(start|bridge)/, "chasm"],
    [/^c4-yeti/, "office"],
    [/^c4-(camp|end)/, "campfire"],
  ],
  dragon: [[/^c5-end/, "dawn"]],
  jinglevale: [[/^c6-final/, "steps"]],
};

export function sceneFor(chapterId: string, main: SceneKey, nodeId?: string): SceneKey | BeatSceneKey {
  if (!nodeId) return main;
  return RULES[chapterId]?.find(([re]) => re.test(nodeId))?.[1] ?? main;
}
