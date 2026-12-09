import type { HeroId, Line, Mood } from "./types";

/** Guess an expression from what's being said, so every line gets a face. */
export function inferMood(text: string): Mood {
  if (/♪|\bemot(e|ing)\b|\bdanc(e|ing)\b/i.test(text)) return "emote";
  if (/\bha(ha)+\b|\blaugh/i.test(text)) return "laugh";
  if (/did you just|\bBIRDIE\b|\?!|!\?|^what\?|where are my/i.test(text)) return "shocked";
  if (/\b(why|ugh|every time|not fair|seriously|my legs|hurts?|freezing|paperwork|always the one|complain)\b/i.test(text)) return "annoyed";
  if (/\b(we did it|thank|same time tomorrow|good night|proud|remembered|practis|miss(ed)? you)\b/i.test(text)) return "soft";
  if (/\b(finders keepers|obviously|told you|carrying|incredible|small print|not a chance|that's what)\b/i.test(text)) return "smug";
  return "neutral";
}

/** How the hero who isn't talking reacts to the one who is. */
function reaction(listener: HeroId, m: Mood, together: boolean): Mood {
  switch (m) {
    case "smug":
      return "annoyed";
    case "annoyed":
      return listener === "arty" ? "smug" : "neutral";
    case "laugh":
      return "laugh";
    case "emote":
      return listener === "arty" || together ? "emote" : "annoyed";
    case "shocked":
      return listener === "arty" ? "smug" : "shocked";
    case "soft":
      return "soft";
    default:
      return "neutral";
  }
}

export interface StageMoods {
  iniquity: Mood;
  arty: Mood;
  speaking: HeroId | "npc" | "narrator";
}

export function stageMoods(line: Line | undefined, text: string, together: boolean): StageMoods {
  if (!line) return { iniquity: "neutral", arty: "neutral", speaking: "narrator" };
  const base: StageMoods =
    line.speaker === "iniquity" || line.speaker === "arty"
      ? (() => {
          const m = line.mood ?? inferMood(text);
          const other: HeroId = line.speaker === "iniquity" ? "arty" : "iniquity";
          return { [line.speaker]: m, [other]: reaction(other, m, together), speaking: line.speaker } as unknown as StageMoods;
        })()
      : {
          iniquity: "neutral",
          arty: "neutral",
          speaking: line.speaker === "narrator" ? "narrator" : "npc",
        };
  return { ...base, ...line.react };
}
