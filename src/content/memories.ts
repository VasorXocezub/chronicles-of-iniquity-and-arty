import type { StaticImageData } from "next/image";
import beeTeam from "@/assets/memories/bee-team.webp";
import viewFromTheTop from "@/assets/memories/view-from-the-top.webp";
import sameTimeTomorrow from "@/assets/memories/same-time-tomorrow.webp";

/**
 * The Book of Memories: a photo album of real moments, no captions.
 * Unlocks after the letter is read.
 *
 * To add a photo: drop a compressed image (WebP, about 1600px wide) in
 * src/assets/memories, import it above and add { kind: "photo", ... } below.
 *
 * To add a video: upload it to YouTube (Unlisted is fine) and paste its link
 * into { kind: "video", youtube: "https://youtu.be/..." }. Any YouTube link
 * format works: youtu.be, youtube.com/watch?v=, /shorts/ or /embed/.
 */
export type Memory =
  | { id: string; kind: "photo"; image: StaticImageData; alt: string }
  | { id: string; kind: "video"; youtube: string; alt: string };

export const MEMORIES: Memory[] = [
  {
    id: "bee-team",
    kind: "photo",
    image: beeTeam,
    alt: "Their two bee-skinned characters crouching side by side on a sunny clifftop above a lake ringed with autumn trees.",
  },
  {
    id: "view-from-the-top",
    kind: "photo",
    image: viewFromTheTop,
    alt: "The two bee-skinned characters standing together on a snowy hilltop, looking out over autumn woods and a lake under a deep blue sky.",
  },
  {
    id: "same-time-tomorrow",
    kind: "photo",
    image: sameTimeTomorrow,
    alt: "An illustration of their two masked avatars on a sofa in a neon-lit gaming room, controllers in hand, with popcorn on the table.",
  },
  { id: "video-1", kind: "video", youtube: "https://youtu.be/S9tCzNJj80c", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-2", kind: "video", youtube: "https://youtu.be/z7VWecAvyIU", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-3", kind: "video", youtube: "https://youtu.be/7GZyR_2aHW0", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-4", kind: "video", youtube: "https://youtu.be/5lOBLwJeqTI", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-5", kind: "video", youtube: "https://youtu.be/o5cKkf_HlT8", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-6", kind: "video", youtube: "https://youtu.be/dJA_XITzb2I", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-7", kind: "video", youtube: "https://youtu.be/-R7Z0oc64Y0", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-8", kind: "video", youtube: "https://youtu.be/tZqNTmlmhVY", alt: "A clip of Iniquity and Arty playing together." },
];

/** Pull the video id out of any common YouTube link (or accept a bare id). */
export function youtubeId(link: string): string | null {
  const s = link.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
