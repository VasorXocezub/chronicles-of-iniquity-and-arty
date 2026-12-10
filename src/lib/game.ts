import { CHAPTERS, getChapter } from "@/content/chapters";
import { ACHIEVEMENTS, CANS, EASTER_EGGS, GEESE } from "@/content/catalog";
import { MARKERS } from "@/content/map";
import type {
  ArtyClass,
  Choice,
  Effect,
  GameSettings,
  GameState,
  IniquityClass,
  Requirement,
  StoryNode,
  TextLike,
} from "./types";

export const STORAGE_KEY = "chronicles-iniquity-arty:v1";

/** `now` is injectable so the first render is deterministic on the server. */
export function initialState(now: string = new Date().toISOString()): GameState {
  return {
    version: 1,
    startedAt: now,
    updatedAt: now,
    playerName: "Iniquity",
    classes: { iniquity: "Rogue", arty: "Ranger" },
    chapterNode: {},
    completedChapters: [],
    inventory: [],
    usedItems: [],
    achievements: {},
    flags: {},
    choices: [],
    quests: { "geese-everywhere": "active" },
    stats: { chaos: 0, heart: 0, rolls: 0, nat20s: 0, nat1s: 0 },
    eggsFound: [],
    geeseFound: [],
    cansFound: [],
    markersVisited: [],
    ending: null,
    questComplete: false,
    treasureOpened: false,
    settings: { sound: true, ambient: true, motion: "system", audioV: 2 },
  };
}

/** Safely merge a possibly-old or partial save into a valid state. */
export function normaliseState(raw: unknown): GameState {
  const base = initialState(new Date(0).toISOString());
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<GameState>;
  return {
    ...base,
    ...r,
    version: 1,
    classes: { ...base.classes, ...(r.classes ?? {}) },
    stats: { ...base.stats, ...(r.stats ?? {}) },
    // older saves had audio off by default: switch effects and music on once, then respect the player's choice
    settings: r.settings && (r.settings.audioV ?? 0) < 2 ? { ...base.settings, motion: r.settings.motion ?? base.settings.motion } : { ...base.settings, ...(r.settings ?? {}) },
    quests: { ...base.quests, ...(r.quests ?? {}) },
    flags: { ...(r.flags ?? {}) },
    achievements: { ...(r.achievements ?? {}) },
    chapterNode: { ...(r.chapterNode ?? {}) },
    inventory: Array.isArray(r.inventory) ? r.inventory : [],
    usedItems: Array.isArray(r.usedItems) ? r.usedItems : [],
    choices: Array.isArray(r.choices) ? r.choices : [],
    completedChapters: Array.isArray(r.completedChapters) ? r.completedChapters : [],
    eggsFound: Array.isArray(r.eggsFound) ? r.eggsFound : [],
    geeseFound: Array.isArray(r.geeseFound) ? r.geeseFound : [],
    cansFound: Array.isArray(r.cansFound) ? r.cansFound : [],
    markersVisited: Array.isArray(r.markersVisited) ? r.markersVisited : [],
  };
}

export function resolveText(t: TextLike, s: GameState) {
  return typeof t === "function" ? t(s) : t;
}

export function meetsRequirement(req: Requirement | undefined, s: GameState) {
  if (!req) return true;
  if (req.item && !s.inventory.includes(req.item)) return false;
  if (req.flag && !s.flags[req.flag]) return false;
  if (req.notFlag && s.flags[req.notFlag]) return false;
  return true;
}

export function isChapterUnlocked(chapterId: string, s: GameState) {
  const idx = CHAPTERS.findIndex((c) => c.id === chapterId);
  if (idx <= 0) return idx === 0;
  return s.completedChapters.includes(CHAPTERS[idx - 1].id);
}

export function currentChapterIndex(s: GameState) {
  const idx = CHAPTERS.findIndex((c) => !s.completedChapters.includes(c.id));
  return idx === -1 ? CHAPTERS.length - 1 : idx;
}

/* ---------------- Actions ---------------- */

