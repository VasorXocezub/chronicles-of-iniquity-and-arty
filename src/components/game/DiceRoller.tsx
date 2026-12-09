"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Dices } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sound } from "@/lib/audio";
import { formatMod } from "@/content/heroes";
import { OrnateButton } from "@/components/ui/OrnateButton";

function D20Face({ value, state }: { value: number | null; state: "idle" | "rolling" | "crit" | "fail" | "done" }) {
  const fill = state === "crit" ? "#c9a24a" : state === "fail" ? "#561d28" : "#1c2f4f";
  const stroke = state === "crit" ? "#fff1c2" : "#c9a24a";
  // icosahedron seen face-on: outer hexagon, inner triangle, connecting facets
  const hex = "100,6 182,53 182,147 100,194 18,147 18,53";
  const tri = "100,48 150,134 50,134";
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-[0_10px_20px_rgba(0,0,0,.5)]">
      <defs>
        <radialGradient id="d20-shine" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <polygon points={hex} fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      <polygon points={tri} fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      {[
        "100,6 100,48",
        "182,53 100,48",
        "182,53 150,134",
        "182,147 150,134",
        "100,194 150,134",
        "100,194 50,134",
        "18,147 50,134",
        "18,53 50,134",
        "18,53 100,48",
      ].map((p) => {
        const [a, b] = p.split(" ");
        const [x1, y1] = a.split(",");
        const [x2, y2] = b.split(",");
        return <line key={p} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="2.5" opacity="0.8" />;
      })}
      {/* side facets shading */}
      <polygon points="18,53 100,48 50,134" fill="#000" opacity="0.15" />
      <polygon points="182,53 100,48 150,134" fill="#fff" opacity="0.06" />
      <polygon points="100,194 50,134 150,134" fill="#000" opacity="0.22" />
      <polygon points={hex} fill="url(#d20-shine)" />
      <text
        x="100"
        y="112"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="var(--font-display)"
        fontWeight="700"
        fontSize={value !== null && value >= 10 ? 44 : 50}
        fill={state === "crit" ? "#2b1d12" : "#f5e4b3"}
      >
        {value ?? 20}
      </text>
    </svg>
  );
}

export interface RollOutcome {
  natural: number;
  total: number;
  success: boolean;
}

export function DiceRoller({
  label,
  heroName,
  abilityName,
  modifier,
  dc,
  bonus,
  onDone,
}: {
  label: string;
  heroName: string;
  abilityName: string;
  modifier: number;
  dc: number;
  bonus?: { amount: number; note: string };
  onDone: (o: RollOutcome) => void;
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "rolling" | "done">("idle");
  const [shown, setShown] = useState<number | null>(null);
  const [result, setResult] = useState<RollOutcome | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const totalMod = modifier + (bonus?.amount ?? 0);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const roll = () => {
    if (phase !== "idle") return;
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    const natural = (buf[0] % 20) + 1;
    const total = natural + totalMod;
    const success = natural === 20 || (natural !== 1 && total >= dc);
    setPhase("rolling");
    sound.play("dice");
    const duration = reduce ? 200 : 1300;
    const start = performance.now();
    timer.current = window.setInterval(() => {
      if (performance.now() - start >= duration) {
        window.clearInterval(timer.current);
        setShown(natural);
        setResult({ natural, total, success });
        setPhase("done");
        if (natural === 20) sound.play("nat20");
        else if (natural === 1) sound.play("nat1");
        else sound.play(success ? "chime" : "click");
        return;
      }
      setShown(1 + Math.floor(Math.random() * 20));
    }, 70);
  };

  const faceState = phase === "rolling" ? "rolling" : result?.natural === 20 ? "crit" : result?.natural === 1 ? "fail" : phase === "done" ? "done" : "idle";

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div>
        <div className="font-heading text-xs uppercase tracking-[0.25em] text-burgundy-700">Skill Check</div>
        <div className="font-display text-xl text-ink sm:text-2xl">{label}</div>
        <div className="mt-1 font-serif text-base text-ink-soft">
          {heroName} rolls <strong>{abilityName}</strong> ({formatMod(modifier)}
          {bonus ? `, ${formatMod(bonus.amount)} item` : ""}) against <strong>DC {dc}</strong>
        </div>
        {bonus && <div className="font-fell text-sm italic text-teal-700">{bonus.note}</div>}
      </div>

      <motion.button
        type="button"
        onClick={roll}
        disabled={phase !== "idle"}
        aria-label={phase === "idle" ? "Roll the twenty-sided die" : `Rolled ${shown}`}
        className="relative h-36 w-36 cursor-pointer disabled:cursor-default sm:h-40 sm:w-40"
        animate={
          phase === "rolling"
            ? { rotate: [0, 200, 420, 610, 720], scale: [1, 1.15, 0.95, 1.1, 1], y: [0, -40, 0, -16, 0] }
            : phase === "done"
              ? { rotate: 0, scale: result?.natural === 20 || result?.natural === 1 ? [1, 1.25, 1] : 1, y: 0 }
              : { rotate: [0, -4, 4, 0] }
        }
        transition={phase === "rolling" ? { duration: 1.3, ease: "easeOut" } : phase === "idle" ? { duration: 2.4, repeat: Infinity } : { duration: 0.5 }}
        whileHover={phase === "idle" ? { scale: 1.06 } : undefined}
      >
        {result?.natural === 20 && <span className="absolute inset-[-30%] rounded-full bg-[radial-gradient(circle,rgba(255,230,160,.8),transparent_60%)]" />}
        {result?.natural === 1 && <span className="absolute inset-[-20%] rounded-full bg-[radial-gradient(circle,rgba(140,58,70,.6),transparent_60%)]" />}
        <D20Face value={shown} state={faceState} />
      </motion.button>

      {phase === "idle" && (
        <OrnateButton onClick={roll}>
          <Dices className="h-4 w-4" /> Roll the d20
        </OrnateButton>
      )}
      {phase === "rolling" && <div className="font-fell text-lg italic text-ink-soft">The die tumbles across the table…</div>}
      {phase === "done" && result && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3">
          <div className="font-serif text-lg text-ink">
            Natural <strong>{result.natural}</strong> {formatMod(totalMod)} = <strong className="text-2xl">{result.total}</strong> vs DC {dc}
          </div>
          <div
            className={`font-display text-2xl ${
              result.natural === 20 ? "gilded-text text-3xl" : result.natural === 1 ? "text-burgundy-700" : result.success ? "text-forest-700" : "text-burgundy-600"
            }`}
          >
            {result.natural === 20 ? "Natural 20! Critical Success!" : result.natural === 1 ? "Natural 1. Critical Failure." : result.success ? "Success!" : "Failure!"}
          </div>
          <OrnateButton variant="burgundy" onClick={() => onDone(result)}>
            See what happens
          </OrnateButton>
        </motion.div>
      )}
    </div>
  );
}
