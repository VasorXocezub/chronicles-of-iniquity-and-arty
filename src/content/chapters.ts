import type { Chapter, GameState, StoryNode } from "@/lib/types";
import { INIQUITY_CLASSES, ARTY_CLASSES } from "./heroes";

const flag = (s: GameState, key: string) => Boolean(s.flags[key]);
const iClass = (s: GameState) => INIQUITY_CLASSES[s.classes.iniquity].name.toLowerCase();
const aClass = (s: GameState) => ARTY_CLASSES[s.classes.arty].name.toLowerCase();

function nodes(list: StoryNode[]): Record<string, StoryNode> {
  return Object.fromEntries(list.map((n) => [n.id, n]));
}

/* ======================================================================
   CHAPTER 1 — THE ACCIDENTAL FELLOWSHIP
   ====================================================================== */
const ch1: Chapter = {
  id: "accidental-fellowship",
  number: 1,
  title: "The Accidental Fellowship",
  subtitle: "In which a friend adds someone new to the squad, and neither of them realises what is starting.",
  scene: "realm",
  start: "c1-start",
  epigraph: "“Every legend begins with a new name in the party.”",
  nodes: nodes([
    {
      id: "c1-start",
      lines: [
        {
          speaker: "narrator",
          text: "Once upon a time, there was a sprawling multiplayer realm. Every day, a hundred hopeful adventurers leapt from a flying omnibus onto an island that shrank whenever a magical storm got bored. In this particular corner of the realm, building was forbidden by ancient law. No walls. No ramps. Just running, sliding, mantling and pure nerve. They called it the Zero Build Lands.",
        },
        {
          speaker: "narrator",
          text: "In the frozen north, an adventurer called Iniquity was minding his own business. Which is to say, he was causing trouble.",
        },
        {
          speaker: "narrator",
          text: "Then, one ordinary evening, a mutual friend added someone new to the squad. No introductions. No warning. Just a new name in the party: Artemis. Neither of them knew it was the start of something.",
        },
      ],
      next: "c1-meet",
      continueLabel: "Load into the game",
      effects: [{ type: "quest", id: "find-squad", status: "active" }],
    },
    {
      id: "c1-meet",
      lines: [
        { speaker: "narrator", text: "Artemis loads into the lobby. Her mic clicks on, and the whole party hears it." },
        { speaker: "arty", text: "Hey everyone! I'm Artemis. Everyone just calls me Arty." },
        { speaker: "iniquity", text: "Hey. Welcome to the squad." },
        { speaker: "arty", text: "Thanks! So… where are we dropping?", mood: "soft" },
        { speaker: "narrator", text: "The omnibus doors swing open over the island. What does Iniquity say?" },
      ],
      choices: [
        {
          id: "banter",
          label: "“Wherever. Just try not to stand in the storm.”",
          hint: "+ Chaos",
          next: "c1-meet-banter",
          effects: [{ type: "chaos", amount: 1 }, { type: "flag", key: "c1_banter" }],
        },
        {
          id: "polite",
          label: "“Nice to meet you. Please don't be weird.”",
          hint: "+ Heart",
          next: "c1-meet-polite",
          effects: [{ type: "heart", amount: 1 }],
        },
        {
          id: "loot",
          label: "Say nothing. Land first. Race her to the glowing chest.",
          hint: "+ Chaos (you will lose)",
          next: "c1-meet-loot",
          effects: [
            { type: "chaos", amount: 1 },
            { type: "flag", key: "c1_looted" },
          ],
        },
      ],
    },
    {
      id: "c1-meet-banter",
      lines: [
        { speaker: "arty", text: "I'm not in the storm. I'm *near* the storm. Strategically." },
        { speaker: "iniquity", text: "You're on fire." },
        { speaker: "arty", text: "…Strategically." },
        { speaker: "narrator", text: "It was the beginning of a beautiful, deeply argumentative friendship." },
      ],
      next: "c1-ambush",
    },
    {
      id: "c1-meet-polite",
      lines: [
        { speaker: "arty", text: "Nope. No promises." },
        { speaker: "iniquity", text: "Kk. Can't promise either. Just saying." },
        { speaker: "narrator", text: "A rare moment of mutual honesty. It would not last." },
      ],
      next: "c1-ambush",
    },
    {
      id: "c1-meet-loot",
      lines: [
        { speaker: "narrator", text: "Iniquity dives. Iniquity lands. Iniquity reaches for the glowing chest…" },
        { speaker: "narrator", text: "…and it's already open. Empty. Arty is standing beside it with a suspiciously full bag, doing a small victory dance." },
        { speaker: "iniquity", text: "Did you just steal my chest? We've known each other for forty seconds.", mood: "shocked" },
        { speaker: "arty", text: "Finders keepers.", mood: "smug" },
        { speaker: "iniquity", text: "That's not how it works. I FOUND it.", mood: "annoyed" },
        { speaker: "arty", text: "And I kept it. Both halves of the rule. Very legal.", mood: "smug" },
        { speaker: "narrator", text: "This became the founding law of their friendship. Iniquity has been complaining about it ever since." },
      ],
      effects: [{ type: "count", key: "complaints" }],
      next: "c1-ambush",
    },
    {
      id: "c1-ambush",
      lines: [
        { speaker: "narrator", text: "Suddenly: footsteps. Three enemy adventurers in matching outfits, the Sweaty Trio, come sprinting over the hill. There is nothing to hide behind except one very large rock." },
        { speaker: "arty", text: "Three of them. Rock. Now." },
        { speaker: "iniquity", text: "I'm sliding, I'm sliding!" },
      ],
      roll: {
        hero: "iniquity",
        ability: "DEX",
        dc: 12,
        label: "Sprint, slide and mantle into cover before the Trio spots you",
        success: "c1-ambush-win",
        failure: "c1-ambush-down",
        nat20: "c1-ambush-nat20",
        nat1: "c1-ambush-nat1",
      },
    },
    {
      id: "c1-ambush-nat20",
      lines: [
        { speaker: "narrator", text: "NATURAL 20. Iniquity sprints, slides down the hill, mantles over the rock and lands a shot mid-air on the way down. One of the Trio is gone before he even touches the ground." },
        { speaker: "arty", text: "…Okay. That was actually sick." },
        { speaker: "iniquity", text: "Can you say that again? Slower? I want to record it." },
        { speaker: "arty", text: "Nope." },
      ],
      effects: [{ type: "heart", amount: 1 }],
      next: "c1-loot",
    },
    {
      id: "c1-ambush-win",
      lines: [
        { speaker: "narrator", text: "Iniquity slides into cover behind the rock just in time. Shots fly. Arty picks off two of the Trio from the other side of it like she planned the whole thing. (She didn't. She's taking credit anyway.)" },
        { speaker: "arty", text: "Not bad." },
        { speaker: "iniquity", text: "Not bad? Pfft. Just want to point out you won with meeeee." },
        { speaker: "arty", text: "Wooooow. You were adequate. Incredible is a different word." },
      ],
      next: "c1-loot",
    },
    {
      id: "c1-ambush-down",
      lines: [
        { speaker: "narrator", text: "Iniquity slides, confidently, in exactly the wrong direction: away from the rock and into the middle of an open field. The Sweaty Trio cannot believe their luck." },
        { speaker: "narrator", text: "Iniquity is knocked down. Crawling. Dramatic. Doomed." },
        { speaker: "arty", text: "Get up, Ian." },
        { speaker: "narrator", text: "And she revives him under fire, which, if you think about it, is the whole friendship in one sentence." },
      ],
      effects: [{ type: "heart", amount: 1 }, { type: "flag", key: "c1_revived" }],
      next: "c1-loot",
    },
    {
      id: "c1-ambush-nat1",
      lines: [
        { speaker: "narrator", text: "NATURAL 1. Out of pure panic, Iniquity tries to place a wall. In the Zero Build Lands. Nothing happens. He presses it again. Still nothing." },
        { speaker: "iniquity", text: "Why isn't it… where are my walls?" },
        { speaker: "arty", text: "We don't BUILD. Nobody here builds. It's *Zero Build*." },
        { speaker: "narrator", text: "Arty wins the fight alone, then stands over him in silence for a very long time." },
      ],
      effects: [{ type: "chaos", amount: 1 }],
      next: "c1-loot",
    },
    {
      id: "c1-loot",
      scene: "realm",
      effects: [{ type: "achievement", id: "loot-goblin" }],
      lines: [
        { speaker: "narrator", text: "When the dust settles, the Sweaty Trio's loot lies scattered across the grass. Shiny weapons. Shield potions. A gleaming golden legendary that Iniquity had personally earned." },
        { speaker: "narrator", text: "He blinks. It's gone. All of it. Straight into Arty's bag." },
        { speaker: "iniquity", text: "Arty. ARTY. That was MY legendary. It was GOLD. It had my name on it.", mood: "shocked" },
        { speaker: "arty", text: "It had ‘finders keepers’ on it, actually. Small print.", mood: "smug" },
        { speaker: "narrator", text: "And then, standing on the pile of nothing that used to be his loot, Arty starts to emote. A smug little dance. Right in front of him." },
        { speaker: "arty", text: "♪ Doo-doo-doo ♪", mood: "emote" },
      ],
      choices: [
        {
          id: "dance",
          label: "Sigh. Join the emote. If you can't beat her, dance with her.",
          hint: "+ Heart",
          next: "c1-loot-dance",
          effects: [{ type: "heart", amount: 1 }, { type: "flag", key: "emoted_together" }, { type: "achievement", id: "dance-partners" }],
        },
        {
          id: "complain",
          label: "Complain. Loudly. At length.",
          hint: "+ Chaos",
          next: "c1-loot-complain",
          effects: [{ type: "chaos", amount: 1 }, { type: "count", key: "complaints" }],
        },
        {
          id: "ask",
          label: "“Can I at least have my shield potions back?”",
          hint: "Optimistic",
          next: "c1-loot-ask",
          effects: [{ type: "achievement", id: "daylight-robbery" }],
        },
      ],
    },
    {
      id: "c1-loot-dance",
      lines: [
        { speaker: "narrator", text: "Iniquity sighs the sigh of a man who has lost everything. Then he starts dancing too." },
        { speaker: "arty", text: "Look at you doing the most! He dances!", mood: "laugh" },
        { speaker: "iniquity", text: "I'm only doing this so the Trio's ghosts can see it.", mood: "emote" },
        { speaker: "narrator", text: "Two adventurers, one stolen legendary, dancing badly in an empty field. A tradition is born." },
      ],
      next: "c1-after",
    },
    {
      id: "c1-loot-complain",
      lines: [
        { speaker: "iniquity", text: "Every time. EVERY time. I do the fighting, you do the shopping. Out of MY inventory.", mood: "annoyed" },
        { speaker: "iniquity", text: "And now you're dancing. On my loot. Do you know how disrespectful the dancing is?", mood: "annoyed" },
        { speaker: "arty", text: "Mm-hm. Keep going, I'm emoting to the rhythm of your complaining.", mood: "emote" },
        { speaker: "narrator", text: "He kept going. He has, technically, never stopped." },
      ],
      next: "c1-after",
    },
    {
      id: "c1-loot-ask",
      lines: [
        { speaker: "arty", text: "Sure.", mood: "soft" },
        { speaker: "narrator", text: "Arty drops a single, slightly used bandage at his feet." },
        { speaker: "arty", text: "Don't spend it all at once.", mood: "smug" },
        { speaker: "iniquity", text: "Wow. This is daylight robbery.", mood: "annoyed" },
        { speaker: "arty", text: "It's evening in my time zone.", mood: "laugh" },
      ],
      next: "c1-after",
    },
    {
      id: "c1-after",
      lines: [
        { speaker: "narrator", text: "*Day 1.* The game ends. The party chat goes quiet. Two strangers, one ocean apart, both waiting for the other to leave first." },
        { speaker: "arty", text: "GG. You're alright, I suppose.", mood: "soft" },
        { speaker: "iniquity", text: "…Same time tomorrow?" },
        { speaker: "narrator", text: "Neither of them expected to mean it." },
        { speaker: "narrator", text: "*Day 2.* Same time. *Day 3.* Same time. In the north it was breakfast. In the south it was dinner. Between them lay an entire ocean, somewhere between seven and ten hours of time-zone maths, and a connection that occasionally sounded like a robot gargling." },
        { speaker: "narrator", text: "*Day 12.* The friend who introduced them is busy. They queue up anyway. Just the two of them." },
        { speaker: "iniquity", text: "Bro, you can't just take all my loot.", mood: "annoyed" },
        { speaker: "arty", text: "Bro, I literally can.", mood: "smug" },
        { speaker: "narrator", text: "The first ‘bro’. There would be thousands more." },
        { speaker: "narrator", text: "*Day 47.* Another evening, another lobby. By now neither of them even asks if the other is coming. They just are." },
      ],
      choices: [
        {
          id: "birdie",
          label: "“GG, Birdie.”",
          hint: "+ Heart",
          next: "c1-birdie",
          effects: [{ type: "heart", amount: 1 }, { type: "flag", key: "c1_birdie" }],
        },
        {
          id: "fleefer",
          label: "Complain that she has stolen your loot for forty-seven days straight.",
          hint: "+ Chaos",
          next: "c1-fleefer",
          effects: [{ type: "chaos", amount: 1 }, { type: "count", key: "complaints" }],
        },
      ],
    },
    {
      id: "c1-birdie",
      lines: [
        { speaker: "arty", text: "Birdie?", mood: "shocked" },
        { speaker: "iniquity", text: "Birdie. It suits you. Deal with it.", mood: "smug" },
        { speaker: "arty", text: "…I'll allow it.", mood: "soft" },
        { speaker: "narrator", text: "It stuck." },
      ],
      next: "c1-montage",
    },
    {
      id: "c1-fleefer",
      lines: [
        { speaker: "iniquity", text: "Forty-seven days. Every chest. Every drop. Every single shield potion. Do you know what that does to a man?", mood: "annoyed" },
        { speaker: "arty", text: "Okay, Fleefer.", mood: "smug" },
        { speaker: "iniquity", text: "Don't.", mood: "annoyed" },
        { speaker: "arty", text: "Fleefer.", mood: "laugh" },
        { speaker: "narrator", text: "It stuck." },
      ],
      next: "c1-montage",
    },
    {
      id: "c1-montage",
      lines: [
        { speaker: "narrator", text: "*Day 90.* They discover they both drink the same fizzing Elixir of the Green Claw. From then on, two flasks crack open at the same moment every evening, nine hours apart. A sacred ritual is born." },
        {
          speaker: "narrator",
          text: (s) =>
            s.flags.c1_birdie
              ? "*Day 120.* Iniquity complains about one stolen shield potion too many. Arty sighs: ‘Okay, Fleefer.’ It sticks."
              : "*Day 120.* Somewhere in the middle of a game, Iniquity calls her ‘Birdie’ for the first time. It sticks.",
        },
        { speaker: "narrator", text: "*Day 140.* Iniquity is ‘just finishing one episode’. It has been three episodes." },
        { speaker: "arty", text: "HOP ON THE GAAAAME. I'M WAITING.", mood: "annoyed" },
        { speaker: "iniquity", text: "Kk. Give me a lil and I'll get on." },
        { speaker: "narrator", text: "*Day 160.* Arty discovers something deeply annoying: whenever she actually listens to Iniquity's calls, they win. Every single time. She tells no one." },
        { speaker: "narrator", text: "*Day 200.* Mid-fight. Iniquity's shields are gone. Arty throws a shield potion as far as she can." },
        { speaker: "arty", text: "Fetch.", mood: "smug" },
        { speaker: "narrator", text: "He fetches it." },
        { speaker: "arty", text: "Good boy.", mood: "laugh" },
        { speaker: "iniquity", text: "Ugh. Whatever.", mood: "annoyed", react: { arty: "laugh" } },
        { speaker: "narrator", text: "He secretly loves it. He will never, ever admit that he secretly loves it." },
        { speaker: "narrator", text: "*Day 230.* A long weekend of back-to-back games." },
        { speaker: "iniquity", text: "My back is still sore. All that carrying this weekend.", mood: "annoyed" },
        { speaker: "arty", text: "Probably want a duo you don't have to carry, after all that complaining about your back.", mood: "smug" },
        { speaker: "iniquity", text: "Wow.", mood: "annoyed", react: { arty: "laugh" } },
        { speaker: "narrator", text: "*Day 250.* A message arrives in the middle of the afternoon, which is the middle of the night for one of them." },
        { speaker: "iniquity", text: "Saw a butterfly today and thought of you.", mood: "soft" },
        { speaker: "arty", text: "…That's actually really sweet, bro.", mood: "soft" },
        { speaker: "iniquity", text: "Don't make it weird.", mood: "annoyed" },
        { speaker: "narrator", text: "She didn't make it weird. She did screenshot it." },
        { speaker: "narrator", text: "Some nights, between games, they both step outside and look up. Different skies. Same stars. Same moon." },
        { speaker: "narrator", text: "*Day 300.* Somewhere along the way, the two strangers a friend introduced became best friends. Neither of them noticed the exact day. It just turned out that every day had the same plan." },
        { speaker: "arty", text: "Same time tomorrow, bro?", mood: "soft" },
        { speaker: "iniquity", text: "Obviously, Birdie. See you tomorrow, Bra.", mood: "soft" },
      ],
      effects: [{ type: "item", id: "elixir" }, { type: "item", id: "fetch-potion" }, { type: "achievement", id: "good-boy" }],
      next: "c1-end",
    },
    {
      id: "c1-end",
      lines: [
        { speaker: "narrator", text: "Somewhere between all those games, the two of them each picked up a strange bracelet. Nobody remembers where it came from. It only works across very long distances." },
        { speaker: "narrator", text: "And then, hundreds of games later, on one perfectly ordinary December evening (morning, for some), a royal summons arrived. Sealed with wax. Smelling faintly of gingerbread and panic." },
      ],
      effects: [
        { type: "item", id: "bracelet" },
        { type: "quest", id: "find-squad", status: "completed" },
      ],
      end: true,
    },
  ]),
};

