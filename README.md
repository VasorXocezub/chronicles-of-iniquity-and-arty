# The Chronicles of Iniquity & Arty
### *A Very Unwise Christmas Quest*

> Two adventurers. Two distant worlds. One friendship that probably shouldn't be left unsupervised.

An interactive, illustrated, D&D-flavoured Christmas adventure made by **Arty** (South Africa) for **Iniquity** (Canada). Six chapters of dialogue choices, dice rolls, loot, achievements, geese, and a secret letter that only unlocks once the quest is complete.

---

## Contents
1. [What's inside](#whats-inside)
2. [Quick start](#quick-start)
3. [Supabase setup (optional cloud saves)](#supabase-setup-optional-cloud-saves)
4. [Deploying](#deploying)
5. [Personalising it](#personalising-it)
6. [Project structure](#project-structure)
7. [Feature checklist](#feature-checklist)

---

## What's inside

| Screen | Route | What happens |
| --- | --- | --- |
| **Opening** | `/` | Full-screen illustrated snowy kingdom, animated title, a book that opens into the story, skip-animation option, hidden goose, a castle window that glows a bit too brightly. |
| **The Heroes** | `/heroes` | Parchment D&D character sheets with portraits, configurable classes, attributes, strengths, weaknesses, gear with tooltips, special abilities, quotes and a redacted alias. |
| **World Map** | `/map` | Illustrated map of the Kingdom of Iniquity and the Realm of Arty across the Sea of Ping, with Jinglevale between them. 18 clickable landmarks, animated travel routes, and secrets. |
| **Book of Chapters** | `/quest` | An open book showing chapter progress, previews and a margin secret. |
| **Chapters 1–6** | `/quest/[chapter]` | The adventure itself: full-scene illustrations, dialogue, choices that change later dialogue and the ending, d20 skill checks, items that unlock options. |
| **The Treasure** | `/treasure` | Sealed in chains until the quest is done. Then: an animated chest and Arty's letter. |

Always available (top-right): Book, Map, Heroes, **Satchel** (inventory), **Quest Log**, **Achievements**, **Sound**, **Settings**.

**Stack:** Next.js 16 (App Router, Turbopack, Cache Components) · TypeScript · Tailwind CSS 4 · Framer Motion · Supabase · Lucide icons.

**Art:** every illustration is original, hand-built layered SVG in `src/components/art/` (no stock images, no emoji, nothing copied from D&D). Snow and magic particles are a single canvas.

**Audio:** everything is synthesised live with the Web Audio API (winter wind, fire crackle, tavern murmur, an original music-box melody, dice, pages, chest, honks). Sound effects are on by default (they only ever play in response to a click, and the speaker button or Settings turns them off). The ambient atmosphere and music box are also on by default and start on the visitor's first click; both can be switched off in Settings. Nothing plays before that first click.

---

## Quick start

Requires Node.js 20+.

```bash
npm install
npm run dev          # http://localhost:3000
```

The game works immediately in **guest mode**: progress saves to the browser's `localStorage`. No account, no login, no setup.

```bash
npm run build && npm start   # production build
npm run lint
```

> **Developer shortcut:** when running `npm run dev`, *Settings → Complete all chapters* unlocks the ending so you can preview the letter. It does not exist in production builds.

---

## Supabase setup (optional cloud saves)

Cloud saves let progress survive a cleared browser and (optionally) move between devices. If you skip this, nothing breaks.

1. **Create a project** at [supabase.com](https://supabase.com) (free tier is fine).
2. **Run the migration.** Either:
   - *Dashboard:* open **SQL Editor**, paste the contents of `supabase/migrations/20261209120000_init_game_schema.sql`, and run it; or
   - *CLI:* `npx supabase link --project-ref <your-ref>` then `npx supabase db push`.
3. **Enable anonymous sign-ins:** *Authentication → Sign In / Providers → Anonymous sign-ins → On*. This is how guests get a private save without creating an account.
4. *(Optional, for "restore on another device")*: make sure **Email** auth is enabled, and add your site URL under *Authentication → URL Configuration* (both `Site URL` and `Redirect URLs`, e.g. `https://your-site.vercel.app/**`).
5. **Add environment variables.** Copy `.env.example` to `.env.local` and fill in values from *Project Settings → API*:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```

   Only the **anon / public** key is used. **Never** add the `service_role` key: this app doesn't need it, and anything prefixed `NEXT_PUBLIC_` is sent to the browser.

### How saving works
- Every change saves instantly to `localStorage`.
- If Supabase is configured, the visitor is signed in **anonymously** on first load, and a debounced call to the `sync_game_state` RPC stores the full snapshot in `game_saves` and mirrors it into normalised tables.
- On load, whichever save (local or cloud) is newer wins.
- If the network or Supabase is down, the game keeps working locally and syncs later. Settings shows the save status.
- In *Settings*, a player can link an email to their anonymous save, or request a magic link to restore it on another device.

### Schema

| Table | Purpose |
| --- | --- |
| `profiles` | Optional player profile: display name, chosen classes for Iniquity and Arty. |
| `game_saves` | One row per player: the full game state (`jsonb`) plus current chapter, completion, ending, chaos/heart. |
| `chapter_progress` | Per-chapter current story node and completion time. |
| `inventory_items` | Items held, and items used along the way. |
| `achievements_unlocked` | Unlocked achievements with timestamps. |
| `story_choices` | Every dialogue choice made, in order. |

All tables have Row Level Security: `auth.uid() = user_id`. The sync function is `security invoker`, so RLS applies to its writes too.

---

## Deploying

The easiest path is **Vercel** (made by the Next.js team, free for personal projects):

1. Push this repository to GitHub (already done if you're reading this there).
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub, and **Import** this repository. The defaults are correct (framework: Next.js, build: `next build`).
3. *(Optional)* Under **Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Click **Deploy**. You'll get a URL like `https://chronicles-of-iniquity-and-arty.vercel.app`.
5. If you use Supabase email restore, add that URL to Supabase's *URL Configuration*.

Any host that runs Next.js 16 on Node.js works too (Netlify, Railway, Render, a VPS with `npm run build && npm start`).

The site sets `robots: noindex`, so it won't show up in search engines. Share the link only with Ian.

---

## Personalising it

| To change… | Edit |
| --- | --- |
| **The secret letter** | `src/content/letter.ts` (one string per paragraph) |
| Story, dialogue, choices, dice checks | `src/content/chapters.ts` |
| Character sheets, stats, gear, quotes | `src/content/heroes.ts` |
| Class options and special abilities | `INIQUITY_CLASSES` / `ARTY_CLASSES` in `src/content/heroes.ts` |
| Portrait colours (skin, hair, eyes, beard, cloak) | `INIQUITY_LOOK` / `ARTY_LOOK` at the top of `src/components/art/Portraits.tsx` |
| A hero's expression on a line | add `mood: "smug"` (or `annoyed`, `laugh`, `shocked`, `emote`, `soft`) to the line in `chapters.ts`; `react: { arty: "laugh" }` sets the other hero too. Without it the mood is guessed by `src/lib/mood.ts` |
| Items, achievements, quests | `src/content/catalog.ts` |
| Memory plates (photos and captions) | `src/content/memories.ts`, images in `src/assets/memories/` |
| Which background shows during which part of a chapter | `src/content/scenes.ts` (art in `src/components/art/BeatScenes.tsx`) |
| Map landmarks and lore | `src/content/map.ts` |

Iniquity's D&D class is deliberately **not canon**: it defaults to Rogue, and he can choose Bard, Rogue, Warlock or Ranger on the Heroes page. The class he picks gives +2 to its key ability on dice rolls and appears in the story.

---

## Project structure

```
src/
  app/
    page.tsx                 Opening experience
    (game)/layout.tsx        HUD + save hydration for in-game screens
    (game)/heroes|map|quest|treasure
    (game)/quest/[chapter]   Chapter player (statically generated per chapter)
  components/
    art/                     All SVG illustrations (scenes, portraits, creatures, map, items, chest)
    game/                    Providers (state, saving, toasts, secret words), HUD, panels, dice
    scenes/                  One component per screen
    ui/                      Parchment, ornaments, buttons, modal, toasts, snow canvas
  content/                   Story, heroes, items, map lore, letter (plain data)
  lib/
    game.ts                  Reducer, effects, achievements logic, local persistence
    audio.ts                 Web Audio sound engine
    supabase/                Browser client + sync helpers (anon key only)
supabase/migrations/         SQL schema, RLS policies, sync function
```

---

## Feature checklist

See [`CHECKLIST.md`](./CHECKLIST.md) for what's implemented and how each part was tested.

---

Made with an unreasonable amount of love (and a talking sword) by Arty. Merry Christmas, Fleefer. 🎄
