import type { Ability, ArtyClass, IniquityClass } from "@/lib/types";

export interface ClassInfo {
  name: string;
  keyAbility: Ability;
  title: string;
  ability: { name: string; text: string };
  flavour: string;
}

export const INIQUITY_CLASSES: Record<IniquityClass, ClassInfo> = {
  Bard: {
    name: "Bard",
    keyAbility: "CHA",
    title: "Bard of the Unsolicited Commentary",
    ability: {
      name: "Vicious Mockery (Affectionate)",
      text: "Roasts an enemy so precisely that they lose their next turn reflecting on their life choices. Works on Arty 0% of the time.",
    },
    flavour: "Plays a lute he swears he can tune. He cannot tune it.",
  },
  Rogue: {
    name: "Rogue",
    keyAbility: "DEX",
    title: "Rogue of the Sweaty Lobby",
    ability: {
      name: "Sneak Attack: The Sweat Never Misses",
      text: "Once per turn, lands a shot so clean the enemy reports it. Plays every fight like it's the final circle. Arty pretends not to be impressed.",
    },
    flavour: "Moves silently, except when he laughs at his own jokes, which is always.",
  },
  Warlock: {
    name: "Warlock",
    keyAbility: "CHA",
    title: "Warlock of a Very Questionable Patron",
    ability: {
      name: "Eldritch Blast of Bad Ideas",
      text: "Channels power from a mysterious patron. The patron is almost certainly a goose.",
    },
    flavour: "Signed a pact without reading it. Page 47 mentions 'goose-related duties'.",
  },
  Ranger: {
    name: "Ranger",
    keyAbility: "DEX",
    title: "Ranger of the Frozen North",
    ability: {
      name: "Favoured Enemy: Sweaty Squads",
      text: "Gains advantage against any opponent who emotes after a lucky elimination.",
    },
    flavour: "Can track a moose through a blizzard. Cannot track where he left his keys.",
  },
};

export const ARTY_CLASSES: Record<ArtyClass, ClassInfo> = {
  Ranger: {
    name: "Ranger",
    keyAbility: "DEX",
    title: "Ranger of the Southern Peaks",
    ability: {
      name: "Sticky Fingers (Finders Keepers)",
      text: "Once per turn, steals loot, snacks or the last word with uncanny speed. Iniquity always notices. Always.",
    },
    flavour: "Never misses a loot drop. Will remind you that it's finders keepers.",
  },
  Sorcerer: {
    name: "Sorcerer",
    keyAbility: "CHA",
    title: "Sorcerer of Wild Sass",
    ability: {
      name: "Wild Magic Surge (of Sarcasm)",
      text: "Unleashes a burst of raw sarcasm with unpredictable effects. Has once made a dragon apologise.",
    },
    flavour: "Born with magic in her blood and a comeback on her tongue.",
  },
  Bard: {
    name: "Bard",
    keyAbility: "CHA",
    title: "Bard of the Endless Lobby",
    ability: {
      name: "Song of Rest (Lobby Music)",
      text: "Hums the lobby music so faithfully that all allies regain hit points and lose the will to argue.",
    },
    flavour: "Has a song for every occasion, most of them about Ian's complaining.",
  },
  Cleric: {
    name: "Cleric",
    keyAbility: "WIS",
    title: "Cleric of the Eternal Revive",
    ability: {
      name: "Revivify: 'Get Up, Bro'",
      text: "Restores a fallen ally to life, along with a detailed review of how they died.",
    },
    flavour: "Has revived Ian more times than any healer in recorded history. Keeps count.",
  },
};

export type Attributes = Record<Ability, number>;

export const ABILITY_NAMES: Record<Ability, string> = {
  STR: "Strength",
  DEX: "Dexterity",
  CON: "Constitution",
  INT: "Intelligence",
  WIS: "Wisdom",
  CHA: "Charisma",
};

