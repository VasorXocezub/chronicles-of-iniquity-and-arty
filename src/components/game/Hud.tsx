"use client";

import { Backpack, BookHeart, BookOpen, CircleHelp, Lock, Map, ScrollText, Settings, Trophy, Users, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Modal } from "@/components/ui/Modal";
import { sound } from "@/lib/audio";
import { HowToPlay } from "./HowToPlay";
import { AchievementsPanel, InventoryPanel, QuestLogPanel, SettingsPanel } from "./Panels";
import { useGame } from "./Providers";

type PanelKey = "inventory" | "quests" | "achievements" | "settings" | "help" | null;

function HudButton({ label, onClick, href, active, children, badge }: { label: string; onClick?: () => void; href?: string; active?: boolean; children: ReactNode; badge?: number }) {
  const cls = `group relative grid h-10 w-10 place-items-center rounded-full border-2 transition sm:h-11 sm:w-11 ${
    active ? "border-gold-200 bg-gold-500 text-ink" : "border-gold-500/80 bg-midnight-900/80 text-gold-200 hover:border-gold-200 hover:bg-midnight-700"
  } shadow-[0_4px_14px_rgba(0,0,0,.45)] backdrop-blur-sm`;
  const inner = (
    <>
      {children}
      {badge ? (
        <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full border border-gold-200 bg-burgundy-700 px-1 font-heading text-[10px] text-gold-100">{badge}</span>
      ) : null}
      <span className="pointer-events-none absolute top-full mt-2 hidden whitespace-nowrap rounded-sm border border-gold-600/60 bg-midnight-900 px-2 py-1 font-heading text-[10px] uppercase tracking-widest text-gold-200 group-hover:block group-focus-visible:block">
        {label}
      </span>
    </>
  );
  if (href)
    return (
      <Link href={href} aria-label={label} className={cls} onClick={() => sound.play("page")} aria-current={active ? "page" : undefined}>
        {inner}
      </Link>
    );
  return (
    <button type="button" aria-label={label} className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

export function SoundToggle({ className = "" }: { className?: string }) {
  const { state, dispatch } = useGame();
  const on = state.settings.sound;
  return (
    <button
      type="button"
      onClick={() => {
        dispatch({ type: "SETTINGS", settings: { sound: !on } });
        if (!on) window.setTimeout(() => sound.play("chime"), 60);
      }}
      aria-pressed={on}
      aria-label={on ? "Mute sound effects" : "Turn sound effects on"}
      className={`grid h-10 w-10 place-items-center rounded-full border-2 border-gold-500/80 bg-midnight-900/80 text-gold-200 shadow-[0_4px_14px_rgba(0,0,0,.45)] backdrop-blur-sm transition hover:border-gold-200 sm:h-11 sm:w-11 ${className}`}
    >
      {on ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}

export function Hud() {
  const { state } = useGame();
  const [panel, setPanel] = useState<PanelKey>(null);
  const path = usePathname();
  const open = (p: PanelKey) => {
    sound.play("page");
    setPanel(p);
  };
  const activeQuests = Object.values(state.quests).filter((q) => q === "active").length;

  return (
    <>
      <nav aria-label="Adventurer's tools" className="fixed right-2 top-2 z-40 flex flex-wrap justify-end gap-1.5 sm:right-4 sm:top-4 sm:gap-2">
        <HudButton label="Book of Chapters" href="/quest" active={path?.startsWith("/quest")}>
          <BookOpen className="h-5 w-5" />
        </HudButton>
        <HudButton label="World Map" href="/map" active={path === "/map"}>
          <Map className="h-5 w-5" />
        </HudButton>
        <HudButton label="The Heroes" href="/heroes" active={path === "/heroes"}>
          <Users className="h-5 w-5" />
        </HudButton>
        <HudButton
          label={state.treasureOpened ? "Book of Memories" : "Book of Memories (opens at the end of the quest)"}
          href="/memories"
          active={path === "/memories"}
        >
          <BookHeart className={`h-5 w-5 ${state.treasureOpened ? "" : "opacity-50"}`} />
          {state.treasureOpened && !state.flags.memoriesSeen && (
            <>
              <span className="pointer-events-none absolute -inset-1 animate-ping rounded-full border-2 border-gold-200" aria-hidden />
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full border border-gold-200 bg-burgundy-700 px-1 font-heading text-[10px] text-gold-100">!</span>
            </>
          )}
          {!state.treasureOpened && (
            <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border border-gold-300 bg-burgundy-700 text-gold-100">
              <Lock className="h-3 w-3" aria-hidden />
            </span>
          )}
        </HudButton>
        <HudButton label="Satchel" onClick={() => open("inventory")} badge={state.inventory.length || undefined}>
          <Backpack className="h-5 w-5" />
        </HudButton>
        <HudButton label="Quest Log" onClick={() => open("quests")} badge={activeQuests || undefined}>
          <ScrollText className="h-5 w-5" />
        </HudButton>
        <HudButton label="Achievements" onClick={() => open("achievements")}>
          <Trophy className="h-5 w-5" />
        </HudButton>
        {/* on phones the sound switch lives in Settings, so the buttons fit in two short rows */}
        <span className="hidden sm:contents">
          <SoundToggle />
        </span>
        <HudButton label="Settings" onClick={() => open("settings")}>
          <Settings className="h-5 w-5" />
        </HudButton>
        <HudButton label="How to play" onClick={() => open("help")}>
          <CircleHelp className="h-5 w-5" />
        </HudButton>
      </nav>

      <Modal open={panel === "inventory"} onClose={() => setPanel(null)} title="The Satchel" subtitle="Everything you've picked up, borrowed, or definitely not stolen" wide>
        <InventoryPanel />
      </Modal>
      <Modal open={panel === "quests"} onClose={() => setPanel(null)} title="Quest Log" subtitle="A record of noble deeds and questionable decisions" wide>
        <QuestLogPanel />
      </Modal>
      <Modal open={panel === "achievements"} onClose={() => setPanel(null)} title="Achievements" subtitle="Feats of heroism, menace and goose-related incidents" wide>
        <AchievementsPanel />
      </Modal>
      <Modal open={panel === "help"} onClose={() => setPanel(null)} title="How to Play" subtitle="Everything you can tap, poke and roll" wide>
        <HowToPlay />
      </Modal>
      <Modal open={panel === "settings"} onClose={() => setPanel(null)} title="Settings" subtitle="Adjust the magic">
        <SettingsPanel onClose={() => setPanel(null)} />
      </Modal>
    </>
  );
}
