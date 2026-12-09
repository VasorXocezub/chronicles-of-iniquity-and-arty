import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterPlayer } from "@/components/scenes/ChapterPlayer";
import { CHAPTERS, getChapter } from "@/content/chapters";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ chapter: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/quest/[chapter]">): Promise<Metadata> {
  const { chapter } = await params;
  const c = getChapter(chapter);
  return { title: c ? `Chapter ${c.number}: ${c.title} — The Chronicles of Iniquity & Arty` : "Lost Chapter" };
}

export default async function Page({ params }: PageProps<"/quest/[chapter]">) {
  const { chapter } = await params;
  if (!getChapter(chapter)) notFound();
  return <ChapterPlayer key={chapter} chapterId={chapter} />;
}