export const HEROES = {
  iniquity: {
    name: "Iniquity",
    fullName: null,
    realName: "Ian",
    home: "The Kingdom of Iniquity (Canada)",
    level: 12,
    levelNote: "Self-reported: 20",
    aliases: ["Ian", "Bro", "Good Boy"],
    secretAlias: "Fleefer",
    attributes: { STR: 13, DEX: 16, CON: 14, INT: 12, WIS: 9, CHA: 17 } as Attributes,
    attributeNotes: {
      STR: "Can carry the team. Chooses not to.",
      DEX: "The sweat that never misses. Zero Build, zero hesitation.",
      CON: "Survives on snacks and spite.",
      INT: "Brilliant, in bursts.",
      WIS: "'I have a plan.' (He does not.)",
      CHA: "Talks his way out of everything. Except Arty.",
    } as Record<Ability, string>,
    strengths: [
      "Unshakeable confidence, regardless of evidence",
      "Always shows up for the daily game",
      "The sweat that never misses: try-hard energy, deadly aim",
      "His calls win games (when Arty actually listens)",
      "Elite-tier banter. Fluent in 'wow', 'pfft' and 'kk'",
      "World-class complainer (it's basically a sport)",
      "Loyal to the bone (will deny this)",
      "Never queues up without an Elixir of the Green Claw",
    ],
    weaknesses: [
      "Says 'Birdie, I have a plan'",
      "Sweats in casual lobbies. Every lobby is the final circle",
      "Cannot resist pressing the shiny button",
      "Geese",
      "Has not kept a single piece of his own loot since meeting Arty",
      "Being told he's right (it's never happened, so untested)",
      "'I'll be on in like 30-ish mins.' It is never 30 minutes",
    ],
    gear: [
      { icon: "bracelet", name: "Friendship Bracelet", tip: "Unreasonable range. Works from Canada to South Africa with only minor lag." },
      { icon: "lute", name: "Slightly Untuned Lute", tip: "+2 to Performance. -5 to everyone's ears." },
      { icon: "maple", name: "Maple Leaf Brooch", tip: "Grants resistance to cold and an urge to apologise." },
      { icon: "dagger", name: "Dagger of Last-Second Saves", tip: "Only works when Arty is watching, so she can see how cool it was." },
      { icon: "controller", name: "Ancient Controller", tip: "A relic from the realm where it all began. Slightly sticky." },
      { icon: "cocoa", name: "Thermos of Hot Cocoa", tip: "Restores 2d6 morale. Shares it. Eventually." },
    ],
    personality:
      "A cheeky, confident adventurer from the snowy north, with the swagger of a hero, the aim of a sweat who never misses, and the decision-making skills of a golden retriever. He'll walk into a dragon's lair, crack a joke, and somehow walk out with the dragon's phone number. Underneath the chaos: the most dependable squadmate in any realm.",
    quote: "Birdie, I have a plan.",
    quoteReply: "That's genuinely concerning, bro.",
  },
  arty: {
    name: "Arty",
    fullName: "Artemis",
    realName: "Artemis",
    home: "The Realm of Artemis (South Africa)",
    level: 12,
    levelNote: "Actually 14. She checked.",
    aliases: ["Arty", "Birdie", "Bra", "Bro"],
    secretAlias: null,
    attributes: { STR: 11, DEX: 17, CON: 13, INT: 15, WIS: 16, CHA: 15 } as Attributes,
    attributeNotes: {
      STR: "Carries the team. Mentions it.",
      DEX: "Fastest hands in the realm. Your loot is already gone.",
      CON: "Survives Ian's plans. Remarkable.",
      INT: "Sees the trap. Says so. Is ignored.",
      WIS: "The responsible one. Allegedly.",
      CHA: "Lethal one-word replies. 'Fleefer.'",
    } as Record<Ability, string>,
    strengths: [
      "Spots every loot drop first. Every. Single. One.",
      "Revives Ian with only mild judgement",
      "Unmatched deadpan. Can fit at least five o's in one 'wooooow'",
      "Steals ALL of Ian's loot. All of it. Every time.",
      "Will emote on any surface, mid-fight if necessary",
      "Infinite patience (finite in practice)",
      "Runs on Elixir of the Green Claw and moonlight",
    ],
    weaknesses: [
      "Cannot let a bad pun slide",
      "Will absolutely say 'I told you so'",
      "Believes Ian when he says 'trust me'",
      "Snacks (shared only with the worthy)",
      "Butterflies. Will stop mid-fight to watch one",
      "Counts a Monster as a glass of water",
    ],
    gear: [
      { icon: "bracelet", name: "Friendship Bracelet", tip: "Matching set. She'd never admit she checks it's still on." },
      { icon: "bow", name: "Longbow of Loot Retrieval", tip: "Mostly used to point at loot that is about to become hers. Has a tally carved into it labelled 'times I saved Ian'. It's running out of room." },
      { icon: "protea", name: "Protea Charm", tip: "A king protea from the southern realm. Grants +1 to resilience in any season." },
      { icon: "feather-quill", name: "Bird-Feather Quill", tip: "For writing down every terrible plan Ian has ever had. Volume IV in progress." },
      { icon: "controller", name: "Ancient Controller", tip: "The other half of a legendary pair. Fewer sticky buttons." },
      { icon: "rusk", name: "Tin of Rusks", tip: "Dunk in coffee for +3 to patience. Not shared with Fleefers." },
    ],
    personality:
      "Artemis to the realm, Arty to everyone who knows her, and Birdie to exactly one person. A sharp-eyed adventurer from the sun-drenched south, where Christmas comes in summer and the braai is sacred. Arty is the brains, the bottomless loot bag and the long-suffering voice of reason in a two-person party with no reason at all. She will roast you, revive you and roast you again for needing the revive. Loves butterflies, starry skies and the moon, and will deny being sentimental about any of them.",
    quote: "Good boy. You managed not to get us killed.",
    quoteReply: "Bra, that was ONE time.",
  },
} as const;

export function modifier(score: number) {
  return Math.floor((score - 10) / 2);
}

export function formatMod(n: number) {
  return n >= 0 ? `+${n}` : `${n}`;
}
