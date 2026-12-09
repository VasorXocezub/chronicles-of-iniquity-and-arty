"use client";

import type { GameState } from "@/lib/types";
import { normaliseState } from "@/lib/game";
import { getSupabase } from "./client";

export type CloudStatus = "disabled" | "connecting" | "synced" | "saving" | "offline" | "error";

/**
 * Guest-friendly cloud saves.
 * We sign the visitor in anonymously (no account, no email), which gives them a
 * private user id that Row Level Security uses to keep their save theirs.
 */
export async function ensureSession() {
  const sb = getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getSession();
  if (data.session) return data.session;
  const { data: anon, error } = await sb.auth.signInAnonymously();
  if (error) throw error;
  return anon.session;
}

export async function fetchCloudSave(): Promise<GameState | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const session = await ensureSession();
  if (!session) return null;
  const { data, error } = await sb.from("game_saves").select("state, updated_at").eq("user_id", session.user.id).maybeSingle();
  if (error) throw error;
  if (!data?.state) return null;
  return normaliseState(data.state);
}

export async function pushCloudSave(state: GameState) {
  const sb = getSupabase();
  if (!sb) return;
  await ensureSession();
  const { error } = await sb.rpc("sync_game_state", { p_state: state });
  if (error) throw error;
}

/** Optional: attach an email to the anonymous account so the save can be restored elsewhere. */
export async function linkEmail(email: string) {
  const sb = getSupabase();
  if (!sb) throw new Error("Cloud saves are not configured.");
  await ensureSession();
  const { error } = await sb.auth.updateUser({ email }, { emailRedirectTo: window.location.origin + "/quest" });
  if (error) throw error;
}

/** Optional: restore a save on a new device via a magic link. */
export async function sendRestoreLink(email: string) {
  const sb = getSupabase();
  if (!sb) throw new Error("Cloud saves are not configured.");
  const { error } = await sb.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: window.location.origin + "/quest" },
  });
  if (error) throw error;
}

export async function currentEmail() {
  const sb = getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user?.email ?? null;
}