/* ======================================================================
   CHAPTER 2 — THE TAVERN OF QUESTIONABLE DECISIONS
   ====================================================================== */
const ch2: Chapter = {
  id: "tavern",
  number: 2,
  title: "The Tavern of Questionable Decisions",
  subtitle: "In which a wizard makes a hiring decision he will come to regret.",
  scene: "tavern",
  start: "c2-start",
  epigraph: "“No good quest ever began with a sensible drink.”",
  nodes: nodes([
    {
      id: "c2-start",
      lines: [
        { speaker: "narrator", text: "The summons instructed both heroes to meet at The Questionable Decision, a tavern in the snowy Kingdom of Jinglevale, precisely halfway between north and south." },
        { speaker: "narrator", text: "Inside: a roaring fire, low beams strung with holly, and a chalkboard menu above the bar on which some of the items appear to be moving. Behind the bar stands Old Mags, polishing a tankard and judging everyone." },
        { speaker: "mags", text: "You two must be the heroes. You're… smaller than I expected." },
        { speaker: "arty", text: "He's smaller. I'm the right size." },
      ],
      next: "c2-wizard",
      effects: [{ type: "flag", key: "c2_menu_hint" }],
    },
    {
      id: "c2-wizard",
      lines: [
        { speaker: "narrator", text: "With a puff of glitter and a mild smell of burnt toast, Archmage Bramblewhisk the Moderately Wise appears beside the fire." },
        { speaker: "wizard", text: "Heroes! Thank the stars. A catastrophe! The Mistletoe of Mild Importance has been STOLEN!" },
        { speaker: "iniquity", text: "How mild are we talking?" },
        { speaker: "wizard", text: "Without it, Christmas magic fades. Cocoa goes lukewarm. Carols come out slightly off-key. Tinsel becomes… ordinary string." },
        { speaker: "arty", text: "Monstrous." },
        { speaker: "wizard", text: "Witnesses saw a dragon. Crumble. Large. Fluffy. Smells faintly of toast. He was last seen flying toward the Mountain of Mild Inconvenience." },
        { speaker: "wizard", text: "Will you help us, brave adventurers?" },
      ],
      effects: [{ type: "quest", id: "mistletoe", status: "active" }],
      choices: [
        {
          id: "plan",
          label: "“Birdie, I have a plan.”",
          hint: "Uh oh",
          next: "c2-plan",
        },
        {
          id: "fee",
          label: "“We'll do it. For a fee.”",
          hint: "+ Chaos, + Loot",
          next: "c2-fee",
          effects: [{ type: "chaos", amount: 1 }, { type: "item", id: "biscuit" }],
        },
        {
          id: "why",
          label: "“Why us, specifically?”",
          next: "c2-why",
        },
      ],
    },
    {
      id: "c2-plan",
      lines: [
        { speaker: "arty", text: "Wooooow. That's genuinely concerning, bro." },
        { speaker: "iniquity", text: "Hear me out. Three options. All excellent." },
        { speaker: "arty", text: "I'm going to need you to define excellent." },
      ],
      choices: [
        {
          id: "nice",
          label: "Plan A: Ask the dragon nicely.",
          hint: "+ Heart",
          next: "c2-plan-nice",
          effects: [{ type: "heart", amount: 1 }, { type: "flag", key: "plan_nice" }],
        },
        {
          id: "fight",
          label: "Plan B: Fight the dragon. Win. Be a legend.",
          hint: "+ Chaos",
          next: "c2-plan-fight",
          effects: [{ type: "chaos", amount: 1 }, { type: "flag", key: "plan_fight" }],
        },
        {
          id: "snacks",
          label: "Plan C: Bribe the dragon with snacks.",
          next: "c2-plan-snacks",
          effects: [{ type: "flag", key: "plan_snacks" }],
        },
      ],
    },
    {
      id: "c2-plan-nice",
      lines: [
        { speaker: "arty", text: "…That's actually reasonable. Who are you and what have you done with Ian?" },
        { speaker: "iniquity", text: "I contain multitudes, Birdie." },
      ],
      next: "c2-mags",
    },
    {
      id: "c2-plan-fight",
      lines: [
        { speaker: "arty", text: "The dragon is the size of a house." },
        { speaker: "iniquity", text: "And I'm the size of a confident house." },
        { speaker: "arty", text: "That doesn't mean anything." },
      ],
      next: "c2-mags",
    },
    {
      id: "c2-plan-snacks",
      lines: [
        { speaker: "arty", text: "Okay, that one's genuinely good. I hate that it's good." },
        { speaker: "wizard", text: "Crumble does love a snack. As do I. Hint, hint." },
      ],
      next: "c2-mags",
    },
    {
      id: "c2-fee",
      lines: [
        { speaker: "wizard", text: "A fee? Of course, of course. Here: one Suspiciously Magical Biscuit. Very rare. Very… biscuit." },
        { speaker: "iniquity", text: "That's it? A biscuit?" },
        { speaker: "wizard", text: "It's a *magical* biscuit." },
        { speaker: "arty", text: "Bro negotiated us down to a single biscuit. Incredible work." },
      ],
      next: "c2-mags",
    },
    {
      id: "c2-why",
      lines: [
        { speaker: "wizard", text: "Well. The other heroes were busy. And unavailable. And also more expensive." },
        { speaker: "arty", text: "He hired us on a budget, bro." },
        { speaker: "iniquity", text: "Budget heroes. Discount legends. I love it." },
        { speaker: "wizard", text: "You came highly recommended! By a goose. Which is unusual, I'll admit." },
      ],
      next: "c2-mags",
    },
    {
      id: "c2-mags",
      lines: [
        { speaker: "mags", text: "Before you go off getting eaten, one drink on the house. Choose wisely, love. Or don't. It's more fun for me if you don't." },
      ],
      choices: [
        {
          id: "potion",
          label: "The Potion of Infinite Patience. For Arty. She'll need it.",
          hint: "+ Heart, + Item",
          next: "c2-potion",
          effects: [{ type: "heart", amount: 1 }, { type: "item", id: "potion" }],
        },
        {
          id: "brew",
          label: "The Mystery Brew. It glows. It hums. It's perfect.",
          hint: "Constitution check",
          next: "c2-brew",
        },
        {
          id: "water",
          label: "“Just water, thanks.”",
          next: "c2-water",
          effects: [{ type: "achievement", id: "good-boy" }],
        },
      ],
    },
    {
      id: "c2-potion",
      lines: [
        { speaker: "arty", text: "You bought me a patience potion. Thoughtful. Deeply insulting. But thoughtful." },
        { speaker: "iniquity", text: "It's an investment in our future, Birdie." },
      ],
      next: "c2-sword",
    },
    {
      id: "c2-brew",
      lines: [
        { speaker: "narrator", text: "The Mystery Brew arrives. It is purple. It is fizzing. It appears to be looking back at you." },
        { speaker: "arty", text: "Bra, what are you doing?" },
        { speaker: "iniquity", text: "Living, Birdie." },
      ],
      roll: {
        hero: "iniquity",
        ability: "CON",
        dc: 13,
        label: "Keep the Mystery Brew down",
        success: "c2-brew-win",
        failure: "c2-brew-fail",
        nat1: "c2-brew-nat1",
        nat20: "c2-brew-win",
      },
    },
    {
      id: "c2-brew-win",
      lines: [
        { speaker: "narrator", text: "Iniquity drinks it all. He feels incredible. He also hiccups, and with each hiccup he sees a tiny vision of the future." },
        { speaker: "iniquity", text: "*hic* You're going to say ‘Fleefer’ in about four seconds." },
        { speaker: "arty", text: "Fleefer. …Wait." },
      ],
      effects: [{ type: "item", id: "hiccups" }],
      next: "c2-sword",
    },
    {
      id: "c2-brew-fail",
      lines: [
        { speaker: "narrator", text: "Iniquity takes one sip and begins to float gently toward the ceiling, burping small bubbles shaped like snowflakes." },
        { speaker: "mags", text: "That'll wear off. Probably. Mind the beams." },
        { speaker: "arty", text: "I'm leaving you up there." },
      ],
      effects: [{ type: "chaos", amount: 1 }],
      next: "c2-sword",
    },
    {
      id: "c2-brew-nat1",
      lines: [
        { speaker: "narrator", text: "NATURAL 1. Iniquity turns into a goose. For exactly nine seconds. He honks at Arty, aggressively, the entire time." },
        { speaker: "arty", text: "Honestly? Not a huge change." },
        { speaker: "iniquity", text: "I HEARD THAT. I was a GOOSE, not DEAF." },
      ],
      effects: [{ type: "chaos", amount: 2 }, { type: "flag", key: "was_goose" }],
      next: "c2-sword",
    },
    {
      id: "c2-water",
      lines: [
        { speaker: "mags", text: "Water. In this economy." },
        { speaker: "arty", text: "Good boy. A sensible decision. I'm genuinely proud." },
        { speaker: "iniquity", text: "Pfft. Don't get used to it." },
      ],
      next: "c2-sword",
    },
    {
      id: "c2-sword",
      lines: [
        { speaker: "mags", text: "Oh, and take the sword in the back. It keeps talking and it's bad for business." },
        { speaker: "narrator", text: "Behind the barrels, a sword is stuck in a wheel of cheese. It is glowing. It is shouting." },
        { speaker: "sword", text: "HELLO! I am the Sword of Questionable Decisions! I give advice! It is always confident and usually wrong!" },
        { speaker: "sword", text: "I am LONG! I am HARD! I am extremely pointy at one end!" },
        { speaker: "iniquity", text: "That's what she said.", mood: "smug" },
        { speaker: "arty", text: "Fleefer.", mood: "annoyed" },
        { speaker: "iniquity", text: "What? He set it up!", mood: "laugh" },
        { speaker: "iniquity", text: "Birdie. It's perfect." },
        { speaker: "arty", text: "Of course you'd find the one sword with your exact personality." },
        { speaker: "mags", text: "One more thing. My goose, Sir Honksworth, ran off into the Forest of Terrible Ideas again. If you see him, bring him back. Or don't. He bites." },
        { speaker: "iniquity", text: "Why am I carrying the screaming sword? Arty's got a whole bag. Full of MY loot.", mood: "annoyed" },
        { speaker: "arty", text: "Weight limit, bro. It's very full. Of your loot.", mood: "smug" },
      ],
      effects: [
        { type: "count", key: "complaints" },
        { type: "item", id: "sword" },
        { type: "quest", id: "honksworth", status: "active" },
      ],
      next: "c2-brawl",
    },
    {
      id: "c2-brawl",
      lines: [
        { speaker: "narrator", text: "Outside the tavern, a hulking troll in shiny armour steps out of an alley. A glowing ward hums around him: a full overshield. He swings once, and Iniquity, who was standing right next to Arty, goes down. Dramatically." },
        { speaker: "arty", text: "You're so far away from me, bro." },
        { speaker: "iniquity", text: "Bro, what do you mean? You were right beside me.", mood: "shocked" },
        { speaker: "arty", text: "Was I?" },
        { speaker: "iniquity", text: "You let him get me. Avenge me. AVENGE ME.", mood: "annoyed" },
        { speaker: "arty", text: "I don't even see where he is! He's gonna get me before I get him.", mood: "shocked" },
      ],
      roll: {
        hero: "arty",
        ability: "DEX",
        dc: 13,
        label: "Hit the Overshield Troll with everything you've got",
        success: "c2-brawl-win",
        failure: "c2-brawl-half",
        nat20: "c2-brawl-win",
        nat1: "c2-brawl-half",
      },
    },
    {
      id: "c2-brawl-win",
      lines: [
        { speaker: "narrator", text: "Every shot lands. The troll's overshield pops like a soap bubble, and he flees into the snow, deeply embarrassed." },
        { speaker: "iniquity", text: "Bro, did you even hit… oh. Oh, you hit him.", mood: "shocked" },
        { speaker: "arty", text: "Avenged. You're welcome, Good Boy.", mood: "smug" },
        { speaker: "iniquity", text: "I was about to get up anyway. Legit." },
      ],
      effects: [{ type: "heart", amount: 1 }, { type: "achievement", id: "avenged" }],
      next: "c2-end",
    },
    {
      id: "c2-brawl-half",
      lines: [
        { speaker: "narrator", text: "Half of Arty's shot hits the troll. The other half hits a nearby snowman, who did nothing to deserve this." },
        { speaker: "iniquity", text: "You missed half your shot. Bro, did you even hit him?", mood: "annoyed" },
        { speaker: "iniquity", text: "He's got full health, full shields from what I see." },
        { speaker: "arty", text: "Impossible. Then he had overshield." },
        { speaker: "iniquity", text: "His overshield says full too. You sure you hit him?" },
        { speaker: "arty", text: "Wow. He's probably an infinite. You get five extra overshield for every run you do.", mood: "smug" },
        { speaker: "iniquity", text: "He's not an infinite. We just did the math. What the flip?!", mood: "shocked" },
        { speaker: "narrator", text: "In the end, the troll gets bored and wanders off to find someone who can aim. Arty revives Iniquity. He complains the entire time." },
      ],
      effects: [{ type: "chaos", amount: 1 }, { type: "count", key: "complaints" }],
      next: "c2-end",
    },
    {
      id: "c2-end",
      lines: [
        { speaker: "narrator", text: (s) => `And so the ${iClass(s)} and the ${aClass(s)} set off into the snow, armed with a talking sword, a vague plan, and the unshakeable confidence of two people who had absolutely not read the quest details.` },
        { speaker: "narrator", text: "Around the corner, Iniquity has somehow acquired a sleigh. Nobody asks where from. He leans out of it, extremely pleased with himself." },
        { speaker: "iniquity", text: "Get in, my passenger princess.", mood: "smug" },
        { speaker: "arty", text: "Only because it's cold, bro.", mood: "soft" },
        { speaker: "narrator", text: "Arty climbs in, finds the snack bag in under three seconds, and is halfway through it before the sleigh even moves." },
        { speaker: "iniquity", text: "Those were MY snacks.", mood: "annoyed", react: { arty: "smug" } },
        { speaker: "arty", text: "Passenger princess tax.", mood: "smug" },
      ],
      effects: [{ type: "count", key: "complaints" }, { type: "achievement", id: "passenger-princess" }],
      end: true,
    },
  ]),
};

