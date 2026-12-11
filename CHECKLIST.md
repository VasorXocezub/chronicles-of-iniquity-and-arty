# Implemented & Tested Functionality

**How it was tested (9 December 2026):** production build (`next build`), TypeScript and ESLint clean, then automated play-throughs in headless Chrome driving the real UI (clicking buttons, rolling dice, choosing options) on **desktop (1440×900)** and **mobile (390×844)**, plus screenshots of every screen. The SQL migration and sync function were run against a local PostgreSQL 16 with a stubbed `auth` schema.

Legend: ✅ implemented and tested · 🟡 implemented, needs your live credentials or ears to verify

## Opening experience
- ✅ Full-screen illustrated kingdom: aurora, moon, mountains, castle with glowing windows, village, lanterns, festive tree
- ✅ Falling snow and floating magical particles (canvas; pauses when the tab is hidden)
- ✅ Animated title, subtitle and tagline; no navigation bar on this screen
- ✅ Ornate **Start Adventure** button and book-opening transition into the story
- ✅ **Skip animation** button (remembered for the session)
- ✅ Returning players see **Continue the Adventure** / **Return to the Treasure**
- ✅ Hidden goose; secret glowing castle window

## The Heroes
- ✅ Original layered SVG portraits for Iniquity and Arty (no emoji, no stick figures)
- ✅ Parchment character sheets: class, level, six attributes with modifiers and hover notes, strengths, weaknesses, inventory with tooltips (hover, tap or keyboard focus), special ability, personality, quote
- ✅ **Configurable classes** (Iniquity: Bard / Rogue / Warlock / Ranger; Arty: Ranger / Sorcerer / Bard / Cleric). The chosen class changes the title, ability and dice bonus, and appears in the story
- ✅ Redacted alias Easter egg (unlocks *Fleefer Detected*); hidden goose

## World Map
- ✅ Illustrated map: the Kingdom of Iniquity (Canada-inspired), the Realm of Arty (South Africa-inspired), Jinglevale in between, the Sea of Ping
- ✅ Mountains, forests, castles, taverns, dragon territory, sea serpent, maelstrom, compass rose
- ✅ 18 clickable markers with lore (two with extra hidden secrets); visit tracking unlocks *Cartographer of Nonsense*
- ✅ Animated travel routes from both realms to Jinglevale
- ✅ Secrets: message in a bottle, buried X-marks-the-spot chest (gives an item), sleeping dragon doodle with rotating lines, hidden goose
- ✅ Scrolls sideways on small screens; lore card docks to the bottom on mobile

## The story: six chapters
- ✅ Chapter 1 *The Accidental Fellowship*, 2 *The Tavern of Questionable Decisions*, 3 *The Forest of Terrible Ideas*, 4 *The Mountain of Mild Inconvenience*, 5 *The Dragon Who Just Wants a Nap*, 6 *Christmas in Jinglevale*
- ✅ Each chapter has its own full-scene illustration, title card, and speaker portraits for every character
- ✅ Chapters unlock in order; locked chapters show a sealed page
- ✅ Completed chapters can be replayed
- ✅ Origin story set in the Zero Build Lands: no building, just sprinting, sliding and mantling (with a natural-1 joke about trying to place a wall anyway)
- ✅ Nicknames used naturally (Birdie, Bra, Bro / Ian, Bro, Fleefer, Good Boy); platonic friendship throughout
- ✅ Their real running jokes: Arty steals all Ian's loot (the first chest in Ch1, then everything the Sweaty Trio drops), Arty emotes on his empty loot pile and Ian can join in, Ian complains a lot (tracked, see below), and light cheeky banter (the sword, Gary, the mushrooms). Ch6 ends with Arty emoting in front of the whole kingdom and Ian joining her
- ✅ Complaint counter: Ian's complaints are counted (shown in the Satchel) and 4+ unlocks *Certified Complainer*

