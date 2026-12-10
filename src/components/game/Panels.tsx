"use client";

import { CheckCircle2, Circle, Cloud, CloudOff, Lock, RotateCcw, Trophy } from "lucide-react";
import { useState } from "react";
import { ACHIEVEMENTS, GEESE, ITEMS, QUESTS, CANS } from "@/content/catalog";
import { CHAPTERS } from "@/content/chapters";
import { ItemIcon } from "@/components/art/ItemIcon";
import { OrnateButton } from "@/components/ui/OrnateButton";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { linkEmail, sendRestoreLink } from "@/lib/supabase/sync";
import type { MotionPref } from "@/lib/types";
import { useGame } from "./Providers";

const RARITY: Record<string, string> = {
  common: "text-ink-soft",
  uncommon: "text-teal-700",
  rare: "text-midnight-600",
  legendary: "text-gold-700",
  questionable: "text-burgundy-600",
};

export function InventoryPanel() {
  const { state } = useGame();
  const [sel, setSel] = useState<string | null>(state.inventory[0] ?? null);
  const slots = Math.max(12, state.inventory.length + (state.inventory.length % 4 ? 4 - (state.inventory.length % 4) : 0));
  const item = sel ? ITEMS[sel] : null;
  return (
    <div>
      {state.inventory.length === 0 && (
        <p className="mb-4 text-center font-fell italic text-ink-soft">Your satchel is empty, apart from some lint and a strong sense of optimism. Items you find on the quest will appear here.</p>
      )}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" role="listbox" aria-label="Inventory">
        {Array.from({ length: slots }).map((_, i) => {
          const id = state.inventory[i];
          const it = id ? ITEMS[id] : null;
          return (
            <button
              key={i}
              role="option"
              aria-selected={sel === id}
              disabled={!it}
              onClick={() => id && setSel(id)}
              title={it?.name}
              className={`group relative aspect-square rounded-sm border-2 bg-[radial-gradient(circle,#3a2a1a,#1f150c)] p-1.5 shadow-inner transition ${
                sel === id && it ? "border-gold-300 shadow-[0_0_14px_rgba(234,208,140,.6)]" : "border-gold-700/60"
              } ${it ? "hover:border-gold-400" : "opacity-60"}`}
            >
              {it && <ItemIcon id={id} className="h-full w-full transition group-hover:scale-110" />}
              {it && (
                <span className="pointer-events-none absolute -top-9 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-sm bg-midnight-900 px-2 py-1 font-heading text-[10px] tracking-wider text-gold-200 group-hover:block">
                  {it.name}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {item && (
        <div className="mt-5 flex gap-4 border-t border-gold-700/40 pt-4">
          <ItemIcon id={item.id} className="h-20 w-20 shrink-0" />
          <div>
            <div className="font-display text-xl text-ink">{item.name}</div>
            <div className={`font-heading text-xs uppercase tracking-[0.2em] ${RARITY[item.rarity]}`}>{item.rarity}</div>
            <p className="mt-1 leading-snug">{item.description}</p>
            <p className="mt-2 font-fell text-base italic text-ink-soft">{item.lore}</p>
          </div>
        </div>
      )}
      {(state.completedChapters.length > 0 || state.chapterNode["accidental-fellowship"]) && (
        <div className="mt-5 border-t border-dashed border-burgundy-700/50 pt-3" data-testid="stolen-list">
          <div className="font-heading text-xs uppercase tracking-[0.2em] text-burgundy-700">Stolen by Arty (non-refundable)</div>
          <ul className="mt-1 list-inside list-disc font-fell text-base italic text-ink-soft">
            {[
              state.flags.c1_looted && "One glowing chest, forty seconds into the friendship",
              state.chapterNode["accidental-fellowship"] && "Iniquity's golden legendary (it had his name on it)",
              state.chapterNode["accidental-fellowship"] && "Every shield potion the Sweaty Trio ever owned",
              state.flags.c1_looted || state.completedChapters.length > 1 ? "Your dignity, during the victory emote" : null,
              state.completedChapters.length >= 6 && "Probably the last slice of feast pie. She denies it.",
            ]
              .filter(Boolean)
              .map((t) => (
                <li key={t as string}>{t}</li>
              ))}
          </ul>
          {typeof state.flags.complaints === "number" && state.flags.complaints > 0 && (
            <p className="mt-1 font-fell text-sm italic text-ink-soft">Complaints lodged: {state.flags.complaints}. Complaints answered: 0.</p>
          )}
        </div>
      )}
      {state.usedItems.length > 0 && (
        <p className="mt-4 font-fell text-sm italic text-ink-soft">
          Used along the way: {state.usedItems.map((u) => ITEMS[u]?.name).filter(Boolean).join(", ")}.
        </p>
      )}
    </div>
  );
}

function Meter({ label, value, max = 14, color }: { label: string; value: number; max?: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between font-heading text-xs uppercase tracking-[0.18em] text-ink-soft">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="mt-1 h-3 overflow-hidden rounded-full border border-gold-700/60 bg-parchment-400/60">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(100, (value / max) * 100)}%`, background: color }} />
      </div>
    </div>
  );
}

export function QuestLogPanel() {
  const { state } = useGame();
  const quests = Object.entries(state.quests)
    .map(([id, status]) => ({ q: QUESTS[id], status }))
    .filter((x) => x.q);
  const active = quests.filter((x) => x.status === "active");
  const done = quests.filter((x) => x.status === "completed");
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <Meter label="Friendship (Heart)" value={state.stats.heart} color="linear-gradient(90deg,#3f7f7a,#9fd0c6)" />
        <Meter label="Chaos" value={state.stats.chaos} color="linear-gradient(90deg,#6e2a35,#c9a24a)" />
      </div>
      <section>
        <h3 className="font-heading text-sm uppercase tracking-[0.2em] text-burgundy-700">Active Quests</h3>
        {active.length === 0 && <p className="font-fell italic text-ink-soft">No active quests. Suspicious.</p>}
        <ul className="mt-1 space-y-2">
          {active.map(({ q }) => (
            <li key={q.id} className="flex gap-2">
              <Circle className="mt-1 h-4 w-4 shrink-0 text-gold-700" />
              <div>
                <span className="font-semibold">{q.name}</span> <span className="font-heading text-[10px] uppercase tracking-widest text-teal-700">{q.kind}</span>
                <div className="text-base leading-snug text-ink-soft">
                  {q.description}
                  {q.id === "geese-everywhere" && ` (${state.geeseFound.length}/${GEESE.length} found)`}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="font-heading text-sm uppercase tracking-[0.2em] text-burgundy-700">Completed</h3>
        {done.length === 0 && <p className="font-fell italic text-ink-soft">Nothing yet. The night is young.</p>}
        <ul className="mt-1 space-y-1">
          {done.map(({ q }) => (
            <li key={q.id} className="flex gap-2 text-ink-soft line-through decoration-gold-700/60">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-forest-600" />
              {q.name}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="font-heading text-sm uppercase tracking-[0.2em] text-burgundy-700">Chapters</h3>
        <ol className="mt-1 grid gap-1 sm:grid-cols-2">
          {CHAPTERS.map((c) => (
            <li key={c.id} className="flex items-center gap-2 text-base">
              {state.completedChapters.includes(c.id) ? <CheckCircle2 className="h-4 w-4 text-forest-600" /> : <Circle className="h-4 w-4 text-gold-700" />}
              {c.number}. {c.title}
            </li>
          ))}
        </ol>
      </section>
      <p className="font-fell text-sm italic text-ink-soft">
        Dice rolled: {state.stats.rolls} · Natural 20s: {state.stats.nat20s} · Natural 1s: {state.stats.nat1s} · Secrets found: {state.eggsFound.length}
      </p>
    </div>
  );
}

export function AchievementsPanel() {
  const { state } = useGame();
  const all = Object.values(ACHIEVEMENTS);
  const count = Object.keys(state.achievements).length;
  return (
    <div>
      <p className="mb-3 text-center font-heading text-sm tracking-[0.2em] text-burgundy-700">
        {count} / {all.length} UNLOCKED
      </p>
      <p className="-mt-2 mb-3 text-center font-serif text-sm text-ink-soft">
        Hidden cans of Elixir of the Green Claw found: {state.cansFound.length} / {CANS.length}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {all.map((a) => {
          const got = Boolean(state.achievements[a.id]);
          const hidden = a.hidden && !got;
          return (
            <li
              key={a.id}
              className={`flex gap-3 rounded-sm border p-2.5 ${got ? "border-gold-600 bg-gold-200/40" : "border-gold-700/30 bg-parchment-400/30 opacity-75"}`}
            >
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 ${got ? "border-gold-600 bg-midnight-800" : "border-ink/30 bg-parchment-400"}`}>
                {got ? <Trophy className="h-5 w-5 text-gold-300" /> : <Lock className="h-4 w-4 text-ink/50" />}
              </div>
              <div>
                <div className="font-display text-base leading-tight">{hidden ? "???" : a.name}</div>
                <div className="text-[15px] leading-snug text-ink-soft">{hidden ? "A hidden achievement. Keep poking things." : a.description}</div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SettingsPanel({ onClose }: { onClose: () => void }) {
  const { state, dispatch, cloud } = useGame();
  const [confirmReset, setConfirmReset] = useState(false);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  const toggle = (label: string, on: boolean, set: (v: boolean) => void, desc: string) => (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-2">
      <span>
        <span className="font-semibold">{label}</span>
        <span className="block text-base text-ink-soft">{desc}</span>
      </span>
      <input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} className="mt-1 h-5 w-5 accent-burgundy-700" />
    </label>
  );

  return (
    <div className="space-y-4">
      <section className="divide-y divide-gold-700/30">
        {toggle("Sound effects", state.settings.sound, (v) => dispatch({ type: "SETTINGS", settings: { sound: v } }), "Sound effects: dice, pages, chests and the occasional goose. On until you turn them off.")}
        {toggle("Ambient atmosphere", state.settings.ambient, (v) => dispatch({ type: "SETTINGS", settings: { ambient: v } }), "Winter wind, crackling fires and a gentle music box. Starts on your first click; on until you turn it off.")}
        <div className="py-2">
          <span className="font-semibold">Motion</span>
          <div className="mt-1 flex flex-wrap gap-2">
            {(["system", "reduced", "full"] as MotionPref[]).map((m) => (
              <button
                key={m}
                onClick={() => dispatch({ type: "SETTINGS", settings: { motion: m } })}
                className={`border px-3 py-1 font-heading text-xs uppercase tracking-widest ${state.settings.motion === m ? "border-burgundy-700 bg-burgundy-700 text-gold-200" : "border-gold-700/50"}`}
              >
                {m === "system" ? "Follow device" : m === "reduced" ? "Reduced" : "Full magic"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold-700/30 pt-3">
        <div className="flex items-center gap-2 font-semibold">
          {configured && cloud !== "error" && cloud !== "offline" ? <Cloud className="h-4 w-4 text-teal-700" /> : <CloudOff className="h-4 w-4 text-ink-soft" />}
          Saving
        </div>
        <p className="text-base text-ink-soft">
          Progress saves automatically in this browser.{" "}
          {configured
            ? cloud === "synced"
              ? "It's also backed up to the cloud."
              : cloud === "saving" || cloud === "connecting"
                ? "Syncing to the cloud…"
                : "Cloud backup is unavailable right now, but nothing is lost."
            : "Cloud backup isn't set up on this copy of the site."}
        </p>
        {configured && (
          <form
            className="mt-2 flex flex-col gap-2 sm:flex-row"
            onSubmit={async (e) => {
              e.preventDefault();
              setMsg(null);
              try {
                await linkEmail(email);
                setMsg("Check your inbox to confirm. After that, you can restore this save on any device.");
              } catch (err) {
                try {
                  await sendRestoreLink(email);
                  setMsg("We've sent a magic link. Open it on this device to load your saved adventure.");
                } catch {
                  setMsg(err instanceof Error ? err.message : "Something went wrong.");
                }
              }
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Optional: email to keep your save"
              className="min-w-0 flex-1 border border-gold-700/60 bg-parchment-100 px-3 py-2 text-base"
              aria-label="Email address for saving progress across devices"
            />
            <button className="border border-burgundy-700 bg-burgundy-700 px-4 py-2 font-heading text-xs uppercase tracking-widest text-gold-200">Link / restore</button>
          </form>
        )}
        {msg && <p className="mt-1 font-fell text-base italic">{msg}</p>}
      </section>

      <section className="border-t border-gold-700/30 pt-3">
        <span className="font-semibold">Start over</span>
        <p className="text-base text-ink-soft">Erase all progress, items and achievements and begin the quest again.</p>
        {!confirmReset ? (
          <button onClick={() => setConfirmReset(true)} className="mt-2 inline-flex items-center gap-2 border border-burgundy-600 px-3 py-1.5 font-heading text-xs uppercase tracking-widest text-burgundy-700">
            <RotateCcw className="h-3.5 w-3.5" /> Reset progress
          </button>
        ) : (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="font-fell italic">Are you sure? Arty will pretend she didn&apos;t see this.</span>
            <OrnateButton
              variant="burgundy"
              className="!px-6 !py-2"
              onClick={() => {
                dispatch({ type: "RESET" });
                setConfirmReset(false);
                onClose();
              }}
            >
              Yes, reset
            </OrnateButton>
            <button onClick={() => setConfirmReset(false)} className="font-heading text-xs uppercase tracking-widest underline">
              Cancel
            </button>
          </div>
        )}
      </section>

      {process.env.NODE_ENV === "development" && (
        <section className="border-t border-dashed border-burgundy-600 pt-3">
          <span className="font-semibold">Developer shortcut (local only)</span>
          <p className="text-base text-ink-soft">Unlock the ending to preview the letter. Never shown on the deployed site.</p>
          <button onClick={() => dispatch({ type: "DEV_COMPLETE" })} className="mt-2 border border-ink px-3 py-1 font-heading text-xs uppercase tracking-widest">
            Complete all chapters
          </button>
        </section>
      )}
    </div>
  );
}