/* ======================================================================
   CHAPTER 3 — THE FOREST OF TERRIBLE IDEAS
   ====================================================================== */
const ch3: Chapter = {
  id: "forest",
  number: 3,
  title: "The Forest of Terrible Ideas",
  subtitle: "In which the mushrooms sing, the sprites are rude, and a goose has opinions.",
  scene: "forest",
  start: "c3-start",
  epigraph: "“Every bad idea is a good idea, briefly.”",
  nodes: nodes([
    {
      id: "c3-start",
      lines: [
        { speaker: "narrator", text: "The Forest of Terrible Ideas glows blue in the moonlight. Fireflies drift between the pines. Somewhere, distantly, something honks." },
        { speaker: "narrator", text: "At a fork in the path stands a wooden signpost. The left arm says TERRIBLE IDEAS. The right arm says WORSE IDEAS." },
        { speaker: "arty", text: "Neither of those is reassuring." },
        { speaker: "sword", text: "GO RIGHT! Always go right! I once went right, straight into a lake, and I've never felt more alive!" },
      ],
      choices: [
        { id: "left", label: "Take the path of Terrible Ideas.", next: "c3-mushrooms" },
        {
          id: "right",
          label: "Take the path of Worse Ideas, as the sword suggests.",
          hint: "+ Chaos",
          next: "c3-trap",
          effects: [{ type: "chaos", amount: 1 }],
        },
      ],
    },
    {
      id: "c3-mushrooms",
      lines: [
        { speaker: "narrator", text: "A ring of enormous glowing mushrooms. As you approach, they begin to sing, in four-part harmony, a song about how delicious they are." },
        { speaker: "arty", text: "Ian. Do not lick the mushrooms." },
        { speaker: "iniquity", text: "Pfft. I wasn't going to." },
        { speaker: "arty", text: "You were leaning." },
        { speaker: "iniquity", text: "In my defence, they're very big and very—", mood: "smug" },
        { speaker: "arty", text: "Don't.", mood: "annoyed" },
        { speaker: "iniquity", text: "—shiny. I was going to say shiny.", mood: "laugh" },
      ],
      choices: [
        {
          id: "lick",
          label: "Lick the mushroom.",
          hint: "+ Chaos (a lot)",
          next: "c3-lick",
          effects: [{ type: "chaos", amount: 2 }, { type: "flag", key: "licked" }],
        },
        {
          id: "resist",
          label: "Resist. Walk away. Be strong.",
          hint: "+ Heart",
          next: "c3-resist",
          effects: [{ type: "heart", amount: 1 }, { type: "achievement", id: "good-boy" }],
        },
      ],
    },
    {
      id: "c3-lick",
      lines: [
        { speaker: "narrator", text: "Iniquity licks the mushroom. The mushroom gasps. For the next hour, Iniquity can only speak in rhyme." },
        { speaker: "iniquity", text: "Birdie, my dear, I feel rather strange, my mouth is now stuck on a rhyming range." },
        { speaker: "arty", text: "I'm going to scream." },
        { speaker: "iniquity", text: "Please do not scream, it's not as it seems, I'm living my absolute wildest of dreams." },
      ],
      next: "c3-sprites",
    },
    {
      id: "c3-resist",
      lines: [
        { speaker: "arty", text: "Good boy. Look at you. Making choices. Growing." },
        { speaker: "iniquity", text: "Bra. I am a grown adult hero. Show the unc some respect." },
        { speaker: "arty", text: "A grown adult hero who was leaning." },
      ],
      next: "c3-sprites",
    },
    {
      id: "c3-trap",
      lines: [
        { speaker: "narrator", text: "The path of Worse Ideas leads to a suspicious pile of leaves. A neatly painted sign beside it reads: DEFINITELY NOT A TRAP." },
        { speaker: "iniquity", text: "See? Not a trap. It says so." },
        { speaker: "arty", text: "Let me look at this properly before you do anything." },
      ],
      roll: {
        hero: "arty",
        ability: "WIS",
        dc: 10,
        label: "Arty spots the obvious trap",
        success: "c3-trap-spot",
        failure: "c3-trap-fall",
        nat20: "c3-trap-spot",
        nat1: "c3-trap-fall",
      },
    },
    {
      id: "c3-trap-spot",
      lines: [
        { speaker: "arty", text: "It's a pit. Obviously it's a pit. There's a rope ladder and a little snack basket next to it for the victims." },
        { speaker: "iniquity", text: "A snack basket? Respect to the trap-builder, honestly." },
        { speaker: "narrator", text: "Inside the basket: a warm parcel wrapped in cloth. The Sacred Snack." },
      ],
      effects: [{ type: "item", id: "snack" }],
      next: "c3-sprites",
    },
    {
      id: "c3-trap-fall",
      lines: [
        { speaker: "narrator", text: "Arty is midway through saying ‘it's definitely a—’ when Iniquity steps on the leaves. They both fall into the pit." },
        { speaker: "arty", text: "Fleefer. I swear." },
        { speaker: "iniquity", text: "On the bright side, there's a snack down here." },
        { speaker: "narrator", text: "There is. Wrapped in cloth, still warm somehow. The Sacred Snack. They climb out, one of them considerably more annoyed than the other." },
      ],
      effects: [{ type: "item", id: "snack" }, { type: "chaos", amount: 1 }],
      next: "c3-sprites",
    },
    {
      id: "c3-sprites",
      lines: [
        { speaker: "narrator", text: "Deeper in, a swarm of tiny frost sprites blocks the path, glittering furiously." },
        { speaker: "sprites", text: "HALT! None pass without paying the TOLL!" },
        { speaker: "iniquity", text: "We don't have any gold." },
        { speaker: "sprites", text: "Gold? Ew. The toll is a COMPLIMENT. For your companion. And it must be SINCERE. We can tell." },
      ],
      effects: [{ type: "quest", id: "sprite-toll", status: "active" }],
      choices: [
        {
          id: "sincere",
          label: "“Arty is the best squadmate in any realm. She's never once left me behind.”",
          hint: "+ Heart (a lot)",
          next: "c3-sprites-sincere",
          effects: [{ type: "heart", amount: 2 }],
        },
        {
          id: "adequate",
          label: "“Arty is… adequately competent.”",
          hint: "+ Chaos",
          next: "c3-sprites-adequate",
          effects: [{ type: "chaos", amount: 1 }],
        },
        {
          id: "biscuit",
          label: "Pay them in Suspiciously Magical Biscuit instead.",
          next: "c3-sprites-biscuit",
          requires: { item: "biscuit" },
          consume: true,
        },
      ],
    },
    {
      id: "c3-sprites-sincere",
      lines: [
        { speaker: "sprites", text: "…SINCERE. It is SINCERE. We are WEEPING." },
        { speaker: "arty", text: "…Who are you and what have you done with Ian?" },
        { speaker: "iniquity", text: "Don't make it weird, Birdie." },
        { speaker: "arty", text: "You made it weird. In front of the sprites." },
        { speaker: "narrator", text: "Moved, the sprites gift them a lantern full of their own (slightly rude) light." },
      ],
      effects: [{ type: "item", id: "lantern" }, { type: "quest", id: "sprite-toll", status: "completed" }],
      next: "c3-goose",
    },
    {
      id: "c3-sprites-adequate",
      lines: [
        { speaker: "sprites", text: "OUCH. Technically sincere. Emotionally devastating. You may pass." },
        { speaker: "arty", text: "Rude. I'll remember this, Fleefer." },
        { speaker: "iniquity", text: "It was a joke! You're the best! Sprites, back me up!" },
        { speaker: "sprites", text: "Too late. Toll is paid." },
      ],
      effects: [{ type: "quest", id: "sprite-toll", status: "completed" }],
      next: "c3-goose",
    },
    {
      id: "c3-sprites-biscuit",
      lines: [
        { speaker: "narrator", text: "Iniquity tosses the biscuit. The sprites descend on it like a tiny glittering blizzard. There is screaming. There is crunching." },
        { speaker: "sprites", text: "ACCEPTABLE. ALSO DELICIOUS. ALSO WE ARE NOW SLIGHTLY MAGICAL-ER." },
        { speaker: "arty", text: "You got out of complimenting me by bribing fairies with a biscuit." },
        { speaker: "iniquity", text: "Strategic, Birdie. Strategic." },
      ],
      effects: [{ type: "item", id: "lantern" }, { type: "quest", id: "sprite-toll", status: "completed" }],
      next: "c3-goose",
    },
    {
      id: "c3-goose",
      lines: [
        { speaker: "narrator", text: "And then, in the middle of the path, wearing a tiny red scarf: a goose." },
        { speaker: "goose", text: "HONK." },
        { speaker: "arty", text: "That's Sir Honksworth. Mags' goose." },
        { speaker: "iniquity", text: "He's looking at me like I owe him money." },
        { speaker: "goose", text: "HONK. (You do.)" },
      ],
      choices: [
        {
          id: "chase",
          label: "Chase the goose. Show it who's boss.",
          hint: "Dexterity check",
          next: "c3-chase",
        },
        {
          id: "snack",
          label: "Offer Sir Honksworth a bite of the Sacred Snack.",
          hint: "+ Heart",
          next: "c3-goose-snack",
          requires: { item: "snack" },
          effects: [{ type: "heart", amount: 1 }],
        },
        {
          id: "arty",
          label: "“Birdie, you handle this. You speak bird.”",
          next: "c3-goose-arty",
        },
      ],
    },
    {
      id: "c3-chase",
      lines: [{ speaker: "narrator", text: "Iniquity spreads his arms wide and charges. The goose spreads its wings wider." }],
      minigame: { kind: "goose", win: "c3-chase-caught", lose: "c3-chase-fail" },
      roll: {
        hero: "iniquity",
        ability: "DEX",
        dc: 14,
        label: "Catch a goose that does not wish to be caught",
        success: "c3-chase-win",
        failure: "c3-chase-fail",
        nat20: "c3-chase-win",
        nat1: "c3-chase-fail",
        boostItem: { id: "lantern", bonus: 2, note: "The Sprite Lantern lights the way (+2)" },
      },
    },
    {
      id: "c3-chase-win",
      lines: [
        { speaker: "narrator", text: "Against all odds, Iniquity scoops up Sir Honksworth. The goose is furious. Then, slowly, impressed." },
        { speaker: "goose", text: "Honk. (Fine. You may carry me.)" },
        { speaker: "arty", text: "Look at you. Goose wrangler." },
      ],
      effects: [{ type: "flag", key: "goose_friend" }, { type: "quest", id: "honksworth", status: "completed" }],
      next: "c3-end",
    },
    {
      id: "c3-chase-caught",
      lines: [
        { speaker: "narrator", text: "Three times Sir Honksworth wriggles free. Three times Iniquity grabs him again. On the third, the goose simply gives up and settles in his arms like a very angry loaf." },
        { speaker: "goose", text: "Honk. (Fine. You may carry me. Tell no one.)" },
        { speaker: "arty", text: "Look at you, bro. Certified goose wrangler.", mood: "laugh" },
        { speaker: "iniquity", text: "My arms hurt. He bit me twice. I'm keeping him.", mood: "smug" },
      ],
      effects: [
        { type: "heart", amount: 1 },
        { type: "flag", key: "goose_friend" },
        { type: "achievement", id: "goose-wrangler" },
        { type: "quest", id: "honksworth", status: "completed" },
      ],
      next: "c3-end",
    },
    {
      id: "c3-chase-fail",
      lines: [
        { speaker: "narrator", text: "The chase reverses. The goose is now chasing Iniquity. Iniquity is screaming. The goose is honking. The sprites are taking bets." },
        { speaker: "arty", text: "Birdie's patience has limits, bro, and you are FINDING them." },
        { speaker: "narrator", text: "Eventually the goose, satisfied that it has won, simply follows them. Smugly." },
      ],
      effects: [
        { type: "chaos", amount: 1 },
        { type: "flag", key: "goose_friend" },
        { type: "achievement", id: "birdies-patience" },
        { type: "quest", id: "honksworth", status: "completed" },
      ],
      next: "c3-end",
    },
    {
      id: "c3-goose-snack",
      lines: [
        { speaker: "narrator", text: "Iniquity breaks off a corner of the Sacred Snack. Sir Honksworth eats it, considers, and then gently places his head on Iniquity's boot." },
        { speaker: "goose", text: "Honk. (I would die for you now.)" },
        { speaker: "arty", text: "That's the most wholesome thing I've ever seen, and I hate that you did it." },
        { speaker: "narrator", text: "Before waddling into line behind them, the goose presents Iniquity with a single golden feather." },
      ],
      effects: [
        { type: "flag", key: "goose_friend" },
        { type: "item", id: "feather" },
        { type: "quest", id: "honksworth", status: "completed" },
      ],
      next: "c3-end",
    },
    {
      id: "c3-goose-arty",
      lines: [
        { speaker: "narrator", text: "Arty steps forward. The goose steps forward. They stare at each other for a full, silent minute." },
        { speaker: "narrator", text: "Something passes between them. An understanding. A respect. Possibly a threat." },
        { speaker: "goose", text: "…Honk." },
        { speaker: "arty", text: "We've reached an agreement. Don't ask." },
        { speaker: "iniquity", text: "Bra, what did you SAY to it?" },
      ],
      effects: [{ type: "flag", key: "goose_friend" }, { type: "quest", id: "honksworth", status: "completed" }],
      next: "c3-end",
    },
    {
      id: "c3-end",
      lines: [
        {
          speaker: "arty",
          text: (s) =>
            s.stats.chaos >= 4
              ? "Ian, by my count, you've made a professional-level number of terrible decisions today."
              : "Honestly? You've been almost sensible today. It's unsettling.",
        },
        {
          speaker: "iniquity",
          text: (s) => (s.stats.chaos >= 4 ? "Thank you." : "I'm saving my bad ideas for the mountain."),
        },
        { speaker: "narrator", text: "Ahead, the trees thinned. And above them, enormous and grumpy-looking, rose the Mountain of Mild Inconvenience." },
      ],
      effects: [],
      end: true,
    },
  ]),
};