## Reactive visuals
- ✅ Portraits stylised from reference photos (the photos are not in the repo): Ian with a spiky auburn crop, shaved sides, ginger-grey goatee, blue-grey eyes, red sleeveless hooded jerkin and arm tattoos; Arty with long wavy brown hair fading to caramel, freckles and blue-grey eyes
- ✅ Seven expressions per hero (neutral, smug, annoyed, laughing, shocked, emoting, soft), set per line or inferred from the text
- ✅ Visual-novel stage above the dialogue: both heroes react to every line (the speaker lifts and glows, the listener dims and reacts: smug gets an eye-roll, complaining makes Arty smug, emotes make them dance), NPCs appear as a centre medallion
- ✅ Story beats change the scene art: gold loot sparkles fly into Arty's bag, Sir Honksworth pops up on the forest path, Crumble opens his eyes once woken, and Jinglevale stays grey until the Mistletoe sparks, then glows
- ✅ Dice results flash gold (success, natural 20) or red (failure); a natural 1 also shakes the screen
- ✅ Typing `emote` anywhere makes both heroes dance
- ✅ Backgrounds change with the story: 14 extra full illustrated scenes crossfade in at story beats (Ch1: first meeting on the hilltop, ambush at the ruined tower, the storm and the stolen loot, the north/south 'Same time tomorrow?' montage; Ch2: Old Mags' bar, the cellar sword, the snowy lane; Ch3: the singing mushroom glade, the sprites' toll bridge; Ch4: the rope bridge, Gary's ice office, the blizzard campfire; Ch5: dawn outside the cave; Ch6: the castle steps). Which node shows which scene is set in `src/content/scenes.ts`. All 19 scenes were reached in automated play-throughs with no console errors
- ✅ Chapter 1 montage shows them going from strangers to best friends (Day 1, Day 12, Day 47, Day 120, Day 200, Day 300), and the nicknames appear gradually: first 'bro', then Birdie or Fleefer depending on your choice, then the other one, then Good Boy
- ✅ Artemis is Arty's full name on her sheet ("Artemis, called Arty") and in the first meeting; Arty everywhere in dialogue
- ✅ Butterflies are Arty's motif: a butterfly companion on her portrait, butterflies on her sheet (click one for an Easter egg, or type `butterfly`), the "saw a butterfly and thought of you" moment in the montage, and a butterfly on the chest at the end
- ✅ Starry skies and the moon: a moon in the montage, Jinglevale, the castle steps, Arty's portrait and the Book of Memories; the ending has a "same moon" moment
- ✅ Elixir of the Green Claw (their energy drink, an original fantasy design with no real branding): a satchel item from the montage, on the tavern menu, and in the ending
- ✅ Birdie and Fleefer are used as inside jokes with no explanation of where they came from
- ✅ Character sheets line up row by row on wide screens (shared CSS subgrid rows); checked at 1280, 1440 and 1920 px wide
- ✅ Re-tested after these changes: four full play-throughs (desktop first, second and third-choice paths; mobile second-choice path) reached the treasure and letter with no console errors; endings heartfelt, heartfelt, chaotic, heartfelt. *Dance Partners*, *Daylight Robbery* and *Certified Complainer* all unlocked during those runs

## Real interactivity
- ✅ **Dialogue choices** that set flags and change later dialogue (for example Chapter 4's campfire line depends on whether you licked the mushroom in Chapter 3)
- ✅ **Three different endings**, decided by choices and the Heart/Chaos balance. All three were reached in automated play-throughs:
  - *heartfelt* (desktop, first-choice path)
  - *heartfelt* via a different route with different items (mobile, second-choice path)
  - *chaotic*, the goose is crowned king (desktop, third-choice path)
  - *barely* is the fallback when neither balance is strong
- ✅ **Animated d20** with rolling animation, cryptographically random 1–20, natural 1 and natural 20 effects, modifiers from attributes plus class key-ability bonus, item bonuses, success and failure branches
- ✅ **Inventory** (the Satchel): 13 collectable items with illustrations, rarity, description and lore; items unlock or consume choices (biscuit, potion, snack, permission slip, sword); plus a "Stolen by Arty (non-refundable)" list
- ✅ **Quest log** with active and completed main and side quests, chapter list, Heart and Chaos meters, dice stats
- ✅ **Achievements**: 19, including all the requested ones (Professional Menace, Birdie's Patience Has Limits, Good Boy Behaviour, Fleefer Detected, Master of Questionable Decisions, The Goose Incident, Christmas Saved (Barely)), plus hidden ones
- ✅ **Easter eggs**: 5 hidden geese across the site, suspicious tavern menu, message in a bottle, sleeping dragon, mysterious self-writing book, hidden treasure chest, glowing castle window, and the secret words `fleefer`, `birdie`, `honk` and `emote` typed anywhere
- ✅ Toast notifications for items, achievements and secrets (top of screen on mobile so they never cover buttons)

## Secret Christmas ending
- ✅ `/treasure` shows a chained, locked chest until all six chapters are complete. The letter text isn't shown anywhere before then
- ✅ After completion: animated chest opening with light beams, then an unrolling illustrated scroll letter with both portraits, holly, wax seal, string lights, snow and warm glow
- ✅ Letter content covers everything requested and is signed *Your favourite Birdie, Arty ♡*. Edit it in `src/content/letter.ts`
- ✅ **Book of Memories** (`/memories`): open from the very start (behind the Christmas lock), linked from the title page and the top icon bar, and offered again after the letter as "a memory has surfaced". Shown in a scrambled order with photos spread among videos. A caption-free photo album of gold-framed photos and YouTube videos (paste any YouTube link into `src/content/memories.ts`; videos play in the lightbox); click one for a lightbox (arrow keys, Escape, prev/next buttons). Images converted (including the HEIC) and compressed to WebP, about 160–210 KB each, served through next/image with blur placeholders. Tested on desktop and mobile with no console errors. Add plates in `src/content/memories.ts`
- ✅ Goose chase mini-game (Chapter 3): catch Sir Honksworth 3 times in 20 seconds with mouse, touch or keyboard; win for the Certified Goose Wrangler achievement, or roll the dice instead. Tested with mouse and touch
- ✅ Typewriter dialogue with a voice blip per speaker (tap to finish a line; silent when sound effects are off; instant with reduced motion)
- ✅ Parallax: scene layers follow the mouse or phone tilt; phones move only the large layers; off with reduced motion
- ✅ Full-body animated heroes walk on each chapter, pose for each line, and new items fly into Arty's bag
- ✅ Weather and time of day: dusk snow (Ch1), night snow outside the tavern (Ch2), forest mist (Ch3), a windy blizzard on the mountain (Ch4), dawn at the cave (Ch5), grey then golden Christmas morning (Ch6)
- ✅ Fonts: Uncial Antiqua for titles, Alegreya for story text, Alegreya SC for labels (bolder and easier to read on scenes and parchment)
- ✅ Preview links: `?peek=…` only gets past the Christmas lock (story starts fresh); `?peek=…&unlock=all` also opens the ending. Nothing on the site mentions the letter before the quest is done
- ✅ Christmas lock: before midnight at the start of 24 December (Christmas Eve) (in the visitor's own time zone) every page shows a chained storybook cover with a live countdown, snow and a goose guard; it opens by itself at midnight. Tested in Toronto time, including the second it ticks over
- ✅ Book of Memories shortcut in the top icon bar: glows until it has been opened once
- ✅ First-time guidance: How to play (? button), Before-you-begin steps on the Heroes page, hints in Chapter I, above choices and on rolls

## Latest round (her notes)
- ✅ Good Boy: Day 200 of the montage plays the real moment (shield potion, "Fetch.", he fetches it, "Good boy.", "Ugh. Whatever."). Adds the *Shield Potion of Fetch* and the **Good Boy** achievement
- ✅ "Listen to him and we win": shown in the montage, and a new Chapter 6 choice where Arty follows Iniquity's call leads to the heartfelt ending
- ✅ Passenger princess: one line in the Chapter 2 sleigh scene ("Get in, my passenger princess."), used once only
- ✅ Book opening slowed down: the covers now open over about 4.5 seconds, with a Skip button and click-to-skip
- ✅ Map: kingdom names sit on ribbon banners inside the map; "The Realm of Artemis"; the Sea of Ping label no longer touches the frame
- ✅ Backgrounds repainted: painterly light, texture and paper grain on all 20 scenes, plus layered hills, mist and better shapes on the weakest ones
- ✅ Full play-through after these changes: all scenes reached, no console errors, production build passes

## Saving & backend
- ✅ Guest mode: no login required; progress auto-saves to `localStorage` and survives reloads
- ✅ Settings: reset progress (with confirmation)
- ✅ Supabase migration applies cleanly; `sync_game_state` correctly fills `game_saves`, `profiles`, `chapter_progress`, `inventory_items`, `achievements_unlocked`, `story_choices`; running it twice is safe; RLS hides one player's rows from another
- 🟡 Live cloud sync with a real Supabase project (anonymous sign-in, debounced sync, newest-save-wins on load, email link/restore). The code paths are built and handle failures gracefully, but they need your project URL and anon key to test end to end
- ✅ Only the public anon key is ever referenced; there is no service-role key anywhere

## Audio
- ✅ Sound effects are on by default and stay on until turned off (speaker button or Settings); the setting is remembered. They only play in response to clicks, and the audio unlocks on the first click or key press, so nothing autoplays on page load
- ✅ Synthesised sound effects: dice, page turns, chest creak and chimes, achievement fanfare, natural 20 and natural 1 stings, goose honks
- ✅ Ambient beds per scene: winter wind, fireplace crackle, tavern murmur, original music-box melody; on by default, starting on the first click, and switched off separately in Settings
- 🟡 Sound quality is a matter of taste. The audio code runs without errors, but a headless browser can't listen to it, so please give it a listen

## Quality
- ✅ Responsive: desktop, tablet and mobile layouts checked
- ✅ Reduced motion: follows the device setting, with an in-game override (Settings → Motion); dice, title and book animations shorten or skip
- ✅ Keyboard accessible: every hidden object, marker and button is focusable; modals trap focus and close on Escape; skip-to-content link
- ✅ Loading state while the save is read, friendly error page, and a themed 404
- ✅ No browser console errors during full play-throughs
- ✅ `robots: noindex` so the gift stays private

## Extras (2026-12-10)

- ✅ Eight hidden cans of Elixir of the Green Claw (title, heroes, map, Book of Chapters, Book of Memories, tavern, mountain, Jinglevale). Each gives a toast with a count; all eight give the Golden Claw item and the "Hydrated (Arty's Definition)" achievement. Count shown in Achievements. Tested by collecting all eight in a real browser.
- ✅ New achievements: Loot Goblin, Survived the Goose, Avenge Me, Passenger Princess, Hydrated, Stayed Till the End, Return to Sender.
- ✅ "#1 Victory" screen (confetti, both heroes celebrating, squad stats) before the chest; shown until the chest is opened.
- ✅ End credits at `/credits` (after the quest): cast and crew. Slowly auto-scrolls until touched; reaching the end unlocks Stayed Till the End.
- ✅ "Write back to Arty" box under the letter. Sends with Web3Forms from the browser; set `NEXT_PUBLIC_WEB3FORMS_KEY` (or paste the key into `src/content/reply.ts`). Drafts are saved locally; failures show a retry message. Tested with a mocked endpoint (payload checked); live delivery untested until a key is set.
- ✅ Christmas lock checked in Canadian time zones: stays locked before local midnight and opens at local midnight on the visitor's own clock.
