import type { Metadata } from "next";
import { Memories } from "@/components/scenes/Memories";

export const metadata: Metadata = { title: "The Book of Memories — The Chronicles of Iniquity & Arty" };

export default function Page() {
  return <Memories />;
}
