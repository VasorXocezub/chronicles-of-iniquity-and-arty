import type { Metadata } from "next";
import { WorldMap } from "@/components/scenes/WorldMap";

export const metadata: Metadata = { title: "The World Map — The Chronicles of Iniquity & Arty" };

export default function Page() {
  return <WorldMap />;
}
