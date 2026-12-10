"use client";

import { MotionConfig } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ACHIEVEMENTS, CANS, ITEMS } from "@/content/catalog";
import { initialState, loadLocal, newItems, newlyUnlocked, reducer, saveLocal, type Action } from "@/lib/game";
import { sound, type Sfx } from "@/lib/audio";
import { PREVIEW_KEY, PREVIEW_TOKEN } from "@/lib/preview";
import type { GameState } from "@/lib/types";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { fetchCloudSave, pushCloudSave, type CloudStatus } from "@/lib/supabase/sync";
import { Toaster, type Toast } from "@/components/ui/Toaster";

interface GameCtx {
  state: GameState;
  dispatch: (a: Action) => void;
  hydrated: boolean;
  cloud: CloudStatus;
  toast: (t: Omit<Toast, "id">) => void;
  play: (s: Sfx) => void;
  findEgg: (id: string, title: string, body: string) => void;
  findGoose: (id: string, line: string) => void;
  findCan: (id: string) => void;
}

const EPOCH = "1970-01-01T00:00:00.000Z";


const Ctx = createContext<GameCtx | null>(null);

export function useGame() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useGame must be used inside <Providers>");
  return c;
}

export function Providers({ children }: { children: ReactNode }) {
  const [state, rawDispatch] = useReducer(reducer, EPOCH, initialState);
  const [hydrated, setHydrated] = useState(false);
  const [cloud, setCloud] = useState<CloudStatus>(isSupabaseConfigured() ? "connecting" : "disabled");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const prev = useRef<GameState>(state);
  const suppressToasts = useRef(true);

  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((ts) => [...ts.slice(-3), { ...t, id }]);
  }, []);
  const dismiss = useCallback((id: string) => setToasts((ts) => ts.filter((t) => t.id !== id)), []);

  const play = useCallback((s: Sfx) => sound.play(s), []);

  /* ---- Hydrate: localStorage first, then cloud if it's newer ---- */
  useEffect(() => {
    const local = loadLocal();
    rawDispatch({ type: "LOAD", state: local ?? initialState() });
    const url = new URL(window.location.href);
    let previewing = false;
    if (url.searchParams.get(PREVIEW_KEY) === PREVIEW_TOKEN) {
      previewing = true;
      // ?peek=… gets past the Christmas lock and wipes saved progress, so the story starts fresh, just as Ian will see it.
      // ?peek=…&unlock=all skips to the end instead, with the letter and the Book of Memories open.
      if (url.searchParams.get("unlock") === "all") rawDispatch({ type: "PREVIEW_UNLOCK" });
      else rawDispatch({ type: "RESET" });
      url.searchParams.delete(PREVIEW_KEY);
      url.searchParams.delete("unlock");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    // Reading localStorage is a sync with an external system, so setting state here is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHydrated(true);
    if (!isSupabaseConfigured()) return;
    let cancelled = false;
    fetchCloudSave()
      .then((remote) => {
        if (cancelled) return;
        if (remote && !previewing && (!local || remote.updatedAt > local.updatedAt)) {
          rawDispatch({ type: "LOAD", state: { ...remote, settings: local?.settings ?? remote.settings } });
        }
        setCloud("synced");
      })
      .catch((e) => {
        console.warn("[cloud] could not load save, continuing locally", e);
        if (!cancelled) setCloud(navigator.onLine ? "error" : "offline");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  /* ---- Persist ---- */
  const pushTimer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!hydrated) return;
    saveLocal(state);
    if (!isSupabaseConfigured()) return;
    window.clearTimeout(pushTimer.current);
    pushTimer.current = window.setTimeout(() => {
      setCloud("saving");
      pushCloudSave(state)
        .then(() => setCloud("synced"))
        .catch((e) => {
          console.warn("[cloud] save failed; progress is still safe in this browser", e);
          setCloud(navigator.onLine ? "error" : "offline");
        });
    }, 1500);
  }, [state, hydrated]);

  /* ---- Toasts for new achievements & items ---- */
  useEffect(() => {
    const before = prev.current;
    prev.current = state;
    if (!hydrated) return;
    if (suppressToasts.current) {
      suppressToasts.current = false;
      return;
    }
    // a different save was loaded (cloud restore or reset): don't replay its history as toasts
    if (before.startedAt !== state.startedAt) return;
    const achs = newlyUnlocked(before, state);
    const items = newItems(before, state);
    achs.forEach((id) => {
      const a = ACHIEVEMENTS[id];
      if (a) toast({ kind: "achievement", title: a.name, body: a.description });
    });
    items.forEach((id) => {
      const it = ITEMS[id];
      if (it) toast({ kind: "item", title: it.name, body: it.description, itemId: id });
    });
    if (achs.length) sound.play("achievement");
    else if (items.length) sound.play("item");
  }, [state, hydrated, toast]);

  /* ---- Settings side-effects ---- */
  useEffect(() => {
    sound.setEnabled(state.settings.sound);
    sound.setAmbientEnabled(state.settings.ambient);
  }, [state.settings.sound, state.settings.ambient]);

  /* Browsers only allow audio after a gesture: unlock on the first click or key press. */
  useEffect(() => {
    const unlock = () => {
      sound.unlock();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    if (state.settings.motion === "system") delete el.dataset.motion;
    else el.dataset.motion = state.settings.motion;
  }, [state.settings.motion]);

  const dispatch = useCallback((a: Action) => rawDispatch(a), []);

  const findEgg = useCallback(
    (id: string, title: string, body: string) => {
      rawDispatch({ type: "FIND_EGG", id });
      toast({ kind: "egg", title, body });
      sound.play("chime");
    },
    [toast],
  );

  const findGoose = useCallback(
    (id: string, line: string) => {
      rawDispatch({ type: "FIND_GOOSE", id });
      sound.play("honk");
      toast({ kind: "goose", title: "HONK.", body: line });
    },
    [toast],
  );

  const findCan = useCallback(
    (id: string) => {
      const c = CANS.find((x) => x.id === id);
      if (!c || state.cansFound.includes(id)) return;
      rawDispatch({ type: "FIND_CAN", id });
      sound.play("item");
      const n = state.cansFound.length + 1;
      toast({
        kind: "item",
        itemId: "elixir",
        title: `Elixir of the Green Claw (${n}/${CANS.length})`,
        body: n === CANS.length ? `${c.line} That's every can. Arty: “See? I'm hydrated.”` : c.line,
      });
    },
    [state.cansFound, toast],
  );

  /* ---- Secret words typed anywhere ---- */
  useEffect(() => {
    let buf = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-12);
      if (buf.endsWith("fleefer")) {
        rawDispatch({ type: "FIND_EGG", id: "fleefer" });
        rawDispatch({ type: "GRANT", effects: [{ type: "achievement", id: "fleefer-detected" }] });
        toast({ kind: "egg", title: "Fleefer detected.", body: "Arty: “I knew you'd type it. Fleefer. I swear.”" });
        buf = "";
      } else if (buf.endsWith("birdie")) {
        sound.play("chime");
        toast({ kind: "info", title: "A bird chirps somewhere.", body: "Iniquity: “Birdie, I have a plan.” Arty, from very far away: “No.”" });
        buf = "";
      } else if (buf.endsWith("butterfly")) {
        rawDispatch({ type: "FIND_EGG", id: "butterfly" });
        sound.play("chime");
        toast({ kind: "egg", title: "A butterfly flutters past.", body: "Iniquity, once: “Saw a butterfly and thought of you.” Arty screenshotted it. Obviously." });
        buf = "";
      } else if (buf.endsWith("emote")) {
        sound.play("chime");
        window.dispatchEvent(new Event("chronicles:emote"));
        toast({ kind: "egg", title: "Emote detected.", body: "Arty is already dancing. Ian complains for four seconds, then joins in. He always does." });
        buf = "";
      } else if (buf.endsWith("honk")) {
        sound.play("honk");
        toast({ kind: "goose", title: "HONK.", body: "Somewhere in the realm, a goose answers. It sounds smug." });
        buf = "";
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toast]);

  const value = useMemo(
    () => ({ state, dispatch, hydrated, cloud, toast, play, findEgg, findGoose, findCan }),
    [state, dispatch, hydrated, cloud, toast, play, findEgg, findGoose],
  );

  const reduced = state.settings.motion === "system" ? "user" : state.settings.motion === "reduced" ? "always" : "never";

  return (
    <Ctx.Provider value={value}>
      <MotionConfig reducedMotion={reduced}>
        {children}
        <Toaster toasts={toasts} onDismiss={dismiss} />
      </MotionConfig>
    </Ctx.Provider>
  );
}
