"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Goose } from "@/components/art/Creatures";
import { OrnateButton } from "@/components/ui/OrnateButton";
import { sound } from "@/lib/audio";

const NEED = 3;
const TIME = 20;
const SIZE = 84; // goose hit box, px

const TAUNTS = ["HONK!", "HONK HONK!", "(wriggles free)", "Not today, Fleefer.", "HONK. (Rude.)"];

/** Catch Sir Honksworth three times before the time runs out. Mouse, touch or keyboard. */
export function GooseChase({ onDone, onSkip }: { onDone: (won: boolean) => void; onSkip: () => void }) {
  const arena = useRef<HTMLDivElement>(null);
  const gooseEl = useRef<HTMLButtonElement>(null);
  const pos = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, safeUntil: 0 });
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [phase, setPhase] = useState<"intro" | "play" | "won" | "lost">("intro");
  const [caught, setCaught] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [bubble, setBubble] = useState<{ k: number; text: string; x: number; y: number } | null>(null);
  const caughtRef = useRef(0);

  /* movement loop: the goose wanders, and bolts away from your hand when you get close */
  useEffect(() => {
    if (phase !== "play") return;
    const box = arena.current!.getBoundingClientRect();
    const W = box.width - SIZE;
    const H = box.height - SIZE;
    const p = pos.current;
    if (!p.x && !p.y) Object.assign(p, { x: W / 2, y: H / 2, tx: W * 0.2, ty: H * 0.3 });
    let last = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speed = 150 + caughtRef.current * 70;
      const ptr = pointer.current;
      if (ptr) {
        const dx = p.x + SIZE / 2 - ptr.x;
        const dy = p.y + SIZE / 2 - ptr.y;
        const d = Math.hypot(dx, dy);
        if (d < 150 && d > 0) {
          p.tx = Math.max(0, Math.min(W, p.x + (dx / d) * 220));
          p.ty = Math.max(0, Math.min(H, p.y + (dy / d) * 220));
        }
      }
      const ex = p.tx - p.x;
      const ey = p.ty - p.y;
      const dist = Math.hypot(ex, ey);
      if (dist < 12) {
        p.tx = Math.random() * W;
        p.ty = Math.random() * H;
      } else {
        p.vx += ((ex / dist) * speed - p.vx) * Math.min(1, dt * 6);
        p.vy += ((ey / dist) * speed - p.vy) * Math.min(1, dt * 6);
      }
      p.x = Math.max(0, Math.min(W, p.x + p.vx * dt));
      p.y = Math.max(0, Math.min(H, p.y + p.vy * dt));
      const el = gooseEl.current;
      if (el) {
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        el.dataset.dir = p.vx < 0 ? "left" : "right";
        el.dataset.safe = now < p.safeUntil ? "1" : "0";
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const timer = window.setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          window.clearInterval(timer);
          setPhase((ph) => (ph === "play" ? "lost" : ph));
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, [phase]);

  const grab = () => {
    const p = pos.current;
    const now = performance.now();
    if (phase !== "play" || now < p.safeUntil) return;
    p.safeUntil = now + 700;
    caughtRef.current += 1;
    const n = caughtRef.current;
    setCaught(n);
    sound.play("honk");
    setBubble({ k: now, text: n >= NEED ? "…Honk. (Fine.)" : TAUNTS[(n - 1) % TAUNTS.length], x: p.x, y: p.y });
    if (n >= NEED) {
      sound.play("achievement");
      setPhase("won");
      return;
    }
    // wriggle free and bolt to the far side
    const box = arena.current!.getBoundingClientRect();
    p.tx = p.x > box.width / 2 ? 0 : box.width - SIZE;
    p.ty = Math.random() * (box.height - SIZE);
  };

  const trackPointer = (e: React.PointerEvent) => {
    const box = arena.current!.getBoundingClientRect();
    pointer.current = { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  return (
    <motion.div className="fixed inset-0 z-50 flex flex-col bg-midnight-950/80 p-2 backdrop-blur-sm sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Goose chase mini-game">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3 px-1 pb-2 font-heading text-xs uppercase tracking-[0.2em] text-gold-200 sm:text-sm">
        <span className="whitespace-nowrap">
          Caught: <span className="text-gold-100">{caught}</span> / {NEED}
        </span>
        <span className="text-center font-display text-sm normal-case tracking-normal text-cream sm:text-2xl">Catch Sir Honksworth!</span>
        <span className="whitespace-nowrap">
          Time: <span className={left <= 5 ? "text-burgundy-500" : "text-gold-100"}>{left}s</span>
        </span>
      </div>
      <div
        ref={arena}
        className="relative mx-auto w-full max-w-4xl flex-1 touch-none select-none overflow-hidden rounded-lg border-2 border-gold-600 bg-[radial-gradient(ellipse_at_50%_120%,#2d5a3d_0%,#183524_45%,#0d1f16_100%)] shadow-2xl"
        onPointerMove={trackPointer}
        onPointerDown={trackPointer}
        onPointerLeave={() => (pointer.current = null)}
      >
        {/* glade dressing */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 100 100" aria-hidden>
          {[[8, 20], [88, 14], [20, 82], [76, 78], [50, 10], [94, 60], [4, 58]].map(([x, y], i) => (
            <g key={i} opacity="0.7">
              <ellipse cx={x} cy={y + 2.5} rx="3.2" ry="1.4" fill="#e8f0d0" opacity="0.25" />
              <rect x={x - 0.5} y={y} width="1" height="2.6" fill="#f6eedb" />
              <ellipse cx={x} cy={y} rx="2.4" ry="1.4" fill={i % 2 ? "#5ec0c0" : "#c36ab8"} />
            </g>
          ))}
        </svg>
        <button
          ref={gooseEl}
          type="button"
          aria-label="Grab Sir Honksworth"
          onPointerDown={(e) => {
            e.stopPropagation();
            grab();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              grab();
            }
          }}
          className="goose-runner absolute left-0 top-0 cursor-grab rounded-full outline-offset-4"
          style={{ width: SIZE, height: SIZE, visibility: phase === "play" || phase === "won" ? "visible" : "hidden" }}
          data-testid="goose-target"
        >
          <svg viewBox="-4 4 88 86" className="goose-sprite h-full w-full drop-shadow-[0_6px_6px_rgba(0,0,0,.5)]">
            <Goose />
          </svg>
        </button>
        <AnimatePresence>
          {bubble && (
            <motion.div key={bubble.k} className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-md border border-ink/30 bg-parchment-100 px-2 py-1 font-hand text-lg text-ink shadow" initial={{ opacity: 0, x: bubble.x, y: bubble.y - 10 }} animate={{ opacity: 1, y: bubble.y - 40 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onAnimationComplete={() => window.setTimeout(() => setBubble((b) => (b?.k === bubble.k ? null : b)), 700)}>
              {bubble.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* intro and result cards */}
        <AnimatePresence>
          {phase !== "play" && (
            <motion.div key={phase} className="absolute inset-0 grid place-items-center bg-midnight-950/55 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="max-w-sm rounded-md border-2 border-gold-500 bg-parchment-100 p-5 text-center text-ink shadow-2xl">
                {phase === "intro" && (
                  <>
                    <h2 className="font-display text-2xl text-burgundy-700">The Goose Chase</h2>
                    <p className="mt-2 font-serif text-lg">Grab Sir Honksworth {NEED} times in {TIME} seconds. Tap or click him. He gets faster every time he escapes, and he does not like hands.</p>
                    <div className="mt-4 flex flex-col items-center gap-2">
                      <OrnateButton
                        onClick={() => {
                          sound.play("honk");
                          setPhase("play");
                        }}
                        autoFocus
                      >
                        Start the chase
                      </OrnateButton>
                      <button type="button" onClick={onSkip} className="font-heading text-[11px] uppercase tracking-widest text-ink-soft underline underline-offset-4 hover:text-burgundy-700">
                        Roll the dice instead
                      </button>
                    </div>
                  </>
                )}
                {phase === "won" && (
                  <>
                    <h2 className="font-display text-2xl text-burgundy-700">Goose acquired!</h2>
                    <p className="mt-2 font-serif text-lg">Sir Honksworth is furious. And, slowly, impressed.</p>
                    <OrnateButton className="mt-4" onClick={() => onDone(true)} autoFocus>
                      Carry him off
                    </OrnateButton>
                  </>
                )}
                {phase === "lost" && (
                  <>
                    <h2 className="font-display text-2xl text-burgundy-700">The goose wins</h2>
                    <p className="mt-2 font-serif text-lg">
                      You caught him {caught} {caught === 1 ? "time" : "times"}. He is now chasing <em>you</em>.
                    </p>
                    <div className="mt-4 flex flex-col items-center gap-2">
                      <OrnateButton onClick={() => onDone(false)} autoFocus>
                        Run!
                      </OrnateButton>
                      <button
                        type="button"
                        onClick={() => {
                          caughtRef.current = 0;
                          pos.current = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, safeUntil: 0 };
                          setCaught(0);
                          setLeft(TIME);
                          setPhase("play");
                        }}
                        className="font-heading text-[11px] uppercase tracking-widest text-ink-soft underline underline-offset-4 hover:text-burgundy-700"
                      >
                        Try again
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
