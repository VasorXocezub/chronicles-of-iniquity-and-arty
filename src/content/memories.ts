import type { StaticImageData } from "next/image";
import beeTeam from "@/assets/memories/bee-team.webp";
import viewFromTheTop from "@/assets/memories/view-from-the-top.webp";
import sameTimeTomorrow from "@/assets/memories/same-time-tomorrow.webp";

/**
 * The Book of Memories: a photo album of real moments, no captions.
 * Open from the start (behind the Christmas lock), and offered again after the letter.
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
  { id: "video-9", kind: "video", youtube: "https://youtu.be/9D8wAjOZcuU", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-10", kind: "video", youtube: "https://youtu.be/YG8zFy1IVaA", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-11", kind: "video", youtube: "https://youtu.be/8Ak4OutrITc", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-12", kind: "video", youtube: "https://youtu.be/VHjooNSsPEM", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-13", kind: "video", youtube: "https://youtu.be/1s-jcz9XAEU", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-14", kind: "video", youtube: "https://youtu.be/95IqoBiSePk", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-15", kind: "video", youtube: "https://youtu.be/TItlW-bq40Y", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-16", kind: "video", youtube: "https://youtu.be/U5Gj2N5xG_c", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-17", kind: "video", youtube: "https://youtu.be/Ak9YoWGUNXM", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-18", kind: "video", youtube: "https://youtu.be/qvK9Ua1twNQ", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-19", kind: "video", youtube: "https://youtu.be/149MOwESX9Y", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-20", kind: "video", youtube: "https://youtu.be/4QTsmMyHvFE", alt: "A clip of Iniquity and Arty playing together." },
  { id: "video-21", kind: "video", youtube: "https://youtu.be/W65ROHB0W8I", alt: "A clip of Iniquity and Arty playing together." },
];

/**
 * The album shows memories in a scrambled order, not the order they were added.
 * The shuffle is seeded by each memory's id, so it is the same on every visit
 * and new photos and videos are mixed in automatically.
 */
function scrambleKey(id: string): number {
  let h = 2166136261;
  for (const ch of `birdie-${id}-fleefer`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
function buildAlbum(): Memory[] {
  const mix = (list: Memory[]) => [...list].sort((a, b) => scrambleKey(a.id) - scrambleKey(b.id));
  const photos = mix(MEMORIES.filter((m) => m.kind === "photo"));
  const videos = mix(MEMORIES.filter((m) => m.kind === "video"));
  // spread the photos evenly through the videos so neither bunches up
  const out: Memory[] = [];
  const gap = (videos.length + photos.length) / Math.max(photos.length, 1);
  let p = 0;
  for (let i = 0; out.length < MEMORIES.length; i++) {
    if (p < photos.length && (i >= Math.round(p * gap + gap / 3) || videos.length === 0)) out.push(photos[p++]);
    else if (videos.length) out.push(videos.shift()!);
    else out.push(photos[p++]);
  }
  return out;
}
export const ALBUM: Memory[] = buildAlbum();

/** Pull the video id out of any common YouTube link (or accept a bare id). */
export function youtubeId(link: string): string | null {
  const s = link.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
