import type { Metadata } from "next";
import { Heroes } from "@/components/scenes/Heroes";

export const metadata: Metadata = { title: "The Heroes — The Chronicles of Iniquity & Arty" };

export default function Page() {
  return <Heroes />;
}