/* ======================================================================
   CHAPTER 4 — THE MOUNTAIN OF MILD INCONVENIENCE
   ====================================================================== */
const ch4: Chapter = {
  id: "mountain",
  number: 4,
  title: "The Mountain of Mild Inconvenience",
  subtitle: "In which there is a bridge, a yeti with paperwork, and a campfire.",
  scene: "mountain",
  start: "c4-start",
  epigraph: "“Not dangerous. Just deeply, personally annoying.”",
  nodes: nodes([
    {
      id: "c4-start",
      lines: [
        { speaker: "narrator", text: "A sign at the foot of the mountain reads: MOUNTAIN OF MILD INCONVENIENCE. Please mind the inconveniences." },
        { speaker: "narrator", text: "Immediately, the wind begins to blow, but only directly into their faces, whichever way they turn. A pebble appears in Iniquity's boot. It was not there before." },
        { speaker: "iniquity", text: "This mountain is personally attacking me. My back. My calf. My knee. Bleh." },
        { speaker: "arty", text: "Grumpy. And I get to listen to you the whole way up, bro." },
        { speaker: "narrator", text: "Halfway up, a rope bridge sways over a bottomless chasm. Several planks are missing. One plank has a sad face drawn on it." },
      ],
      choices: [
        { id: "ian", label: "Iniquity crosses first. Bravely. Recklessly.", hint: "Iniquity: Dexterity", next: "c4-bridge-ian" },
        { id: "arty", label: "Let Arty go first. She's lighter on her feet.", hint: "Arty: Dexterity", next: "c4-bridge-arty" },
        {
          id: "sword",
          label: "Ask the Sword of Questionable Decisions.",
          next: "c4-bridge-sword",
          requires: { item: "sword" },
        },
      ],
    },
    {
      id: "c4-bridge-ian",
      lines: [{ speaker: "iniquity", text: "Watch and learn, Birdie." }],
      roll: {
        hero: "iniquity",
        ability: "DEX",
        dc: 12,
        label: "Cross a bridge with opinions",
        success: "c4-bridge-ok",
        failure: "c4-bridge-dangle-ian",
        nat1: "c4-bridge-dangle-ian",
        nat20: "c4-bridge-nat20",
      },
    },
    {
      id: "c4-bridge-arty",
      lines: [{ speaker: "arty", text: "Fine. Watch how a professional does it." }],
      roll: {
        hero: "arty",
        ability: "DEX",
        dc: 11,
        label: "Cross with style and smugness",
        success: "c4-bridge-ok",
        failure: "c4-bridge-dangle-arty",
        nat1: "c4-bridge-dangle-arty",
        nat20: "c4-bridge-nat20",
      },
    },
    {
      id: "c4-bridge-sword",
      lines: [
        { speaker: "sword", text: "CUT THE ROPES! Swing across like a magnificent jungle hero!" },
        { speaker: "arty", text: "Do not cut the ropes." },
        { speaker: "narrator", text: "Iniquity cuts the ropes." },
        { speaker: "narrator", text: "The bridge swings wildly across the chasm with both of them clinging to it, and slams into the far cliff. Against every law of physics and common sense, it works." },
        { speaker: "arty", text: "I want it on record that I said no." },
        { speaker: "sword", text: "I've never been right before! This is the best day of my life!" },
      ],
      effects: [{ type: "chaos", amount: 2 }, { type: "achievement", id: "professional-menace" }],
      next: "c4-ledge",
    },
    {
      id: "c4-bridge-nat20",
      lines: [
        { speaker: "narrator", text: "NATURAL 20. A perfect crossing, ending in a backflip onto solid ground. Somewhere, an eagle applauds." },
        { speaker: "iniquity", text: "Did you see that, Birdie?" },
        { speaker: "arty", text: "Everyone saw that. The eagle saw that." },
      ],
      next: "c4-ledge",
    },
    {
      id: "c4-bridge-ok",
      lines: [
        { speaker: "narrator", text: "Plank by plank, they make it across. The sad-face plank creaks but holds. It seems relieved." },
        { speaker: "arty", text: "See? Easy." },
        { speaker: "iniquity", text: "My legs are still shaking, but sure. Easy. Noooice." },
      ],
      next: "c4-ledge",
    },
    {
      id: "c4-bridge-dangle-ian",
      lines: [
        { speaker: "narrator", text: "A plank snaps. Iniquity drops, catching the last rope with one hand, dangling over infinity." },
        { speaker: "iniquity", text: "BIRDIE!" },
        { speaker: "narrator", text: "A hand grabs his wrist. Arty hauls him up without a word, and then, once he's safe, with several words." },
        { speaker: "arty", text: "Good boy. You managed not to get us killed. Barely." },
      ],
      effects: [{ type: "heart", amount: 1 }],
      next: "c4-ledge",
    },
    {
      id: "c4-bridge-dangle-arty",
      lines: [
        { speaker: "narrator", text: "For once, it's Arty whose foot slips. She drops, catching a rope at the last second." },
        { speaker: "narrator", text: "Iniquity is there instantly, flat on the planks, grabbing her arm." },
        { speaker: "iniquity", text: "I've got you, Bra. I've got you." },
        { speaker: "arty", text: "…If you ever tell anyone about this—" },
        { speaker: "iniquity", text: "Oh, I'm telling everyone." },
      ],
      effects: [{ type: "heart", amount: 2 }],
      next: "c4-ledge",
    },
    {
      id: "c4-ledge",
      lines: [
        { speaker: "narrator", text: "Past the bridge stands a crumbling old watchtower. Iniquity moves so fast he's at the top before Arty has finished her snack." },
        { speaker: "iniquity", text: "You're all the way down there." },
        { speaker: "arty", text: "Well, you move so fast. There's footsteps on me.", mood: "annoyed" },
        { speaker: "iniquity", text: "Bro, I'm all the way up here. Why are you down there?", mood: "annoyed" },
        { speaker: "arty", text: "Where's up here, bro?" },
        { speaker: "iniquity", text: "Use your grappling hook. I am directly above you. I'm on top of this tower." },
        { speaker: "narrator", text: "Thwip. Arty sails up and lands beside him, just as a snow bandit creeps up behind Iniquity with a very large icicle." },
        { speaker: "arty", text: "Jeez, then why didn't you say so? The person is here.", mood: "shocked" },
        { speaker: "iniquity", text: "A person is here, yes." },
        { speaker: "narrator", text: "Arty bonks the bandit clean off the tower." },
        { speaker: "arty", text: "Saved your life.", mood: "smug" },
        { speaker: "narrator", text: "The tower, which has had enough of both of them, tips over. They fall off. In opposite directions. Arty lands on a high ledge; Iniquity rolls all the way down to the bottom." },
        { speaker: "arty", text: "Where are you going, bro?" },
        { speaker: "iniquity", text: "To you.", mood: "soft" },
        { speaker: "arty", text: "I'm up here. You went all the way down, away from me. Now I have to jump.", mood: "annoyed" },
        { speaker: "narrator", text: "She jumps. She sticks the landing. Mostly." },
        { speaker: "iniquity", text: "Oh, yeah. More of them are going to be coming.", mood: "smug" },
        { speaker: "narrator", text: "None come. What comes instead is a sign, carved in ice: ‘RECEPTION. PLEASE TAKE A NUMBER.’" },
      ],
      next: "c4-yeti",
    },
    {
      id: "c4-yeti",
      lines: [
        { speaker: "narrator", text: "Near the summit, behind a desk carved from ice, sits an enormous yeti in reading glasses." },
        { speaker: "gary", text: "Name's Gary. Receptionist. You want to see the dragon, you need a Dragon Nap Permission Slip. Form 27B/Snooze." },
        { speaker: "arty", text: "There's… paperwork?" },
        { speaker: "gary", text: "There's always paperwork. But I'll make you a deal. Impress me, and the slip is yours." },
        { speaker: "arty", text: "Buy me dinner first, Gary.", mood: "smug" },
        { speaker: "gary", text: "…I like her." },
        { speaker: "iniquity", text: "We climbed a whole mountain for PAPERWORK? My legs hurt, it's freezing, and Birdie still has my legendary.", mood: "annoyed" },
      ],
      effects: [{ type: "quest", id: "gary-paperwork", status: "active" }, { type: "count", key: "complaints" }],
      choices: [
        { id: "snowball", label: "Challenge Gary to a snowball duel.", hint: "Iniquity: Strength", next: "c4-yeti-snowball" },
        { id: "roast", label: "Roast Gary's scarf collection.", hint: "Iniquity: Charisma", next: "c4-yeti-roast" },
        {
          id: "potion",
          label: "Offer Gary the Potion of Infinite Patience. He looks stressed.",
          hint: "+ Heart",
          next: "c4-yeti-potion",
          requires: { item: "potion" },
          consume: true,
          effects: [{ type: "heart", amount: 1 }],
        },
      ],
    },
    {
      id: "c4-yeti-snowball",
      lines: [{ speaker: "gary", text: "A duel? Oh, you have NO idea who you're dealing with." }],
      roll: {
        hero: "iniquity",
        ability: "STR",
        dc: 14,
        label: "Out-throw a professional yeti",
        success: "c4-yeti-win",
        failure: "c4-yeti-lose",
        nat20: "c4-yeti-win",
        nat1: "c4-yeti-lose",
      },
    },
    {
      id: "c4-yeti-roast",
      lines: [{ speaker: "iniquity", text: "Gary. Gary, buddy. That scarf looks like it lost a fight with a sheep." }],
      roll: {
        hero: "iniquity",
        ability: "CHA",
        dc: 12,
        label: "Roast a yeti without getting eaten",
        success: "c4-yeti-win",
        failure: "c4-yeti-lose",
        nat20: "c4-yeti-win",
        nat1: "c4-yeti-lose",
      },
    },
    {
      id: "c4-yeti-win",
      lines: [
        { speaker: "gary", text: "…Respect. Absolute respect. Nobody's got me like that since 1742." },
        { speaker: "narrator", text: "Gary stamps a slip three times, then gives Iniquity one of his forty-two scarves. This one is called Steve." },
        { speaker: "arty", text: "You made friends with the receptionist. Of course you did." },
      ],
      effects: [
        { type: "item", id: "slip" },
        { type: "item", id: "scarf" },
        { type: "quest", id: "gary-paperwork", status: "completed" },
      ],
      next: "c4-camp",
    },
    {
      id: "c4-yeti-lose",
      lines: [
        { speaker: "narrator", text: "It does not go well. Iniquity ends up buried up to his neck in snow, with a small snowman built on his head." },
        { speaker: "gary", text: "You were so bad at that, I genuinely feel sorry for you. Here. Take the slip." },
        { speaker: "arty", text: "We got the slip out of pity. I'll take it." },
      ],
      effects: [{ type: "item", id: "slip" }, { type: "quest", id: "gary-paperwork", status: "completed" }],
      next: "c4-camp",
    },
    {
      id: "c4-yeti-potion",
      lines: [
        { speaker: "narrator", text: "Gary drinks the potion. His shoulders drop. He sighs, deeply, for the first time in three hundred years." },
        { speaker: "gary", text: "I didn't realise how much I needed that. Do you know how many people try to wake that dragon without a form?" },
        { speaker: "arty", text: "You gave away my patience potion." },
        { speaker: "iniquity", text: "Gary needed it more, Birdie. Look at him." },
        { speaker: "arty", text: "…Fine. That was kind. Good boy." },
      ],
      effects: [
        { type: "item", id: "slip" },
        { type: "item", id: "scarf" },
        { type: "achievement", id: "good-boy" },
        { type: "quest", id: "gary-paperwork", status: "completed" },
      ],
      next: "c4-camp",
    },
    {
      id: "c4-camp",
      lines: [
        { speaker: "narrator", text: "Night falls, and the blizzard howls even harder. The two of them shelter in a little cave beneath the summit, around a small crackling campfire." },
        { speaker: "narrator", text: "For a while, neither of them says anything. The wind howls. The fire pops." },
        { speaker: "iniquity", text: "Birdie… why do you always wait for me in the lobby? Even when I'm late. Even when it's, like, the middle of the night for you." },
        { speaker: "arty", text: "Because it's not the same game without you, bro. Even with 140 ping." },
        { speaker: "arty", text: "Don't let it go to your head." },
      ],
      choices: [
        {
          id: "head",
          label: "“Too late. It's gone straight to my head.”",
          next: "c4-camp-head",
          effects: [{ type: "heart", amount: 1 }, { type: "chaos", amount: 1 }],
        },
        {
          id: "same",
          label: "“…Same, Bra. Same.”",
          hint: "+ Heart",
          next: "c4-camp-same",
          effects: [{ type: "heart", amount: 2 }, { type: "flag", key: "campfire_same" }],
        },
        {
          id: "bump",
          label: "Offer a frost-covered fist bump.",
          next: "c4-camp-bump",
          effects: [{ type: "heart", amount: 1 }],
        },
      ],
    },
    {
      id: "c4-camp-head",
      lines: [
        { speaker: "iniquity", text: "Way too late. It's in there now. It's living there. It's paying rent." },
        { speaker: "arty", text: "I knew I shouldn't have said anything." },
        { speaker: "narrator", text: "But she's smiling. He can tell, even in the firelight." },
      ],
      next: "c4-end",
    },
    {
      id: "c4-camp-same",
      lines: [
        { speaker: "narrator", text: "Arty looks at him for a second, surprised." },
        { speaker: "arty", text: "Okay. Now I know you licked a mushroom." },
        { speaker: "iniquity", text: (s) => (flag(s, "licked") ? "I mean… I did, yes. But I still mean it." : "I didn't, actually. I mean it.") },
        { speaker: "narrator", text: "Outside, the blizzard keeps howling. Inside, it's warm." },
      ],
      next: "c4-end",
    },
    {
      id: "c4-camp-bump",
      lines: [
        { speaker: "narrator", text: "Iniquity holds out his fist. It is completely encased in frost. Arty bumps it with hers, which is also completely encased in frost. There's a small crunching sound." },
        { speaker: "arty", text: "Ow." },
        { speaker: "iniquity", text: "Ow. Worth it, though." },
        { speaker: "arty", text: "Yeah. Worth it." },
      ],
      next: "c4-end",
    },
    {
      id: "c4-end",
      lines: [
        { speaker: "narrator", text: "By morning, the blizzard has cleared. Across the peak, a cave mouth puffs out a slow, warm cloud of steam, in a rhythm that sounds a lot like snoring." },
        { speaker: "arty", text: "Found him." },
      ],
      end: true,
    },
  ]),
};

