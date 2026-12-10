import type { Achievement, Item, Quest } from "@/lib/types";

export const ITEMS: Record<string, Item> = {
  bracelet: {
    id: "bracelet",
    name: "Friendship Bracelet of Unreasonable Range",
    description: "Works across any distance, any ocean and any time zone. Ping not included.",
    lore: "Woven from lobby music and mutual sarcasm. Cannot be removed, mostly because nobody has tried.",
    rarity: "legendary",
  },
  biscuit: {
    id: "biscuit",
    name: "Suspiciously Magical Biscuit",
    description: "Payment from the royal wizard. Glitters faintly. Hums when nobody is looking.",
    lore: "Ingredients: flour, sugar, one (1) minor enchantment, and something the wizard refuses to name.",
    rarity: "questionable",
  },
  potion: {
    id: "potion",
    name: "Potion of Infinite Patience",
    description: "Bought for Arty, who will need it. Smells like chamomile and long-suffering sighs.",
    lore: "Old Mags brews it once a year. She drinks most of it herself.",
    rarity: "rare",
  },
  sword: {
    id: "sword",
    name: "Sword of Questionable Decisions",
    description: "A talking blade that gives confident, enthusiastic and almost always terrible advice.",
    lore: "Forged in the fires of 'what's the worst that could happen?'. It has never once been right.",
    rarity: "questionable",
  },
  snack: {
    id: "snack",
    name: "The Sacred Snack",
    description: "A perfectly toasted cheese thing, wrapped in cloth, still warm somehow.",
    lore: "Legend says whoever shares it will never be truly alone. Legend also says it's very tasty.",
    rarity: "legendary",
  },
  lantern: {
    id: "lantern",
    name: "Sprite Lantern",
    description: "A jar of very small, very rude frost sprites who glow when complimented.",
    lore: "They will light your way. They will also critique your outfit.",
    rarity: "uncommon",
  },
  slip: {
    id: "slip",
    name: "Dragon Nap Permission Slip",
    description: "Official paperwork, stamped in triplicate by Gary the yeti. Grants audience with one (1) sleepy dragon.",
    lore: "Form 27B/Snooze. Fill in BLOCK CAPITALS. Do not wake the applicant.",
    rarity: "rare",
  },
  scarf: {
    id: "scarf",
    name: "Gary's Spare Scarf",
    description: "Hand-knitted by a yeti. Slightly too long. Smells like pine and wounded pride.",
    lore: "Gary has forty-two scarves. He names each one. This one is called Steve.",
    rarity: "uncommon",
  },
  tome: {
    id: "tome",
    name: "The Mysterious Tome",
    description: "A book with no title that keeps writing itself. Most recent page: 'He's reading this right now.'",
    lore: "Found on a shelf that wasn't there yesterday. Returns itself if you try to sell it.",
    rarity: "rare",
  },
  feather: {
    id: "feather",
    name: "Honksworth's Golden Feather",
    description: "A gift from a goose. Accepting it may have legal implications.",
    lore: "Geese do not give gifts. This goose does. Be very afraid.",
    rarity: "legendary",
  },
  "spicy-one": {
    id: "spicy-one",
    name: "The Spicy One",
    description: "Pulled from an Infinity Chest and kept, wisely. Glows hot to the touch. Nobody is quite sure what it does.",
    lore: "The spicy ones are worth more. Iniquity said so, and for once he was right.",
    rarity: "legendary",
  },
  mistletoe: {
    id: "mistletoe",
    name: "The Mistletoe of Mild Importance",
    description: "The heart of Jinglevale's festive magic. Glows warmly. Only mildly important, which is still important.",
    lore: "When near friends, it glows brighter. Scientists are baffled. Wizards are smug.",
    rarity: "legendary",
  },
  compass: {
    id: "compass",
    name: "Compass of Mostly North",
    description: "Found in a buried chest on the world map. Points north, roughly, unless there's a snack nearby.",
    lore: "The previous owner's note says: ‘It led me to a goose. Twice.’",
    rarity: "uncommon",
  },
  "fetch-potion": {
    id: "fetch-potion",
    name: "Shield Potion of Fetch",
    description: "Throw it. Say ‘fetch’. Watch a fully grown adventurer sprint after it.",
    lore: "Return rate: 100%. Complaints per throw: one (‘ugh, whatever’). Secret enjoyment: classified.",
    rarity: "questionable",
  },
  elixir: {
    id: "elixir",
    name: "Elixir of the Green Claw",
    description: "A tall, fizzing flask marked with a glowing green claw print. +5 to staying up far too late. +10 to ‘one more game’.",
    lore: "Brewed in both the north and the south. They always crack one open at the same moment, nine hours apart.",
    rarity: "uncommon",
  },
  "golden-claw": {
    id: "golden-claw",
    name: "The Golden Claw",
    description: "A solid-gold can of Elixir of the Green Claw, awarded for finding every hidden can in the realm. Arty insists it counts as a glass of water.",
    lore: "Somewhere, two flasks crack open at the same moment, nine hours apart. This one never runs out.",
    rarity: "legendary",
  },
  hiccups: {
    id: "hiccups",
    name: "Bottled Hiccups of Prophecy",
    description: "Each hiccup reveals a small, useless truth about the future. 'You will step on a Lego.' 'Hic.'",
    lore: "Side effect of Old Mags' Mystery Brew. Keep away from open flames and important meetings.",
    rarity: "questionable",
  },
};

