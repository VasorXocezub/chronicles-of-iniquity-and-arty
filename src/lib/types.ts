export type HeroId = "iniquity" | "arty";

export type IniquityClass = "Bard" | "Rogue" | "Warlock" | "Ranger";
export type ArtyClass = "Ranger" | "Sorcerer" | "Bard" | "Cleric";

export type Ability = "STR" | "DEX" | "CON" | "INT" | "WIS" | "CHA";

export type QuestStatus = "active" | "completed";

export type EndingId = "heartfelt" | "chaotic" | "barely";

export type MotionPref = "system" | "reduced" | "full";

export interface GameSettings {
  sound: boolean; // sound effects (dice, pages, chest…): on by default, only ever on a click
  ambient: boolean; // ambient atmosphere and music box: on by default, starts on the first click
  /** version of the audio defaults this save has been migrated to */
  audioV?: number;
  motion: MotionPref;
}

export interface ChoiceRecord {
  chapter: string;
  node: string;
  choice: string;
  at: string;
}

export interface GameState {
  version: 1;
  startedAt: string;
  updatedAt: string;
  playerName: string;
  classes: { iniquity: IniquityClass; arty: ArtyClass };
  chapterNode: Record<string, string>;
  completedChapters: string[];
  inventory: string[];
  usedItems: string[];
  achievements: Record<string, string>;
  flags: Record<string, boolean | number | string>;
  choices: ChoiceRecord[];
  quests: Record<string, QuestStatus>;
  stats: { chaos: number; heart: number; rolls: number; nat20s: number; nat1s: number };
  eggsFound: string[];
  geeseFound: string[];
  cansFound: string[];
  markersVisited: string[];
  ending: EndingId | null;
  questComplete: boolean;
  treasureOpened: boolean;
  settings: GameSettings;
}

/* ---------- Story engine ---------- */

export type Speaker =
  | "narrator"
  | "iniquity"
  | "arty"
  | "wizard"
  | "crumble"
  | "mags"
  | "goose"
  | "sword"
  | "sprites"
  | "gary";

export type SceneKey = "realm" | "tavern" | "forest" | "mountain" | "cave" | "jinglevale";

/** Extra backdrops that crossfade in at story beats (see src/content/scenes.ts). */
export type BeatSceneKey =
  | "meadow"
  | "tower"
  | "storm"
  | "split"
  | "bar"
  | "cellar"
  | "street"
  | "glade"
  | "stream"
  | "chasm"
  | "office"
  | "campfire"
  | "dawn"
  | "steps";

/** Facial expression a hero wears while a line is shown. */
export type Mood = "neutral" | "smug" | "annoyed" | "laugh" | "shocked" | "emote" | "soft";

export type TextLike = string | ((s: GameState) => string);

export interface Line {
  speaker: Speaker;
  text: TextLike;
  when?: (s: GameState) => boolean;
  /** expression for the speaker (inferred from the text when omitted) */
  mood?: Mood;
  /** explicit expressions for either hero on the stage (useful on narrator lines) */
  react?: Partial<Record<HeroId, Mood>>;
}

export type Effect =
  | { type: "item"; id: string }
  | { type: "removeItem"; id: string }
  | { type: "flag"; key: string; value?: boolean | number | string }
  | { type: "chaos"; amount: number }
  | { type: "heart"; amount: number }
  /** add to a numeric flag (e.g. how many times Ian has complained) */
  | { type: "count"; key: string; amount?: number }
  | { type: "achievement"; id: string }
  | { type: "quest"; id: string; status: QuestStatus };

export interface Requirement {
  item?: string;
  flag?: string;
  notFlag?: string;
}

export interface Choice {
  id: string;
  label: TextLike;
  hint?: string;
  next: string;
  effects?: Effect[];
  requires?: Requirement;
  /** consume the required item when chosen */
  consume?: boolean;
  /** when requirement unmet: show disabled (default) or hide */
  hideIfLocked?: boolean;
}

export interface RollSpec {
  hero: HeroId;
  ability: Ability;
  dc: number;
  label: string;
  success: string;
  failure: string;
  nat20?: string;
  nat1?: string;
  /** owning this item grants +bonus */
  boostItem?: { id: string; bonus: number; note: string };
}

export interface StoryNode {
  id: string;
  lines: Line[];
  scene?: SceneKey;
  effects?: Effect[];
  choices?: Choice[];
  roll?: RollSpec;
  /** an optional playable mini-game; the roll stays available as an alternative */
  minigame?: { kind: "goose"; win: string; lose: string };
  next?: string;
  continueLabel?: string;
  /** computed redirect */
  branch?: (s: GameState) => string;
  /** reaching this node completes the chapter */
  end?: boolean;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  scene: SceneKey;
  start: string;
  nodes: Record<string, StoryNode>;
  epigraph: string;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  lore: string;
  rarity: "common" | "uncommon" | "rare" | "legendary" | "questionable";
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  hidden?: boolean;
}

export interface Quest {
  id: string;
  name: string;
  description: string;
  kind: "main" | "side";
}
