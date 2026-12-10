"use client";

import { Backpack, BookHeart, BookOpen, ChevronRight, CircleHelp, Dices, Map, MousePointerClick, ScrollText, Settings, Sparkles, Trophy, Users, Volume2 } from "lucide-react";
import type { ReactNode } from "react";

/** A first-time player's guide: what you can tap, and what each round button does. */

function Step({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-gold-600 bg-midnight-900 text-gold-200">{icon}</span>
      <div>
        <div className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-burgundy-700">{title}</div>
        <p className="font-serif text-base leading-snug text-ink">{children}</p>
      </div>
    </li>
  );
}

const TOOLS: [ReactNode, string, string][] = [
  [<BookOpen key="b" className="h-4 w-4" />, "Chapters", "jump back to any chapter"],
  [<Map key="m" className="h-4 w-4" />, "World Map", "tap the markers for lore"],
  [<Users key="u" className="h-4 w-4" />, "Heroes", "change classes any time"],
  [<BookHeart key="h" className="h-4 w-4" />, "Book of Memories", "photos and videos, open any time"],
  [<Backpack key="p" className="h-4 w-4" />, "Satchel", "everything you've collected"],
  [<ScrollText key="s" className="h-4 w-4" />, "Quest Log", "side quests in progress"],
  [<Trophy key="t" className="h-4 w-4" />, "Achievements", "feats and silly secrets"],
  [<Volume2 key="v" className="h-4 w-4" />, "Sound", "on or off (on phones, it's in Settings)"],
  [<Settings key="g" className="h-4 w-4" />, "Settings", "sound, motion, start over"],
  [<CircleHelp key="q" className="h-4 w-4" />, "How to play", "this guide, any time"],
];

export function HowToPlay() {
  return (
    <div className="space-y-5">
      <ol className="space-y-3.5">
        <Step icon={<Users className="h-4 w-4" />} title="1. Choose your classes">
          On the Heroes page, tap a class name under each portrait. Each class gives +2 to a different kind of dice roll.
        </Step>
        <Step icon={<ChevronRight className="h-4 w-4" />} title="2. Read the story">
          Tap <strong>Continue</strong> to read on. Tap the words to skip the typing.
        </Step>
        <Step icon={<span className="text-lg leading-none">❧</span>} title="3. Make choices">
          When options appear, tap one. Your choices change what happens, what you find, and how the story ends.
        </Step>
        <Step icon={<Dices className="h-4 w-4" />} title="4. Roll the dice">
          For a skill check, tap <strong>Roll for it</strong>, then roll the d20. Beat the number shown (the DC) to succeed. A 20 is glorious. A 1 is a disaster.
        </Step>
        <Step icon={<Sparkles className="h-4 w-4" />} title="5. Mini-games">
          Sometimes there&apos;s a little game instead of a roll. You can always roll the dice instead.
        </Step>
        <Step icon={<MousePointerClick className="h-4 w-4" />} title="6. Poke at things">
          Tap things on the map, the hero sheets and the title page. Some of them hide secrets. Keep an eye out for geese, and for little green cans hidden around the realm (there are eight).
        </Step>
      </ol>

      <div>
        <div className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">The round buttons at the top</div>
        <ul className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {TOOLS.map(([icon, name, what]) => (
            <li key={name} className="flex items-center gap-2 font-serif text-[15px] text-ink">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold-600 bg-midnight-900 text-gold-200">{icon}</span>
              <span>
                <strong>{name}</strong>: {what}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