/* ======================================================================
   CHAPTER 5 — THE DRAGON WHO JUST WANTS A NAP
   ====================================================================== */
const ch5: Chapter = {
  id: "dragon",
  number: 5,
  title: "The Dragon Who Just Wants a Nap",
  subtitle: "In which the villain turns out to be very, very tired.",
  scene: "cave",
  start: "c5-start",
  epigraph: "“Here be dragons. Please use your indoor voice.”",
  nodes: nodes([
    {
      id: "c5-start",
      lines: [
        { speaker: "narrator", text: "Inside the cave, it's surprisingly cosy. There are cushions. There are blankets. There is a small knitted sign reading ‘SHHH’." },
        { speaker: "narrator", text: "And curled around a softly glowing sprig of mistletoe lies Crumble: enormous, fluffy, wearing a nightcap, and snoring so hard that the stalactites jingle." },
        { speaker: "crumble", text: "Mmmph… five more minutes… five more centuries…" },
        { speaker: "sword", text: (s) => (flag(s, "plan_fight") ? "PLAN B! PLAN B! This is the fighting plan!" : "I have a suggestion and it is VIOLENCE!") },
      ],
      choices: [
        {
          id: "gentle",
          label: "Wake him gently. Very gently.",
          hint: "+ Heart",
          next: "c5-gentle",
          effects: [{ type: "heart", amount: 1 }],
        },
        {
          id: "slip",
          label: "Clear your throat and present the Dragon Nap Permission Slip.",
          next: "c5-slip",
          requires: { item: "slip" },
          effects: [{ type: "heart", amount: 1 }],
        },
        {
          id: "attack",
          label: "ATTACK! (The sword insists.)",
          hint: "Strength, very hard",
          next: "c5-attack",
          effects: [{ type: "chaos", amount: 2 }, { type: "achievement", id: "birdies-patience" }],
        },
      ],
    },
    {
      id: "c5-gentle",
      lines: [
        { speaker: "narrator", text: "Arty taps the dragon's nose. Very softly. One enormous golden eye opens." },
        { speaker: "crumble", text: "…Are you carollers? Please tell me you're not carollers." },
        { speaker: "arty", text: "We're not carollers." },
        { speaker: "iniquity", text: "I could carol, though, if you—" },
        { speaker: "arty", text: "He will not carol." },
      ],
      next: "c5-reason",
    },
    {
      id: "c5-slip",
      lines: [
        { speaker: "narrator", text: "Iniquity unfolds the slip with a flourish. Crumble opens one eye, sees the triple stamp, and sits up respectfully." },
        { speaker: "crumble", text: "Oh! Paperwork. Finally, someone who does things properly. Gary sent you?" },
        { speaker: "iniquity", text: "Gary sends his regards." },
        { speaker: "crumble", text: "Lovely man. Terrible scarves." },
      ],
      next: "c5-reason",
    },
    {
      id: "c5-attack",
      lines: [{ speaker: "arty", text: "Ian, no—" }],
      roll: {
        hero: "iniquity",
        ability: "STR",
        dc: 18,
        label: "Strike a dragon the size of a house",
        success: "c5-attack-hit",
        failure: "c5-attack-miss",
        nat20: "c5-attack-hit",
        nat1: "c5-attack-miss",
        boostItem: { id: "sword", bonus: 1, note: "The sword is extremely enthusiastic (+1)" },
      },
    },
    {
      id: "c5-attack-hit",
      lines: [
        { speaker: "narrator", text: "Iniquity leaps and bonks the dragon square on the nose with the flat of the blade." },
        { speaker: "crumble", text: "OW. Ow! Why would you DO that?! I was SLEEPING!" },
        { speaker: "narrator", text: "Crumble's lip wobbles. Big, glistening dragon tears roll down his snout." },
        { speaker: "iniquity", text: "Oh no. Oh no, Birdie, I made it cry." },
        { speaker: "arty", text: "You absolutely did. Fix it." },
      ],
      next: "c5-reason",
    },
    {
      id: "c5-attack-miss",
      lines: [
        { speaker: "narrator", text: "Iniquity charges. Crumble, without waking, sneezes." },
        { speaker: "narrator", text: "Iniquity is launched backwards across the cave and lands face-first in a mountain of cushions." },
        { speaker: "crumble", text: "Whuh? Who's there? …Why is there a man in my cushions?" },
        { speaker: "arty", text: "He's with me. Unfortunately." },
      ],
      next: "c5-reason",
    },
    {
      id: "c5-reason",
      lines: [
        { speaker: "arty", text: "Crumble, why did you take the Mistletoe?" },
        { speaker: "crumble", text: "Because Jinglevale is SO LOUD at Christmas. Bells. Carols. Sleigh traffic. Fireworks. For three hundred Decembers I haven't slept a wink." },
        { speaker: "crumble", text: "And… the mistletoe glows warm. When it's near me, it feels like… like being at the party. Without having to go to the party." },
        { speaker: "crumble", text: "Everyone in Jinglevale has someone to celebrate with. Nobody invites the dragon. I have a rock. His name is Kevin." },
        { speaker: "narrator", text: "There is, indeed, a rock next to him. It is wearing a tiny party hat." },
        { speaker: "arty", text: "Crumble… we live on opposite sides of the world. He's in the frozen north. I'm in the south. It's literally summer at my house right now." },
        { speaker: "iniquity", text: "And it's about minus thirty at mine." },
        { speaker: "arty", text: "Different seasons. Different time zones. And we still show up for each other. Every single day." },
        { speaker: "iniquity", text: "Distance is just a really, really big lobby, buddy." },
      ],
      choices: [
        {
          id: "invite",
          label: "“Come to Christmas with us. You can nap at the party. We'll save you a spot.”",
          hint: "+ Heart",
          next: "c5-invite",
          effects: [{ type: "heart", amount: 2 }, { type: "flag", key: "crumble_invited" }, { type: "achievement", id: "dragon-whisperer" }],
        },
        {
          id: "snack",
          label: "Share the Sacred Snack with Crumble. And Kevin.",
          hint: "+ Heart",
          next: "c5-snack",
          requires: { item: "snack" },
          consume: true,
          effects: [{ type: "heart", amount: 2 }, { type: "flag", key: "crumble_invited" }, { type: "flag", key: "snack_shared" }, { type: "achievement", id: "dragon-whisperer" }],
        },
        {
          id: "cave",
          label: "“We'll build you a soundproof nap cave. With a door. And a doorbell nobody's allowed to ring.”",
          next: "c5-cave",
          effects: [{ type: "heart", amount: 1 }, { type: "flag", key: "nap_cave" }],
        },
        {
          id: "lecture",
          label: "“Give it back, or Arty will lecture you. For hours.”",
          hint: "+ Chaos",
          next: "c5-lecture",
          effects: [{ type: "chaos", amount: 1 }],
        },
      ],
    },
    {
      id: "c5-invite",
      lines: [
        { speaker: "crumble", text: "You… you'd invite me? To the actual party?" },
        { speaker: "arty", text: "Obviously. Bring Kevin." },
        { speaker: "narrator", text: "Crumble makes a sound like a kettle trying not to cry, and fails. He sniffles, then carefully nudges the mistletoe toward them with his nose." },
      ],
      next: "c5-hoard",
    },
    {
      id: "c5-snack",
      lines: [
        { speaker: "narrator", text: "Iniquity unwraps the Sacred Snack, still warm somehow, and breaks it into three pieces. One for Crumble. One for Arty. One very small piece for Kevin." },
        { speaker: "crumble", text: "Nobody's ever shared a snack with me before. This is the best snack. This is the best day." },
        { speaker: "arty", text: "Look at you, sharing. Good boy." },
        { speaker: "iniquity", text: "I contain multitudes, Birdie. I've told you." },
        { speaker: "crumble", text: "Take the mistletoe. And… can I come to Christmas?" },
        { speaker: "arty", text: "You were always coming, Crumble." },
      ],
      next: "c5-hoard",
    },
    {
      id: "c5-cave",
      lines: [
        { speaker: "crumble", text: "A door. A DOOR. Nobody has ever offered me a door." },
        { speaker: "iniquity", text: "And a sign. ‘DO NOT DISTURB. YES, THIS MEANS YOU, CAROLLERS.’" },
        { speaker: "narrator", text: "Crumble happily slides the mistletoe toward them and starts measuring the cave for a door frame." },
      ],
      next: "c5-hoard",
    },
    {
      id: "c5-lecture",
      lines: [
        { speaker: "arty", text: "I will. I have slides." },
        { speaker: "crumble", text: "…You have SLIDES?" },
        { speaker: "arty", text: "Forty-seven of them. Titled ‘Why We Don't Steal Festive Artefacts.’" },
        { speaker: "narrator", text: "Crumble hands over the mistletoe so fast he nearly sprains a wing." },
      ],
      next: "c5-hoard",
    },
    {
      id: "c5-hoard",
      lines: [
        { speaker: "narrator", text: "Behind Crumble's rock collection, something hums. An Infinity Chest: the kind that never, ever runs out. Crumble says they may take one thing each. He says it very slowly, looking directly at Arty." },
        { speaker: "narrator", text: "But for the first time in recorded history, Iniquity gets there first. Arty's ammo vanishes into HIS pockets." },
        { speaker: "arty", text: "Wow. You saw that?! HE stole MY ammo!", mood: "shocked" },
        { speaker: "iniquity", text: "That's as it should be.", mood: "smug" },
        { speaker: "arty", text: "Oh, for flip's sake.", mood: "annoyed" },
        { speaker: "narrator", text: "Robbed, Arty takes the one thing left in reach: something small, red and suspiciously warm." },
        { speaker: "iniquity", text: "Ooh. Did you keep that spicy one, at least?" },
        { speaker: "arty", text: "I did, yeah.", mood: "smug" },
        { speaker: "iniquity", text: "Good. The spicy ones are worth more." },
        { speaker: "arty", text: "Get me a crown while you're at it.", mood: "smug" },
        { speaker: "iniquity", text: "Wow.", mood: "annoyed" },
      ],
      effects: [{ type: "item", id: "spicy-one" }, { type: "flag", key: "ammo_stolen" }],
      next: "c5-mistletoe",
    },
    {
      id: "c5-mistletoe",
      lines: [
        { speaker: "narrator", text: "Iniquity lifts the Mistletoe of Mild Importance. It glows brighter, warm and golden, as soon as it's held between two friends." },
        { speaker: "arty", text: "It's glowing more. Why's it glowing more?" },
        { speaker: "crumble", text: "It does that around people who care about each other. That's why I wanted it so badly." },
        { speaker: "iniquity", text: "…Birdie, don't say anything." },
        { speaker: "arty", text: "I wasn't going to say anything, bro." },
      ],
      effects: [
        { type: "item", id: "mistletoe" },
        { type: "quest", id: "mistletoe", status: "completed" },
        { type: "quest", id: "return-mistletoe", status: "active" },
      ],
      next: "c5-end",
    },
    {
      id: "c5-end",
      lines: [
        { speaker: "narrator", text: (s) => (flag(s, "crumble_invited") ? "And so they set off down the mountain toward Jinglevale, with a dragon padding along behind them, carrying a rock in a party hat." : "And so they set off down the mountain toward Jinglevale, mistletoe in hand, while behind them a dragon finally, finally fell asleep.") },
      ],
      end: true,
    },
  ]),
};