export const ACHIEVEMENTS: Record<string, Achievement> = {
  "professional-menace": {
    id: "professional-menace",
    name: "Professional Menace",
    description: "Commit an act of pure, unprovoked chaos. Bonus points for doing it to Arty.",
  },
  "daylight-robbery": {
    id: "daylight-robbery",
    name: "Daylight Robbery",
    description: "Ask Arty to give your loot back. Receive one (1) slightly used bandage.",
  },
  "dance-partners": {
    id: "dance-partners",
    name: "Dance Partners",
    description: "She stole everything. You emoted with her anyway.",
  },
  "certified-complainer": {
    id: "certified-complainer",
    name: "Certified Complainer",
    description: "Complain at least four times in one quest. Ian's natural habitat.",
  },
  "goose-wrangler": {
    id: "goose-wrangler",
    name: "Certified Goose Wrangler",
    description: "Catch Sir Honksworth three times in the goose chase. With your bare hands.",
  },
  "birdies-patience": {
    id: "birdies-patience",
    name: "Birdie's Patience Has Limits",
    description: "Push Arty to the very edge of her considerable patience.",
  },
  "good-boy": {
    id: "good-boy",
    name: "Good Boy Behaviour",
    description: "Make a genuinely sensible decision. Arty is shocked. Everyone is shocked.",
  },
  "fleefer-detected": {
    id: "fleefer-detected",
    name: "Fleefer Detected",
    description: "Uncover the forbidden alias.",
    hidden: true,
  },
  "master-questionable": {
    id: "master-questionable",
    name: "Master of Questionable Decisions",
    description: "Accumulate a truly heroic amount of chaos.",
  },
  "goose-incident": {
    id: "goose-incident",
    name: "The Goose Incident",
    description: "Find all five hidden geese. Nobody talks about what happened next.",
  },
  "christmas-saved": {
    id: "christmas-saved",
    name: "Christmas Saved (Barely)",
    description: "Complete the Very Unwise Christmas Quest. Somehow.",
  },
  nat20: {
    id: "nat20",
    name: "Blessed by the Dice Gods",
    description: "Roll a natural 20.",
  },
  nat1: {
    id: "nat1",
    name: "Critical Embarrassment",
    description: "Roll a natural 1. It happens to the best of us. Mostly to Ian.",
  },
  cartographer: {
    id: "cartographer",
    name: "Cartographer of Nonsense",
    description: "Visit every landmark on the World Map.",
  },
  "dragon-whisperer": {
    id: "dragon-whisperer",
    name: "Dragon Whisperer",
    description: "Show a lonely dragon some genuine kindness.",
  },
  hoarder: {
    id: "hoarder",
    name: "Dragon-Level Hoarding",
    description: "Carry eight or more items at once.",
  },
  nosy: {
    id: "nosy",
    name: "Nosy Adventurer",
    description: "Discover every hidden secret (not counting geese).",
    hidden: true,
  },
  "true-friend": {
    id: "true-friend",
    name: "Across the Sea of Ping",
    description: "Finish the quest with a heart full of friendship.",
  },
  "goose-king": {
    id: "goose-king",
    name: "Long Live the Goose",
    description: "Finish the quest in a manner most chaotic.",
  },
  "loot-goblin": {
    id: "loot-goblin",
    name: "Loot Goblin",
    description: "Watch everything you've ever earned disappear into Arty's bag. Iniquity always notices.",
  },
  "survived-goose": {
    id: "survived-goose",
    name: "Survived the Goose",
    description: "Make it out of the Forest of Terrible Ideas with all your fingers. Sir Honksworth allowed it.",
  },
  avenged: {
    id: "avenged",
    name: "Avenge Me",
    description: "Arty hits the Overshield Troll with everything she's got. He was NOT an infinite.",
  },
  "passenger-princess": {
    id: "passenger-princess",
    name: "Passenger Princess",
    description: "Ride in the sleigh. Eat the driver's snacks. Pay nothing.",
  },
  "monster-hunter": {
    id: "monster-hunter",
    name: "Hydrated (Arty's Definition)",
    description: "Find every hidden can of Elixir of the Green Claw in the realm.",
  },
  "wrote-back": {
    id: "wrote-back",
    name: "Return to Sender",
    description: "Write back to Arty. Sir Honksworth delivered it personally.",
  },
  "roll-credits": {
    id: "roll-credits",
    name: "Stayed for the Bloopers",
    description: "Watch the end credits all the way to the blooper reel.",
  },
  "real-treasure": {
    id: "real-treasure",
    name: "The Real Treasure Was…",
    description: "Open the secret Christmas chest.",
    hidden: true,
  },
};

