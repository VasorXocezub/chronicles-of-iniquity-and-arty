import type { Metadata } from "next";
import { Credits } from "@/components/scenes/Credits";

export const metadata: Metadata = { title: "The End — The Chronicles of Iniquity & Arty" };

export default function Page() {
  return <Credits />;
}