/* ======================================================================
   CHAPTER 6 — CHRISTMAS IN JINGLEVALE
   ====================================================================== */
const ch6: Chapter = {
  id: "jinglevale",
  number: 6,
  title: "Christmas in Jinglevale",
  subtitle: "In which Christmas is saved. Barely.",
  scene: "jinglevale",
  start: "c6-start",
  epigraph: "“Home is wherever your squad is.”",
  nodes: nodes([
    {
      id: "c6-start",
      lines: [
        { speaker: "narrator", text: "Jinglevale is grey and quiet. The tinsel has turned to ordinary string. The cocoa is lukewarm. A choir is attempting a carol in what sounds like four different keys." },
        { speaker: "wizard", text: "You're back! And you have it! Quick, quick, onto the Great Tree!" },
        { speaker: "narrator", text: "Iniquity climbs the tree and sets the Mistletoe at the very top. It flickers. Glows. Then dims again." },
        { speaker: "wizard", text: "Oh dear. It needs one last spark. A moment of genuine festive cheer!" },
        { speaker: "arty", text: "No pressure, then." },
        { speaker: "iniquity", text: "Why am I always the one climbing the tree? My back, Birdie.", mood: "annoyed" },
        { speaker: "arty", text: "Because I'm holding the cocoa. And the Monsters. And your loot.", mood: "smug" },
      ],
      effects: [{ type: "count", key: "complaints" }],
      choices: [
        { id: "carol", label: "Lead the whole town in a carol.", hint: "Iniquity: Charisma", next: "c6-carol" },
        {
          id: "handshake",
          label: "Perform The Friendship Handshake. All forty-seven steps.",
          hint: "+ Heart",
          next: "c6-handshake",
          effects: [{ type: "heart", amount: 2 }, { type: "flag", key: "handshake" }],
        },
        {
          id: "listen",
          label: "Arty listens to Iniquity's call. (He has one. It's good. Don't tell him.)",
          hint: "+ Heart",
          next: "c6-listen",
          effects: [{ type: "heart", amount: 2 }, { type: "flag", key: "listened" }],
        },
        {
          id: "goose",
          label: "Let Sir Honksworth honk the first note.",
          hint: "+ Chaos (glorious)",
          next: "c6-goose",
          requires: { flag: "goose_friend" },
          effects: [{ type: "chaos", amount: 2 }, { type: "flag", key: "goose_finale" }],
        },
      ],
    },
    {
      id: "c6-carol",
      lines: [{ speaker: "iniquity", text: "Everyone! After me! On three!" }],
      roll: {
        hero: "iniquity",
        ability: "CHA",
        dc: 12,
        label: "Lead an entire kingdom in song",
        success: "c6-carol-win",
        failure: "c6-carol-fail",
        nat20: "c6-carol-win",
        nat1: "c6-carol-fail",
        boostItem: { id: "hiccups", bonus: 2, note: "The Hiccups of Prophecy foresee the right key (+2)" },
      },
    },
    {
      id: "c6-carol-win",
      lines: [
        { speaker: "narrator", text: "Iniquity's voice rings out, and, to everyone's astonishment (especially Arty's), it's actually good. The whole town joins in. Even the wizard. Even the goose." },
        { speaker: "arty", text: "Since when can you SING?" },
        { speaker: "iniquity", text: "I contain multitudes, Birdie!" },
      ],
      effects: [{ type: "heart", amount: 1 }],
      next: "c6-spark",
    },
    {
      id: "c6-carol-fail",
      lines: [
        { speaker: "narrator", text: "Iniquity's first note is so spectacularly off-key that a nearby icicle shatters." },
        { speaker: "narrator", text: "There is a terrible silence. Then Arty starts laughing. Then the wizard. Then the whole town, until all of Jinglevale is laughing so hard it echoes off the castle walls." },
        { speaker: "arty", text: "Turns out that counts as festive cheer, bro." },
      ],
      effects: [{ type: "chaos", amount: 1 }],
      next: "c6-spark",
    },
    {
      id: "c6-handshake",
      lines: [
        { speaker: "narrator", text: "Arty and Iniquity face each other in the town square. The crowd falls silent." },
        { speaker: "narrator", text: "Step one: the fist bump. Step twelve: the dramatic finger guns. Step thirty: the synchronised emote. Step forty-six: the bit where Ian always messes up. He doesn't, this time." },
        { speaker: "narrator", text: "Step forty-seven, the final step, is simply a nod. The kind that means: ‘Same time tomorrow?’" },
        { speaker: "arty", text: "You remembered step forty-six." },
        { speaker: "iniquity", text: "I've been practising, Birdie." },
      ],
      next: "c6-spark",
    },
    {
      id: "c6-listen",
      lines: [
        { speaker: "iniquity", text: "Okay. Everyone, on my call. Bells on three. Carol on four. Honksworth on standby. Birdie, the lights.", mood: "smug" },
        { speaker: "arty", text: "…I'm listening to you. Somebody write down the date.", mood: "soft" },
        { speaker: "narrator", text: "Bells on three. The carol on four. Arty lights the Great Tree on exactly the right beat." },
        { speaker: "narrator", text: "And, exactly like every other time she listens to him, they win." },
        { speaker: "iniquity", text: "Told you. Winning.", mood: "smug" },
        { speaker: "arty", text: "Don't.", mood: "laugh" },
      ],
      next: "c6-spark",
    },
    {
      id: "c6-goose",
      lines: [
        { speaker: "narrator", text: "Sir Honksworth waddles to the centre of the square, puffs out his chest, and lets loose the single loudest, proudest, most triumphant HONK in the history of the kingdom." },
        { speaker: "goose", text: "HOOOOOOOONK." },
        { speaker: "narrator", text: "Every bell in Jinglevale rings at once." },
        { speaker: "arty", text: "That should not have worked." },
        { speaker: "iniquity", text: "Nothing we do should work, Birdie. That's our whole thing." },
      ],
      next: "c6-spark",
    },
    {
      id: "c6-spark",
      lines: [
        { speaker: "narrator", text: "The Mistletoe blazes gold. Light spills down the Great Tree, through every street and window. The tinsel sparkles. The cocoa steams. Snow begins to fall, softly, and every flake is glowing." },
      ],
      branch: (s) => {
        if (s.flags.goose_finale || s.stats.chaos >= s.stats.heart + 3) return "c6-ending-chaotic";
        if (s.stats.heart >= s.stats.chaos + 2 && (s.flags.crumble_invited || s.flags.handshake || s.flags.campfire_same || s.flags.listened))
          return "c6-ending-heartfelt";
        return "c6-ending-barely";
      },
    },
    {
      id: "c6-ending-heartfelt",
      lines: [
        { speaker: "narrator", text: "That night, Jinglevale throws the greatest Christmas feast in its history." },
        { speaker: "narrator", text: (s) => (s.flags.crumble_invited ? "Crumble sleeps peacefully beneath the Great Tree, wrapped in seven blankets, snoring in perfect harmony with the carols. Kevin the rock has the best seat in the house." : "Far up the mountain, behind a brand-new soundproof door, Crumble sleeps soundly for the first time in three hundred years.") },
        { speaker: "wizard", text: "By royal decree, I name you Heroes of Jinglevale! Probationary. Very probationary. But heroes!" },
        { speaker: "arty", text: "We did it, bro." },
        { speaker: "iniquity", text: "We did it, Birdie." },
      ],
      effects: [{ type: "achievement", id: "true-friend" }],
      next: "c6-final",
    },
    {
      id: "c6-ending-chaotic",
      lines: [
        { speaker: "narrator", text: "Christmas is saved. Unfortunately, in the chaos, the town also crowns Sir Honksworth King of Jinglevale. For one day. Probably." },
        { speaker: "goose", text: "HONK. (My first decree: everyone owes me bread.)" },
        { speaker: "narrator", text: (s) => (s.flags.crumble_invited ? "Crumble naps on the castle roof. Kevin the rock is appointed Royal Advisor. The fireworks are set off three hours early and mostly sideways." : "The fireworks are set off three hours early and mostly sideways. Far up the mountain, Crumble sleeps through it. Barely.") },
        { speaker: "wizard", text: "I… suppose that's a success? I'm going to call it a success." },
        { speaker: "arty", text: "Professional menaces. Both of us. Honestly? Slay." },
      ],
      effects: [{ type: "achievement", id: "goose-king" }],
      next: "c6-final",
    },
    {
      id: "c6-ending-barely",
      lines: [
        { speaker: "narrator", text: "Christmas is saved. The Mistletoe is, admittedly, held to the top of the tree with a small amount of sticky tape. But it works." },
        { speaker: "narrator", text: (s) => (s.flags.crumble_invited ? "Crumble naps happily at the edge of the square, and only sets one small thing on fire when he sneezes." : "Far up the mountain, Crumble snores away, mostly undisturbed.") },
        { speaker: "wizard", text: "A triumph! A modest, sticky-tape triumph." },
        { speaker: "arty", text: "We saved Christmas, bro. Barely." },
        { speaker: "iniquity", text: "Barely is still saved, Birdie." },
      ],
      next: "c6-final",
    },
    {
      id: "c6-final",
      lines: [
        { speaker: "narrator", text: "Later, as the party winds down, the two heroes sit on the castle steps with two mugs of very much not-lukewarm cocoa (and, for later, two Elixirs of the Green Claw)." },
        { speaker: "narrator", text: "Above the castle, the sky is crowded with stars, and a big silver moon hangs over the Great Tree." },
        { speaker: "narrator", text: "Iniquity wanders off for more cocoa and comes back the long way round, through a crowd of dancing elves." },
        { speaker: "arty", text: "Where are you going, bro?" },
        { speaker: "iniquity", text: "To you. Where else?", mood: "soft" },
        { speaker: "arty", text: "Same moon as back home, you know.", mood: "soft" },
        { speaker: "iniquity", text: "Same moon as mine too. That's the whole trick, Birdie.", mood: "soft" },
        { speaker: "arty", text: "Good boy. You managed not to get us killed." },
        { speaker: "iniquity", text: "Birdie, I have another plan." },
        { speaker: "arty", text: "Absolutely not." },
        { speaker: "iniquity", text: "You haven't even heard it." },
        { speaker: "arty", text: "…Oki doki. Same time tomorrow?", mood: "soft" },
        { speaker: "narrator", text: "Iniquity digs in his pockets and tips a glittering heap into Arty's lap. Her ammo. Every last bit of it, plus a few extra." },
        { speaker: "iniquity", text: "There. And you say I don't give you anything.", mood: "smug" },
        { speaker: "arty", text: "…Okay. Ten points to Fleefer.", mood: "soft" },
        { speaker: "arty", text: "One more thing, though.", mood: "smug" },
        { speaker: "narrator", text: "Arty stands up on the castle steps and starts to emote. Right there. In front of the entire kingdom." },
        {
          speaker: "narrator",
          text: (s) =>
            s.flags.emoted_together
              ? "And this time Iniquity doesn't even pretend to complain. He's up and dancing beside her before she's finished the first move. The whole of Jinglevale joins in."
              : "Iniquity complains for exactly four seconds. Then he joins in. He always does. The whole of Jinglevale joins in after him.",
        },
        { speaker: "iniquity", text: "You're still not giving me my loot back, are you?", mood: "emote" },
        { speaker: "arty", text: "Nope. Not a chance, bro.", mood: "emote" },
        { speaker: "narrator", text: "And somewhere beneath the Great Tree, where it definitely hadn't been a moment ago, a small golden treasure chest begins to glow. A little blue butterfly settles on its lid, as if it has been waiting." },
      ],
      effects: [
        { type: "quest", id: "return-mistletoe", status: "completed" },
        { type: "achievement", id: "christmas-saved" },
      ],
      end: true,
    },
  ]),
};

export const CHAPTERS: Chapter[] = [ch1, ch2, ch3, ch4, ch5, ch6];

export function getChapter(id: string) {
  return CHAPTERS.find((c) => c.id === id);
}
