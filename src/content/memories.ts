import type { StaticImageData } from "next/image";
import beeTeam from "@/assets/memories/bee-team.webp";
import viewFromTheTop from "@/assets/memories/view-from-the-top.webp";
import sameTimeTomorrow from "@/assets/memories/same-time-tomorrow.webp";

/**
 * The Book of Memories: real moments, framed as plates in an old book.
 * Unlocks after the letter is read. To add a plate, drop a compressed image
 * (WebP, about 1600px wide) in src/assets/memories and add an entry here.
 */
export interface Memory {
  id: string;
  plate: string;
  title: string;
  caption: string;
  alt: string;
  image: StaticImageData;
}

export const MEMORIES: Memory[] = [
  {
    id: "bee-team",
    plate: "Plate I",
    title: "The Bee Team",
    caption: "Matching skins, matching squats, zero shame. Arty: “Hold the emote.” Ian: “I've been holding it for a whole minute, Birdie.”",
    alt: "Their two bee-skinned characters crouching side by side on a sunny clifftop above a lake ringed with autumn trees.",
    image: beeTeam,
  },
  {
    id: "view-from-the-top",
    plate: "Plate II",
    title: "The View From the Top",
    caption: "One snowy hill, a whole island below, and for once nobody was stealing anybody's loot. (She was. Just not yet.)",
    alt: "The two bee-skinned characters standing together on a snowy hilltop, looking out over autumn woods and a lake under a deep blue sky.",
    image: viewFromTheTop,
  },
  {
    id: "same-time-tomorrow",
    plate: "Plate III",
    title: "Same Time Tomorrow",
    caption: "Two controllers, one ocean in between, and a couch that only exists in the lobby. Popcorn not shared with Fleefers.",
    alt: "An illustration of their two masked avatars on a sofa in a neon-lit gaming room, controllers in hand, with popcorn on the table.",
    image: sameTimeTomorrow,
  },
];