export type Action =
  | { type: "LOAD"; state: GameState }
  | { type: "RESET" }
  | { type: "GOTO_NODE"; chapterId: string; nodeId: string }
  | { type: "CHOOSE"; chapterId: string; nodeId: string; choice: Choice }
  | { type: "ROLL_RESULT"; natural: number; chapterId?: string; nodeId?: string; nextId?: string }
  | { type: "COMPLETE_CHAPTER"; chapterId: string }
  | { type: "RESTART_CHAPTER"; chapterId: string }
  | { type: "SET_CLASS"; hero: "iniquity"; value: IniquityClass }
  | { type: "SET_CLASS"; hero: "arty"; value: ArtyClass }
  | { type: "SET_NAME"; value: string }
  | { type: "FIND_EGG"; id: string }
  | { type: "FIND_GOOSE"; id: string }
  | { type: "FIND_CAN"; id: string }
  | { type: "VISIT_MARKER"; id: string }
  | { type: "GRANT"; effects: Effect[] }
  | { type: "OPEN_TREASURE" }
  | { type: "SETTINGS"; settings: Partial<GameSettings> }
  | { type: "DEV_COMPLETE" }
  | { type: "PREVIEW_UNLOCK" };

function unlock(s: GameState, id: string) {
  if (!ACHIEVEMENTS[id] || s.achievements[id]) return s;
  return { ...s, achievements: { ...s.achievements, [id]: new Date().toISOString() } };
}

export function applyEffects(s: GameState, effects: Effect[] | undefined): GameState {
  if (!effects?.length) return s;
  let n = s;
  for (const e of effects) {
    switch (e.type) {
      case "item":
        if (!n.inventory.includes(e.id)) n = { ...n, inventory: [...n.inventory, e.id] };
        break;
      case "removeItem":
        n = {
          ...n,
          inventory: n.inventory.filter((i) => i !== e.id),
          usedItems: n.usedItems.includes(e.id) ? n.usedItems : [...n.usedItems, e.id],
        };
        break;
      case "flag":
        n = { ...n, flags: { ...n.flags, [e.key]: e.value ?? true } };
        break;
      case "count": {
        const cur = typeof n.flags[e.key] === "number" ? (n.flags[e.key] as number) : 0;
        n = { ...n, flags: { ...n.flags, [e.key]: cur + (e.amount ?? 1) } };
        break;
      }
      case "chaos":
        n = { ...n, stats: { ...n.stats, chaos: n.stats.chaos + e.amount } };
        break;
      case "heart":
        n = { ...n, stats: { ...n.stats, heart: n.stats.heart + e.amount } };
        break;
      case "achievement":
        n = unlock(n, e.id);
        break;
      case "quest":
        if (n.quests[e.id] !== "completed") n = { ...n, quests: { ...n.quests, [e.id]: e.status } };
        break;
    }
  }
  return n;
}

/** Derived achievements checked after every action. */
function checkDerived(s: GameState): GameState {
  let n = s;
  if (n.stats.chaos >= 6) n = unlock(n, "master-questionable");
  if (n.stats.chaos >= 4 && n.completedChapters.includes("forest")) n = unlock(n, "birdies-patience");
  if (n.inventory.length >= 8) n = unlock(n, "hoarder");
  if (typeof n.flags.complaints === "number" && n.flags.complaints >= 4) n = unlock(n, "certified-complainer");
  if (n.stats.nat20s > 0) n = unlock(n, "nat20");
  if (n.stats.nat1s > 0) n = unlock(n, "nat1");
  if (MARKERS.every((m) => n.markersVisited.includes(m.id))) n = unlock(n, "cartographer");
  if (GEESE.every((g) => n.geeseFound.includes(g))) {
    n = unlock(n, "goose-incident");
    if (n.quests["geese-everywhere"] !== "completed") n = { ...n, quests: { ...n.quests, "geese-everywhere": "completed" } };
  }
  if (EASTER_EGGS.every((e) => n.eggsFound.includes(e))) n = unlock(n, "nosy");
  if (CANS.every((c) => n.cansFound.includes(c.id))) n = unlock(n, "monster-hunter");
  if (n.completedChapters.includes("forest")) n = unlock(n, "survived-goose");
  return n;
}

function enterNode(s: GameState, chapterId: string, nodeId: string): GameState {
  const chapter = getChapter(chapterId);
  const node: StoryNode | undefined = chapter?.nodes[nodeId];
  if (!chapter || !node) return s;
  let n = applyEffects(s, node.effects);
  // branch nodes redirect after applying their own effects
  if (node.branch) {
    n = { ...n, chapterNode: { ...n.chapterNode, [chapterId]: nodeId } };
    const target = node.branch(n);
    if (target.includes("heartfelt")) n = { ...n, ending: "heartfelt" };
    else if (target.includes("chaotic")) n = { ...n, ending: "chaotic" };
    else if (target.includes("barely")) n = { ...n, ending: "barely" };
    return n;
  }
  return { ...n, chapterNode: { ...n.chapterNode, [chapterId]: nodeId } };
}

