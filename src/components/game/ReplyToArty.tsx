"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Feather, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Goose } from "@/components/art/Creatures";
import { Divider, Parchment } from "@/components/ui/Ornaments";
import { OrnateButton } from "@/components/ui/OrnateButton";
import { REPLY_ACCESS_KEY, REPLY_ENDPOINT } from "@/content/reply";
import { sound } from "@/lib/audio";
import { useGame } from "./Providers";

const DRAFT_KEY = "chronicles:reply-draft";
type Status = "idle" | "sending" | "sent" | "failed";

/** After the letter: Ian writes back, and Sir Honksworth carries it to Arty's inbox. */
export function ReplyToArty({ delay = 0 }: { delay?: number }) {
  const { state, dispatch } = useGame();
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>(state.flags.replySent ? "sent" : "idle");

  useEffect(() => {
    // localStorage only exists in the browser
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setText(localStorage.getItem(DRAFT_KEY) ?? "");
  }, []);

  const update = (v: string) => {
    setText(v);
    try {
      localStorage.setItem(DRAFT_KEY, v);
    } catch {}
  };

  const send = async () => {
    if (!text.trim() || status === "sending") return;
    setStatus("sending");
    sound.play("page");
    try {
      if (!REPLY_ACCESS_KEY) throw new Error("not configured");
      const res = await fetch(REPLY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: REPLY_ACCESS_KEY,
          subject: "Iniquity wrote back to your letter",
          from_name: "Iniquity (via The Chronicles)",
          message: text.trim(),
          botcheck: "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error("send failed");
      setStatus("sent");
      sound.play("chime");
      dispatch({ type: "GRANT", effects: [{ type: "flag", key: "replySent", value: true }, { type: "achievement", id: "wrote-back" }] });
    } catch {
      setStatus("failed");
    }
  };

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.8 }} aria-label="Write back to Arty" className="mx-auto mt-12 w-full max-w-2xl text-left">
      <Parchment className="px-5 py-7 sm:px-10">
        <div className="flex items-center justify-center gap-2 text-burgundy-700">
          <Feather className="h-5 w-5" />
          <h2 className="font-display text-2xl sm:text-3xl">Write back to Arty</h2>
        </div>
        <Divider tone="ink" className="my-3" />
        <AnimatePresence mode="wait">
          {status === "sent" ? (
            <motion.div key="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center text-center">
              <motion.div initial={{ x: -40 }} animate={{ x: [0, 260], y: [0, -40], opacity: [1, 1, 0] }} transition={{ duration: 2.4, ease: "easeIn" }} className="h-20 w-20">
                <svg viewBox="0 0 80 100" className="h-full w-full" aria-hidden>
                  <Goose />
                </svg>
              </motion.div>
              <p className="mt-2 font-serif text-lg text-ink">Sir Honksworth has taken your letter south. It&apos;s on its way to Arty&apos;s inbox.</p>
              <p className="mt-1 font-fell text-base italic text-ink-soft">He did not ask for payment. He will expect payment.</p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="text-center font-serif text-lg text-ink">Anything you want to say back? Type it here and Sir Honksworth will deliver it straight to her.</p>
              <label htmlFor="reply" className="sr-only">
                Your reply to Arty
              </label>
              <textarea
                id="reply"
                value={text}
                onChange={(e) => update(e.target.value)}
                maxLength={5000}
                rows={6}
                placeholder="Dear Birdie…"
                className="mt-4 w-full resize-y rounded-sm border-2 border-gold-700/60 bg-parchment-100/70 px-4 py-3 font-serif text-lg text-ink placeholder:italic placeholder:text-ink-soft/70 focus:border-burgundy-700 focus:outline-none"
              />
              {status === "failed" && (
                <p role="alert" className="mt-2 font-serif text-base text-burgundy-700">
                  The goose got lost on the way. Your words are saved right here, so try again in a moment.
                </p>
              )}
              <div className="mt-4 flex justify-center">
                <OrnateButton variant="burgundy" onClick={send} disabled={!text.trim() || status === "sending"}>
                  <Send className="h-4 w-4" /> {status === "sending" ? "Honksworth is flapping…" : "Send it by goose"}
                </OrnateButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Parchment>
    </motion.section>
  );
}