export const QUESTS: Record<string, Quest> = {
  "find-squad": {
    id: "find-squad",
    name: "One More Game",
    description: "Survive your first match with a mysterious stranger called Arty.",
    kind: "main",
  },
  mistletoe: {
    id: "mistletoe",
    name: "The Mistletoe of Mild Importance",
    description: "Recover Jinglevale's stolen Mistletoe before Christmas magic fades to lukewarm.",
    kind: "main",
  },
  honksworth: {
    id: "honksworth",
    name: "The Runaway Goose",
    description: "Old Mags' goose, Sir Honksworth, has escaped into the Forest of Terrible Ideas. Again.",
    kind: "side",
  },
  "sprite-toll": {
    id: "sprite-toll",
    name: "Pay the Sprite Toll",
    description: "The frost sprites demand payment. In compliments. Sincere ones.",
    kind: "side",
  },
  "gary-paperwork": {
    id: "gary-paperwork",
    name: "Bureaucracy of the Peaks",
    description: "Obtain a Dragon Nap Permission Slip from the mountain's receptionist.",
    kind: "side",
  },
  "return-mistletoe": {
    id: "return-mistletoe",
    name: "Home for Christmas",
    description: "Return the Mistletoe to Jinglevale and rekindle its festive magic.",
    kind: "main",
  },
  "geese-everywhere": {
    id: "geese-everywhere",
    name: "Geese, Everywhere",
    description: "There are five geese hidden across the realm. Find them. Do not ask why.",
    kind: "side",
  },
};

export const EASTER_EGGS = [
  "tavern-menu",
  "bottle-message",
  "crumble-map",
  "mysterious-book",
  "hidden-chest",
  "fleefer",
  "castle-window",
  "butterfly",
] as const;

export const GEESE = ["goose-village", "goose-map", "goose-tavern", "goose-forest", "goose-heroes"] as const;

/** Hidden cans of Elixir of the Green Claw, one per spot. Find them all for the Golden Claw. */
export const CANS = [
  { id: "can-title", line: "Tucked behind a lamp post in the snow. Still cold. Perfect." },
  { id: "can-heroes", line: "Wedged behind Iniquity's character sheet. He says it's for emergencies." },
  { id: "can-map", line: "Floating in the sea between the two kingdoms. It's been there since the first game." },
  { id: "can-quest", line: "Being used as a bookmark in the Book of Chapters. Classic Arty." },
  { id: "can-tavern", line: "Hidden on the tavern shelf, between two very confused bottles of mead." },
  { id: "can-mountain", line: "Frozen solid halfway up the mountain. Iniquity drinks it anyway." },
  { id: "can-jinglevale", line: "Hanging on the Jinglevale tree like a bauble. Festive AND caffeinated." },
  { id: "can-memories", line: "Pressed between two pages of the Book of Memories. Slightly flat." },
] as const;