function reduceInner(s: GameState, a: Action): GameState {
  switch (a.type) {
    case "LOAD":
      return a.state;
    case "RESET":
      return { ...initialState(), settings: s.settings };
    case "GOTO_NODE":
      return enterNode(s, a.chapterId, a.nodeId);
    case "CHOOSE": {
      let n = applyEffects(s, a.choice.effects);
      if (a.choice.consume && a.choice.requires?.item) n = applyEffects(n, [{ type: "removeItem", id: a.choice.requires.item }]);
      n = {
        ...n,
        choices: [
          ...n.choices,
          { chapter: a.chapterId, node: a.nodeId, choice: a.choice.id, at: new Date().toISOString() },
        ],
      };
      return enterNode(n, a.chapterId, a.choice.next);
    }
    case "ROLL_RESULT": {
      const n = {
        ...s,
        stats: {
          ...s.stats,
          rolls: s.stats.rolls + 1,
          nat20s: s.stats.nat20s + (a.natural === 20 ? 1 : 0),
          nat1s: s.stats.nat1s + (a.natural === 1 ? 1 : 0),
        },
      };
      if (a.chapterId && a.nextId) return enterNode(n, a.chapterId, a.nextId);
      return n;
    }
    case "COMPLETE_CHAPTER": {
      const completed = s.completedChapters.includes(a.chapterId)
        ? s.completedChapters
        : [...s.completedChapters, a.chapterId];
      const questComplete = completed.length === CHAPTERS.length || s.questComplete;
      return { ...s, completedChapters: completed, questComplete };
    }
    case "RESTART_CHAPTER": {
      const chapter = getChapter(a.chapterId);
      if (!chapter) return s;
      const cn = { ...s.chapterNode };
      delete cn[a.chapterId];
      return { ...s, chapterNode: cn };
    }
    case "SET_CLASS":
      return { ...s, classes: { ...s.classes, [a.hero]: a.value } };
    case "SET_NAME":
      return { ...s, playerName: a.value.slice(0, 40) };
    case "FIND_EGG":
      if (s.eggsFound.includes(a.id)) return s;
      return { ...s, eggsFound: [...s.eggsFound, a.id] };
    case "FIND_GOOSE":
      if (s.geeseFound.includes(a.id)) return s;
      return { ...s, geeseFound: [...s.geeseFound, a.id] };
    case "FIND_CAN": {
      if (s.cansFound.includes(a.id)) return s;
      const n = { ...s, cansFound: [...s.cansFound, a.id] };
      // all of them: a golden can for the satchel
      return CANS.every((c) => n.cansFound.includes(c.id)) ? applyEffects(n, [{ type: "item", id: "golden-claw" }]) : n;
    }
    case "VISIT_MARKER":
      if (s.markersVisited.includes(a.id)) return s;
      return { ...s, markersVisited: [...s.markersVisited, a.id] };
    case "GRANT":
      return applyEffects(s, a.effects);
    case "OPEN_TREASURE":
      if (!s.questComplete) return s;
      return unlock({ ...s, treasureOpened: true }, "real-treasure");
    case "SETTINGS":
      return { ...s, settings: { ...s.settings, ...a.settings } };
    case "DEV_COMPLETE": {
      let n: GameState = { ...s, completedChapters: CHAPTERS.map((c) => c.id), questComplete: true, ending: s.ending ?? "barely" };
      n = unlock(n, "christmas-saved");
      return n;
    }
    case "PREVIEW_UNLOCK": {
      // Private preview for the gift-giver: everything open, without playing through.
      let n: GameState = {
        ...s,
        completedChapters: CHAPTERS.map((c) => c.id),
        questComplete: true,
        treasureOpened: false,
        ending: s.ending ?? "heartfelt",
      };
      n = unlock(n, "christmas-saved");
      n = unlock(n, "real-treasure");
      return n;
    }
  }
}

export function reducer(s: GameState, a: Action): GameState {
  const next = reduceInner(s, a);
  if (next === s) return s;
  const checked = a.type === "LOAD" ? next : checkDerived(next);
  return a.type === "LOAD" ? checked : { ...checked, updatedAt: new Date().toISOString() };
}

export function newlyUnlocked(prev: GameState, next: GameState) {
  return Object.keys(next.achievements).filter((k) => !prev.achievements[k]);
}

export function newItems(prev: GameState, next: GameState) {
  return next.inventory.filter((i) => !prev.inventory.includes(i));
}

/* ---------------- Local persistence ---------------- */

export function loadLocal(): GameState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normaliseState(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveLocal(s: GameState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}

export function hasProgress(s: GameState) {
  return s.choices.length > 0 || s.completedChapters.length > 0 || Object.keys(s.chapterNode).length > 0;
}
