import type { Metadata } from "next";
import { Treasure } from "@/components/scenes/Treasure";

export const metadata: Metadata = { title: "A Gift Beneath the Tree — The Chronicles of Iniquity & Arty" };

export default function Page() {
  return <Treasure />;
}
