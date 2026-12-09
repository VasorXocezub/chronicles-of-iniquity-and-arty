import type { Metadata } from "next";
import { QuestHub } from "@/components/scenes/QuestHub";

export const metadata: Metadata = { title: "The Book of Chapters — The Chronicles of Iniquity & Arty" };

export default function Page() {
  return <QuestHub />;
}
